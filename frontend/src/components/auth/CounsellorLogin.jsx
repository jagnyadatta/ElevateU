import React, { useEffect, useState } from "react";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useNavigate, Link } from "react-router-dom";
import { COUNSELLOR_API_END_POINT } from "../../utils/constant.js";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setUser } from "@/redux/authSlice";
import { toast } from "sonner";
import Loader from "../ui/Loader";
import CounsellorVerificationPending from "../Career/CounsellorVerificationPending";
import { Eye, EyeOff, Mail, Lock, Briefcase, GraduationCap, ShieldCheck, CheckCircle2 } from "lucide-react";

const CounsellorLogin = () => {
  const [input, setInput] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loader, setLoader] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const { user } = useSelector((store) => store.auth);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      setLoader(true);
      const res = await axios.post(`${COUNSELLOR_API_END_POINT}/login`, input, {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      });
      if (res.data.success) {
        if (res.data.userDetails.verification === "pending") {
          setIsVerified(true);
          toast.success("Your account is under verification!");
        } else {
          setIsVerified(false);
          dispatch(setUser(res.data.userDetails));
          navigate("/");
          toast.success(res.data.message);
        }
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong!");
    } finally {
      setLoader(false);
    }
  };

  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, [user]);

  if (isVerified) {
    return <CounsellorVerificationPending />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-24 sm:py-28 font-primary bg-slate-50/50 dark:bg-slate-950/50">
      <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200/80 dark:border-slate-800/80 overflow-hidden">
        
        {/* Left Side: Brand & Visual Banner */}
        <div className="lg:col-span-5 bg-gradient-to-br from-indigo-600 via-blue-700 to-slate-900 p-8 sm:p-10 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-white/10 blur-2xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 rounded-full bg-blue-500/20 blur-2xl pointer-events-none"></div>

          <div className="relative z-10">
            <Link to="/" className="inline-flex items-center gap-2.5 mb-8">
              <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md p-1.5 flex items-center justify-center">
                <img src="/image/ElevateU.png" alt="ElevateU" className="w-full h-full object-contain" />
              </div>
              <span className="font-extrabold text-xl tracking-tight text-white">ElevateU</span>
            </Link>

            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-xs font-semibold text-blue-100">
                <ShieldCheck className="w-3.5 h-3.5" />
                Counsellor Console
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                Guide the next generation of achievers.
              </h2>
              <p className="text-sm text-blue-100/90 leading-relaxed">
                Manage appointment slots, deliver one-on-one video counselling sessions, and help students select their dream colleges.
              </p>
            </div>
          </div>

          <div className="relative z-10 mt-8 pt-6 border-t border-white/20 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4 text-emerald-300" />
              </div>
              <span className="text-xs text-blue-50 font-medium">Verified institution badge & recognition</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4 text-emerald-300" />
              </div>
              <span className="text-xs text-blue-50 font-medium">Direct student consultation scheduling</span>
            </div>
          </div>
        </div>

        {/* Right Side: Authentication Form */}
        <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center">
          {/* Role Switching Tabs */}
          <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl mb-8">
            <button
              type="button"
              onClick={() => navigate("/student/login")}
              className="flex-1 py-2.5 px-3 rounded-xl text-slate-600 dark:text-slate-400 font-medium text-xs sm:text-sm hover:text-slate-900 dark:hover:text-white flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <GraduationCap className="w-4 h-4" />
              <span>Student</span>
            </button>
            <button
              type="button"
              className="flex-1 py-2.5 px-3 rounded-xl bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 font-semibold text-xs sm:text-sm shadow-sm flex items-center justify-center gap-2 transition-all cursor-default"
            >
              <Briefcase className="w-4 h-4" />
              <span>Counsellor</span>
            </button>
          </div>

          <div className="mb-6">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Counsellor Login</h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              Sign in to manage your student mentorship dashboard.
            </p>
          </div>

          <form onSubmit={submitHandler} className="space-y-4">
            <div>
              <Label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                Email Address
              </Label>
              <div className="relative mt-1.5">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Mail className="w-4 h-4" />
                </div>
                <Input
                  type="email"
                  value={input.email}
                  name="email"
                  onChange={changeEventHandler}
                  placeholder="demo123@gmail.com"
                  required
                  className="pl-10 h-11 rounded-xl bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 focus:border-blue-500 focus:ring-blue-500 text-sm"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <Label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                  Password
                </Label>
                <Link
                  to="/counsellor/forgot-password"
                  className="text-xs text-blue-600 dark:text-blue-400 hover:underline font-medium"
                >
                  Forgot Password?
                </Link>
              </div>
              <div className="relative mt-1.5">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-4 h-4" />
                </div>
                <Input
                  type={showPassword ? "text" : "password"}
                  value={input.password}
                  name="password"
                  onChange={changeEventHandler}
                  placeholder="••••••••••••"
                  required
                  className="pl-10 pr-10 h-11 rounded-xl bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 focus:border-blue-500 focus:ring-blue-500 text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              disabled={loader}
              className="w-full h-11 mt-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold text-sm shadow-lg shadow-blue-500/25 active:scale-[0.99] transition-all cursor-pointer"
            >
              {loader ? "Logging in..." : "Access Counsellor Dashboard"}
            </Button>
          </form>

          <p className="text-center text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-6">
            New Counsellor?{" "}
            <Link to="/counsellor/signup" className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">
              Register as Counsellor
            </Link>
          </p>
        </div>
      </div>

      {loader && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-xl">
            <Loader />
          </div>
        </div>
      )}
    </div>
  );
};

export default CounsellorLogin;
