import { Router } from "express";
import { MetricsController } from "./metrics.controller.js";
import { authMiddleware } from "../../middleware/authMiddleware.js";

const router = Router();

router.use(authMiddleware);

// Fetch metrics + uptime stats for a monitor
router.get("/:id", MetricsController.getByMonitor);

export default router;
