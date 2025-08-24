import pool from "../../config/db.js";
import { MonitorQueries } from "./monitors.queries.js";
import { runApiTest } from "../../utils/apiRunner.js";
import { scheduleMonitor, stopMonitor } from "../../utils/monitorScheduler.js";

export const MonitorsService = {
    createMonitor: async (testId, intervalSec, thresholdMs) => {
        const result = await pool.query(MonitorQueries.createMonitor, [
            testId,
            intervalSec,
            thresholdMs,
            "active",
        ]);
        const monitor = result.rows[0];

        // Start monitoring (cron job)
        scheduleMonitor(monitor.id, testId, intervalSec, thresholdMs);

        return monitor;
    },

    getAllMonitors: async (userId) => {
        const result = await pool.query(MonitorQueries.getMonitorsByUser, [userId]);
        return result.rows;
    },

    getMonitorStatus: async (id, userId) => {
        const result = await pool.query(MonitorQueries.getMonitorById, [id, userId]);
        return result.rows[0];
    },

    deleteMonitor: async (id) => {
        await stopMonitor(id);
        const result = await pool.query(MonitorQueries.deleteMonitor, [id]);
        return result.rows[0];
    },

    updateStatus: async (id, status) => {
        const result = await pool.query(MonitorQueries.updateMonitorStatus, [status, id]);
        return result.rows[0];
    },
};
