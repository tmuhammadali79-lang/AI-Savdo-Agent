package com.aisavdo.agent.data.dao

import androidx.room.Dao
import androidx.room.Insert
import androidx.room.Query
import com.aisavdo.agent.data.entity.TransactionHistory
import kotlinx.coroutines.flow.Flow

/**
 * Data Access Object for the TransactionHistory entity.
 * Provides queries for transaction recording and reporting.
 */
@Dao
interface TransactionDao {

    // ── Insert ─────────────────────────────────────────────────────

    @Insert
    suspend fun insert(transaction: TransactionHistory): Long

    // ── History Queries ────────────────────────────────────────────

    /** Get all transactions ordered by most recent first. */
    @Query("SELECT * FROM transaction_history ORDER BY timestamp DESC")
    fun getAll(): Flow<List<TransactionHistory>>

    /** Get transactions for a specific product. */
    @Query("SELECT * FROM transaction_history WHERE product_id = :productId ORDER BY timestamp DESC")
    fun getByProduct(productId: Long): Flow<List<TransactionHistory>>

    /**
     * Get all transactions within a time range.
     * Useful for daily/weekly reports.
     */
    @Query("""
        SELECT * FROM transaction_history 
        WHERE timestamp BETWEEN :startTime AND :endTime 
        ORDER BY timestamp DESC
    """)
    suspend fun getTransactionsInRange(startTime: Long, endTime: Long): List<TransactionHistory>

    // ── Reporting Queries ──────────────────────────────────────────

    /**
     * Calculate daily profit (sum of total_price for OUT transactions) within a time range.
     */
    @Query("""
        SELECT COALESCE(SUM(total_price), 0.0) 
        FROM transaction_history 
        WHERE type = 'OUT' 
          AND timestamp BETWEEN :startTime AND :endTime
    """)
    suspend fun getDailyProfit(startTime: Long, endTime: Long): Double

    /**
     * Get top sold items by total quantity sold within a time range.
     * Returns pairs of (product_id, total_quantity).
     */
    @Query("""
        SELECT product_id, SUM(quantity) as total_qty 
        FROM transaction_history 
        WHERE type = 'OUT' 
          AND timestamp BETWEEN :startTime AND :endTime 
        GROUP BY product_id 
        ORDER BY total_qty DESC 
        LIMIT :limit
    """)
    suspend fun getTopSoldItems(startTime: Long, endTime: Long, limit: Int = 10): List<TopSoldItem>

    /**
     * Get profit for each day in a range (for bar chart).
     * Groups by date (day) and aggregates the total_price.
     */
    @Query("""
        SELECT (timestamp / 86400000) as day_epoch, 
               SUM(total_price) as daily_total
        FROM transaction_history 
        WHERE type = 'OUT' 
          AND timestamp BETWEEN :startTime AND :endTime 
        GROUP BY day_epoch 
        ORDER BY day_epoch ASC
    """)
    suspend fun getDailyProfitChart(startTime: Long, endTime: Long): List<DailyProfitEntry>

    /** Get total number of transactions. */
    @Query("SELECT COUNT(*) FROM transaction_history")
    suspend fun getTransactionCount(): Int
}

/**
 * Data class for the top-sold-items report query result.
 */
data class TopSoldItem(
    val product_id: Long,
    val total_qty: Int
)

/**
 * Data class for the daily profit chart query result.
 */
data class DailyProfitEntry(
    val day_epoch: Long,
    val daily_total: Double
)
