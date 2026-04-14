package com.aisavdo.agent.voice

/**
 * Uzbek Voice Command Parser
 *
 * Parses Uzbek voice commands for inventory management using Regex and keyword spotting.
 *
 * Supported patterns:
 *   Sale:    "{quantity} ta {product} sotildi"    → SUBTRACT
 *   Restock: "{quantity} ta {product} keldi"      → ADD
 *   Sale:    "{product} {quantity} ta sotildi"     → SUBTRACT  (alternate word order)
 *   Restock: "{product} {quantity} ta keldi"       → ADD       (alternate word order)
 *
 * Quantity can be a digit ("5") or Uzbek number word ("besh").
 *
 * Examples:
 *   "5 ta bolta sotildi"    → SUBTRACT 5 × bolg'a (Hammer)
 *   "10 ta kalit keldi"     → SUBTRACT 10 × kalit (Wrench)
 *   "ikki ta drel sotildi"  → SUBTRACT 2 × drel (Drill)
 *   "mix 20 ta keldi"       → ADD 20 × mix (Nails)
 */
class UzbekVoiceCommandParser {

    companion object {
        // ── Uzbek number words → digit mapping ────────────────────────
        private val UZBEK_NUMBERS = mapOf(
            "bir" to 1, "bitta" to 1,
            "ikki" to 2, "ikkita" to 2,
            "uch" to 3, "uchta" to 3,
            "to'rt" to 4, "tort" to 4, "to'rtta" to 4,
            "besh" to 5, "beshta" to 5,
            "olti" to 6, "oltita" to 6,
            "yetti" to 7, "yettita" to 7,
            "sakkiz" to 8, "sakkizta" to 8,
            "to'qqiz" to 9, "toqqiz" to 9, "to'qqizta" to 9,
            "o'n" to 10, "on" to 10, "o'nta" to 10,
            "yigirma" to 20, "o'ttiz" to 30, "ottiz" to 30,
            "qirq" to 40, "ellik" to 50,
            "oltmish" to 60, "yetmish" to 70,
            "sakson" to 80, "to'qson" to 90, "toqson" to 90,
            "yuz" to 100
        )

        // ── Action keywords ───────────────────────────────────────────
        /** Keywords indicating a SALE (subtract from stock). */
        private val SALE_KEYWORDS = listOf(
            "sotildi", "sotdim", "sotdik", "sotib", "berildi",
            "chiqdi", "chiqarildi", "ketdi", "olib ketdi"
        )

        /** Keywords indicating a RESTOCK (add to stock). */
        private val RESTOCK_KEYWORDS = listOf(
            "keldi", "keltirildi", "keltirdim", "keltirdik",
            "qo'shildi", "qoshildi", "tushdi", "olindi", "kiritildi"
        )

        // ── Known product name aliases → canonical Uzbek name ─────────
        // This maps dialect variations and common misspellings
        // to the canonical name stored in the database (nameUz field).
        private val PRODUCT_ALIASES = mapOf(
            // Hammer
            "bolta" to "bolg'a", "bolga" to "bolg'a", "boltcha" to "bolg'a",
            "bolg'a" to "bolg'a", "molotok" to "bolg'a",
            // Pliers
            "ombir" to "ombir", "ombur" to "ombir",
            "passatij" to "ombir", "ploskogubets" to "ombir",
            // Wrench
            "kalit" to "kalit", "kluch" to "kalit",
            "gayka kalit" to "kalit", "rozhkoviy" to "kalit",
            // Screwdriver
            "otvertka" to "otvertka", "burovchi" to "otvertka",
            "krestovaya" to "otvertka",
            // Saw
            "arra" to "arra", "nojovka" to "arra", "pila" to "arra",
            // Tape measure
            "ruletka" to "ruletka", "o'lchagich" to "ruletka",
            "metr" to "ruletka",
            // Drill
            "drel" to "drel", "burg'ulash" to "drel",
            "shurupovert" to "drel", "perforator" to "drel",
            // Angle Grinder
            "bolgarka" to "bolgarka", "ushm" to "bolgarka",
            "kesish mashinasi" to "bolgarka",
            // Nails
            "mix" to "mix", "gvozd" to "mix", "mixlar" to "mix",
            // Screws
            "vint" to "vint", "shurup" to "vint", "samorez" to "vint",
            // Bolts
            "bolt" to "bolt", "boltlar" to "bolt",
            // Cement
            "sement" to "sement", "tsement" to "sement", "cement" to "sement",
            // Paint
            "bo'yoq" to "bo'yoq", "boyoq" to "bo'yoq",
            "kraska" to "bo'yoq"
        )

        // ── Regex Patterns ────────────────────────────────────────────

        // Pattern 1: "{number} ta {product} {action}"
        // Example: "5 ta bolta sotildi", "ikki ta kalit keldi"
        private val PATTERN_QTY_FIRST = Regex(
            """(\d+|[a-zA-Zа-яА-ЯёЁ'`']+)\s+ta\s+(.+?)\s+(${
                (SALE_KEYWORDS + RESTOCK_KEYWORDS).joinToString("|")
            })""",
            RegexOption.IGNORE_CASE
        )

        // Pattern 2: "{product} {number} ta {action}"
        // Example: "bolta 5 ta sotildi"
        private val PATTERN_PRODUCT_FIRST = Regex(
            """(.+?)\s+(\d+|[a-zA-Zа-яА-ЯёЁ'`']+)\s+ta\s+(${
                (SALE_KEYWORDS + RESTOCK_KEYWORDS).joinToString("|")
            })""",
            RegexOption.IGNORE_CASE
        )

        // Pattern 3: Simple "{number} {product} {action}" (without "ta")
        // Example: "5 bolta sotildi"
        private val PATTERN_NO_TA = Regex(
            """(\d+)\s+(.+?)\s+(${
                (SALE_KEYWORDS + RESTOCK_KEYWORDS).joinToString("|")
            })""",
            RegexOption.IGNORE_CASE
        )
    }

    /**
     * Parse a raw Uzbek voice input string into a VoiceCommand.
     *
     * @param input The raw string from speech recognition
     * @return VoiceCommandResult.Success with the parsed command, or VoiceCommandResult.Error
     */
    fun parse(input: String): VoiceCommandResult {
        val cleaned = input.trim().lowercase()

        if (cleaned.isBlank()) {
            return VoiceCommandResult.Error(
                reason = "Bo'sh buyruq. Iltimos, qaytadan ayting.",
                rawInput = input
            )
        }

        // Try each pattern in priority order
        return tryParsePattern1(cleaned, input)
            ?: tryParsePattern2(cleaned, input)
            ?: tryParsePattern3(cleaned, input)
            ?: VoiceCommandResult.Error(
                reason = "Buyruq tushunilmadi: \"$input\". " +
                        "Namuna: \"5 ta bolta sotildi\" yoki \"10 ta kalit keldi\"",
                rawInput = input
            )
    }

    // ── Pattern matching helpers ───────────────────────────────────

    private fun tryParsePattern1(cleaned: String, rawInput: String): VoiceCommandResult? {
        val match = PATTERN_QTY_FIRST.find(cleaned) ?: return null
        val (qtyStr, productStr, actionStr) = match.destructured
        return buildCommand(qtyStr, productStr, actionStr, rawInput)
    }

    private fun tryParsePattern2(cleaned: String, rawInput: String): VoiceCommandResult? {
        val match = PATTERN_PRODUCT_FIRST.find(cleaned) ?: return null
        val (productStr, qtyStr, actionStr) = match.destructured
        return buildCommand(qtyStr, productStr, actionStr, rawInput)
    }

    private fun tryParsePattern3(cleaned: String, rawInput: String): VoiceCommandResult? {
        val match = PATTERN_NO_TA.find(cleaned) ?: return null
        val (qtyStr, productStr, actionStr) = match.destructured
        return buildCommand(qtyStr, productStr, actionStr, rawInput)
    }

    /**
     * Build a VoiceCommand from extracted components.
     */
    private fun buildCommand(
        qtyStr: String,
        productStr: String,
        actionStr: String,
        rawInput: String
    ): VoiceCommandResult {
        // Parse quantity
        val quantity = parseQuantity(qtyStr)
            ?: return VoiceCommandResult.Error(
                reason = "Miqdor tushunilmadi: \"$qtyStr\". Raqam yoki so'z kiriting (masalan: 5, besh).",
                rawInput = rawInput
            )

        if (quantity <= 0) {
            return VoiceCommandResult.Error(
                reason = "Miqdor noldan katta bo'lishi kerak.",
                rawInput = rawInput
            )
        }

        // Resolve product name
        val productName = resolveProductName(productStr.trim())
            ?: return VoiceCommandResult.Error(
                reason = "Mahsulot topilmadi: \"$productStr\". Ma'lum mahsulotlardan birini ayting.",
                rawInput = rawInput
            )

        // Determine action
        val action = resolveAction(actionStr.trim())
            ?: return VoiceCommandResult.Error(
                reason = "Amal tushunilmadi: \"$actionStr\". \"sotildi\" yoki \"keldi\" deb ayting.",
                rawInput = rawInput
            )

        return VoiceCommandResult.Success(
            VoiceCommand(
                productName = productName,
                quantity = quantity,
                action = action,
                rawInput = rawInput
            )
        )
    }

    // ── Utility functions ─────────────────────────────────────────

    /**
     * Parse a quantity string — either a digit or Uzbek number word.
     */
    private fun parseQuantity(qtyStr: String): Int? {
        // Try parsing as digit first
        qtyStr.toIntOrNull()?.let { return it }

        // Try Uzbek number words
        return UZBEK_NUMBERS[qtyStr.lowercase()]
    }

    /**
     * Resolve a product string to its canonical Uzbek name via the alias map.
     * Falls back to the raw string if it looks like a valid product name.
     */
    private fun resolveProductName(productStr: String): String? {
        val lower = productStr.lowercase().trim()

        // Direct alias lookup
        PRODUCT_ALIASES[lower]?.let { return it }

        // Check if any alias is a substring match (handles multi-word aliases)
        for ((alias, canonical) in PRODUCT_ALIASES) {
            if (lower.contains(alias) || alias.contains(lower)) {
                return canonical
            }
        }

        // If no alias found, return null (unknown product)
        return null
    }

    /**
     * Determine the action from an action keyword.
     */
    private fun resolveAction(actionStr: String): CommandAction? {
        val lower = actionStr.lowercase()
        return when {
            SALE_KEYWORDS.any { lower.contains(it) } -> CommandAction.SUBTRACT
            RESTOCK_KEYWORDS.any { lower.contains(it) } -> CommandAction.ADD
            else -> null
        }
    }
}
