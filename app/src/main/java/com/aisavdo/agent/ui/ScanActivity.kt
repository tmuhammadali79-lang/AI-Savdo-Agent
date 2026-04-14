package com.aisavdo.agent.ui

import android.graphics.RectF
import android.os.Bundle
import android.util.Log
import android.view.View
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import androidx.lifecycle.lifecycleScope
import com.aisavdo.agent.AISavdoApp
import com.aisavdo.agent.databinding.ActivityScanBinding
import com.aisavdo.agent.vision.CameraManager
import com.aisavdo.agent.vision.ObjectDetectionAnalyzer
import com.aisavdo.agent.vision.OverlayView
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.launch

/**
 * Camera scanning activity that uses CameraX + ML Kit to detect
 * construction tools and display real-time inventory overlays.
 * 
 * Also shows a product inventory list below the camera for quick reference.
 */
class ScanActivity : AppCompatActivity() {

    companion object {
        private const val TAG = "ScanActivity"
    }

    private lateinit var binding: ActivityScanBinding
    private var cameraManager: CameraManager? = null
    private var analyzer: ObjectDetectionAnalyzer? = null

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityScanBinding.inflate(layoutInflater)
        setContentView(binding.root)

        setupToolbar()
        setupCamera()
    }

    private fun setupToolbar() {
        binding.btnBack.setOnClickListener {
            finish()
        }
    }

    /**
     * Initialize the ML Kit analyzer and CameraX manager.
     */
    private fun setupCamera() {
        val db = AISavdoApp.getInstance().database.productDao()

        analyzer = ObjectDetectionAnalyzer(
            onDetectionResult = { detectedObjects, imageWidth, imageHeight ->
                lifecycleScope.launch {
                    val detectionInfos = detectedObjects.mapNotNull { obj ->
                        val label = obj.labels.maxByOrNull { it.confidence }
                            ?: return@mapNotNull null

                        // Try to match by ML Kit label
                        val product = db.getByImageLabel(label.text.lowercase())
                            ?: db.getByUzbekName(label.text.lowercase())

                        if (product != null) {
                            OverlayView.DetectionInfo(
                                boundingBox = RectF(obj.boundingBox),
                                label = label.text,
                                productName = product.nameUz,
                                stockCount = product.stockCount,
                                price = product.price,
                                isLowStock = product.stockCount <= product.lowStockThreshold
                            )
                        } else {
                            OverlayView.DetectionInfo(
                                boundingBox = RectF(obj.boundingBox),
                                label = label.text,
                                productName = label.text,
                                stockCount = -1,
                                price = 0.0,
                                isLowStock = false
                            )
                        }
                    }

                    runOnUiThread {
                        binding.overlayView.updateDetections(
                            detectionInfos, imageWidth, imageHeight
                        )
                        if (detectionInfos.isEmpty()) {
                            binding.tvScanHint.text = "📷 Kamerani asboblarga qarating..."
                        } else {
                            binding.tvScanHint.text = "${detectionInfos.size} ta mahsulot aniqlandi"
                        }
                    }
                }
            },
            onError = { exception ->
                Log.e(TAG, "Detection error", exception)
                runOnUiThread {
                    binding.tvScanHint.text = "⚠️ Aniqlash xatosi"
                }
            }
        )

        try {
            cameraManager = CameraManager(
                context = this,
                lifecycleOwner = this,
                previewView = binding.previewView,
                analyzer = analyzer!!
            )
            cameraManager?.startCamera()
        } catch (e: Exception) {
            Log.e(TAG, "Camera start failed", e)
            Toast.makeText(this, "Kamera ishga tushmadi: ${e.message}", Toast.LENGTH_LONG).show()
        }
    }

    override fun onDestroy() {
        super.onDestroy()
        try {
            analyzer?.close()
            cameraManager?.shutdown()
        } catch (_: Exception) {}
    }
}
