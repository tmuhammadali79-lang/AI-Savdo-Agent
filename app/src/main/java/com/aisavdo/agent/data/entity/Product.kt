package com.aisavdo.agent.data.entity

import androidx.room.ColumnInfo
import androidx.room.Entity
import androidx.room.PrimaryKey

/**
 * Product entity representing a construction tool/item in inventory.
 *
 * @property id Auto-generated primary key
 * @property name Canonical product name (English)
 * @property nameUz Product name in Uzbek (used for voice command matching)
 * @property aliases Comma-separated Uzbek aliases/dialect variations (e.g., "bolta,bolga,boltcha")
 * @property category Product category (e.g., "Hand Tools", "Power Tools", "Fasteners")
 * @property stockCount Current quantity in stock
 * @property price Price per unit in UZS (Uzbek so'm)
 * @property imageLabelId ML Kit label ID or custom TFLite label string for camera detection
 * @property lowStockThreshold Threshold below which the item is considered "low stock"
 */
@Entity(tableName = "products")
data class Product(
    @PrimaryKey(autoGenerate = true)
    val id: Long = 0,

    @ColumnInfo(name = "name")
    val name: String,

    @ColumnInfo(name = "name_uz")
    val nameUz: String,

    @ColumnInfo(name = "aliases")
    val aliases: String = "",

    @ColumnInfo(name = "category")
    val category: String,

    @ColumnInfo(name = "stock_count")
    val stockCount: Int = 0,

    @ColumnInfo(name = "price")
    val price: Double = 0.0,

    @ColumnInfo(name = "image_label_id")
    val imageLabelId: String = "",

    @ColumnInfo(name = "low_stock_threshold")
    val lowStockThreshold: Int = 5
)
