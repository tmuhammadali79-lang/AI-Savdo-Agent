package com.aisavdo.agent.ui

import android.graphics.Color
import android.os.Bundle
import android.view.View
import androidx.appcompat.app.AppCompatActivity
import androidx.lifecycle.lifecycleScope
import com.aisavdo.agent.AISavdoApp
import com.aisavdo.agent.data.entity.TransactionHistory
import com.aisavdo.agent.databinding.ActivityDashboardBinding
import com.github.mikephil.charting.charts.BarChart
import com.github.mikephil.charting.components.XAxis
import com.github.mikephil.charting.data.BarData
import com.github.mikephil.charting.data.BarDataSet
import com.github.mikephil.charting.data.BarEntry
import com.github.mikephil.charting.formatter.IndexAxisValueFormatter
import com.github.mikephil.charting.formatter.ValueFormatter
import kotlinx.coroutines.launch
import java.text.SimpleDateFormat
import java.util.Calendar
import java.util.Date
import java.util.Locale
import kotlin.random.Random

/**
 * Dashboard activity showing offline reports:
 * - Daily Profit bar chart (last 7 days)
 * - Top Sold Items bar chart
 * - Product inventory list
 *
 * If no transaction data exists, generates sample data for demo purposes.
 */
class DashboardActivity : AppCompatActivity() {

    private lateinit var binding: ActivityDashboardBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityDashboardBinding.inflate(layoutInflater)
        setContentView(binding.root)

        binding.btnBack.setOnClickListener { finish() }

        lifecycleScope.launch {
            ensureSampleData()
            loadDashboardData()
        }
    }

    /**
     * If the database has no transactions, generate realistic sample data
     * for the last 7 days so the dashboard charts are meaningful.
     */
    private suspend fun ensureSampleData() {
        val db = AISavdoApp.getInstance().database
        val txCount = db.transactionDao().getTransactionCount()

        if (txCount > 0) return // Already has data

        // Get all products
        val products = db.productDao().getAllSync()

        if (products.isEmpty()) return

        val calendar = Calendar.getInstance()
        val random = Random(42)

        // Generate transactions for the last 7 days
        for (daysAgo in 0..6) {
            calendar.timeInMillis = System.currentTimeMillis()
            calendar.add(Calendar.DAY_OF_YEAR, -daysAgo)

            // 3-8 sales per day
            val numSales = random.nextInt(3, 9)
            for (i in 0 until numSales) {
                val product = products[random.nextInt(products.size)]
                val qty = random.nextInt(1, 6)

                // Set a random time during the day
                calendar.set(Calendar.HOUR_OF_DAY, random.nextInt(8, 20))
                calendar.set(Calendar.MINUTE, random.nextInt(0, 60))

                val transaction = TransactionHistory(
                    productId = product.id,
                    type = "OUT",
                    quantity = qty,
                    totalPrice = qty * product.price,
                    timestamp = calendar.timeInMillis,
                    source = "MANUAL"
                )
                db.transactionDao().insert(transaction)
            }

            // 1-3 restocks per day
            val numRestocks = random.nextInt(1, 4)
            for (i in 0 until numRestocks) {
                val product = products[random.nextInt(products.size)]
                val qty = random.nextInt(5, 21)

                calendar.set(Calendar.HOUR_OF_DAY, random.nextInt(6, 12))
                calendar.set(Calendar.MINUTE, random.nextInt(0, 60))

                val transaction = TransactionHistory(
                    productId = product.id,
                    type = "IN",
                    quantity = qty,
                    totalPrice = qty * product.price,
                    timestamp = calendar.timeInMillis,
                    source = "MANUAL"
                )
                db.transactionDao().insert(transaction)
            }
        }
    }

    /**
     * Load data for both charts from the local database.
     */
    private suspend fun loadDashboardData() {
        val db = AISavdoApp.getInstance().database

        // Get time range: last 7 days
        val calendar = Calendar.getInstance()
        val endTime = calendar.timeInMillis

        calendar.add(Calendar.DAY_OF_YEAR, -7)
        calendar.set(Calendar.HOUR_OF_DAY, 0)
        calendar.set(Calendar.MINUTE, 0)
        calendar.set(Calendar.SECOND, 0)
        val startTime = calendar.timeInMillis

        // ── Daily Profit Chart ────────────────────────────────
        val dailyProfits = db.transactionDao().getDailyProfitChart(startTime, endTime)
        val todayProfit = db.transactionDao().getDailyProfit(
            getTodayStart(), endTime
        )

        // ── Top Sold Items Chart ──────────────────────────────
        val topSoldItems = db.transactionDao().getTopSoldItems(startTime, endTime, 5)

        // Resolve product names for top sold items
        val topItemsWithNames = topSoldItems.map { item ->
            val product = db.productDao().getById(item.product_id)
            Pair(product?.nameUz ?: "Noma'lum", item.total_qty)
        }

        // ── Transaction count ─────────────────────────────────
        val totalTx = db.transactionDao().getTransactionCount()

        runOnUiThread {
            // Update today's profit text
            binding.tvTodayProfit.text = "${formatPrice(todayProfit)} so'm"

            // Render charts
            setupDailyProfitChart(dailyProfits.map { entry ->
                val date = Date(entry.day_epoch * 86400000)
                Pair(date, entry.daily_total)
            })

            setupTopSoldItemsChart(topItemsWithNames)
        }
    }

    // ── Daily Profit Bar Chart ────────────────────────────────────

    private fun setupDailyProfitChart(data: List<Pair<Date, Double>>) {
        val chart = binding.chartDailyProfit
        val dateFormat = SimpleDateFormat("dd/MM", Locale.getDefault())

        if (data.isEmpty()) {
            chart.setNoDataText("Ma'lumot yo'q")
            chart.setNoDataTextColor(Color.WHITE)
            chart.invalidate()
            return
        }

        val entries = data.mapIndexed { index, (_, profit) ->
            BarEntry(index.toFloat(), profit.toFloat())
        }

        val labels = data.map { (date, _) -> dateFormat.format(date) }

        val dataSet = BarDataSet(entries, "Kunlik daromad (so'm)").apply {
            color = Color.parseColor("#4CAF50")
            valueTextColor = Color.WHITE
            valueTextSize = 10f
            valueFormatter = object : ValueFormatter() {
                override fun getFormattedValue(value: Float): String {
                    return formatPrice(value.toDouble())
                }
            }
        }

        styleChart(chart, dataSet, labels)
    }

    // ── Top Sold Items Bar Chart ──────────────────────────────────

    private fun setupTopSoldItemsChart(data: List<Pair<String, Int>>) {
        val chart = binding.chartTopItems

        if (data.isEmpty()) {
            chart.setNoDataText("Ma'lumot yo'q")
            chart.setNoDataTextColor(Color.WHITE)
            chart.invalidate()
            return
        }

        val entries = data.mapIndexed { index, (_, qty) ->
            BarEntry(index.toFloat(), qty.toFloat())
        }

        val labels = data.map { (name, _) -> name }

        val colors = listOf(
            Color.parseColor("#FF9800"),
            Color.parseColor("#2196F3"),
            Color.parseColor("#9C27B0"),
            Color.parseColor("#F44336"),
            Color.parseColor("#00BCD4")
        )

        val dataSet = BarDataSet(entries, "Ko'p sotilgan mahsulotlar").apply {
            this.colors = colors
            valueTextColor = Color.WHITE
            valueTextSize = 12f
            valueFormatter = object : ValueFormatter() {
                override fun getFormattedValue(value: Float): String {
                    return "${value.toInt()} ta"
                }
            }
        }

        styleChart(chart, dataSet, labels, rotateLabels = true)
    }

    // ── Shared Chart Styling ─────────────────────────────────────

    private fun styleChart(
        chart: BarChart,
        dataSet: BarDataSet,
        labels: List<String>,
        rotateLabels: Boolean = false
    ) {
        chart.apply {
            data = BarData(dataSet).apply {
                barWidth = if (rotateLabels) 0.5f else 0.6f
            }

            description.isEnabled = false
            legend.textColor = Color.WHITE
            setFitBars(true)

            xAxis.apply {
                valueFormatter = IndexAxisValueFormatter(labels)
                position = XAxis.XAxisPosition.BOTTOM
                textColor = Color.WHITE
                granularity = 1f
                setDrawGridLines(false)
                if (rotateLabels) labelRotationAngle = -30f
            }

            axisLeft.apply {
                textColor = Color.WHITE
                setDrawGridLines(true)
                gridColor = Color.parseColor("#33FFFFFF")
                axisMinimum = 0f
                if (rotateLabels) granularity = 1f
            }

            axisRight.isEnabled = false
            setBackgroundColor(Color.TRANSPARENT)
            setTouchEnabled(true)
            setPinchZoom(false)
            animateY(800)
            invalidate()
        }
    }

    // ── Utility ───────────────────────────────────────────────────

    private fun getTodayStart(): Long {
        val cal = Calendar.getInstance().apply {
            set(Calendar.HOUR_OF_DAY, 0)
            set(Calendar.MINUTE, 0)
            set(Calendar.SECOND, 0)
            set(Calendar.MILLISECOND, 0)
        }
        return cal.timeInMillis
    }

    private fun formatPrice(price: Double): String {
        return price.toLong().toString()
            .reversed()
            .chunked(3)
            .joinToString(" ")
            .reversed()
    }
}
