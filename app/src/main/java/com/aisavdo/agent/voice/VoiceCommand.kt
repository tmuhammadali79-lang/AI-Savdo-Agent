package com.aisavdo.agent.voice

/**
 * Represents the action to perform on inventory.
 */
enum class CommandAction {
    /** Subtract from stock (sale). */
    SUBTRACT,
    /** Add to stock (restock). */
    ADD
}

/**
 * Represents a parsed voice command.
 *
 * @property productName The canonical Uzbek product name extracted from the command
 * @property quantity The quantity to add or subtract
 * @property action Whether to ADD (restock) or SUBTRACT (sale)
 * @property rawInput The original unprocessed voice input string
 */
data class VoiceCommand(
    val productName: String,
    val quantity: Int,
    val action: CommandAction,
    val rawInput: String = ""
)

/**
 * Sealed class representing the result of parsing a voice command.
 */
sealed class VoiceCommandResult {
    /**
     * Successfully parsed command.
     */
    data class Success(val command: VoiceCommand) : VoiceCommandResult()

    /**
     * Failed to parse the command.
     * @property reason Human-readable Uzbek error message
     * @property rawInput The original unparsed input
     */
    data class Error(val reason: String, val rawInput: String) : VoiceCommandResult()
}
