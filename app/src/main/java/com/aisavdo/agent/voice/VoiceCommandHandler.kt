package com.aisavdo.agent.voice

import com.aisavdo.agent.data.dao.ProductDao
import com.aisavdo.agent.data.dao.TransactionDao
import com.aisavdo.agent.data.entity.TransactionHistory

/**
 * Handles execution of parsed voice commands against the Room database.
 * Takes a VoiceCommand and performs the corresponding stock update + transaction logging.
 *
 * @property productDao DAO for product queries and updates
 * @property transactionDao DAO for recording transactions
 */
class VoiceCommandHandler(
    private val productDao: ProductDao,
    private val transactionDao: TransactionDao
) {

    /**
     * Result of executing a voice command.
     */
    sealed class ExecutionResult {
        /**
         * Command executed successfully.
         * @property message User-friendly Uzbek confirmation message
         * @property newStockCount Updated stock count for the product
         */
        data class Success(
            val message: String,
            val newStockCount: Int
        ) : ExecutionResult()

        /**
         * Command execution failed.
         * @property message User-friendly Uzbek error message
         */
        data class Failure(val message: String) : ExecutionResult()
    }

    /**
     * Execute a parsed voice command.
     *
     * Steps:
     * 1. Look up the product by its Uzbek name in the database
     * 2. Validate stock availability (for sales)
     * 3. Update stock count
     * 4. Record the transaction
     * 5. Return a confirmation or error message in Uzbek
     *
     * @param command The parsed voice command to execute
     * @return ExecutionResult with a confirmation or error
     */
    suspend fun execute(command: VoiceCommand): ExecutionResult {
        // 1. Look up product by Uzbek name
        val product = productDao.getByUzbekName(command.productName)
            ?: return ExecutionResult.Failure(
                "\"${command.productName}\" mahsuloti bazada topilmadi. " +
                "Iltimos, mahsulot nomini tekshiring."
            )

        // 2. Calculate stock delta
        val delta = when (command.action) {
            CommandAction.SUBTRACT -> {
                // Check if enough stock is available
                if (product.stockCount < command.quantity) {
                    return ExecutionResult.Failure(
                        "Yetarli zaxira yo'q! " +
                        "\"${product.nameUz}\" uchun faqat ${product.stockCount} ta mavjud, " +
                        "lekin ${command.quantity} ta so'raldi."
                    )
                }
                -command.quantity
            }
            CommandAction.ADD -> command.quantity
        }

        // 3. Update stock count
        productDao.updateStock(product.id, delta)

        // 4. Record the transaction
        val transactionType = when (command.action) {
            CommandAction.SUBTRACT -> "OUT"
            CommandAction.ADD -> "IN"
        }

        val totalPrice = command.quantity * product.price

        val transaction = TransactionHistory(
            productId = product.id,
            type = transactionType,
            quantity = command.quantity,
            totalPrice = totalPrice,
            source = "VOICE"
        )
        transactionDao.insert(transaction)

        // 5. Calculate new stock count and build confirmation
        val newStockCount = product.stockCount + delta

        val actionText = when (command.action) {
            CommandAction.SUBTRACT -> "sotildi"
            CommandAction.ADD -> "qo'shildi"
        }

        val priceText = formatPrice(totalPrice)

        // Build a rich confirmation message
        val message = buildString {
            append("✅ ${command.quantity} ta ${product.nameUz} $actionText.\n")
            if (command.action == CommandAction.SUBTRACT) {
                append("💰 Jami: $priceText so'm\n")
            }
            append("📦 Qoldiq: $newStockCount ta")

            // Low stock warning
            if (newStockCount <= product.lowStockThreshold) {
                append("\n⚠️ Diqqat! Zaxira kam — faqat $newStockCount ta qoldi!")
            }
        }

        return ExecutionResult.Success(
            message = message,
            newStockCount = newStockCount
        )
    }

    /**
     * Format a price value with thousands separators for Uzbek so'm.
     * Example: 1250000.0 → "1 250 000"
     */
    private fun formatPrice(price: Double): String {
        val whole = price.toLong()
        return whole.toString()
            .reversed()
            .chunked(3)
            .joinToString(" ")
            .reversed()
    }
}
