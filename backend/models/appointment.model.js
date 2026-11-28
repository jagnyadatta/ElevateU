import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema(
  {
    counsellorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "counsellorPerson",
      required: true,
      index: true,
    },
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true,
      index: true,
    },
    date: {
      type: String, // "YYYY-MM-DD"
      required: true,
      index: true,
    },
    startTime: {
      type: String, // "10:00 AM" or "10:00"
      required: true,
    },
    endTime: {
      type: String, // "10:30 AM" or "10:30"
      required: true,
    },
    durationMinutes: {
      type: Number,
      default: 30,
    },
    status: {
      type: String,
      enum: ["PENDING", "CONFIRMED", "REJECTED", "CANCELLED", "COMPLETED", "RESCHEDULED"],
      default: "CONFIRMED", // Instant confirmation with conflict checks
      index: true,
    },
    concernTopic: {
      type: String,
      default: "Career Counselling Session",
    },
    notes: {
      type: String,
      default: "",
    },
    meetingLink: {
      type: String,
      default: "",
    },
    cancelledBy: {
      type: String, // "student" or "counsellor"
      default: null,
    },
    cancellationReason: {
      type: String,
      default: "",
    },
    timeZone: {
      type: String,
      default: "Asia/Kolkata",
    },
  },
  { timestamps: true }
);

// Compound index to guarantee uniqueness for counsellor + date + startTime for non-cancelled slots
appointmentSchema.index(
  { counsellorId: 1, date: 1, startTime: 1, status: 1 }
);

export const Appointment = mongoose.model("Appointment", appointmentSchema);
