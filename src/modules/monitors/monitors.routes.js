import { Router } from "express";
import { MonitorsController } from "./monitors.controller.js";
import { authMiddleware } from "../../middleware/authMiddleware.js";

const router = Router();

router.use(authMiddleware);

router.post("/create", MonitorsController.create);
router.get("/", MonitorsController.getAll);
router.get("/:id/status", MonitorsController.getStatus);
router.delete("/:id", MonitorsController.remove);

export default router;
