import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { logger } from "./middleware/logger.js";
import { errorHandler } from "./middleware/errorHandler.js";

// Routes
import authRoutes from "./modules/auth/auth.routes.js";
import testRoutes from "./modules/tests/tests.routes.js";
import monitorRoutes from "./modules/monitors/monitors.routes.js";
import metricsRoutes from "./modules/metrics/metrics.routes.js";
import alertsRoutes from "./modules/alerts/alerts.routes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(logger);

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/tests", testRoutes);
app.use("/api/monitors", monitorRoutes);
app.use("/api/metrics", metricsRoutes);
app.use("/api/alerts", alertsRoutes);

// Error handler
app.use(errorHandler);

export default app;
