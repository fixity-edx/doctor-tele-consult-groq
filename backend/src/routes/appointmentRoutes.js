import { Router } from "express";
import { protect, requireRole } from "../middleware/authMiddleware.js";
import { validate } from "../middleware/validate.js";
import { createRules } from "../validators/appointmentValidators.js";
import { listAppointments, createAppointment, approveAppointment, cancelAppointment } from "../controllers/appointmentController.js";

const router = Router();

router.get("/", protect, listAppointments);
router.post("/", protect, requireRole("user","admin","doctor"), createRules, validate, createAppointment);
router.patch("/:id/approve", protect, requireRole("doctor","admin"), approveAppointment);
router.patch("/:id/cancel", protect, requireRole("doctor","admin"), cancelAppointment);

export default router;
