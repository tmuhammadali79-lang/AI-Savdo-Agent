package com.aisavdo.agent

import android.app.Application
import com.aisavdo.agent.data.AppDatabase

/**
 * Application class for AI-Savdo Agent.
 * Initializes the Room database eagerly on app start.
 */
class AISavdoApp : Application() {

    /** Lazily initialized database instance, accessible app-wide. */
    val database: AppDatabase by lazy {
        AppDatabase.getInstance(this)
    }

    override fun onCreate() {
        super.onCreate()
        instance = this
    }

    companion object {
        @Volatile
        private var instance: AISavdoApp? = null

        /**
         * Get the Application instance.
         * Useful for accessing the database from anywhere.
         */
        fun getInstance(): AISavdoApp {
            return instance ?: throw IllegalStateException(
                "AISavdoApp is not initialized. Ensure it is set as the application class in AndroidManifest.xml."
            )
        }
    }
}
