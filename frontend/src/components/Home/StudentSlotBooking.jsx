import React, { useState, useEffect } from "react";
import axios from "axios";
import { APPOINTMENT_API_END_POINT } from "@/utils/constant";
import { toast } from "sonner";
import { 
  Calendar, 
  Clock, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  ChevronRight, 
  AlertCircle,
  Building,
  UserCheck
} from "lucide-react";
import { Button } from "../ui/button";

const StudentSlotBooking = ({ counsellorId, counsellorName, counsellorCollege, onBookingSuccess }) => {
  const [selectedDate, setSelectedDate] = useState(() => {
    const today = new Date();
    // Default to tomorrow or today
    return today.toISOString().split("T")[0];
  });
  const [slots, setSlots] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [concernTopic, setConcernTopic] = useState("Career Guidance & Admissions");
  const [notes, setNotes] = useState("");
  const [bookingLoading, setBookingLoading] = useState(false);

  // Generate date picker choices for next 7 days
  const upcomingDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    const dateStr = d.toISOString().split("T")[0];
    const dayName = d.toLocaleDateString("en-US", { weekday: "short" });
    const dayNum = d.getDate();
    return { dateStr, dayName, dayNum };
  });

  const fetchSlots = async (targetDate) => {
    if (!counsellorId || !targetDate) return;
    try {
      setLoadingSlots(true);
      setSelectedSlot(null);
      const res = await axios.get(
        `${APPOINTMENT_API_END_POINT}/slots?counsellorId=${counsellorId}&date=${targetDate}`,
        { withCredentials: true }
      );
      if (res.data.success) {
        setSlots(res.data.slots || []);
      }
    } catch (err) {
      console.error("Error fetching slots:", err);
      toast.error("Failed to load time slots for this date.");
    } finally {
      setLoadingSlots(false);
    }
  };

  useEffect(() => {
    if (counsellorId && selectedDate) {
      fetchSlots(selectedDate);
    }
  }, [counsellorId, selectedDate]);

  const handleConfirmBooking = async (e) => {
    e.preventDefault();
    if (!selectedSlot) {
      toast.error("Please select a time slot.");
      return;
    }

    try {
      setBookingLoading(true);
      const res = await axios.post(
        `${APPOINTMENT_API_END_POINT}/book`,
        {
          counsellorId,
          date: selectedDate,
          startTime: selectedSlot.startTime,
          endTime: selectedSlot.endTime,
          durationMinutes: selectedSlot.durationMinutes || 30,
          concernTopic,
          notes,
        },
        { withCredentials: true }
      );

      if (res.data.success) {
        toast.success("Appointment booked successfully!");
        setSelectedSlot(null);
        fetchSlots(selectedDate);
        if (onBookingSuccess) onBookingSuccess(res.data.appointment);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Booking failed. Slot may have been taken.");
      fetchSlots(selectedDate);
    } finally {
      setBookingLoading(false);
    }
  };

  return (
    <div className="space-y-6 font-primary">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Calendar className="w-5 h-5 text-blue-600" />
            <span>Select Consultation Date & Slot</span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            {counsellorName ? `Booking with ${counsellorName}` : "Choose your preferred time slot below"}
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
          <ShieldCheck className="w-3.5 h-3.5" />
          Instant Confirmation
        </span>
      </div>

      {/* 1. Date Selector Pills */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
          Select Date
        </label>
        <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
          {upcomingDays.map((day) => {
            const isSelected = selectedDate === day.dateStr;
            return (
              <button
                key={day.dateStr}
                type="button"
                onClick={() => setSelectedDate(day.dateStr)}
                className={`py-2.5 px-2 rounded-2xl flex flex-col items-center justify-center transition-all cursor-pointer ${
                  isSelected
                    ? "bg-blue-600 text-white shadow-md shadow-blue-500/25 scale-102"
                    : "bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-blue-400"
                }`}
              >
                <span className="text-[10px] uppercase font-bold tracking-wider">{day.dayName}</span>
                <span className="text-base font-black">{day.dayNum}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Time Slots Grid */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
          Available Time Slots for {selectedDate}
        </label>

        {loadingSlots ? (
          <div className="py-8 text-center text-xs text-slate-400 animate-pulse">
            Generating live available slots...
          </div>
        ) : slots.length === 0 ? (
          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 text-center space-y-2">
            <Clock className="w-8 h-8 text-slate-400 mx-auto" />
            <p className="text-xs text-slate-500 font-medium">
              No available slots on this date.
            </p>
            <p className="text-[11px] text-slate-400">
              Please choose another day or check with the counsellor.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
            {slots.map((slot, index) => {
              const isSelected = selectedSlot?.startTime === slot.startTime;
              const isAvailable = slot.isAvailable;
              return (
                <button
                  key={index}
                  type="button"
                  disabled={!isAvailable}
                  onClick={() => setSelectedSlot(slot)}
                  className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all flex items-center justify-between ${
                    isSelected
                      ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                      : isAvailable
                      ? "bg-white dark:bg-slate-800/80 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-blue-500 cursor-pointer"
                      : "bg-slate-100 dark:bg-slate-900 text-slate-400 border-transparent cursor-not-allowed opacity-60 line-through"
                  }`}
                >
                  <span>{slot.startTime}</span>
                  {isSelected && <CheckCircle2 className="w-3.5 h-3.5" />}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* 3. Slot Summary & Booking Confirmation Box */}
      {selectedSlot && (
        <form
          onSubmit={handleConfirmBooking}
          className="p-5 rounded-2xl bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200/80 dark:border-blue-900/60 space-y-4 animate-in fade-in duration-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 block">
                Selected Booking
              </span>
              <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">
                {selectedDate} • {selectedSlot.startTime} to {selectedSlot.endTime}
              </h4>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300">
              {selectedSlot.durationMinutes || 30} mins
            </span>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Discussion Topic
            </label>
            <input
              type="text"
              value={concernTopic}
              onChange={(e) => setConcernTopic(e.target.value)}
              className="w-full h-9 px-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
              placeholder="e.g. Branch comparison, JEE rank advice"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Additional Notes (Optional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={2}
              className="w-full p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs resize-none"
              placeholder="Share specific colleges or concerns you want to discuss..."
            />
          </div>

          <Button
            type="submit"
            disabled={bookingLoading}
            className="w-full h-10 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold text-xs shadow-md shadow-blue-500/25 cursor-pointer"
          >
            {bookingLoading ? "Confirming Session..." : "Confirm & Reserve Slot"}
          </Button>
        </form>
      )}
    </div>
  );
};

export default StudentSlotBooking;
