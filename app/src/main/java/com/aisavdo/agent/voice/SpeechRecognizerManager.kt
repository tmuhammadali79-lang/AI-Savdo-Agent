package com.aisavdo.agent.voice

import android.content.Context
import android.content.Intent
import android.os.Bundle
import android.speech.RecognitionListener
import android.speech.RecognizerIntent
import android.speech.SpeechRecognizer
import java.util.Locale

/**
 * Manages Android SpeechRecognizer for Uzbek voice input.
 *
 * Wraps the system SpeechRecognizer with a callback-based API
 * optimized for Uzbek language recognition (uz-UZ locale).
 *
 * Usage:
 * ```kotlin
 * val manager = SpeechRecognizerManager(context) { result ->
 *     when (result) {
 *         is SpeechResult.Success -> handleText(result.text)
 *         is SpeechResult.Error -> showError(result.message)
 *     }
 * }
 * manager.startListening()
 * // ... later
 * manager.stopListening()
 * manager.destroy()
 * ```
 */
class SpeechRecognizerManager(
    private val context: Context,
    private val onResult: (SpeechResult) -> Unit
) {

    /**
     * Result from speech recognition.
     */
    sealed class SpeechResult {
        /** Successfully recognized speech text. */
        data class Success(val text: String, val confidence: Float) : SpeechResult()
        /** Recognition error occurred. */
        data class Error(val message: String, val errorCode: Int) : SpeechResult()
        /** Recognition is actively listening (partial results). */
        data class Partial(val text: String) : SpeechResult()
        /** Speech recognizer is ready and listening. */
        data object ReadyForSpeech : SpeechResult()
    }

    private var speechRecognizer: SpeechRecognizer? = null
    private var isListening = false

    /**
     * Check if speech recognition is available on this device.
     */
    fun isAvailable(): Boolean {
        return SpeechRecognizer.isRecognitionAvailable(context)
    }

    /**
     * Start listening for voice input in Uzbek.
     * Creates a new SpeechRecognizer instance if needed.
     */
    fun startListening() {
        if (isListening) return

        if (!isAvailable()) {
            onResult(SpeechResult.Error(
                "Ovozni aniqlash bu qurilmada mavjud emas.",
                SpeechRecognizer.ERROR_CLIENT
            ))
            return
        }

        // Create recognizer
        speechRecognizer = SpeechRecognizer.createSpeechRecognizer(context).apply {
            setRecognitionListener(createListener())
        }

        // Build intent for Uzbek language
        val intent = Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH).apply {
            putExtra(
                RecognizerIntent.EXTRA_LANGUAGE_MODEL,
                RecognizerIntent.LANGUAGE_MODEL_FREE_FORM
            )
            // Set Uzbek as primary language
            putExtra(RecognizerIntent.EXTRA_LANGUAGE, "uz-UZ")
            putExtra(RecognizerIntent.EXTRA_LANGUAGE_PREFERENCE, "uz-UZ")
            putExtra(
                RecognizerIntent.EXTRA_ONLY_RETURN_LANGUAGE_PREFERENCE,
                Locale("uz", "UZ")
            )
            // Enable partial results for real-time feedback
            putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true)
            // Max results to return
            putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 3)
            // Prompt text (shown in some system UIs)
            putExtra(RecognizerIntent.EXTRA_PROMPT, "Gapiring... (Masalan: 5 ta bolta sotildi)")
        }

        speechRecognizer?.startListening(intent)
        isListening = true
    }

    /**
     * Stop listening for voice input.
     */
    fun stopListening() {
        if (!isListening) return
        speechRecognizer?.stopListening()
        isListening = false
    }

    /**
     * Release all resources. Must be called when the manager is no longer needed.
     */
    fun destroy() {
        stopListening()
        speechRecognizer?.destroy()
        speechRecognizer = null
    }

    /**
     * Whether the recognizer is currently listening.
     */
    fun isCurrentlyListening(): Boolean = isListening

    // ── Internal ──────────────────────────────────────────────────

    private fun createListener(): RecognitionListener {
        return object : RecognitionListener {

            override fun onReadyForSpeech(params: Bundle?) {
                onResult(SpeechResult.ReadyForSpeech)
            }

            override fun onBeginningOfSpeech() {
                // User has started speaking — no action needed
            }

            override fun onRmsChanged(rmsdB: Float) {
                // Audio level changed — can be used for visual feedback
            }

            override fun onBufferReceived(buffer: ByteArray?) {
                // Raw audio buffer — not needed for our use case
            }

            override fun onEndOfSpeech() {
                isListening = false
            }

            override fun onError(error: Int) {
                isListening = false
                val message = when (error) {
                    SpeechRecognizer.ERROR_AUDIO -> "Audio yozish xatosi"
                    SpeechRecognizer.ERROR_CLIENT -> "Mijoz xatosi"
                    SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS -> "Mikrofon ruxsati berilmagan"
                    SpeechRecognizer.ERROR_NETWORK -> "Tarmoq xatosi (offlayn rejimda ishlaydi)"
                    SpeechRecognizer.ERROR_NETWORK_TIMEOUT -> "Tarmoq vaqti tugadi"
                    SpeechRecognizer.ERROR_NO_MATCH -> "Ovoz tanilmadi. Qaytadan urinib ko'ring."
                    SpeechRecognizer.ERROR_RECOGNIZER_BUSY -> "Tanuvchi band. Biroz kuting."
                    SpeechRecognizer.ERROR_SERVER -> "Server xatosi"
                    SpeechRecognizer.ERROR_SPEECH_TIMEOUT -> "Ovoz eshitilmadi. Qaytadan gapiring."
                    else -> "Noma'lum xato ($error)"
                }
                onResult(SpeechResult.Error(message, error))
            }

            override fun onResults(results: Bundle?) {
                isListening = false
                val matches = results?.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION)
                val confidences = results?.getFloatArray(SpeechRecognizer.CONFIDENCE_SCORES)

                if (!matches.isNullOrEmpty()) {
                    val bestMatch = matches[0]
                    val confidence = confidences?.getOrNull(0) ?: 0f
                    onResult(SpeechResult.Success(bestMatch, confidence))
                } else {
                    onResult(SpeechResult.Error(
                        "Ovoz tanilmadi. Qaytadan urinib ko'ring.",
                        SpeechRecognizer.ERROR_NO_MATCH
                    ))
                }
            }

            override fun onPartialResults(partialResults: Bundle?) {
                val partial = partialResults
                    ?.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION)
                    ?.firstOrNull()
                if (!partial.isNullOrBlank()) {
                    onResult(SpeechResult.Partial(partial))
                }
            }

            override fun onEvent(eventType: Int, params: Bundle?) {
                // Reserved for future use
            }
        }
    }
}
