import { CounsellorAvailability } from "../models/counsellorAvailability.model.js";
import { Appointment } from "../models/appointment.model.js";
import { counsellorPerson } from "../models/counsellor.model.js";
import { Student } from "../models/student.model.js";
import { Notification } from "../models/notification.model.js";
import { sendAppointmentEmail } from "../utils/appointmentMail.js";

// Helper: Format minutes into HH:mm
const minutesToTime = (totalMinutes) => {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}`;
};

// Helper: Parse HH:mm into total minutes from midnight
const timeToMinutes = (timeStr) => {
  const [h, m] = timeStr.split(":").map(Number);
  return h * 60 + m;
};

// Helper: Convert 24-hr time to 12-hr format (e.g. "14:30" -> "02:30 PM")
const to12HourFormat = (timeStr) => {
  const [h, m] = timeStr.split(":").map(Number);
  const period = h >= 12 ? "PM" : "AM";
  const adjustedHour = h % 12 === 0 ? 12 : h % 12;
  return `${adjustedHour.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")} ${period}`;
};

// Helper: Get day name from "YYYY-MM-DD"
const getDayNameFromDate = (dateStr) => {
  const [y, m, d] = dateStr.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.toLocaleDateString("en-US", { weekday: "long", timeZone: "UTC" });
};

// -------------------------------------------------------------
// 1. COUNSELLOR AVAILABILITY MANAGEMENT
// -------------------------------------------------------------

// Save or Update Counsellor Weekly Availability & Settings
export const updateCounsellorAvailability = async (req, res) => {
  try {
    const counsellorId = req.id;
    const { weeklySchedule, slotDurationMinutes, bufferMinutes, blockedDates, timeZone } = req.body;

    let availability = await CounsellorAvailability.findOne({ counsellorId });

    if (!availability) {
      availability = new CounsellorAvailability({
        counsellorId,
        weeklySchedule: weeklySchedule || [],
        slotDurationMinutes: slotDurationMinutes || 30,
        bufferMinutes: bufferMinutes || 0,
        blockedDates: blockedDates || [],
        timeZone: timeZone || "Asia/Kolkata",
      });
    } else {
      if (weeklySchedule !== undefined) availability.weeklySchedule = weeklySchedule;
      if (slotDurationMinutes !== undefined) availability.slotDurationMinutes = slotDurationMinutes;
      if (bufferMinutes !== undefined) availability.bufferMinutes = bufferMinutes;
      if (blockedDates !== undefined) availability.blockedDates = blockedDates;
      if (timeZone !== undefined) availability.timeZone = timeZone;
    }

    await availability.save();

    return res.status(200).json({
      success: true,
      message: "Availability schedule updated successfully.",
      availability,
    });
  } catch (error) {
    console.error("Error updating availability:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while saving availability.",
    });
  }
};

// Get Counsellor Availability by Counsellor ID
export const getCounsellorAvailability = async (req, res) => {
  try {
    const { counsellorId } = req.params;
    const availability = await CounsellorAvailability.findOne({ counsellorId });

    if (!availability) {
      // Default fallback availability structure
      return res.status(200).json({
        success: true,
        availability: {
          counsellorId,
          slotDurationMinutes: 30,
          bufferMinutes: 0,
          weeklySchedule: [
            { dayOfWeek: "Monday", startTime: "10:00", endTime: "17:00", isActive: true },
            { dayOfWeek: "Tuesday", startTime: "10:00", endTime: "17:00", isActive: true },
            { dayOfWeek: "Wednesday", startTime: "10:00", endTime: "17:00", isActive: true },
            { dayOfWeek: "Thursday", startTime: "10:00", endTime: "17:00", isActive: true },
            { dayOfWeek: "Friday", startTime: "10:00", endTime: "17:00", isActive: true },
          ],
          blockedDates: [],
          timeZone: "Asia/Kolkata",
        },
      });
    }

    return res.status(200).json({
      success: true,
      availability,
    });
  } catch (error) {
    console.error("Error fetching availability:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to retrieve availability.",
    });
  }
};

// -------------------------------------------------------------
// 2. AUTOMATIC SLOT GENERATION (Source of Truth)
// -------------------------------------------------------------
export const getAvailableSlotsForDate = async (req, res) => {
  try {
    const { counsellorId, date } = req.query; // date in "YYYY-MM-DD"
    if (!counsellorId || !date) {
      return res.status(400).json({
        success: false,
        message: "counsellorId and date are required.",
      });
    }

    // Check if requested date is in the past
    const todayStr = new Date().toISOString().split("T")[0];
    if (date < todayStr) {
      return res.status(200).json({
        success: true,
        date,
        slots: [],
        message: "Cannot book slots in the past.",
      });
    }

    const availability = await CounsellorAvailability.findOne({ counsellorId });
    if (!availability) {
      // Generate default slots Monday-Friday if not explicitly configured yet
      const dayName = getDayNameFromDate(date);
      const isWeekend = dayName === "Saturday" || dayName === "Sunday";
      if (isWeekend) {
        return res.status(200).json({ success: true, date, slots: [] });
      }

      const defaultSchedule = { dayOfWeek: dayName, startTime: "10:00", endTime: "16:00", isActive: true };
      return res.status(200).json({
        success: true,
        date,
        slots: generateSlotsFromTimeRange(date, defaultSchedule.startTime, defaultSchedule.endTime, 30, []),
      });
    }

    // Check if date is in counsellor's blocked dates
    const isBlocked = availability.blockedDates.some((b) => b.date === date);
    if (isBlocked) {
      return res.status(200).json({
        success: true,
        date,
        slots: [],
        message: "Counsellor is unavailable on this date.",
      });
    }

    // Find day of week configuration
    const dayName = getDayNameFromDate(date);
    const dayConfig = availability.weeklySchedule.find((s) => s.dayOfWeek === dayName && s.isActive);

    if (!dayConfig) {
      return res.status(200).json({
        success: true,
        date,
        slots: [],
        message: "No schedule configured for this day.",
      });
    }

    // Fetch existing active bookings for that date
    const bookedAppointments = await Appointment.find({
      counsellorId,
      date,
      status: { $in: ["CONFIRMED", "PENDING"] },
    });

    const bookedStartTimes = bookedAppointments.map((a) => a.startTime);

    const slotDuration = availability.slotDurationMinutes || 30;
    const buffer = availability.bufferMinutes || 0;

    const slots = [];
    let currentMin = timeToMinutes(dayConfig.startTime);
    const endMin = timeToMinutes(dayConfig.endTime);

    const now = new Date();
    const currentHourMin = now.getHours() * 60 + now.getMinutes();

    while (currentMin + slotDuration <= endMin) {
      const slotStartTime = minutesToTime(currentMin);
      const slotEndTime = minutesToTime(currentMin + slotDuration);
      const displayStartTime = to12HourFormat(slotStartTime);
      const displayEndTime = to12HourFormat(slotEndTime);

      // Check if slot is in the past for today's date
      const isPastSlot = date === todayStr && currentMin <= currentHourMin;
      const isBooked = bookedStartTimes.includes(displayStartTime) || bookedStartTimes.includes(slotStartTime);

      slots.push({
        startTime: displayStartTime,
        endTime: displayEndTime,
        durationMinutes: slotDuration,
        isAvailable: !isBooked && !isPastSlot,
        status: isBooked ? "BOOKED" : isPastSlot ? "EXPIRED" : "AVAILABLE",
      });

      currentMin += slotDuration + buffer;
    }

    return res.status(200).json({
      success: true,
      date,
      timeZone: availability.timeZone || "Asia/Kolkata",
      slots,
    });
  } catch (error) {
    console.error("Error generating slots:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error generating slots.",
    });
  }
};

// Helper for default slots
function generateSlotsFromTimeRange(date, startTime, endTime, slotDuration, bookedTimes) {
  const slots = [];
  let currentMin = timeToMinutes(startTime);
  const endMin = timeToMinutes(endTime);

  while (currentMin + slotDuration <= endMin) {
    const slotStart = minutesToTime(currentMin);
    const slotEnd = minutesToTime(currentMin + slotDuration);
    const displayStart = to12HourFormat(slotStart);
    const displayEnd = to12HourFormat(slotEnd);
    const isBooked = bookedTimes.includes(displayStart);

    slots.push({
      startTime: displayStart,
      endTime: displayEnd,
      durationMinutes: slotDuration,
      isAvailable: !isBooked,
      status: isBooked ? "BOOKED" : "AVAILABLE",
    });

    currentMin += slotDuration;
  }
  return slots;
}

// -------------------------------------------------------------
// 3. SECURE APPOINTMENT BOOKING & CONFLICT PREVENTION
// -------------------------------------------------------------
export const bookAppointment = async (req, res) => {
  try {
    const studentId = req.id; // From authenticated session
    const { counsellorId, date, startTime, endTime, durationMinutes, concernTopic, notes } = req.body;

    if (!counsellorId || !date || !startTime || !endTime) {
      return res.status(400).json({
        success: false,
        message: "counsellorId, date, startTime, and endTime are required.",
      });
    }

    // 1. Validation: Prevent booking in the past
    const todayStr = new Date().toISOString().split("T")[0];
    if (date < todayStr) {
      return res.status(400).json({
        success: false,
        message: "Cannot book appointments for past dates.",
      });
    }

    // 2. Validation: Conflict Prevention (Check existing active bookings)
    const existingBooking = await Appointment.findOne({
      counsellorId,
      date,
      startTime,
      status: { $in: ["CONFIRMED", "PENDING"] },
    });

    if (existingBooking) {
      return res.status(409).json({
        success: false,
        message: "This slot has already been reserved by another student. Please select another slot.",
      });
    }

    // 3. Retrieve student and counsellor details
    const student = await Student.findById(studentId);
    const counsellor = await counsellorPerson.findById(counsellorId);

    if (!student || !counsellor) {
      return res.status(404).json({
        success: false,
        message: "Student or Counsellor account not found.",
      });
    }

    // 4. Create appointment record
    const appointment = new Appointment({
      counsellorId,
      studentId,
      date,
      startTime,
      endTime,
      durationMinutes: durationMinutes || 30,
      status: "CONFIRMED",
      concernTopic: concernTopic || "Career Counselling Consultation",
      notes: notes || "",
    });

    await appointment.save();

    // 5. Connect counsellor and student in each other's lists if not already present
    if (!student.counsellorList.some((c) => c.counsellorId?.toString() === counsellorId.toString())) {
      student.counsellorList.push({
        counsellorId,
        name: counsellor.name,
        profileImage: counsellor.profileImage,
        email: counsellor.email,
      });
      await student.save();
    }

    if (!counsellor.studentList.some((s) => s.studentId?.toString() === studentId.toString())) {
      counsellor.studentList.push({
        studentId,
        name: student.name,
        profileImage: student.profileImage,
      });
      await counsellor.save();
    }

    // 6. Create persistent notifications in DB
    await Notification.create([
      {
        recipientId: studentId,
        recipientModel: "Student",
        title: "Appointment Confirmed",
        message: `Your counselling session with ${counsellor.name} on ${date} at ${startTime} has been confirmed.`,
        type: "APPOINTMENT_CONFIRMED",
        data: { appointmentId: appointment._id },
      },
      {
        recipientId: counsellorId,
        recipientModel: "counsellorPerson",
        title: "New Student Appointment",
        message: `${student.name} booked a session with you on ${date} from ${startTime} to ${endTime}.`,
        type: "APPOINTMENT_BOOKED",
        data: { appointmentId: appointment._id },
      },
    ]);

    // 7. Send automated confirmation emails (asynchronously, non-blocking)
    sendAppointmentEmail({
      to: student.email,
      recipientName: student.name,
      subject: `Appointment Confirmed with ${counsellor.name} | ElevateU`,
      title: "Your Counselling Session is Confirmed!",
      message: `Your 1-on-1 mentorship session with ${counsellor.name} (${counsellor.collegeName}) has been successfully scheduled.`,
      appointmentDetails: {
        date,
        startTime,
        endTime,
        durationMinutes: durationMinutes || 30,
        counsellorName: counsellor.name,
        status: "CONFIRMED",
      },
    });

    sendAppointmentEmail({
      to: counsellor.email,
      recipientName: counsellor.name,
      subject: `New Session Booked by ${student.name} | ElevateU`,
      title: "New Student Booking Received",
      message: `${student.name} has reserved a mentorship slot on your calendar.`,
      appointmentDetails: {
        date,
        startTime,
        endTime,
        durationMinutes: durationMinutes || 30,
        studentName: student.name,
        status: "CONFIRMED",
      },
    });

    return res.status(201).json({
      success: true,
      message: "Appointment booked successfully!",
      appointment,
    });
  } catch (error) {
    console.error("Booking appointment error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error booking appointment.",
    });
  }
};

// -------------------------------------------------------------
// 4. RETRIEVE APPOINTMENTS (Counsellor & Student)
// -------------------------------------------------------------

// Counsellor appointments
export const getCounsellorAppointments = async (req, res) => {
  try {
    const counsellorId = req.id;
    const { status, date } = req.query;

    const filter = { counsellorId };
    if (status && status !== "ALL") filter.status = status;
    if (date) filter.date = date;

    const appointments = await Appointment.find(filter)
      .populate("studentId", "name email phoneNumber profileImage gender")
      .sort({ date: 1, startTime: 1 });

    return res.status(200).json({
      success: true,
      appointments,
    });
  } catch (error) {
    console.error("Error fetching counsellor appointments:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to retrieve appointments.",
    });
  }
};

// Student appointments
export const getStudentAppointments = async (req, res) => {
  try {
    const studentId = req.id;
    const { status } = req.query;

    const filter = { studentId };
    if (status && status !== "ALL") filter.status = status;

    const appointments = await Appointment.find(filter)
      .populate("counsellorId", "name email collegeName branch profileImage rating")
      .sort({ date: 1, startTime: 1 });

    return res.status(200).json({
      success: true,
      appointments,
    });
  } catch (error) {
    console.error("Error fetching student appointments:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to retrieve student appointments.",
    });
  }
};

// -------------------------------------------------------------
// 5. APPOINTMENT LIFECYCLE ACTIONS (Status Updates)
// -------------------------------------------------------------
export const updateAppointmentStatus = async (req, res) => {
  try {
    const userId = req.id;
    const { appointmentId } = req.params;
    const { status, cancellationReason, meetingLink } = req.body;

    const appointment = await Appointment.findById(appointmentId)
      .populate("studentId", "name email")
      .populate("counsellorId", "name email collegeName");

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found.",
      });
    }

    // Verify user is either the student or the counsellor
    const isStudent = appointment.studentId._id.toString() === userId.toString();
    const isCounsellor = appointment.counsellorId._id.toString() === userId.toString();

    if (!isStudent && !isCounsellor) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized to modify this appointment.",
      });
    }

    if (status === "CANCELLED") {
      appointment.status = "CANCELLED";
      appointment.cancelledBy = isStudent ? "student" : "counsellor";
      appointment.cancellationReason = cancellationReason || "Cancelled by user";

      await appointment.save();

      // Notify other party
      const notifyTarget = isStudent ? appointment.counsellorId : appointment.studentId;
      const cancellerName = isStudent ? appointment.studentId.name : appointment.counsellorId.name;

      sendAppointmentEmail({
        to: notifyTarget.email,
        recipientName: notifyTarget.name,
        subject: `Appointment Cancelled | ElevateU`,
        title: "Appointment Cancellation Notice",
        message: `Your appointment scheduled for ${appointment.date} at ${appointment.startTime} has been cancelled by ${cancellerName}.`,
        appointmentDetails: {
          date: appointment.date,
          startTime: appointment.startTime,
          endTime: appointment.endTime,
          status: "CANCELLED",
        },
      });

      return res.status(200).json({
        success: true,
        message: "Appointment cancelled successfully.",
        appointment,
      });
    }

    if (status === "COMPLETED" && isCounsellor) {
      appointment.status = "COMPLETED";
      await appointment.save();

      return res.status(200).json({
        success: true,
        message: "Appointment marked as completed.",
        appointment,
      });
    }

    if (status === "CONFIRMED" && isCounsellor) {
      appointment.status = "CONFIRMED";
      if (meetingLink) appointment.meetingLink = meetingLink;
      await appointment.save();

      return res.status(200).json({
        success: true,
        message: "Appointment confirmed.",
        appointment,
      });
    }

    if (status === "REJECTED" && isCounsellor) {
      appointment.status = "REJECTED";
      appointment.cancellationReason = cancellationReason || "Declined by counsellor";
      await appointment.save();

      return res.status(200).json({
        success: true,
        message: "Appointment rejected.",
        appointment,
      });
    }

    // Default status update if permitted
    appointment.status = status;
    if (meetingLink) appointment.meetingLink = meetingLink;
    await appointment.save();

    return res.status(200).json({
      success: true,
      message: `Appointment status updated to ${status}.`,
      appointment,
    });
  } catch (error) {
    console.error("Error updating appointment status:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error updating appointment.",
    });
  }
};
