import cron from "node-cron";
import { runApiTest } from "./apiRunner.js";
import { MetricsService } from "../modules/metrics/metrics.service.js";
import { AlertsService } from "../modules/alerts/alerts.service.js";
import pool from "../config/db.js";
import { MonitorQueries } from "../modules/monitors/monitors.queries.js";

const activeJobs = new Map();

// Start monitoring a test at intervals
export const scheduleMonitor = (monitorId, testId, intervalSec, thresholdMs) => {
    const task = cron.schedule(`*/${intervalSec} * * * * *`, async () => {
        try {
            // Get test details
            const testResult = await pool.query(
                "SELECT * FROM tests WHERE id = $1",
                [testId]
            );
            const test = testResult.rows[0];
            if (!test) return;

            // Run API request
            const result = await runApiTest(test);

            // Save metrics
            await MetricsService.recordMetric(
                monitorId,
                result.status,
                result.responseTime
            );

            // Trigger alert if threshold breached
            if (result.responseTime > thresholdMs) {
                await AlertsService.createAlert(
                    monitorId,
                    "latency",
                    `High response time: ${result.responseTime}ms`
                );
            }

            if (result.status >= 500) {
                await AlertsService.createAlert(
                    monitorId,
                    "server_error",
                    `Server error: ${result.status}`
                );
            }
        } catch (err) {
            console.error("Monitor job failed:", err.message);
        }
    });

    activeJobs.set(monitorId, task);
    task.start();
};

// Stop monitoring
export const stopMonitor = (monitorId) => {
    const task = activeJobs.get(monitorId);
    if (task) {
        task.stop();
        activeJobs.delete(monitorId);
    }
};
