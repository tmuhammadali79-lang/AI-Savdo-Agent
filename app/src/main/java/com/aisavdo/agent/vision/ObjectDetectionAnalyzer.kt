package com.aisavdo.agent.vision

import android.util.Log
import androidx.annotation.OptIn
import androidx.camera.core.ExperimentalGetImage
import androidx.camera.core.ImageAnalysis
import androidx.camera.core.ImageProxy
import com.google.mlkit.vision.common.InputImage
import com.google.mlkit.vision.objects.DetectedObject
import com.google.mlkit.vision.objects.ObjectDetection
import com.google.mlkit.vision.objects.ObjectDetector
import com.google.mlkit.vision.objects.defaults.ObjectDetectorOptions

/**
 * CameraX ImageAnalysis.Analyzer that uses Google ML Kit to detect
 * construction tools from camera frames in real time.
 *
 * Detected objects are passed to the [onDetectionResult] callback,
 * which should update the UI overlay with bounding boxes and product info.
 *
 * @property onDetectionResult Callback invoked with detected objects for each frame
 * @property onError Callback invoked when detection fails
 */
class ObjectDetectionAnalyzer(
    private val onDetectionResult: (List<DetectedObject>, Int, Int) -> Unit,
    private val onError: (Exception) -> Unit = {}
) : ImageAnalysis.Analyzer {

    companion object {
        private const val TAG = "ObjectDetectionAnalyzer"
    }

    /**
     * ML Kit Object Detector configured for:
     * - STREAM_MODE: Optimized for real-time camera stream (lower latency)
     * - Classification enabled: Returns labels for detected objects
     * - Multiple object detection: Can detect several tools simultaneously
     */
    private val objectDetector: ObjectDetector by lazy {
        val options = ObjectDetectorOptions.Builder()
            .setDetectorMode(ObjectDetectorOptions.STREAM_MODE)
            .enableClassification()
            .enableMultipleObjects()
            .build()
        ObjectDetection.getClient(options)
    }

    /** Flag to prevent processing while a previous frame is still being analyzed. */
    private var isProcessing = false

    @OptIn(ExperimentalGetImage::class)
    override fun analyze(imageProxy: ImageProxy) {
        // Skip frame if still processing previous one (frame dropping for performance)
        if (isProcessing) {
            imageProxy.close()
            return
        }

        val mediaImage = imageProxy.image
        if (mediaImage == null) {
            imageProxy.close()
            return
        }

        isProcessing = true

        // Convert camera frame to ML Kit InputImage
        val inputImage = InputImage.fromMediaImage(
            mediaImage,
            imageProxy.imageInfo.rotationDegrees
        )

        val imageWidth = imageProxy.width
        val imageHeight = imageProxy.height

        // Run object detection
        objectDetector.process(inputImage)
            .addOnSuccessListener { detectedObjects ->
                onDetectionResult(detectedObjects, imageWidth, imageHeight)
                isProcessing = false
                imageProxy.close()
            }
            .addOnFailureListener { exception ->
                Log.e(TAG, "Object detection failed", exception)
                onError(exception)
                isProcessing = false
                imageProxy.close()
            }
    }

    /**
     * Release the detector when no longer needed.
     */
    fun close() {
        objectDetector.close()
    }
}

/**
 * Alternative analyzer using a custom TensorFlow Lite model for
 * construction tool recognition. Use this when you have a trained
 * custom model for specific tools.
 *
 * To use: Replace the ObjectDetectorOptions with CustomObjectDetectorOptions
 * and provide the path to your .tflite model asset.
 *
 * Example:
 * ```kotlin
 * val customOptions = CustomObjectDetectorOptions.Builder(
 *     LocalModel.Builder()
 *         .setAssetFilePath("construction_tools_model.tflite")
 *         .build()
 * )
 *     .setDetectorMode(CustomObjectDetectorOptions.STREAM_MODE)
 *     .enableClassification()
 *     .setMaxPerObjectLabelCount(3)
 *     .enableMultipleObjects()
 *     .build()
 * ```
 */
// Placeholder for custom TFLite implementation — uncomment when model is ready.
// class CustomToolDetectionAnalyzer(...) : ImageAnalysis.Analyzer { ... }
