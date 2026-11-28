import express from "express";
import isAuthenticated from "../middleware/isAuthenticated.js";
import {
  updateCounsellorAvailability,
  getCounsellorAvailability,
  getAvailableSlotsForDate,
  bookAppointment,
  getCounsellorAppointments,
  getStudentAppointments,
  updateAppointmentStatus,
} from "../controllers/appointment.controller.js";

const router = express.Router();

// Availability endpoints
router.route("/availability/update").post(isAuthenticated, updateCounsellorAvailability);
router.route("/availability/:counsellorId").get(getCounsellorAvailability);
router.route("/slots").get(getAvailableSlotsForDate);

// Booking endpoints
router.route("/book").post(isAuthenticated, bookAppointment);

// Appointment retrieval endpoints
router.route("/counsellor-appointments").get(isAuthenticated, getCounsellorAppointments);
router.route("/student-appointments").get(isAuthenticated, getStudentAppointments);

// Appointment action endpoint (cancel, complete, confirm, reject)
router.route("/:appointmentId/status").put(isAuthenticated, updateAppointmentStatus);

export default router;
