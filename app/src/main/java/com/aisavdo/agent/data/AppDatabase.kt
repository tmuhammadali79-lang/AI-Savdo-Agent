package com.aisavdo.agent.data

import android.content.Context
import androidx.room.Database
import androidx.room.Room
import androidx.room.RoomDatabase
import androidx.sqlite.db.SupportSQLiteDatabase
import com.aisavdo.agent.data.dao.ProductDao
import com.aisavdo.agent.data.dao.TransactionDao
import com.aisavdo.agent.data.entity.Product
import com.aisavdo.agent.data.entity.TransactionHistory
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch

/**
 * Main Room Database for AI-Savdo Agent.
 * Contains Product and TransactionHistory tables.
 * Pre-populates with common construction tool data on first creation.
 */
@Database(
    entities = [Product::class, TransactionHistory::class],
    version = 1,
    exportSchema = false
)
abstract class AppDatabase : RoomDatabase() {

    abstract fun productDao(): ProductDao
    abstract fun transactionDao(): TransactionDao

    companion object {
        @Volatile
        private var INSTANCE: AppDatabase? = null
        private const val DATABASE_NAME = "ai_savdo_agent.db"

        /**
         * Get or create the singleton database instance.
         * Thread-safe via double-checked locking.
         */
        fun getInstance(context: Context): AppDatabase {
            return INSTANCE ?: synchronized(this) {
                INSTANCE ?: buildDatabase(context).also { INSTANCE = it }
            }
        }

        private fun buildDatabase(context: Context): AppDatabase {
            return Room.databaseBuilder(
                context.applicationContext,
                AppDatabase::class.java,
                DATABASE_NAME
            )
                .addCallback(PrepopulateCallback())
                .fallbackToDestructiveMigration()
                .build()
        }
    }

    /**
     * Callback to pre-populate the database with common construction tools
     * when the database is first created.
     */
    private class PrepopulateCallback : Callback() {
        override fun onCreate(db: SupportSQLiteDatabase) {
            super.onCreate(db)
            INSTANCE?.let { database ->
                CoroutineScope(Dispatchers.IO).launch {
                    populateDatabase(database.productDao())
                }
            }
        }

        /**
         * Insert default construction tool products.
         * Each product includes Uzbek name, aliases (dialect variations),
         * category, default price in UZS, and ML Kit label ID.
         */
        private suspend fun populateDatabase(productDao: ProductDao) {
            val defaultProducts = listOf(
                // ── Hand Tools ────────────────────────────────────────
                Product(
                    name = "Hammer",
                    nameUz = "bolg'a",
                    aliases = "bolta,bolga,boltcha,molotok",
                    category = "Qo'l asboblari",
                    stockCount = 25,
                    price = 45000.0,
                    imageLabelId = "hammer",
                    lowStockThreshold = 5
                ),
                Product(
                    name = "Pliers",
                    nameUz = "ombir",
                    aliases = "ombur,ploskogubets,kruglogubets,passatij",
                    category = "Qo'l asboblari",
                    stockCount = 30,
                    price = 35000.0,
                    imageLabelId = "pliers",
                    lowStockThreshold = 5
                ),
                Product(
                    name = "Wrench",
                    nameUz = "kalit",
                    aliases = "gayka kalit,kluch,rozhkoviy",
                    category = "Qo'l asboblari",
                    stockCount = 20,
                    price = 55000.0,
                    imageLabelId = "wrench",
                    lowStockThreshold = 5
                ),
                Product(
                    name = "Screwdriver",
                    nameUz = "otvertka",
                    aliases = "burovchi,otvertka,krestovaya",
                    category = "Qo'l asboblari",
                    stockCount = 40,
                    price = 25000.0,
                    imageLabelId = "screwdriver",
                    lowStockThreshold = 8
                ),
                Product(
                    name = "Saw",
                    nameUz = "arra",
                    aliases = "nojovka,pila,hacksaw",
                    category = "Qo'l asboblari",
                    stockCount = 15,
                    price = 75000.0,
                    imageLabelId = "saw",
                    lowStockThreshold = 3
                ),
                Product(
                    name = "Tape Measure",
                    nameUz = "ruletka",
                    aliases = "o'lchagich,metr,santimetr",
                    category = "Qo'l asboblari",
                    stockCount = 35,
                    price = 20000.0,
                    imageLabelId = "tape_measure",
                    lowStockThreshold = 5
                ),

                // ── Power Tools ──────────────────────────────────────
                Product(
                    name = "Drill",
                    nameUz = "drel",
                    aliases = "burg'ulash,drill,shurupovert,perforator",
                    category = "Elektr asboblari",
                    stockCount = 10,
                    price = 350000.0,
                    imageLabelId = "drill",
                    lowStockThreshold = 3
                ),
                Product(
                    name = "Angle Grinder",
                    nameUz = "bolgarka",
                    aliases = "ushm,bolgarka,kesish mashinasi",
                    category = "Elektr asboblari",
                    stockCount = 8,
                    price = 280000.0,
                    imageLabelId = "angle_grinder",
                    lowStockThreshold = 2
                ),

                // ── Fasteners ────────────────────────────────────────
                Product(
                    name = "Nails (1kg box)",
                    nameUz = "mix",
                    aliases = "mixlar,gvozd,gvozdlar",
                    category = "Mahkamlagichlar",
                    stockCount = 100,
                    price = 15000.0,
                    imageLabelId = "nails",
                    lowStockThreshold = 20
                ),
                Product(
                    name = "Screws (1kg box)",
                    nameUz = "vint",
                    aliases = "shurup,vintlar,samorez",
                    category = "Mahkamlagichlar",
                    stockCount = 80,
                    price = 25000.0,
                    imageLabelId = "screws",
                    lowStockThreshold = 15
                ),
                Product(
                    name = "Bolts (1kg box)",
                    nameUz = "bolt",
                    aliases = "boltlar,gayka,bolt-gayka",
                    category = "Mahkamlagichlar",
                    stockCount = 60,
                    price = 30000.0,
                    imageLabelId = "bolts",
                    lowStockThreshold = 10
                ),

                // ── Building Materials ───────────────────────────────
                Product(
                    name = "Cement (50kg bag)",
                    nameUz = "sement",
                    aliases = "tsement,cement",
                    category = "Qurilish materiallari",
                    stockCount = 50,
                    price = 65000.0,
                    imageLabelId = "cement",
                    lowStockThreshold = 10
                ),
                Product(
                    name = "Paint (10L bucket)",
                    nameUz = "bo'yoq",
                    aliases = "kraska,bo'yoq,boyoq",
                    category = "Qurilish materiallari",
                    stockCount = 20,
                    price = 120000.0,
                    imageLabelId = "paint",
                    lowStockThreshold = 5
                )
            )

            productDao.insertAll(defaultProducts)
        }
    }
}
