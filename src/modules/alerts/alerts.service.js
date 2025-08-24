import pool from "../../config/db.js";
import { AlertsQueries } from "./alerts.queries.js";

export const AlertsService = {
    createAlert: async (monitorId, type, message) => {
        const result = await pool.query(AlertsQueries.createAlert, [
            monitorId,
            type,
            message,
        ]);
        return result.rows[0];
    },

    getAlerts: async (userId) => {
        const result = await pool.query(AlertsQueries.getAlertsByUser, [userId]);
        return result.rows;
    },

    configureAlert: async (thresholdMs, monitorId) => {
        const result = await pool.query(AlertsQueries.configureThreshold, [
            thresholdMs,
            monitorId,
        ]);
        return result.rows[0];
    },
};
