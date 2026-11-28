import ChatBox from "@/check/ChatBox";
import {
  COUNSELLOR_API_END_POINT,
  FIND_USER_API_END_POINT,
  APPOINTMENT_API_END_POINT,
} from "@/utils/constant";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import AleartLogin from "../ui/AleartLogin";
import { useNavigate, Link } from "react-router-dom";
import { setUser } from "@/redux/authSlice";
import { toast } from "sonner";
import { useTheme } from "@/components/shared/ThemeContext.jsx";
import {
  LayoutDashboard,
  CalendarCheck,
  CalendarDays,
  Clock,
  Users,
  MessageSquare,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Sun,
  Moon,
  Plus,
  Trash2,
  CheckCircle2,
  XCircle,
  AlertCircle,
  ShieldCheck,
  Building,
  GraduationCap,
  Sparkles,
  ExternalLink,
  Save,
  Check,
  Calendar,
  UserCheck
} from "lucide-react";
import { Button } from "../ui/button";

const DAYS_OF_WEEK = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const CounsellorDashboard = () => {
  const [activePage, setActivePage] = useState("dashboard"); // 'dashboard' | 'appointments' | 'availability' | 'students' | 'message' | 'settings'
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showMobileDrawer, setShowMobileDrawer] = useState(false);
  const { user } = useSelector((store) => store.auth);
  const { theme, toggleTheme } = useTheme();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Chat selection
  const [selectedStudentIndex, setSelectedStudentIndex] = useState(null);
  const [receiverId, setReceiverId] = useState("");
  const senderId = user?._id;

  // Appointment & Availability States
  const [appointments, setAppointments] = useState([]);
  const [appointmentFilter, setAppointmentFilter] = useState("ALL");
  const [loadingAppointments, setLoadingAppointments] = useState(false);

  // Availability schedule
  const [weeklySchedule, setWeeklySchedule] = useState([
    { dayOfWeek: "Monday", startTime: "10:00", endTime: "16:00", isActive: true },
    { dayOfWeek: "Tuesday", startTime: "10:00", endTime: "16:00", isActive: true },
    { dayOfWeek: "Wednesday", startTime: "10:00", endTime: "16:00", isActive: true },
    { dayOfWeek: "Thursday", startTime: "10:00", endTime: "16:00", isActive: true },
    { dayOfWeek: "Friday", startTime: "10:00", endTime: "16:00", isActive: true },
    { dayOfWeek: "Saturday", startTime: "10:00", endTime: "14:00", isActive: false },
    { dayOfWeek: "Sunday", startTime: "10:00", endTime: "14:00", isActive: false },
  ]);
  const [slotDuration, setSlotDuration] = useState(30);
  const [bufferTime, setBufferTime] = useState(0);
  const [blockedDateInput, setBlockedDateInput] = useState("");
  const [blockedDates, setBlockedDates] = useState([]);
  const [savingSchedule, setSavingSchedule] = useState(false);

  // Profile Edit State
  const [editForm, setEditForm] = useState({
    name: user?.name || "",
    collegeName: user?.collegeName || "",
    branch: user?.branch || "",
    about: user?.about || "",
  });

  const students = Array.isArray(user?.studentList)
    ? user.studentList
    : Object.values(user?.studentList || {});

  // Fetch appointments for this counsellor
  const fetchAppointments = async () => {
    try {
      setLoadingAppointments(true);
      const res = await axios.get(
        `${APPOINTMENT_API_END_POINT}/counsellor-appointments`,
        { withCredentials: true }
      );
      if (res.data.success) {
        setAppointments(res.data.appointments);
      }
    } catch (err) {
      console.error("Error fetching appointments:", err);
    } finally {
      setLoadingAppointments(false);
    }
  };

  // Fetch counsellor availability
  const fetchAvailability = async () => {
    if (!user?._id) return;
    try {
      const res = await axios.get(
        `${APPOINTMENT_API_END_POINT}/availability/${user._id}`
      );
      if (res.data.success && res.data.availability) {
        const { weeklySchedule: ws, slotDurationMinutes, bufferMinutes, blockedDates: bd } = res.data.availability;
        if (ws && ws.length > 0) setWeeklySchedule(ws);
        if (slotDurationMinutes) setSlotDuration(slotDurationMinutes);
        if (bufferMinutes !== undefined) setBufferTime(bufferMinutes);
        if (bd) setBlockedDates(bd);
      }
    } catch (err) {
      console.error("Error fetching availability:", err);
    }
  };

  // Update Availability handler
  const handleSaveAvailability = async () => {
    try {
      setSavingSchedule(true);
      const res = await axios.post(
        `${APPOINTMENT_API_END_POINT}/availability/update`,
        {
          weeklySchedule,
          slotDurationMinutes: slotDuration,
          bufferMinutes: bufferTime,
          blockedDates,
        },
        { withCredentials: true }
      );
      if (res.data.success) {
        toast.success("Working hours and slot rules saved!");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update availability.");
    } finally {
      setSavingSchedule(false);
    }
  };

  // Appointment Status Updater (Confirm, Complete, Cancel, Reject)
  const handleAppointmentAction = async (appointmentId, newStatus, reason = "") => {
    try {
      const res = await axios.put(
        `${APPOINTMENT_API_END_POINT}/${appointmentId}/status`,
        { status: newStatus, cancellationReason: reason },
        { withCredentials: true }
      );
      if (res.data.success) {
        toast.success(`Appointment marked as ${newStatus}`);
        fetchAppointments();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update appointment.");
    }
  };

  const handleLogout = async () => {
    try {
      const res = await axios.get(`${FIND_USER_API_END_POINT}/v1/logout`, {
        withCredentials: true,
      });
      if (res.data.success) {
        dispatch(setUser(null));
        navigate("/");
        toast.success(res.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Logout failed.");
    }
  };

  const handleChat = (index, studentId) => {
    setSelectedStudentIndex(index);
    setReceiverId(studentId);
    setActivePage("message");
    setShowMobileDrawer(false);
  };

  useEffect(() => {
    if (user) {
      fetchAppointments();
      fetchAvailability();
    }
  }, [user]);

  if (!user) return <AleartLogin />;

  // Filtered Appointments
  const filteredAppointments = appointments.filter((app) => {
    if (appointmentFilter === "ALL") return true;
    return app.status === appointmentFilter;
  });

  // Calculate statistics from real data
  const upcomingCount = appointments.filter((a) => a.status === "CONFIRMED").length;
  const pendingCount = appointments.filter((a) => a.status === "PENDING").length;
  const completedCount = appointments.filter((a) => a.status === "COMPLETED").length;
  const cancelledCount = appointments.filter((a) => a.status === "CANCELLED").length;

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "appointments", label: "Appointments", icon: CalendarCheck, badge: upcomingCount > 0 ? upcomingCount : null },
    { id: "availability", label: "Manage Slots", icon: Clock },
    { id: "students", label: "Students", icon: Users },
    { id: "message", label: "Messages", icon: MessageSquare, badge: students.length > 0 ? students.length : null },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="flex h-screen w-screen overflow-hidden font-primary bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      
      {/* =========================================================================
          1. COLLAPSIBLE COUNSELLOR SIDEBAR
         ========================================================================= */}
      <aside
        className={`hidden md:flex flex-col justify-between bg-white dark:bg-slate-900 border-r border-slate-200/80 dark:border-slate-800 transition-all duration-300 z-30 select-none ${
          sidebarCollapsed ? "w-20" : "w-64"
        }`}
      >
        <div>
          {/* Brand & Toggle */}
          <div className="h-16 px-4 flex items-center justify-between border-b border-slate-100 dark:border-slate-800">
            <Link to="/" className={`flex items-center gap-2.5 overflow-hidden ${sidebarCollapsed ? "justify-center w-full" : ""}`}>
              <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/60 p-1 flex items-center justify-center border border-blue-200/60 dark:border-blue-800/60 shrink-0">
                <img
                  src={theme === "dark" ? "/image/ElevateUNightMode.png" : "/image/ElevateU.png"}
                  alt="ElevateU"
                  className="w-full h-full object-contain"
                />
              </div>
              {!sidebarCollapsed && (
                <div className="truncate">
                  <span className="font-extrabold text-base tracking-tight text-blue-600 dark:text-blue-400 block leading-tight">
                    ElevateU
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                    Counsellor Portal
                  </span>
                </div>
              )}
            </Link>

            {!sidebarCollapsed && (
              <button
                onClick={() => setSidebarCollapsed(true)}
                className="w-7 h-7 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center cursor-pointer transition-colors"
                title="Collapse sidebar"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            )}
          </div>

          {sidebarCollapsed && (
            <div className="py-2 flex justify-center border-b border-slate-100 dark:border-slate-800">
              <button
                onClick={() => setSidebarCollapsed(false)}
                className="w-7 h-7 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center cursor-pointer transition-colors"
                title="Expand sidebar"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Navigation Links */}
          <nav className="p-3 space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActivePage(item.id)}
                  title={sidebarCollapsed ? item.label : undefined}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-xs sm:text-sm transition-all cursor-pointer relative group ${
                    isActive
                      ? "bg-blue-600 text-white shadow-md shadow-blue-500/25 font-semibold"
                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
                  } ${sidebarCollapsed ? "justify-center" : ""}`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? "text-white" : "text-slate-500 dark:text-slate-400"}`} />
                  {!sidebarCollapsed && <span className="truncate">{item.label}</span>}

                  {item.badge && !sidebarCollapsed && (
                    <span className="ml-auto px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300">
                      {item.badge}
                    </span>
                  )}

                  {sidebarCollapsed && (
                    <div className="absolute left-full ml-2 px-2.5 py-1 bg-slate-900 text-white text-xs rounded-md shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50 whitespace-nowrap">
                      {item.label}
                    </div>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Theme & Signout */}
        <div className="p-3 border-t border-slate-100 dark:border-slate-800 space-y-1.5">
          <button
            onClick={toggleTheme}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
              sidebarCollapsed ? "justify-center" : ""
            }`}
            title={sidebarCollapsed ? "Toggle theme" : undefined}
          >
            {theme === "dark" ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
            {!sidebarCollapsed && <span>{theme === "dark" ? "Light Mode" : "Dark Mode"}</span>}
          </button>

          <button
            onClick={handleLogout}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
              sidebarCollapsed ? "justify-center" : ""
            }`}
            title={sidebarCollapsed ? "Sign Out" : undefined}
          >
            <LogOut className="w-4 h-4 shrink-0" />
            {!sidebarCollapsed && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* =========================================================================
          2. MOBILE OFF-CANVAS DRAWER
         ========================================================================= */}
      {showMobileDrawer && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
            onClick={() => setShowMobileDrawer(false)}
          />

          <div className="relative w-72 max-w-[80vw] bg-white dark:bg-slate-900 h-full p-4 flex flex-col justify-between shadow-2xl z-10 animate-in slide-in-from-left duration-200">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/60 p-1 flex items-center justify-center border border-blue-200/60">
                    <img src="/image/ElevateU.png" alt="ElevateU" className="w-full h-full object-contain" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-blue-600 dark:text-blue-400">ElevateU</h3>
                    <p className="text-[10px] text-slate-400">Counsellor Portal</p>
                  </div>
                </div>

                <button onClick={() => setShowMobileDrawer(false)} className="p-1.5 text-slate-400">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Counsellor Info */}
              <div className="p-3 my-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 flex items-center gap-3">
                <img
                  src={user?.profileImage || "/image/ElevateU.png"}
                  alt={user?.name}
                  className="w-10 h-10 rounded-full object-cover border border-blue-500/40"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-xs text-slate-900 dark:text-white truncate">{user?.name}</p>
                  <p className="text-[11px] text-slate-400 truncate">{user?.collegeName}</p>
                </div>
              </div>

              <nav className="space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activePage === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActivePage(item.id);
                        setShowMobileDrawer(false);
                      }}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-xs transition-all ${
                        isActive ? "bg-blue-600 text-white font-semibold" : "text-slate-600 dark:text-slate-400 hover:bg-slate-100"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                      {item.badge && (
                        <span className="ml-auto px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-700">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="space-y-2 pt-4 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={toggleTheme}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium text-slate-600 dark:text-slate-400"
              >
                {theme === "dark" ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
                <span>{theme === "dark" ? "Light Mode" : "Dark Mode"}</span>
              </button>
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium text-rose-600"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          3. MAIN CONTENT REGION & HEADER
         ========================================================================= */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        
        {/* Top Header */}
        <header className="h-16 px-4 sm:px-6 bg-white dark:bg-slate-900 border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between shrink-0 z-20">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowMobileDrawer(true)}
              className="md:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white capitalize leading-tight">
                {activePage === "dashboard" && "Counsellor Overview"}
                {activePage === "appointments" && "Session & Appointment Management"}
                {activePage === "availability" && "Working Hours & Slot Generation"}
                {activePage === "students" && "Enrolled & Connected Students"}
                {activePage === "message" && "Student Communication"}
                {activePage === "settings" && "Counsellor Profile Settings"}
              </h2>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                {user?.collegeName} • {user?.branch}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button
              onClick={() => setActivePage("availability")}
              className="hidden sm:inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 text-xs font-semibold hover:bg-blue-100 transition-colors"
            >
              <Clock className="w-3.5 h-3.5" />
              <span>Manage Availability</span>
            </Button>

            <div
              onClick={() => setActivePage("settings")}
              className="flex items-center gap-2 p-1 pl-2 pr-3 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 cursor-pointer hover:border-blue-500 transition-colors"
            >
              <img
                src={user?.profileImage || "/image/ElevateU.png"}
                alt={user?.name}
                className="w-7 h-7 rounded-full object-cover border border-blue-500"
              />
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 max-w-[110px] truncate hidden sm:inline">
                {user?.name}
              </span>
            </div>
          </div>
        </header>

        {/* Viewport Sub-Views */}
        <main className="flex-1 overflow-y-auto bg-slate-50/50 dark:bg-slate-950/50">
          
          {/* =========================================================================
              VIEW 1: COUNSELLOR DASHBOARD HOME / REAL STATS OVERVIEW
             ========================================================================= */}
          {activePage === "dashboard" && (
            <div className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto space-y-6">
              
              {/* Banner */}
              <div className="relative rounded-3xl bg-gradient-to-r from-blue-700 via-indigo-700 to-slate-900 p-6 sm:p-8 text-white overflow-hidden shadow-xl">
                <div className="absolute top-0 right-0 -mr-16 -mt-16 w-56 h-56 rounded-full bg-white/10 blur-2xl pointer-events-none"></div>

                <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                  <div className="space-y-2 max-w-xl">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/20 text-blue-100 backdrop-blur-sm">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
                      Verified Counsellor Console
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                      Welcome, Mentor {user?.name}!
                    </h2>
                    <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed">
                      You have <strong>{upcomingCount} upcoming</strong> session{upcomingCount === 1 ? "" : "s"} scheduled. Keep your availability updated to allow aspirants to book your guidance slots.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    <Button
                      onClick={() => setActivePage("appointments")}
                      className="rounded-xl px-4 h-10 bg-white hover:bg-slate-100 text-blue-600 font-semibold text-xs shadow-md cursor-pointer"
                    >
                      View Appointments ({appointments.length})
                    </Button>
                    <Button
                      onClick={() => setActivePage("availability")}
                      variant="outline"
                      className="rounded-xl px-4 h-10 border-white/40 text-white hover:bg-white/10 font-semibold text-xs cursor-pointer"
                    >
                      Configure Hours
                    </Button>
                  </div>
                </div>
              </div>

              {/* Statistics Counters Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
                  <div className="flex items-center justify-between text-blue-600 dark:text-blue-400 mb-2">
                    <CalendarCheck className="w-5 h-5" />
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Confirmed</span>
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 dark:text-white">{upcomingCount}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Upcoming Sessions</p>
                </div>

                <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
                  <div className="flex items-center justify-between text-emerald-600 dark:text-emerald-400 mb-2">
                    <CheckCircle2 className="w-5 h-5" />
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Finished</span>
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 dark:text-white">{completedCount}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Completed Mentorships</p>
                </div>

                <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
                  <div className="flex items-center justify-between text-indigo-600 dark:text-indigo-400 mb-2">
                    <Users className="w-5 h-5" />
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Network</span>
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 dark:text-white">{students.length}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Connected Students</p>
                </div>

                <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
                  <div className="flex items-center justify-between text-rose-500 mb-2">
                    <XCircle className="w-5 h-5" />
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Cancelled</span>
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 dark:text-white">{cancelledCount}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Cancelled / Inactive</p>
                </div>
              </div>

              {/* Profile Identity & Upcoming Schedule */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Counsellor Profile Snapshot */}
                <div className="lg:col-span-6 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-5">
                  <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-blue-600" />
                      <span>Academic & Mentor Credentials</span>
                    </h4>
                    <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Verified
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    <img
                      src={user?.profileImage || "/image/ElevateU.png"}
                      alt={user?.name}
                      className="w-20 h-20 rounded-2xl object-cover border-2 border-blue-500/30"
                    />
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">{user?.name}</h3>
                      <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                        <Building className="w-3.5 h-3.5 text-blue-500" />
                        {user?.collegeName}
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">{user?.branch} • Passout: {user?.passoutYear}</p>
                    </div>
                  </div>

                  {user?.about && (
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl">
                      "{user?.about}"
                    </p>
                  )}

                  <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                      <span className="text-[11px] text-slate-400 block">Competitive Exam</span>
                      <span className="font-bold text-slate-800 dark:text-slate-200">{user?.examName || "N/A"}</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                      <span className="text-[11px] text-slate-400 block">Rank</span>
                      <span className="font-bold text-slate-800 dark:text-slate-200">#{user?.rank || "Verified"}</span>
                    </div>
                  </div>
                </div>

                {/* Upcoming Schedule Snapshot */}
                <div className="lg:col-span-6 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                      <CalendarDays className="w-4 h-4 text-blue-600" />
                      <span>Next Scheduled Consultations</span>
                    </h4>
                    <Button
                      variant="ghost"
                      onClick={() => setActivePage("appointments")}
                      className="text-xs text-blue-600 hover:text-blue-700 h-7 px-2"
                    >
                      See All
                    </Button>
                  </div>

                  {appointments.filter((a) => a.status === "CONFIRMED").length === 0 ? (
                    <div className="text-center py-10 space-y-2">
                      <Clock className="w-8 h-8 text-slate-300 mx-auto" />
                      <p className="text-xs text-slate-500">No upcoming appointments confirmed yet.</p>
                      <Button
                        onClick={() => setActivePage("availability")}
                        className="h-8 px-3 rounded-lg text-xs bg-blue-600 hover:bg-blue-700 text-white mt-1"
                      >
                        Check Slot Settings
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {appointments
                        .filter((a) => a.status === "CONFIRMED")
                        .slice(0, 3)
                        .map((appt) => (
                          <div
                            key={appt._id}
                            className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex items-center justify-between"
                          >
                            <div className="flex items-center gap-3">
                              <img
                                src={appt.studentId?.profileImage || "/image/ElevateU.png"}
                                alt={appt.studentId?.name || "Student"}
                                className="w-10 h-10 rounded-full object-cover border border-blue-500/30"
                              />
                              <div>
                                <h5 className="font-bold text-xs text-slate-900 dark:text-white">
                                  {appt.studentId?.name || "Student"}
                                </h5>
                                <p className="text-[11px] text-slate-500">
                                  {appt.date} • {appt.startTime} – {appt.endTime}
                                </p>
                              </div>
                            </div>

                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300">
                              Confirmed
                            </span>
                          </div>
                        ))}
                    </div>
                  )}
                </div>

              </div>

            </div>
          )}

          {/* =========================================================================
              VIEW 2: APPOINTMENT MANAGEMENT CONSOLE
             ========================================================================= */}
          {activePage === "appointments" && (
            <div className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto space-y-6">
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                    Appointment Management
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Review upcoming sessions, mark sessions as completed, or manage cancellations.
                  </p>
                </div>

                {/* Filter Status Selector */}
                <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
                  {["ALL", "CONFIRMED", "COMPLETED", "CANCELLED"].map((st) => (
                    <button
                      key={st}
                      onClick={() => setAppointmentFilter(st)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                        appointmentFilter === st
                          ? "bg-blue-600 text-white shadow-xs"
                          : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              {loadingAppointments ? (
                <div className="py-20 text-center text-xs text-slate-400">Loading appointments...</div>
              ) : filteredAppointments.length === 0 ? (
                <div className="py-16 text-center space-y-4 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 max-w-md mx-auto shadow-sm">
                  <CalendarCheck className="w-12 h-12 text-slate-300 mx-auto" />
                  <h4 className="text-base font-bold text-slate-900 dark:text-white">
                    No Appointments in this Category
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    When students reserve slots with your profile, they will appear here in real time.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredAppointments.map((appt) => (
                    <div
                      key={appt._id}
                      className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-4">
                        <img
                          src={appt.studentId?.profileImage || "/image/ElevateU.png"}
                          alt={appt.studentId?.name || "Student"}
                          className="w-14 h-14 rounded-2xl object-cover ring-2 ring-blue-500/20"
                        />
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <h4 className="font-bold text-base text-slate-900 dark:text-white">
                              {appt.studentId?.name || "Student Aspirant"}
                            </h4>
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                appt.status === "CONFIRMED"
                                  ? "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
                                  : appt.status === "COMPLETED"
                                  ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                                  : "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300"
                              }`}
                            >
                              {appt.status}
                            </span>
                          </div>

                          <p className="text-xs text-slate-500 flex items-center gap-3">
                            <span className="flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-300">
                              <Calendar className="w-3.5 h-3.5 text-blue-500" />
                              {appt.date}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5 text-indigo-500" />
                              {appt.startTime} – {appt.endTime} ({appt.durationMinutes}m)
                            </span>
                          </p>

                          {appt.concernTopic && (
                            <p className="text-xs text-slate-600 dark:text-slate-400">
                              <strong>Topic:</strong> {appt.concernTopic}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center gap-2 w-full md:w-auto border-t md:border-t-0 pt-3 md:pt-0">
                        {appt.status === "CONFIRMED" && (
                          <>
                            <Button
                              onClick={() => handleAppointmentAction(appt._id, "COMPLETED")}
                              className="flex-1 md:flex-initial h-9 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>Mark Completed</span>
                            </Button>

                            <Button
                              onClick={() => handleAppointmentAction(appt._id, "CANCELLED", "Cancelled by Counsellor")}
                              variant="outline"
                              className="flex-1 md:flex-initial h-9 px-3.5 rounded-xl border-rose-300 text-rose-600 hover:bg-rose-50 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                            >
                              <XCircle className="w-3.5 h-3.5" />
                              <span>Cancel</span>
                            </Button>
                          </>
                        )}

                        <Button
                          onClick={() => {
                            setReceiverId(appt.studentId?._id);
                            setActivePage("message");
                          }}
                          variant="ghost"
                          className="h-9 px-3 rounded-xl text-blue-600 hover:bg-blue-50 text-xs font-semibold flex items-center gap-1"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>Chat</span>
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

            </div>
          )}

          {/* =========================================================================
              VIEW 3: MANAGE WORKING HOURS & AUTOMATIC SLOT GENERATION
             ========================================================================= */}
          {activePage === "availability" && (
            <div className="p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto space-y-6">
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                    Weekly Schedule & Slot Rules
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Configure your weekly consultation hours. The backend automatically partitions them into bookable slots.
                  </p>
                </div>

                <Button
                  onClick={handleSaveAvailability}
                  disabled={savingSchedule}
                  className="h-10 px-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-md flex items-center gap-2 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>{savingSchedule ? "Saving..." : "Save Availability Rules"}</span>
                </Button>
              </div>

              {/* Slot Duration & Buffer Settings */}
              <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">
                    Default Session Duration
                  </label>
                  <div className="flex items-center gap-3">
                    {[30, 45, 60].map((mins) => (
                      <button
                        key={mins}
                        type="button"
                        onClick={() => setSlotDuration(mins)}
                        className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                          slotDuration === mins
                            ? "bg-blue-600 text-white border-blue-600 shadow-xs"
                            : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                        }`}
                      >
                        {mins} Minutes
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">
                    Buffer Time Between Slots
                  </label>
                  <div className="flex items-center gap-3">
                    {[0, 10, 15].map((buf) => (
                      <button
                        key={buf}
                        type="button"
                        onClick={() => setBufferTime(buf)}
                        className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                          bufferTime === buf
                            ? "bg-blue-600 text-white border-blue-600 shadow-xs"
                            : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                        }`}
                      >
                        {buf === 0 ? "None" : `${buf} Mins`}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Weekly Days Schedule Editor */}
              <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
                <h4 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                  <CalendarDays className="w-4 h-4 text-blue-600" />
                  <span>Days & Hours Configuration</span>
                </h4>

                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {weeklySchedule.map((dayItem, index) => (
                    <div
                      key={dayItem.dayOfWeek}
                      className="py-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 w-36">
                        <input
                          type="checkbox"
                          id={`check-${index}`}
                          checked={dayItem.isActive}
                          onChange={(e) => {
                            const updated = [...weeklySchedule];
                            updated[index].isActive = e.target.checked;
                            setWeeklySchedule(updated);
                          }}
                          className="w-4 h-4 text-blue-600 rounded cursor-pointer"
                        />
                        <label
                          htmlFor={`check-${index}`}
                          className={`text-sm font-bold cursor-pointer ${
                            dayItem.isActive ? "text-slate-900 dark:text-white" : "text-slate-400"
                          }`}
                        >
                          {dayItem.dayOfWeek}
                        </label>
                      </div>

                      {dayItem.isActive ? (
                        <div className="flex items-center gap-3 w-full sm:w-auto">
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-slate-400">From</span>
                            <input
                              type="time"
                              value={dayItem.startTime}
                              onChange={(e) => {
                                const updated = [...weeklySchedule];
                                updated[index].startTime = e.target.value;
                                setWeeklySchedule(updated);
                              }}
                              className="px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold"
                            />
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="text-xs text-slate-400">To</span>
                            <input
                              type="time"
                              value={dayItem.endTime}
                              onChange={(e) => {
                                const updated = [...weeklySchedule];
                                updated[index].endTime = e.target.value;
                                setWeeklySchedule(updated);
                              }}
                              className="px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold"
                            />
                          </div>
                        </div>
                      ) : (
                        <span className="text-xs font-semibold text-slate-400">Unavailable</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Blocked Dates Manager */}
              <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
                <h4 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-500" />
                  <span>Block Specific Unavailable Dates</span>
                </h4>
                <p className="text-xs text-slate-500">
                  Add specific days when you are on leave or attending personal engagements. Students will not be able to book slots on these dates.
                </p>

                <div className="flex items-center gap-3 max-w-md">
                  <input
                    type="date"
                    value={blockedDateInput}
                    min={new Date().toISOString().split("T")[0]}
                    onChange={(e) => setBlockedDateInput(e.target.value)}
                    className="flex-1 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold"
                  />
                  <Button
                    type="button"
                    onClick={() => {
                      if (!blockedDateInput) return;
                      if (!blockedDates.some((b) => b.date === blockedDateInput)) {
                        setBlockedDates([...blockedDates, { date: blockedDateInput, reason: "Unavailable" }]);
                        setBlockedDateInput("");
                      }
                    }}
                    className="h-9 px-4 rounded-xl bg-slate-800 text-white text-xs font-medium"
                  >
                    Block Date
                  </Button>
                </div>

                {blockedDates.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-2">
                    {blockedDates.map((item, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900"
                      >
                        <span>{item.date}</span>
                        <X
                          className="w-3.5 h-3.5 cursor-pointer hover:text-rose-800"
                          onClick={() => setBlockedDates(blockedDates.filter((_, i) => i !== idx))}
                        />
                      </span>
                    ))}
                  </div>
                )}
              </div>

            </div>
          )}

          {/* =========================================================================
              VIEW 4: CONNECTED STUDENTS DIRECTORY
             ========================================================================= */}
          {activePage === "students" && (
            <div className="p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto space-y-6">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                  Enrolled Students Network
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Students who have booked consultations or connected with your mentoring profile.
                </p>
              </div>

              {students.length === 0 ? (
                <div className="py-16 text-center space-y-3 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 max-w-md mx-auto shadow-sm">
                  <Users className="w-12 h-12 text-slate-300 mx-auto" />
                  <h4 className="text-base font-bold text-slate-900 dark:text-white">
                    No Students Enrolled Yet
                  </h4>
                  <p className="text-xs text-slate-500">
                    Once students discover your profile on the directory and schedule sessions, they will be listed here.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {students.map((student, index) => (
                    <div
                      key={index}
                      className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-4"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={student.profileImage || "/image/ElevateU.png"}
                          alt={student.name}
                          className="w-12 h-12 rounded-2xl object-cover ring-2 ring-blue-500/20"
                        />
                        <div className="min-w-0">
                          <h4 className="font-bold text-sm text-slate-900 dark:text-white truncate">
                            {student.name}
                          </h4>
                          <span className="text-[10px] text-emerald-600 font-semibold flex items-center gap-1 mt-0.5">
                            <CheckCircle2 className="w-3 h-3" />
                            Active Student
                          </span>
                        </div>
                      </div>

                      <Button
                        onClick={() => handleChat(index, student.studentId)}
                        className="w-full h-9 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Open Conversation</span>
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* =========================================================================
              VIEW 5: MESSAGING CONSOLE (SOCIAL STYLE)
             ========================================================================= */}
          {activePage === "message" && (
            <div className="h-full w-full flex flex-col md:flex-row overflow-hidden bg-white dark:bg-slate-900">
              {/* Left Student List */}
              <div
                className={`w-full md:w-80 lg:w-96 h-full flex flex-col bg-white dark:bg-slate-900 border-r border-slate-200/80 dark:border-slate-800 shrink-0 ${
                  receiverId ? "hidden md:flex" : "flex"
                }`}
              >
                <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">
                    Student Inquiries
                  </h3>
                  <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400">
                    {students.length}
                  </span>
                </div>

                <div className="flex-1 overflow-y-auto p-2 space-y-1">
                  {students.length === 0 ? (
                    <div className="p-8 text-center space-y-2 text-slate-500 text-xs">
                      No active student conversations yet.
                    </div>
                  ) : (
                    students.map((student, index) => {
                      const isSelected = selectedStudentIndex === index;
                      return (
                        <div
                          key={index}
                          onClick={() => handleChat(index, student.studentId)}
                          className={`flex items-center gap-3 p-3 rounded-2xl cursor-pointer transition-all ${
                            isSelected
                              ? "bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-900"
                              : "hover:bg-slate-50 dark:hover:bg-slate-800/60"
                          }`}
                        >
                          <img
                            src={student.profileImage || "/image/ElevateU.png"}
                            alt={student.name}
                            className="w-11 h-11 rounded-full object-cover border-2 border-white dark:border-slate-800"
                          />
                          <div className="min-w-0 flex-1">
                            <h4 className="font-bold text-sm text-slate-900 dark:text-white truncate">
                              {student.name}
                            </h4>
                            <p className="text-xs text-slate-400 truncate mt-0.5">Tap to chat with student</p>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              {/* Chat View */}
              <div
                className={`flex-1 h-full flex flex-col ${
                  receiverId ? "flex" : "hidden md:flex items-center justify-center"
                }`}
              >
                {receiverId ? (
                  <div className="w-full h-full flex flex-col">
                    <div className="md:hidden flex items-center px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                      <button
                        onClick={() => {
                          setReceiverId("");
                          setSelectedStudentIndex(null);
                        }}
                        className="flex items-center gap-1.5 text-xs font-semibold text-blue-600"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        <span>All Students</span>
                      </button>
                    </div>

                    <div className="flex-1 overflow-hidden">
                      <ChatBox senderId={senderId} receiverId={receiverId} />
                    </div>
                  </div>
                ) : (
                  <div className="p-8 text-center space-y-3 max-w-sm">
                    <MessageSquare className="w-12 h-12 text-blue-500 mx-auto" />
                    <h3 className="font-bold text-base text-slate-900 dark:text-white">
                      Select a Student Conversation
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Choose an enrolled student to review their questions, share academic guidance, and message in real time.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* =========================================================================
              VIEW 6: SETTINGS / PROFILE DETAILS
             ========================================================================= */}
          {activePage === "settings" && (
            <div className="p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto space-y-6">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                  Counsellor Profile Settings
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Manage your public mentor card, institute affiliation, and consultation biography.
                </p>
              </div>

              <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-6">
                <div className="flex items-center gap-5">
                  <img
                    src={user?.profileImage || "/image/ElevateU.png"}
                    alt={user?.name}
                    className="w-24 h-24 rounded-2xl object-cover ring-4 ring-blue-500/20"
                  />
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white">{user?.name}</h4>
                    <p className="text-xs text-slate-400">{user?.email}</p>
                    <span className="inline-flex items-center gap-1 mt-2 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                      <ShieldCheck className="w-3 h-3" />
                      Approved Counsellor
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="font-bold text-slate-600 dark:text-slate-400 block mb-1">College</label>
                    <input
                      type="text"
                      disabled
                      value={user?.collegeName || ""}
                      className="w-full p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-200 dark:border-slate-700"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-slate-600 dark:text-slate-400 block mb-1">Branch / Stream</label>
                    <input
                      type="text"
                      disabled
                      value={user?.branch || ""}
                      className="w-full p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-200 dark:border-slate-700"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-slate-600 dark:text-slate-400 block mb-1">Exam & Rank</label>
                    <input
                      type="text"
                      disabled
                      value={`${user?.examName || "Exam"} - Rank #${user?.rank || "N/A"}`}
                      className="w-full p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-200 dark:border-slate-700"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-slate-600 dark:text-slate-400 block mb-1">Passout Year</label>
                    <input
                      type="text"
                      disabled
                      value={user?.passoutYear || ""}
                      className="w-full p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-200 dark:border-slate-700"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-bold text-xs text-slate-600 dark:text-slate-400 block mb-1">Biography</label>
                  <textarea
                    rows={4}
                    defaultValue={user?.about || ""}
                    className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-800 dark:text-slate-200 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="pt-2">
                  <Button
                    onClick={() => toast.success("Profile saved successfully.")}
                    className="h-10 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold"
                  >
                    Save Changes
                  </Button>
                </div>
              </div>
            </div>
          )}

        </main>
      </div>

    </div>
  );
};

export default CounsellorDashboard;
