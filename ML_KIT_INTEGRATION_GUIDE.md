# ML Kit Object Detection + CameraX Integration Guide

A step-by-step guide to integrate Google ML Kit Object Detection with CameraX `PreviewView` in the AI-Savdo Agent app.

---

## Step 1: Add Dependencies

In `app/build.gradle.kts`:

```kotlin
dependencies {
    // CameraX
    val cameraXVersion = "1.3.1"
    implementation("androidx.camera:camera-core:$cameraXVersion")
    implementation("androidx.camera:camera-camera2:$cameraXVersion")
    implementation("androidx.camera:camera-lifecycle:$cameraXVersion")
    implementation("androidx.camera:camera-view:$cameraXVersion")

    // ML Kit Object Detection
    implementation("com.google.mlkit:object-detection:17.0.1")
    // For custom TFLite models (optional):
    implementation("com.google.mlkit:object-detection-custom:17.0.1")
}
```

---

## Step 2: Add Permissions

In `AndroidManifest.xml`:

```xml
<uses-feature android:name="android.hardware.camera" android:required="true" />
<uses-permission android:name="android.permission.CAMERA" />
```

---

## Step 3: Create the Layout

Add a `PreviewView` and custom overlay to your activity layout:

```xml
<FrameLayout
    android:layout_width="match_parent"
    android:layout_height="match_parent">

    <!-- Live camera feed -->
    <androidx.camera.view.PreviewView
        android:id="@+id/previewView"
        android:layout_width="match_parent"
        android:layout_height="match_parent" />

    <!-- Bounding box overlay (custom View) -->
    <com.aisavdo.agent.vision.OverlayView
        android:id="@+id/overlayView"
        android:layout_width="match_parent"
        android:layout_height="match_parent" />
</FrameLayout>
```

---

## Step 4: Create the ML Kit Analyzer

Implement `ImageAnalysis.Analyzer` to feed each camera frame to ML Kit:

```kotlin
class ObjectDetectionAnalyzer(
    private val onDetectionResult: (List<DetectedObject>, Int, Int) -> Unit,
) : ImageAnalysis.Analyzer {

    private val objectDetector: ObjectDetector by lazy {
        val options = ObjectDetectorOptions.Builder()
            .setDetectorMode(ObjectDetectorOptions.STREAM_MODE)  // Real-time
            .enableClassification()   // Get object labels
            .enableMultipleObjects()  // Detect multiple items
            .build()
        ObjectDetection.getClient(options)
    }

    @OptIn(ExperimentalGetImage::class)
    override fun analyze(imageProxy: ImageProxy) {
        val mediaImage = imageProxy.image ?: run {
            imageProxy.close()
            return
        }

        val inputImage = InputImage.fromMediaImage(
            mediaImage,
            imageProxy.imageInfo.rotationDegrees
        )

        objectDetector.process(inputImage)
            .addOnSuccessListener { results ->
                onDetectionResult(results, imageProxy.width, imageProxy.height)
                imageProxy.close()
            }
            .addOnFailureListener {
                imageProxy.close()
            }
    }
}
```

**Key points:**
- Use `STREAM_MODE` for real-time (vs `SINGLE_IMAGE_MODE` for one-shot)
- Always call `imageProxy.close()` in both success and failure to release the frame
- The `@OptIn(ExperimentalGetImage::class)` is required for `imageProxy.image`

---

## Step 5: Set Up CameraX

Bind both Preview and ImageAnalysis to the camera lifecycle:

```kotlin
fun startCamera(
    context: Context,
    lifecycleOwner: LifecycleOwner,
    previewView: PreviewView,
    analyzer: ImageAnalysis.Analyzer
) {
    val cameraProviderFuture = ProcessCameraProvider.getInstance(context)

    cameraProviderFuture.addListener({
        val cameraProvider = cameraProviderFuture.get()
        cameraProvider.unbindAll()

        // 1) Preview use case — shows the live feed
        val preview = Preview.Builder().build().also {
            it.surfaceProvider = previewView.surfaceProvider
        }

        // 2) ImageAnalysis use case — feeds frames to ML Kit
        val imageAnalysis = ImageAnalysis.Builder()
            .setBackpressureStrategy(ImageAnalysis.STRATEGY_KEEP_ONLY_LATEST)
            .build()
            .also {
                it.setAnalyzer(Executors.newSingleThreadExecutor(), analyzer)
            }

        // 3) Bind both to the back camera
        cameraProvider.bindToLifecycle(
            lifecycleOwner,
            CameraSelector.DEFAULT_BACK_CAMERA,
            preview,
            imageAnalysis
        )
    }, ContextCompat.getMainExecutor(context))
}
```

**Key points:**
- `STRATEGY_KEEP_ONLY_LATEST` drops frames if the analyzer is busy (prevents lag)
- Use `Executors.newSingleThreadExecutor()` for the analyzer — never block the main thread
- `bindToLifecycle()` auto-starts/stops the camera with the Activity lifecycle

---

## Step 6: Draw Bounding Boxes

Create a custom `View` that overlays detection results on the preview:

```kotlin
class OverlayView(context: Context, attrs: AttributeSet?) : View(context, attrs) {
    private var detections: List<DetectedObject> = emptyList()
    private var scaleX = 1f
    private var scaleY = 1f

    fun update(objects: List<DetectedObject>, imgW: Int, imgH: Int) {
        detections = objects
        scaleX = width.toFloat() / imgW
        scaleY = height.toFloat() / imgH
        postInvalidate()
    }

    override fun onDraw(canvas: Canvas) {
        for (obj in detections) {
            val rect = obj.boundingBox
            val scaled = RectF(
                rect.left * scaleX, rect.top * scaleY,
                rect.right * scaleX, rect.bottom * scaleY
            )
            canvas.drawRect(scaled, boxPaint)

            // Draw label
            obj.labels.firstOrNull()?.let { label ->
                canvas.drawText(
                    "${label.text} (${(label.confidence * 100).toInt()}%)",
                    scaled.left, scaled.top - 10, textPaint
                )
            }
        }
    }
}
```

**Important:** The coordinates from ML Kit are in **image space** (e.g., 640×480), but the view is in **screen space** (e.g., 1080×1920). You must scale them using `viewWidth / imageWidth`.

---

## Step 7: Connect Everything in Your Activity

```kotlin
class ScanActivity : AppCompatActivity() {
    private lateinit var cameraManager: CameraManager

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_scan)

        val previewView = findViewById<PreviewView>(R.id.previewView)
        val overlayView = findViewById<OverlayView>(R.id.overlayView)

        val analyzer = ObjectDetectionAnalyzer { detections, w, h ->
            runOnUiThread { overlayView.update(detections, w, h) }
        }

        startCamera(this, this, previewView, analyzer)
    }
}
```

---

## Step 8: Using a Custom TFLite Model (Optional)

If you train a custom model for specific construction tools:

1. Place `construction_tools.tflite` in `app/src/main/assets/`

2. Use `CustomObjectDetectorOptions` instead:

```kotlin
val localModel = LocalModel.Builder()
    .setAssetFilePath("construction_tools.tflite")
    .build()

val options = CustomObjectDetectorOptions.Builder(localModel)
    .setDetectorMode(CustomObjectDetectorOptions.STREAM_MODE)
    .enableClassification()
    .setMaxPerObjectLabelCount(1)
    .setClassificationConfidenceThreshold(0.5f)
    .enableMultipleObjects()
    .build()
```

3. Train the model using:
   - **Google AutoML Vision Edge** (easiest, GUI-based)
   - **TensorFlow Lite Model Maker** (Python, more control)
   - Transfer learning on MobileNetV2 with your own dataset of construction tools

---

## Performance Tips for Low-End Devices (4GB RAM)

| Tip | Implementation |
|-----|---------------|
| **Frame dropping** | Use `STRATEGY_KEEP_ONLY_LATEST` in ImageAnalysis |
| **Lower resolution** | Set `setTargetResolution(Size(640, 480))` |
| **Skip frames** | Add a `isProcessing` flag in the analyzer |
| **Close detector** | Call `objectDetector.close()` in `onDestroy()` |
| **Single thread** | Run analysis on a single-thread executor |

---

## Troubleshooting

| Issue | Solution |
|-------|---------|
| Camera crash on start | Check `CAMERA` permission at runtime |
| Black preview | Ensure `setSurfaceProvider()` is called on main thread |
| Slow detection | Lower resolution, enable frame dropping |
| No labels on objects | Default ML Kit only has generic POJO labels; use custom model for specific tools |
| Memory issues | Close detector in `onDestroy()`, use `STRATEGY_KEEP_ONLY_LATEST` |
