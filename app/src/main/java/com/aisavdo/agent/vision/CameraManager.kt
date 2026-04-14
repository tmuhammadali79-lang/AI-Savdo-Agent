package com.aisavdo.agent.vision

import android.content.Context
import android.util.Log
import androidx.camera.core.CameraSelector
import androidx.camera.core.ImageAnalysis
import androidx.camera.core.Preview
import androidx.camera.lifecycle.ProcessCameraProvider
import androidx.camera.view.PreviewView
import androidx.core.content.ContextCompat
import androidx.lifecycle.LifecycleOwner
import java.util.concurrent.ExecutorService
import java.util.concurrent.Executors

/**
 * Manages CameraX setup for the scan feature.
 *
 * Binds a Preview use case (for live viewfinder) and an ImageAnalysis
 * use case (for ML Kit object detection) to the activity lifecycle.
 *
 * @property context The activity context
 * @property lifecycleOwner The lifecycle owner (usually the Activity)
 * @property previewView The CameraX PreviewView in the layout
 * @property analyzer The ImageAnalysis.Analyzer for object detection
 */
class CameraManager(
    private val context: Context,
    private val lifecycleOwner: LifecycleOwner,
    private val previewView: PreviewView,
    private val analyzer: ImageAnalysis.Analyzer
) {

    companion object {
        private const val TAG = "CameraManager"
    }

    /** Dedicated executor for image analysis to avoid blocking the main thread. */
    private val analysisExecutor: ExecutorService = Executors.newSingleThreadExecutor()

    private var cameraProvider: ProcessCameraProvider? = null

    /**
     * Initialize and start the camera.
     *
     * Sets up:
     * 1. Preview — live camera feed in the PreviewView
     * 2. ImageAnalysis — feeds frames to the ML Kit analyzer
     *
     * Both are bound to the activity lifecycle so they start/stop automatically.
     */
    fun startCamera() {
        val cameraProviderFuture = ProcessCameraProvider.getInstance(context)

        cameraProviderFuture.addListener({
            try {
                cameraProvider = cameraProviderFuture.get()
                bindUseCases()
            } catch (e: Exception) {
                Log.e(TAG, "Failed to initialize camera", e)
            }
        }, ContextCompat.getMainExecutor(context))
    }

    /**
     * Bind Preview and ImageAnalysis use cases to the camera lifecycle.
     */
    private fun bindUseCases() {
        val provider = cameraProvider ?: return

        // Unbind any previously bound use cases
        provider.unbindAll()

        // ── Preview Use Case ──────────────────────────────────────
        val preview = Preview.Builder()
            .build()
            .also {
                it.setSurfaceProvider(previewView.surfaceProvider)
            }

        // ── Image Analysis Use Case ───────────────────────────────
        val imageAnalysis = ImageAnalysis.Builder()
            .setBackpressureStrategy(ImageAnalysis.STRATEGY_KEEP_ONLY_LATEST)
            .setOutputImageFormat(ImageAnalysis.OUTPUT_IMAGE_FORMAT_YUV_420_888)
            .build()
            .also {
                it.setAnalyzer(analysisExecutor, analyzer)
            }

        // ── Camera Selector (back camera) ─────────────────────────
        val cameraSelector = CameraSelector.Builder()
            .requireLensFacing(CameraSelector.LENS_FACING_BACK)
            .build()

        try {
            // Bind both use cases to the lifecycle
            provider.bindToLifecycle(
                lifecycleOwner,
                cameraSelector,
                preview,
                imageAnalysis
            )
            Log.d(TAG, "Camera started successfully")
        } catch (e: Exception) {
            Log.e(TAG, "Failed to bind camera use cases", e)
        }
    }

    /**
     * Stop the camera and release resources.
     */
    fun stopCamera() {
        cameraProvider?.unbindAll()
    }

    /**
     * Release the analysis executor.
     * Call this in onDestroy().
     */
    fun shutdown() {
        stopCamera()
        analysisExecutor.shutdown()
    }
}
