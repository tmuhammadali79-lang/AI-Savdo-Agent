package com.aisavdo.agent.data.entity

import androidx.room.ColumnInfo
import androidx.room.Entity
import androidx.room.ForeignKey
import androidx.room.Index
import androidx.room.PrimaryKey

/**
 * Transaction history entity recording every stock IN/OUT operation.
 *
 * @property id Auto-generated primary key
 * @property productId Foreign key referencing the Product
 * @property type Transaction type: "IN" (restock) or "OUT" (sale)
 * @property quantity Number of items added or removed
 * @property totalPrice Calculated total (quantity × unit price at time of transaction)
 * @property timestamp Unix timestamp in milliseconds (auto-set on creation)
 * @property source How the transaction was created: "VOICE", "MANUAL", or "SCAN"
 */
@Entity(
    tableName = "transaction_history",
    foreignKeys = [
        ForeignKey(
            entity = Product::class,
            parentColumns = ["id"],
            childColumns = ["product_id"],
            onDelete = ForeignKey.CASCADE
        )
    ],
    indices = [Index(value = ["product_id"])]
)
data class TransactionHistory(
    @PrimaryKey(autoGenerate = true)
    val id: Long = 0,

    @ColumnInfo(name = "product_id")
    val productId: Long,

    @ColumnInfo(name = "type")
    val type: String, // "IN" or "OUT"

    @ColumnInfo(name = "quantity")
    val quantity: Int,

    @ColumnInfo(name = "total_price")
    val totalPrice: Double = 0.0,

    @ColumnInfo(name = "timestamp")
    val timestamp: Long = System.currentTimeMillis(),

    @ColumnInfo(name = "source")
    val source: String = "MANUAL" // "VOICE", "MANUAL", "SCAN"
)
