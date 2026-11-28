import React, { useEffect, useState } from "react";
import { Button } from "../ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import { useDispatch, useSelector } from "react-redux";
import { FIND_USER_API_END_POINT } from "@/utils/constant";
import axios from "axios";
import { toast } from "sonner";
import { setUser } from "@/redux/authSlice";
import ProfileButton from "../ui/ProfileButton";
import { useTheme } from "./ThemeContext";
import {
  Menu,
  X,
  Sun,
  Moon,
  Sparkles,
  Home as HomeIcon,
  Compass,
  Users,
  LogOut,
  User as UserIcon,
  ChevronRight,
  ShieldCheck,
  GraduationCap
} from "lucide-react";

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();

  const { user } = useSelector((store) => store.auth);
  const name = user?.name;
  const email = user?.email;
  const [imageLink, setImageLink] = useState(null);
  const [checkUser, setCheckUser] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  // console.log(user);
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
          setImageLink(check.user1.profileImage);
          setCheckUser("counsellor");
        }
        if (check.user2) {
          setImageLink(check.user2.profileImage);
          setCheckUser("student");
        }
      }
    } catch (error) {
      console.error("User fetch failed:", error);
    }
  };

  const logoutHandler = async () => {
    try {
      const res = await axios.get(`${FIND_USER_API_END_POINT}/v1/logout`, {
        withCredentials: true,
      });
      if (res.data.success) {
        dispatch(setUser(null));
        navigate("/");
        toast.success(res.data.message);
        setMobileMenuOpen(false);
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || "Logout failed");
    }
  };

  useEffect(() => {
    if (user?.profileImage) {
      setImageLink(user.profileImage);
    }
  }, [user]);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const logoSrc =
    theme === "dark" ? "/image/ElevateUNightMode.png" : "/image/ElevateU.png";

  const dashboardPath =
    user?.role === "counsellor"
      ? "/counsellor/dashboardcounsellor"
      : "/student/dashboard";

  return (
    <>
      <nav className="navbar w-[92vw] sm:w-[620px] md:w-[740px] lg:w-[940px] px-4 sm:px-6 py-2.5 font-primary bg-white/85 dark:bg-slate-900/85 backdrop-blur-md flex flex-row justify-between items-center border border-slate-200/80 dark:border-slate-800/80 rounded-full shadow-lg shadow-slate-200/50 dark:shadow-slate-950/60 transition-all duration-300">
        {/* Brand / Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div id="nav-logo" className="w-[38px] h-[38px] flex items-center justify-center rounded-xl p-1 bg-blue-50/60 dark:bg-blue-950/50 group-hover:scale-105 transition-transform duration-200">
            <img src={logoSrc} alt="Logo" className="w-full h-full object-contain" />
          </div>
          {/* <span className="font-extrabold text-lg sm:text-xl tracking-tight bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent hidden min-[380px]:inline-block">
            ElevateU
          </span> */}
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center">
          <ul className="flex flex-row items-center gap-1.5 font-medium text-slate-700 dark:text-slate-200 text-sm">
            <HashLink smooth to="/#home">
              <li className="px-3 py-1.5 rounded-full hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50/80 dark:hover:bg-slate-800/80 transition-all duration-200 cursor-pointer flex items-center gap-1.5">
                <HomeIcon className="w-3.5 h-3.5" />
                <span>Home</span>
              </li>
            </HashLink>
            <HashLink smooth to="/#services">
              <li className="px-3 py-1.5 rounded-full hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50/80 dark:hover:bg-slate-800/80 transition-all duration-200 cursor-pointer flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5" />
                <span>Services</span>
              </li>
            </HashLink>
            <HashLink smooth to="/#aboutus">
              <li className="px-3 py-1.5 rounded-full hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50/80 dark:hover:bg-slate-800/80 transition-all duration-200 cursor-pointer flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5" />
                <span>About Us</span>
              </li>
            </HashLink>
            {/* <li className="hover:bg-[#ced9ff] p-2 rounded-3xl transition ease-in duration-250 cursor-pointer">
                <a href="#contactus">Contact Us</a>
              </li> */}
            <Link to="/aisuggest">
              <li className="px-3 py-1.5 rounded-full text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 dark:hover:bg-blue-900/60 font-semibold transition-all duration-200 cursor-pointer flex items-center gap-1.5 shadow-sm border border-blue-200/50 dark:border-blue-800/50">
                <Sparkles className="w-3.5 h-3.5 text-blue-500 animate-pulse" />
                <span>AI Suggest</span>
              </li>
            </Link>
            {/* <li className="hover:bg-[#ced9ff] p-2 rounded-3xl transition ease-in duration-250 cursor-pointer">
                <Link to="/elevateu/admin/login">
                  Admin
                </Link>
              </li> */}
          </ul>
        </div>

        {/* Right Side Actions: Theme Toggle, Auth Buttons, User Profile */}
        <div className="flex items-center gap-2">
          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="w-9 h-9 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-slate-200/60 dark:border-slate-700/60"
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-slate-700" />
            )}
          </button>

          {!user ? (
            <div className="hidden sm:flex items-center gap-2 pl-1">
              <Link to="/choicesignup">
                <Button
                  variant="ghost"
                  className="rounded-full px-4 h-9 font-medium text-slate-700 dark:text-slate-200 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-slate-800 transition-all cursor-pointer text-sm"
                >
                  Sign Up
                </Button>
              </Link>
              <Link to="/choicelogin">
                <Button
                  className="rounded-full px-5 h-9 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium shadow-md shadow-blue-500/20 active:scale-95 transition-all cursor-pointer text-sm"
                >
                  Login
                </Button>
              </Link>
            </div>
          ) : (
            <div className="hidden sm:flex items-center">
              <Popover>
                <PopoverTrigger>
                  <div className="relative group cursor-pointer focus:outline-none">
                    <div className="w-10 h-10 rounded-full ring-2 ring-blue-500/40 dark:ring-blue-400/50 p-0.5 overflow-hidden transition-all duration-200 group-hover:ring-blue-600 shadow-sm">
                      <img
                        src={user?.profileImage || imageLink || "/image/ElevateU.png"}
                        alt="profileImage"
                        className="w-full h-full object-cover rounded-full"
                      />
                    </div>
                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white dark:border-slate-900 rounded-full"></span>
                  </div>
                </PopoverTrigger>
                <PopoverContent className="w-[320px] p-0 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl overflow-hidden mt-2">
                  <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4 text-white">
                    <div className="flex items-center gap-3">
                      <div className="w-14 h-14 rounded-full border-2 border-white/80 overflow-hidden shadow-md bg-white">
                        <img
                          src={user?.profileImage || imageLink || "/image/ElevateU.png"}
                          alt="profileImage"
                          className="w-full h-full rounded-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-base truncate">{name || "User"}</h4>
                        <p className="text-xs text-blue-100 truncate">{email}</p>
                        <span className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-white/20 text-white backdrop-blur-sm">
                          {user?.role === "counsellor" ? (
                            <ShieldCheck className="w-3 h-3" />
                          ) : (
                            <GraduationCap className="w-3 h-3" />
                          )}
                          {user?.role || "Member"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 space-y-1">
                    <Link
                      to={dashboardPath}
                      className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-700 dark:text-slate-200 font-medium text-sm"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                          <UserIcon className="w-4 h-4" />
                        </div>
                        <span>Go to Dashboard</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    </Link>

                    <button
                      onClick={logoutHandler}
                      className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-rose-50 dark:hover:bg-rose-950/30 text-rose-600 dark:text-rose-400 transition-colors font-medium text-sm cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-rose-50 dark:bg-rose-950/60 flex items-center justify-center">
                          <LogOut className="w-4 h-4" />
                        </div>
                        <span>Logout</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-rose-300" />
                    </button>
                  </div>
                </PopoverContent>
              </Popover>
            </div>
          )}

          {/* Mobile Menu Toggle Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className="w-9 h-9 rounded-full flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-slate-200/60 dark:border-slate-700/60 cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Drawer / Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed top-20 left-1/2 -translate-x-1/2 w-[92vw] max-w-[420px] bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl p-4 z-50 animate-in fade-in slide-in-from-top-4 duration-200">
          <ul className="flex flex-col gap-1.5 font-medium text-slate-700 dark:text-slate-200 text-sm">
            <HashLink
              smooth
              to="/#home"
              onClick={() => setMobileMenuOpen(false)}
            >
              <li className="flex items-center gap-3 p-3 rounded-xl hover:bg-blue-50 dark:hover:bg-slate-800 transition-colors cursor-pointer">
                <HomeIcon className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>Home</span>
              </li>
            </HashLink>

            <HashLink
              smooth
              to="/#services"
              onClick={() => setMobileMenuOpen(false)}
            >
              <li className="flex items-center gap-3 p-3 rounded-xl hover:bg-blue-50 dark:hover:bg-slate-800 transition-colors cursor-pointer">
                <Compass className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>Services</span>
              </li>
            </HashLink>

            <HashLink
              smooth
              to="/#aboutus"
              onClick={() => setMobileMenuOpen(false)}
            >
              <li className="flex items-center gap-3 p-3 rounded-xl hover:bg-blue-50 dark:hover:bg-slate-800 transition-colors cursor-pointer">
                <Users className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>About Us</span>
              </li>
            </HashLink>

            <Link
              to="/aisuggest"
              onClick={() => setMobileMenuOpen(false)}
            >
              <li className="flex items-center gap-3 p-3 rounded-xl bg-blue-50/80 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 font-semibold hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors cursor-pointer">
                <Sparkles className="w-4 h-4 text-blue-500 animate-pulse" />
                <span>AI Suggestion</span>
              </li>
            </Link>

            {/* User Profile or Auth Links in Mobile Menu */}
            <div className="pt-3 mt-2 border-t border-slate-200 dark:border-slate-800">
              {!user ? (
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    to="/choicesignup"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Button
                      variant="outline"
                      className="w-full rounded-xl h-10 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200"
                    >
                      Sign Up
                    </Button>
                  </Link>
                  <Link
                    to="/choicelogin"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Button
                      className="w-full rounded-xl h-10 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium shadow-md shadow-blue-500/20"
                    >
                      Login
                    </Button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex items-center gap-3 p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                    <img
                      src={user?.profileImage || imageLink || "/image/ElevateU.png"}
                      alt="profileImage"
                      className="w-10 h-10 rounded-full object-cover border border-blue-500"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm text-slate-900 dark:text-white truncate">
                        {name || "User"}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {email}
                      </p>
                    </div>
                  </div>

                  <Link
                    to={dashboardPath}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Button
                      variant="outline"
                      className="w-full justify-start gap-2 rounded-xl h-10 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
                    >
                      <UserIcon className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      <span>Dashboard ({user?.role})</span>
                    </Button>
                  </Link>

                  <Button
                    onClick={logoutHandler}
                    variant="destructive"
                    className="w-full justify-start gap-2 rounded-xl h-10 bg-rose-600 hover:bg-rose-700 text-white mt-1"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </Button>
                </div>
              )}
            </div>
          </ul>
        </div>
      )}
    </>
  );
};

export default Navbar;
