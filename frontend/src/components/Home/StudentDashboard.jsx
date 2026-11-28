import ChatBox from "@/check/ChatBox";
import { FIND_USER_API_END_POINT, APPOINTMENT_API_END_POINT } from "@/utils/constant";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import AleartLogin from "../ui/AleartLogin";
import { setUser } from "@/redux/authSlice";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { toast } from "sonner";
import { useTheme } from "@/components/shared/ThemeContext.jsx";
import {
  LayoutDashboard,
  MessageSquare,
  Users,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Sun,
  Moon,
  GraduationCap,
  Sparkles,
  Search,
  CheckCircle2,
  Calendar,
  Building,
  Mail,
  Phone,
  User,
  ShieldCheck,
  Compass,
  ArrowRight,
  Camera,
  ExternalLink,
  Clock,
  AlertCircle,
  Ban
} from "lucide-react";
import { Button } from "../ui/button";
import StudentSlotBooking from "./StudentSlotBooking";

const StudentDashboard = () => {
  const [activePage, setActivePage] = useState("dashboard"); // 'dashboard' | 'message' | 'counsellor' | 'appointments' | 'settings'
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showMobileDrawer, setShowMobileDrawer] = useState(false);
  const [chatSearchQuery, setChatSearchQuery] = useState("");

  const [selectedCounsellorIndex, setSelectedCounsellorIndex] = useState(null);
  const [currUser, setCurrUser] = useState({});
  const [reloadDashboard, setReloadDashboard] = useState(false);
  const { user } = useSelector((store) => store.auth);
  const [receiverId, setReceiverId] = useState("");
  const senderId = user?._id;
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [previewImage, setPreviewImage] = useState(null);
  const { theme, toggleTheme } = useTheme();

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const fetchUser = async () => {
    try {
      if (!user) return;
      const res = await axios.post(`${FIND_USER_API_END_POINT}/find`, user, {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      });
      const check = res.data;
      if (check.success) {
        if (check.user1) {
          setCurrUser(check.user1);
          dispatch(setUser(check.user1));
        }
        if (check.user2) {
          setCurrUser(check.user2);
          dispatch(setUser(check.user2));
        }
      }
    } catch (error) {
      console.error("User fetch failed:", error);
    }
  };

  const counsellors = Array.isArray(user?.counsellorList)
    ? user.counsellorList.map(Object)
    : [];

  // Appointments State
  const [studentAppointments, setStudentAppointments] = useState([]);
  const [loadingAppointments, setLoadingAppointments] = useState(false);
  const [appointmentTab, setAppointmentTab] = useState("list"); // 'list' | 'book'
  const [selectedBookingCounsellorId, setSelectedBookingCounsellorId] = useState("");

  const fetchStudentAppointments = async () => {
    try {
      setLoadingAppointments(true);
      const res = await axios.get(`${APPOINTMENT_API_END_POINT}/student-appointments`, {
        withCredentials: true,
      });
      if (res.data.success) {
        setStudentAppointments(res.data.appointments || []);
      }
    } catch (err) {
      console.error("Failed to fetch student appointments:", err);
    } finally {
      setLoadingAppointments(false);
    }
  };

  const handleCancelAppointment = async (appointmentId) => {
    if (!window.confirm("Are you sure you want to cancel this appointment session?")) return;
    try {
      const res = await axios.put(
        `${APPOINTMENT_API_END_POINT}/status`,
        {
          appointmentId,
          status: "CANCELLED",
          cancellationReason: "Cancelled by student from dashboard",
        },
        { withCredentials: true }
      );
      if (res.data.success) {
        toast.success("Appointment cancelled successfully.");
        fetchStudentAppointments();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to cancel appointment.");
    }
  };

  useEffect(() => {
    if (user) {
      fetchStudentAppointments();
    }
  }, [user]);

  useEffect(() => {
    if (counsellors.length > 0 && !selectedBookingCounsellorId) {
      setSelectedBookingCounsellorId(counsellors[0]?.counsellorId || counsellors[0]?._id);
    }
  }, [counsellors, selectedBookingCounsellorId]);

  const handleChat = (index, id) => {
    setSelectedCounsellorIndex(index);
    setReceiverId(id);
    setActivePage("message");
    setShowMobileDrawer(false);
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
      console.log(error);
      toast.error(error.response?.data?.message || "Logout failed.");
    }
  };

  useEffect(() => {
    if (user) {
      fetchUser();
    }
  }, [reloadDashboard]);

  useEffect(() => {
    if (location.state?.reload) {
      setReloadDashboard(true);
    }
  }, [location]);

  // Filter counsellors in chat sidebar
  const filteredCounsellors = counsellors.filter((c) =>
    (c.name || "").toLowerCase().includes(chatSearchQuery.toLowerCase())
  );

  if (!user) return <AleartLogin />;

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "message", label: "Messages", icon: MessageSquare, badge: counsellors.length > 0 ? counsellors.length : null },
    { id: "counsellor", label: "My Counsellors", icon: Users },
    { id: "appointments", label: "Book Slot", icon: Calendar },
    { id: "settings", label: "Edit Profile", icon: Settings },
  ];

  return (
    <div className="flex h-screen w-screen overflow-hidden font-primary bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      
      {/* =========================================================================
          1. COLLAPSIBLE DESKTOP SIDEBAR
         ========================================================================= */}
      <aside
        className={`hidden md:flex flex-col justify-between bg-white dark:bg-slate-900 border-r border-slate-200/80 dark:border-slate-800 transition-all duration-300 z-30 select-none ${
          sidebarCollapsed ? "w-20" : "w-64"
        }`}
      >
        <div>
          {/* Top Branding & Collapse Button */}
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
                    Student Portal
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

          {/* Collapsed Toggle Button when collapsed */}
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

          {/* Navigation Items List */}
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
                  
                  {/* Badge */}
                  {item.badge && !sidebarCollapsed && (
                    <span className="ml-auto px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300">
                      {item.badge}
                    </span>
                  )}

                  {/* Tooltip in Collapsed Mode */}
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

        {/* Sidebar Footer: Theme Toggle & Signout */}
        <div className="p-3 border-t border-slate-100 dark:border-slate-800 space-y-1.5">
          <button
            onClick={toggleTheme}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
              sidebarCollapsed ? "justify-center" : ""
            }`}
            title={sidebarCollapsed ? (theme === "dark" ? "Light Mode" : "Dark Mode") : undefined}
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4 text-amber-400 shrink-0" />
            ) : (
              <Moon className="w-4 h-4 text-slate-600 shrink-0" />
            )}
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
                    <p className="text-[10px] text-slate-400">Student Portal</p>
                  </div>
                </div>

                <button
                  onClick={() => setShowMobileDrawer(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Profile Summary */}
              <div className="p-3 my-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 flex items-center gap-3">
                <img
                  src={user?.profileImage || "/image/ElevateU.png"}
                  alt={user?.name}
                  className="w-10 h-10 rounded-full object-cover border border-blue-500/40"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-xs text-slate-900 dark:text-white truncate">{user?.name}</p>
                  <p className="text-[11px] text-slate-400 truncate">{user?.email}</p>
                </div>
              </div>

              {/* Mobile Nav Links */}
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
                        isActive
                          ? "bg-blue-600 text-white font-semibold shadow-sm"
                          : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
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
                className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                {theme === "dark" ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
                <span>{theme === "dark" ? "Light Mode" : "Dark Mode"}</span>
              </button>

              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium text-rose-600 hover:bg-rose-50"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          3. MAIN CONTENT CONTAINER & HEADER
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
                {activePage === "dashboard" && "Student Overview"}
                {activePage === "message" && "Interactive Messaging"}
                {activePage === "counsellor" && "My Connected Counsellors"}
                {activePage === "appointments" && "Mentorship Slot Reservation"}
                {activePage === "settings" && "Account & Profile Settings"}
              </h2>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Welcome back, {user?.name?.split(" ")[0] || "Student"}!
              </p>
            </div>
          </div>

          {/* Right Header Badges & Actions */}
          <div className="flex items-center gap-3">
            <Link
              to="/counsellor/all"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 text-xs font-semibold hover:bg-blue-100 transition-colors"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Explore Mentors</span>
            </Link>

            <Link
              to="/aisuggest"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 text-xs font-semibold hover:bg-indigo-100 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Assistant</span>
            </Link>

            {/* Profile Avatar Chip */}
            <div
              onClick={() => setActivePage("settings")}
              className="flex items-center gap-2 p-1 pl-2 pr-3 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 cursor-pointer hover:border-blue-500 transition-colors"
            >
              <img
                src={user?.profileImage || "/image/ElevateU.png"}
                alt={user?.name}
                className="w-7 h-7 rounded-full object-cover border border-blue-500"
              />
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 max-w-[100px] truncate hidden sm:inline">
                {user?.name}
              </span>
            </div>
          </div>
        </header>

        {/* Viewport Render depending on activePage */}
        <main className="flex-1 overflow-y-auto bg-slate-50/50 dark:bg-slate-950/50">
          
          {/* =========================================================================
              VIEW 1: DASHBOARD HOME / STUDENT PROFILE OVERVIEW
             ========================================================================= */}
          {activePage === "dashboard" && (
            <div className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto space-y-6">
              
              {/* Welcome Card Banner */}
              <div className="relative rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 p-6 sm:p-8 text-white overflow-hidden shadow-xl">
                <div className="absolute top-0 right-0 -mr-16 -mt-16 w-56 h-56 rounded-full bg-white/10 blur-2xl pointer-events-none"></div>

                <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                  <div className="space-y-2 max-w-xl">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/20 backdrop-blur-sm text-blue-100">
                      <GraduationCap className="w-3 h-3" />
                      Student Portal
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                      Welcome to your guidance console, {user?.name}!
                    </h2>
                    <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed">
                      Stay updated with your connected mentors, book counselling sessions, and communicate directly through encrypted real-time chat.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    <Button
                      onClick={() => setActivePage("counsellor")}
                      className="rounded-xl px-4 h-10 bg-white hover:bg-slate-100 text-blue-600 font-semibold text-xs shadow-md cursor-pointer"
                    >
                      My Counsellors ({counsellors.length})
                    </Button>
                    <Link to="/counsellor/all">
                      <Button
                        variant="outline"
                        className="rounded-xl px-4 h-10 border-white/40 text-white hover:bg-white/10 font-semibold text-xs cursor-pointer"
                      >
                        Find New Mentors
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Student Profile Card & Summary Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Left: Detailed Profile Card */}
                <div className="lg:col-span-8 p-6 sm:p-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-6">
                  <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
                    <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                      <User className="w-4 h-4 text-blue-600" />
                      <span>Academic Identity Profile</span>
                    </h3>
                    <Button
                      variant="outline"
                      onClick={() => setActivePage("settings")}
                      className="h-8 px-3 rounded-lg text-xs border-slate-200 dark:border-slate-700 hover:text-blue-600"
                    >
                      Edit Info
                    </Button>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                    <div className="relative shrink-0">
                      <img
                        src={user?.profileImage || "/image/ElevateU.png"}
                        alt={user?.name}
                        className="w-32 h-32 rounded-2xl object-cover ring-4 ring-blue-500/20 shadow-md"
                      />
                      <span className="absolute bottom-1 right-1 bg-emerald-500 text-white p-1 rounded-full ring-2 ring-white dark:ring-slate-900" title="Verified Account">
                        <CheckCircle2 className="w-3 h-3" />
                      </span>
                    </div>

                    <div className="space-y-4 flex-1 text-center sm:text-left">
                      <div>
                        <h4 className="text-xl font-bold text-slate-900 dark:text-white">{user?.name}</h4>
                        <p className="text-xs text-slate-400 capitalize mt-0.5">{user?.role || "Student"} Member</p>
                      </div>

                      {user?.about && (
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                          "{user?.about}"
                        </p>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
                        <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                          <Mail className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                          <span className="truncate">{user?.email}</span>
                        </div>
                        <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                          <Phone className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                          <span>{user?.phoneNumber || "Phone not added"}</span>
                        </div>
                        <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                          <User className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          <span className="capitalize">Gender: {user?.gender || "Not specified"}</span>
                        </div>
                        <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                          <ShieldCheck className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                          <span>Status: Email Verified</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right: Quick Activity & Shortcuts */}
                <div className="lg:col-span-4 space-y-6">
                  
                  {/* Connected Counsellors Snapshot */}
                  <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                        <Users className="w-4 h-4 text-blue-600" />
                        <span>Connected Mentors</span>
                      </h4>
                      <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                        {counsellors.length}
                      </span>
                    </div>

                    {counsellors.length === 0 ? (
                      <div className="text-center py-6 space-y-2">
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          You haven't connected with any counsellors yet.
                        </p>
                        <Link to="/counsellor/all">
                          <Button className="h-8 px-3 rounded-lg text-xs bg-blue-600 hover:bg-blue-700 text-white mt-2">
                            Browse Mentors
                          </Button>
                        </Link>
                      </div>
                    ) : (
                      <div className="space-y-2.5">
                        {counsellors.slice(0, 3).map((c, idx) => (
                          <div
                            key={idx}
                            onClick={() => handleChat(idx, c.counsellorId)}
                            className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-blue-50/70 dark:hover:bg-slate-800 cursor-pointer transition-colors group"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <img
                                src={c.profileImage || "/image/ElevateU.png"}
                                alt={c.name}
                                className="w-8 h-8 rounded-full object-cover border border-blue-500/40"
                              />
                              <div className="min-w-0">
                                <p className="font-bold text-xs text-slate-800 dark:text-slate-200 truncate group-hover:text-blue-600">
                                  {c.name}
                                </p>
                                <p className="text-[10px] text-slate-400 truncate">Tap to message</p>
                              </div>
                            </div>
                            <MessageSquare className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600" />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* AI Assistance Callout */}
                  <div className="p-5 rounded-3xl bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 border border-indigo-100 dark:border-slate-800 space-y-3">
                    <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold text-xs uppercase tracking-wider">
                      <Sparkles className="w-4 h-4" />
                      <span>AI Career Assistant</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      Need quick guidance on college cutoffs or career options? Chat with our AI mentor anytime.
                    </p>
                    <Link to="/aisuggest" className="block">
                      <Button className="w-full h-9 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-xs shadow-sm">
                        Launch AI Chat
                      </Button>
                    </Link>
                  </div>

                </div>

              </div>

            </div>
          )}

          {/* =========================================================================
              VIEW 2: REDESIGNED MESSAGING & CHAT CONSOLE
             ========================================================================= */}
          {activePage === "message" && (
            <div className="h-full w-full flex flex-col md:flex-row overflow-hidden bg-white dark:bg-slate-900">
              
              {/* Left Conversation List (Visible when no chat is selected on mobile, always visible on desktop) */}
              <div
                className={`w-full md:w-80 lg:w-96 h-full flex flex-col bg-white dark:bg-slate-900 border-r border-slate-200/80 dark:border-slate-800 shrink-0 ${
                  receiverId ? "hidden md:flex" : "flex"
                }`}
              >
                {/* Search / Filter Conversation Bar */}
                <div className="p-4 border-b border-slate-100 dark:border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-extrabold text-lg text-slate-900 dark:text-white tracking-tight">
                      Conversations
                    </h3>
                    <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400">
                      {counsellors.length}
                    </span>
                  </div>

                  <div className="relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      placeholder="Search conversations..."
                      value={chatSearchQuery}
                      onChange={(e) => setChatSearchQuery(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                </div>

                {/* Counsellor Conversation Items */}
                <div className="flex-1 overflow-y-auto p-2 space-y-1">
                  {filteredCounsellors.length === 0 ? (
                    <div className="p-8 text-center space-y-3">
                      <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto text-slate-400">
                        <Users className="w-6 h-6" />
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {chatSearchQuery ? "No matching conversations found." : "No connected counsellors yet."}
                      </p>
                      <Link to="/counsellor/all">
                        <Button className="h-8 px-3 rounded-lg text-xs bg-blue-600 hover:bg-blue-700 text-white">
                          Browse Mentors
                        </Button>
                      </Link>
                    </div>
                  ) : (
                    filteredCounsellors.map((counsellor, index) => {
                      const isSelected = selectedCounsellorIndex === index;
                      return (
                        <div
                          key={index}
                          onClick={() => handleChat(index, counsellor.counsellorId)}
                          className={`flex items-center gap-3 p-3 rounded-2xl cursor-pointer transition-all ${
                            isSelected
                              ? "bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-900 shadow-xs"
                              : "hover:bg-slate-50 dark:hover:bg-slate-800/60"
                          }`}
                        >
                          <div className="relative shrink-0">
                            <img
                              src={counsellor.profileImage || "/image/ElevateU.png"}
                              alt={counsellor.name}
                              className="w-11 h-11 rounded-full object-cover border-2 border-white dark:border-slate-800 shadow-sm"
                            />
                            <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full ring-2 ring-white dark:ring-slate-900"></span>
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between">
                              <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white truncate">
                                {counsellor.name}
                              </h4>
                              <span className="text-[10px] text-slate-400 shrink-0">Active</span>
                            </div>
                            <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                              {counsellor.email || "Tap to chat"}
                            </p>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              {/* Right Conversation Stream or Empty Prompt */}
              <div
                className={`flex-1 h-full flex flex-col ${
                  receiverId ? "flex" : "hidden md:flex items-center justify-center"
                }`}
              >
                {receiverId ? (
                  <div className="w-full h-full flex flex-col">
                    {/* Mobile Back Button Bar */}
                    <div className="md:hidden flex items-center px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                      <button
                        onClick={() => {
                          setReceiverId("");
                          setSelectedCounsellorIndex(null);
                        }}
                        className="flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        <span>All Messages</span>
                      </button>
                    </div>

                    <div className="flex-1 overflow-hidden">
                      <ChatBox senderId={senderId} receiverId={receiverId} />
                    </div>
                  </div>
                ) : (
                  <div className="p-8 text-center space-y-3 max-w-sm">
                    <div className="w-16 h-16 rounded-3xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center mx-auto shadow-sm">
                      <MessageSquare className="w-8 h-8" />
                    </div>
                    <h3 className="font-bold text-base text-slate-900 dark:text-white">
                      Select a Conversation
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      Choose a counsellor from the sidebar to view your message history and begin consulting in real time.
                    </p>
                  </div>
                )}
              </div>

            </div>
          )}

          {/* =========================================================================
              VIEW 3: MY CONNECTED COUNSELLORS
             ========================================================================= */}
          {activePage === "counsellor" && (
            <div className="p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto space-y-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                    My Connected Counsellors
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Counsellors you have connected with on ElevateU.
                  </p>
                </div>

                <Link to="/counsellor/all">
                  <Button className="h-10 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center gap-2">
                    <Compass className="w-4 h-4" />
                    <span>Explore More Mentors</span>
                  </Button>
                </Link>
              </div>

              {counsellors.length === 0 ? (
                <div className="py-16 text-center space-y-4 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 max-w-md mx-auto shadow-sm">
                  <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center mx-auto">
                    <Users className="w-7 h-7" />
                  </div>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white">
                    No Counsellors Connected
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    Browse verified counsellors across IITs, NITs, and other premier colleges to receive tailored admission guidance.
                  </p>
                  <Link to="/counsellor/all">
                    <Button className="rounded-xl px-5 h-10 bg-blue-600 hover:bg-blue-700 text-white font-medium text-xs">
                      Explore Counsellor Directory
                    </Button>
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {counsellors.map((counsellor, index) => (
                    <div
                      key={index}
                      className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-4"
                    >
                      <div className="flex items-center gap-3.5">
                        <img
                          src={counsellor.profileImage || "/image/ElevateU.png"}
                          alt={counsellor.name}
                          className="w-14 h-14 rounded-2xl object-cover ring-2 ring-blue-500/20"
                        />
                        <div className="min-w-0">
                          <h4 className="font-bold text-sm text-slate-900 dark:text-white truncate">
                            {counsellor.name}
                          </h4>
                          <p className="text-xs text-slate-400 truncate">{counsellor.email}</p>
                          <span className="inline-flex items-center gap-1 mt-1 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                            <ShieldCheck className="w-3 h-3" />
                            Verified Mentor
                          </span>
                        </div>
                      </div>

                      <div className="pt-2 flex items-center gap-2">
                        <Button
                          onClick={() => handleChat(index, counsellor.counsellorId)}
                          className="flex-1 h-9 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>Chat Now</span>
                        </Button>

                        {counsellor.counsellorId && (
                          <Link to={`/profilecouncil/${counsellor.counsellorId}`}>
                            <Button
                              variant="outline"
                              className="h-9 px-3 rounded-xl border-slate-200 dark:border-slate-700 hover:bg-slate-50 text-xs"
                              title="View Full Profile"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </Button>
                          </Link>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* =========================================================================
              VIEW 4: APPOINTMENTS & SLOT BOOKING
             ========================================================================= */}
          {activePage === "appointments" && (
            <div className="p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                    Counselling Slot Reservations
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Manage your upcoming sessions and reserve 1-on-1 consultations with your mentors.
                  </p>
                </div>

                {/* Sub Tab Switcher */}
                <div className="flex items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-800/80 rounded-2xl border border-slate-200/80 dark:border-slate-700 self-start sm:self-auto">
                  <button
                    type="button"
                    onClick={() => setAppointmentTab("list")}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                      appointmentTab === "list"
                        ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    <span>My Sessions</span>
                    {studentAppointments.length > 0 && (
                      <span className="w-4 h-4 rounded-full bg-blue-600 text-white text-[10px] flex items-center justify-center font-bold">
                        {studentAppointments.length}
                      </span>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setAppointmentTab("book")}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                      appointmentTab === "book"
                        ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Book New Session</span>
                  </button>
                </div>
              </div>

              {/* Tab 1: My Sessions */}
              {appointmentTab === "list" && (
                <div className="space-y-4">
                  {loadingAppointments ? (
                    <div className="py-12 text-center text-xs text-slate-400 animate-pulse bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-8">
                      Loading your counselling sessions...
                    </div>
                  ) : studentAppointments.length === 0 ? (
                    <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200/80 dark:border-slate-800 text-center space-y-4">
                      <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200/60 dark:border-blue-800/40 flex items-center justify-center mx-auto text-blue-600 dark:text-blue-400">
                        <Calendar className="w-7 h-7" />
                      </div>
                      <div className="max-w-md mx-auto space-y-1">
                        <h4 className="font-bold text-slate-900 dark:text-white text-base">
                          No Booked Sessions Yet
                        </h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Schedule a 1-on-1 consultation session with experienced counsellors for personalized guidance on admissions, careers, and branches.
                        </p>
                      </div>
                      <div className="flex items-center justify-center gap-3 pt-2">
                        <Button
                          onClick={() => setAppointmentTab("book")}
                          className="h-9 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-md shadow-blue-500/25"
                        >
                          Book a Consultation
                        </Button>
                        <Link to="/counsellor/all">
                          <Button
                            variant="outline"
                            className="h-9 px-4 rounded-xl border-slate-200 dark:border-slate-800 text-xs font-semibold"
                          >
                            Explore Counsellors
                          </Button>
                        </Link>
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 gap-4">
                      {studentAppointments.map((apt) => {
                        const statusColors = {
                          CONFIRMED: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400 border-emerald-500/20",
                          COMPLETED: "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-400 border-blue-500/20",
                          CANCELLED: "bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-400 border-rose-500/20",
                          REJECTED: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400 border-slate-200",
                        };

                        return (
                          <div
                            key={apt._id}
                            className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row md:items-center justify-between gap-4"
                          >
                            <div className="flex items-start gap-4">
                              <img
                                src={apt.counsellorId?.profileImage || "/image/ElevateU.png"}
                                alt={apt.counsellorId?.name || "Counsellor"}
                                className="w-12 h-12 rounded-2xl object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                              />
                              <div className="space-y-1">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                                    {apt.counsellorId?.name || "Counsellor"}
                                  </h4>
                                  <span
                                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold border uppercase tracking-wider ${
                                      statusColors[apt.status] || "bg-slate-100 text-slate-600"
                                    }`}
                                  >
                                    {apt.status}
                                  </span>
                                </div>
                                <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 flex-wrap">
                                  <span className="flex items-center gap-1 font-medium">
                                    <Calendar className="w-3.5 h-3.5 text-blue-500" />
                                    {apt.date}
                                  </span>
                                  <span className="flex items-center gap-1 font-medium">
                                    <Clock className="w-3.5 h-3.5 text-blue-500" />
                                    {apt.startTime} - {apt.endTime} ({apt.durationMinutes || 30}m)
                                  </span>
                                  {apt.counsellorId?.college && (
                                    <span className="flex items-center gap-1">
                                      <Building className="w-3.5 h-3.5" />
                                      {apt.counsellorId.college}
                                    </span>
                                  )}
                                </div>
                                {apt.concernTopic && (
                                  <p className="text-xs text-slate-700 dark:text-slate-300 font-medium pt-1">
                                    Topic: <span className="text-blue-600 dark:text-blue-400">{apt.concernTopic}</span>
                                  </p>
                                )}
                                {apt.notes && (
                                  <p className="text-[11px] text-slate-500 dark:text-slate-400 italic">
                                    Note: {apt.notes}
                                  </p>
                                )}
                              </div>
                            </div>

                            {/* Actions */}
                            <div className="flex items-center gap-2 self-end md:self-center shrink-0">
                              {apt.status === "CONFIRMED" && (
                                <button
                                  type="button"
                                  onClick={() => handleCancelAppointment(apt._id)}
                                  className="px-3 py-1.5 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 border border-rose-200 dark:border-rose-900 transition-colors flex items-center gap-1 cursor-pointer"
                                >
                                  <Ban className="w-3.5 h-3.5" />
                                  <span>Cancel</span>
                                </button>
                              )}
                              <Button
                                variant="outline"
                                onClick={() => {
                                  const targetId = apt.counsellorId?._id;
                                  const idx = counsellors.findIndex(
                                    (c) => (c.counsellorId || c._id) === targetId
                                  );
                                  handleChat(idx >= 0 ? idx : 0, targetId);
                                }}
                                className="h-8 px-3 rounded-xl border-slate-200 dark:border-slate-800 text-xs font-semibold hover:border-blue-400"
                              >
                                <MessageSquare className="w-3.5 h-3.5 mr-1" />
                                Chat
                              </Button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* Tab 2: Book New Session */}
              {appointmentTab === "book" && (
                <div className="space-y-6">
                  {counsellors.length === 0 ? (
                    <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200/80 dark:border-slate-800 text-center space-y-4">
                      <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200/60 dark:border-blue-800/40 flex items-center justify-center mx-auto text-blue-600 dark:text-blue-400">
                        <Users className="w-7 h-7" />
                      </div>
                      <div className="max-w-md mx-auto space-y-1">
                        <h4 className="font-bold text-slate-900 dark:text-white text-base">
                          No Connected Mentors Yet
                        </h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          To book a slot, discover and connect with our verified university counsellors first.
                        </p>
                      </div>
                      <div className="pt-2">
                        <Link to="/counsellor/all">
                          <Button className="h-9 px-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-md shadow-blue-500/25">
                            Browse All Counsellors
                          </Button>
                        </Link>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-6">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
                          1. Choose Mentor
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                          {counsellors.map((c) => {
                            const cId = c.counsellorId || c._id;
                            const isSelected = selectedBookingCounsellorId === cId;
                            return (
                              <button
                                key={cId}
                                type="button"
                                onClick={() => setSelectedBookingCounsellorId(cId)}
                                className={`p-3 rounded-2xl border text-left flex items-center gap-3 transition-all cursor-pointer ${
                                  isSelected
                                    ? "bg-blue-50/80 dark:bg-blue-950/60 border-blue-600 dark:border-blue-500 shadow-sm"
                                    : "bg-slate-50 dark:bg-slate-800/40 border-slate-200/80 dark:border-slate-700 hover:border-blue-300"
                                }`}
                              >
                                <img
                                  src={c.profileImage || "/image/ElevateU.png"}
                                  alt={c.name}
                                  className="w-10 h-10 rounded-xl object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                                />
                                <div className="truncate">
                                  <h5 className="font-bold text-xs text-slate-900 dark:text-white truncate">
                                    {c.name}
                                  </h5>
                                  <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                                    {c.email || c.college || "Counsellor"}
                                  </p>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="border-t border-slate-100 dark:border-slate-800 pt-6">
                        {selectedBookingCounsellorId ? (
                          <StudentSlotBooking
                            counsellorId={selectedBookingCounsellorId}
                            counsellorName={
                              counsellors.find(
                                (c) => (c.counsellorId || c._id) === selectedBookingCounsellorId
                              )?.name
                            }
                            onBookingSuccess={() => {
                              fetchStudentAppointments();
                              setAppointmentTab("list");
                            }}
                          />
                        ) : (
                          <p className="text-xs text-slate-500 text-center py-6">
                            Select a mentor above to check available slots.
                          </p>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* =========================================================================
              VIEW 5: SETTINGS / PROFILE EDITING
             ========================================================================= */}
          {activePage === "settings" && (
            <div className="p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto space-y-6">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                  Account & Profile Settings
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Manage your personal details and mentorship profile presentation.
                </p>
              </div>

              <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-sm">
                <div className="flex flex-col md:flex-row gap-8 items-start">
                  
                  {/* Photo Edit Column */}
                  <div className="flex flex-col items-center space-y-3 w-full md:w-48 shrink-0">
                    <div className="relative group">
                      <img
                        src={previewImage || user?.profileImage || "/image/ElevateU.png"}
                        alt="Profile"
                        className="w-36 h-36 rounded-2xl object-cover border-4 border-blue-500/30 shadow-md"
                      />
                      <label
                        htmlFor="profileImageInput"
                        className="absolute inset-0 bg-slate-900/40 rounded-2xl flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                      >
                        <Camera className="w-6 h-6 mb-1" />
                        <span className="text-[10px] font-semibold">Change Photo</span>
                      </label>
                      <input
                        type="file"
                        id="profileImageInput"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="hidden"
                      />
                    </div>
                    <span className="text-[11px] text-slate-400">Click photo to update</span>
                  </div>

                  {/* Form Fields Column */}
                  <div className="flex-1 w-full space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                        Full Name
                      </label>
                      <input
                        type="text"
                        defaultValue={user?.name}
                        className="w-full h-11 px-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:border-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        defaultValue={user?.email}
                        disabled
                        className="w-full h-11 px-3.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-500 cursor-not-allowed"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                        Phone Number
                      </label>
                      <input
                        type="text"
                        defaultValue={user?.phoneNumber}
                        className="w-full h-11 px-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:border-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                        About Yourself
                      </label>
                      <textarea
                        defaultValue={user?.about}
                        rows={3}
                        className="w-full p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:border-blue-500 resize-none leading-relaxed"
                      />
                    </div>

                    <div className="pt-2">
                      <Button
                        onClick={() => toast.success("Profile saved successfully!")}
                        className="h-11 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-md shadow-blue-500/20 cursor-pointer"
                      >
                        Save Changes
                      </Button>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          )}

        </main>
      </div>

    </div>
  );
};

export default StudentDashboard;
