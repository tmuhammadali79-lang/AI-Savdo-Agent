package com.aisavdo.agent.data.dao

import androidx.room.Dao
import androidx.room.Delete
import androidx.room.Insert
import androidx.room.OnConflictStrategy
import androidx.room.Query
import androidx.room.Update
import com.aisavdo.agent.data.entity.Product
import kotlinx.coroutines.flow.Flow

/**
 * Data Access Object for the Product entity.
 * Provides all CRUD operations and inventory queries.
 */
@Dao
interface ProductDao {

    // ── Insert / Update / Delete ───────────────────────────────────

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insert(product: Product): Long

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertAll(products: List<Product>)

    @Update
    suspend fun update(product: Product)

    @Delete
    suspend fun delete(product: Product)

    // ── Queries ────────────────────────────────────────────────────

    /** Get all products as a live-updating Flow. */
    @Query("SELECT * FROM products ORDER BY name ASC")
    fun getAll(): Flow<List<Product>>

    /** Get all products synchronously (for one-shot queries). */
    @Query("SELECT * FROM products ORDER BY name ASC")
    suspend fun getAllSync(): List<Product>

    /** Get a single product by its ID. */
    @Query("SELECT * FROM products WHERE id = :productId LIMIT 1")
    suspend fun getById(productId: Long): Product?

    /**
     * Search for a product by its Uzbek name or aliases.
     * Uses LIKE to support partial matching and dialect variations.
     */
    @Query("""
        SELECT * FROM products 
        WHERE LOWER(name_uz) = LOWER(:nameUz)
           OR LOWER(aliases) LIKE '%' || LOWER(:nameUz) || '%'
        LIMIT 1
    """)
    suspend fun getByUzbekName(nameUz: String): Product?

    /** Find a product by its ML Kit / TFLite label ID. */
    @Query("SELECT * FROM products WHERE image_label_id = :labelId LIMIT 1")
    suspend fun getByImageLabel(labelId: String): Product?

    /** Get all products with stock below their low-stock threshold. */
    @Query("SELECT * FROM products WHERE stock_count <= low_stock_threshold ORDER BY stock_count ASC")
    fun getLowStockProducts(): Flow<List<Product>>

    /** Update stock count for a product (positive delta = add, negative = subtract). */
    @Query("UPDATE products SET stock_count = stock_count + :delta WHERE id = :productId")
    suspend fun updateStock(productId: Long, delta: Int)

    /** Get products by category. */
    @Query("SELECT * FROM products WHERE category = :category ORDER BY name ASC")
    fun getByCategory(category: String): Flow<List<Product>>

    /** Get total number of products. */
    @Query("SELECT COUNT(*) FROM products")
    suspend fun getProductCount(): Int
}
