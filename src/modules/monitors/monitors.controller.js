import { MonitorsService } from "./monitors.service.js";

export const MonitorsController = {
    create: async (req, res, next) => {
        try {
            const { test_id, interval_sec, threshold_ms } = req.body;
            const monitor = await MonitorsService.createMonitor(
                test_id,
                interval_sec || 60,
                threshold_ms || 500
            );
            res.status(201).json({ success: true, monitor });
        } catch (err) {
            next(err);
        }
    },

    getAll: async (req, res, next) => {
        try {
            const monitors = await MonitorsService.getAllMonitors(req.user.id);
            res.status(200).json({ success: true, monitors });
        } catch (err) {
            next(err);
        }
    },

    getStatus: async (req, res, next) => {
        try {
            const monitor = await MonitorsService.getMonitorStatus(
                req.params.id,
                req.user.id
            );
            if (!monitor) return res.status(404).json({ success: false, message: "Monitor not found" });
            res.status(200).json({ success: true, monitor });
        } catch (err) {
            next(err);
        }
    },

    remove: async (req, res, next) => {
        try {
            const monitor = await MonitorsService.deleteMonitor(req.params.id);
            if (!monitor) return res.status(404).json({ success: false, message: "Monitor not found" });
            res.status(200).json({ success: true, message: "Monitor stopped" });
        } catch (err) {
            next(err);
        }
    },
};
