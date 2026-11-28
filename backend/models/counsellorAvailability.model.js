import mongoose from "mongoose";

const availabilitySlotSchema = new mongoose.Schema({
  dayOfWeek: {
    type: String, // 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'
    required: true,
  },
  startTime: {
    type: String, // "09:00" (HH:mm 24-hr)
    required: true,
  },
  endTime: {
    type: String, // "17:00" (HH:mm 24-hr)
    required: true,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
});

const counsellorAvailabilitySchema = new mongoose.Schema(
  {
    counsellorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "counsellorPerson",
      required: true,
      unique: true,
      index: true,
    },
    slotDurationMinutes: {
      type: Number,
      default: 30, // 30, 45, or 60
    },
    bufferMinutes: {
      type: Number,
      default: 0,
    },
    weeklySchedule: [availabilitySlotSchema],
    blockedDates: [
      {
        date: { type: String }, // "YYYY-MM-DD"
        reason: { type: String, default: "Unavailable" },
      },
    ],
    timeZone: {
      type: String,
      default: "Asia/Kolkata",
    },
  },
  { timestamps: true }
);

export const CounsellorAvailability = mongoose.model(
  "CounsellorAvailability",
  counsellorAvailabilitySchema
);
