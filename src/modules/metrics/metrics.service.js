import pool from "../../config/db.js";
import { MetricsQueries } from "./metrics.queries.js";

export const MetricsService = {
    recordMetric: async (monitorId, statusCode, responseTime) => {
        const result = await pool.query(MetricsQueries.createMetric, [
            monitorId,
            statusCode,
            responseTime,
        ]);
        return result.rows[0];
    },

    getMetrics: async (monitorId) => {
        const result = await pool.query(MetricsQueries.getMetricsByMonitor, [
            monitorId,
        ]);
        return result.rows;
    },

    getStats: async (monitorId) => {
        const result = await pool.query(MetricsQueries.getUptimeStats, [monitorId]);
        return result.rows[0];
    },
};
