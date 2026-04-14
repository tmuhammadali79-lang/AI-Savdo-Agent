package com.aisavdo.agent.vision

import android.content.Context
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import android.graphics.RectF
import android.util.AttributeSet
import android.view.View
import com.google.mlkit.vision.objects.DetectedObject

/**
 * Custom overlay View that draws bounding boxes and product information
 * on top of the CameraX PreviewView.
 *
 * Features:
 * - Color-coded borders: Green for "In Stock", Red for "Low Stock"
 * - Displays product name, current stock count, and price
 * - Scales coordinates from image space to view space
 *
 * Usage:
 * Place this view directly on top of the PreviewView in your layout,
 * ensuring it has the same dimensions (match_parent × match_parent).
 */
class OverlayView @JvmOverloads constructor(
    context: Context,
    attrs: AttributeSet? = null,
    defStyleAttr: Int = 0
) : View(context, attrs, defStyleAttr) {

    // ── Data class for display info ───────────────────────────────

    /**
     * Represents a single detected product to draw on the overlay.
     */
    data class DetectionInfo(
        val boundingBox: RectF,
        val label: String,
        val productName: String,
        val stockCount: Int,
        val price: Double,
        val isLowStock: Boolean
    )

    // ── State ─────────────────────────────────────────────────────

    private var detections: List<DetectionInfo> = emptyList()
    private var imageWidth: Int = 1
    private var imageHeight: Int = 1

    // ── Paints ────────────────────────────────────────────────────

    /** Paint for the bounding box border (in-stock = green). */
    private val boxPaintGreen = Paint().apply {
        color = Color.parseColor("#4CAF50") // Material Green
        style = Paint.Style.STROKE
        strokeWidth = 6f
        isAntiAlias = true
    }

    /** Paint for the bounding box border (low-stock = red). */
    private val boxPaintRed = Paint().apply {
        color = Color.parseColor("#F44336") // Material Red
        style = Paint.Style.STROKE
        strokeWidth = 6f
        isAntiAlias = true
    }

    /** Paint for the label background. */
    private val labelBackgroundPaint = Paint().apply {
        style = Paint.Style.FILL
        isAntiAlias = true
    }

    /** Paint for the label text. */
    private val textPaint = Paint().apply {
        color = Color.WHITE
        textSize = 40f
        isAntiAlias = true
        isFakeBoldText = true
    }

    /** Paint for the detail text (stock & price). */
    private val detailTextPaint = Paint().apply {
        color = Color.WHITE
        textSize = 32f
        isAntiAlias = true
    }

    // ── Public API ────────────────────────────────────────────────

    /**
     * Update the overlay with new detection results.
     * Call this from the ML Kit result callback.
     *
     * @param newDetections List of detected products with their display info
     * @param imgWidth Width of the source image (for coordinate scaling)
     * @param imgHeight Height of the source image (for coordinate scaling)
     */
    fun updateDetections(
        newDetections: List<DetectionInfo>,
        imgWidth: Int,
        imgHeight: Int
    ) {
        detections = newDetections
        imageWidth = imgWidth
        imageHeight = imgHeight
        postInvalidate() // Trigger redraw on UI thread
    }

    /**
     * Clear all detections from the overlay.
     */
    fun clear() {
        detections = emptyList()
        postInvalidate()
    }

    // ── Drawing ───────────────────────────────────────────────────

    override fun onDraw(canvas: Canvas) {
        super.onDraw(canvas)

        if (detections.isEmpty()) return

        // Calculate scale factors from image coordinates to view coordinates
        val scaleX = width.toFloat() / imageWidth
        val scaleY = height.toFloat() / imageHeight

        for (detection in detections) {
            drawDetection(canvas, detection, scaleX, scaleY)
        }
    }

    private fun drawDetection(
        canvas: Canvas,
        detection: DetectionInfo,
        scaleX: Float,
        scaleY: Float
    ) {
        // Scale bounding box from image space to view space
        val scaledBox = RectF(
            detection.boundingBox.left * scaleX,
            detection.boundingBox.top * scaleY,
            detection.boundingBox.right * scaleX,
            detection.boundingBox.bottom * scaleY
        )

        // Choose color based on stock level
        val boxPaint = if (detection.isLowStock) boxPaintRed else boxPaintGreen
        val backgroundColor = if (detection.isLowStock) {
            Color.parseColor("#CC_F44336") // Semi-transparent red
        } else {
            Color.parseColor("#CC_4CAF50") // Semi-transparent green
        }

        // Draw bounding box
        canvas.drawRoundRect(scaledBox, 12f, 12f, boxPaint)

        // Build info text
        val nameText = detection.productName.uppercase()
        val stockText = "📦 ${detection.stockCount} ta"
        val priceText = "💰 ${formatPrice(detection.price)} so'm"
        val statusText = if (detection.isLowStock) "⚠️ KAM ZAXIRA" else "✅ Mavjud"

        // Calculate label dimensions
        val padding = 12f
        val lineHeight = 38f
        val labelHeight = padding * 2 + lineHeight * 4
        val labelWidth = maxOf(
            textPaint.measureText(nameText),
            detailTextPaint.measureText(stockText),
            detailTextPaint.measureText(priceText),
            detailTextPaint.measureText(statusText)
        ) + padding * 2

        // Draw label background above the bounding box
        val labelTop = scaledBox.top - labelHeight - 4f
        val labelRect = RectF(
            scaledBox.left,
            labelTop.coerceAtLeast(0f),
            (scaledBox.left + labelWidth).coerceAtMost(width.toFloat()),
            (labelTop + labelHeight).coerceAtLeast(labelHeight)
        )

        labelBackgroundPaint.color = backgroundColor
        canvas.drawRoundRect(labelRect, 12f, 12f, labelBackgroundPaint)

        // Draw text lines
        var textY = labelRect.top + padding + textPaint.textSize
        canvas.drawText(nameText, labelRect.left + padding, textY, textPaint)

        textY += lineHeight
        canvas.drawText(stockText, labelRect.left + padding, textY, detailTextPaint)

        textY += lineHeight
        canvas.drawText(priceText, labelRect.left + padding, textY, detailTextPaint)

        textY += lineHeight
        canvas.drawText(statusText, labelRect.left + padding, textY, detailTextPaint)
    }

    /**
     * Format price with thousands separators.
     */
    private fun formatPrice(price: Double): String {
        return price.toLong().toString()
            .reversed()
            .chunked(3)
            .joinToString(" ")
            .reversed()
    }
}
