import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "sonner";
import BackgroundImage from "../shared/BackgroundImage";
import { GraduationCap, Briefcase, ArrowRight, ShieldCheck, Sparkles, CheckCircle2 } from "lucide-react";

const LoginChoice = () => {
  const [role, setRole] = useState("student");
  const navigate = useNavigate();

  const handleContinue = () => {
    if (!role) {
      toast.error("Please select an option.");
    } else {
      if (role === "student") {
        navigate("/student/login");
      } else {
        navigate("/counsellor/login");
      }
    }
  };

  return (
    <>
      <div className="flex items-center justify-center min-h-screen px-4 py-28 relative z-10 font-primary">
        <div className="w-full max-w-2xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl p-6 sm:p-10 rounded-3xl shadow-2xl border border-slate-200/80 dark:border-slate-800/80 transition-all">
          
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Authentication Portal</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Welcome back to <span className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">ElevateU</span>
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-md mx-auto">
              Select your role to access your personalized learning dashboard or counselling console.
            </p>
          </div>

          {/* Interactive Role Selection Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {/* Student Card */}
            <div
              onClick={() => setRole("student")}
              className={`relative flex flex-col p-5 rounded-2xl border-2 cursor-pointer transition-all duration-200 select-none ${
                role === "student"
                  ? "border-blue-600 bg-blue-50/50 dark:bg-blue-950/30 shadow-md shadow-blue-500/10"
                  : "border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40"
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  role === "student"
                    ? "bg-blue-600 text-white"
                    : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
                }`}>
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div className={`w-6 h-6 rounded-full flex items-center justify-center border-2 ${
                  role === "student"
                    ? "border-blue-600 bg-blue-600 text-white"
                    : "border-slate-300 dark:border-slate-600"
                }`}>
                  {role === "student" && <CheckCircle2 className="w-4 h-4" />}
                </div>
              </div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">Student</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Explore career paths, book 1-on-1 mentorship, and get AI recommendations.
              </p>
            </div>

            {/* Counsellor Card */}
            <div
              onClick={() => setRole("counsellor")}
              className={`relative flex flex-col p-5 rounded-2xl border-2 cursor-pointer transition-all duration-200 select-none ${
                role === "counsellor"
                  ? "border-blue-600 bg-blue-50/50 dark:bg-blue-950/30 shadow-md shadow-blue-500/10"
                  : "border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40"
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  role === "counsellor"
                    ? "bg-blue-600 text-white"
                    : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
                }`}>
                  <Briefcase className="w-6 h-6" />
                </div>
                <div className={`w-6 h-6 rounded-full flex items-center justify-center border-2 ${
                  role === "counsellor"
                    ? "border-blue-600 bg-blue-600 text-white"
                    : "border-slate-300 dark:border-slate-600"
                }`}>
                  {role === "counsellor" && <CheckCircle2 className="w-4 h-4" />}
                </div>
              </div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">Counsellor</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Manage sessions, mentor students, and share academic guidance.
              </p>
            </div>
          </div>

          {/* Continue Button */}
          <button
            onClick={handleContinue}
            className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold text-base shadow-lg shadow-blue-500/25 active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Continue as {role === "student" ? "Student" : "Counsellor"}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <p className="text-center text-xs text-slate-500 dark:text-slate-400 mt-6">
            Don't have an account yet?{" "}
            <Link to="/choicesignup" className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>
      <BackgroundImage />
    </>
  );
};

export default LoginChoice;
