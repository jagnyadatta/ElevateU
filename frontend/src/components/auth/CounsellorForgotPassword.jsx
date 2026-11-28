import React, { useState } from "react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import axios from "axios";
import { toast } from "sonner";
import { Link } from "react-router-dom";
import { COUNSELLOR_API_END_POINT } from "@/utils/constant";
import Loader from "../ui/Loader";
import { Mail, KeyRound, Lock, CheckCircle2, ArrowLeft, ShieldCheck, Briefcase } from "lucide-react";

const CounsellorForgotPassword = () => {
  const [loader, setLoader] = useState(false);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState("email"); // 'email' | 'otp' | 'reset' | 'done'
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSendOtp = async () => {
    if (!email) return toast.error("Please enter your email");

    try {
      setLoader(true);
      const res = await axios.post(
        `${COUNSELLOR_API_END_POINT}/forgot/send-otp`,
        { email }
      );
      if (res.data.success) {
        toast.success("OTP sent to your email");
        setStep("otp");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "User not found!");
    } finally {
      setLoader(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (!otp) return toast.error("Please enter the OTP");

    try {
      setLoader(true);
      const res = await axios.post(
        `${COUNSELLOR_API_END_POINT}/forgot/verify-otp`,
        { email, otp }
      );
      if (res.data.success) {
        toast.success("OTP verified!");
        setStep("reset");
      }
    } catch (error) {
      toast.error("Invalid or expired OTP");
    } finally {
      setLoader(false);
    }
  };

  const handleUpdatePassword = async () => {
    if (!newPassword || !confirmPassword) {
      return toast.error("Please fill both password fields");
    }

    if (newPassword !== confirmPassword) {
      return toast.error("Passwords do not match");
    }

    try {
      setLoader(true);
      const res = await axios.post(
        `${COUNSELLOR_API_END_POINT}/forgot/Update-password`,
        {
          email,
          password: newPassword,
        }
      );
      if (res.data.success) {
        toast.success("Password updated. Check your email.");
        setStep("done");
      }
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setLoader(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-24 sm:py-28 font-primary bg-slate-50/50 dark:bg-slate-950/50">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200/80 dark:border-slate-800/80 p-6 sm:p-8">
        
        <Link
          to="/counsellor/login"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 mb-6 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Counsellor Login</span>
        </Link>

        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto mb-3 shadow-sm border border-indigo-200/60 dark:border-indigo-800/60">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Reset Counsellor Password
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {step === "email" && "Enter your registered counsellor email to receive an OTP."}
            {step === "otp" && "Enter the verification code sent to your inbox."}
            {step === "reset" && "Create a secure new password for your account."}
            {step === "done" && "Password reset successfully!"}
          </p>
        </div>

        {step === "email" && (
          <div className="space-y-4">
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
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your registered email"
                  required
                  className="pl-10 h-11 rounded-xl bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-sm"
                />
              </div>
            </div>
            <Button
              onClick={handleSendOtp}
              disabled={loader}
              className="w-full h-11 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold text-sm shadow-lg shadow-blue-500/25 active:scale-[0.99] transition-all cursor-pointer"
            >
              {loader ? "Sending Code..." : "Send Verification Code"}
            </Button>
          </div>
        )}

        {step === "otp" && (
          <div className="space-y-4">
            <div>
              <Label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                Verification OTP
              </Label>
              <div className="relative mt-1.5">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <KeyRound className="w-4 h-4" />
                </div>
                <Input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="Enter 6-digit OTP"
                  className="pl-10 h-11 rounded-xl bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-sm"
                />
              </div>
            </div>
            <Button
              onClick={handleVerifyOtp}
              disabled={loader}
              className="w-full h-11 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold text-sm shadow-lg shadow-blue-500/25 active:scale-[0.99] transition-all cursor-pointer"
            >
              {loader ? "Verifying..." : "Verify Code"}
            </Button>
          </div>
        )}

        {step === "reset" && (
          <div className="space-y-4">
            <div>
              <Label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                New Password
              </Label>
              <div className="relative mt-1.5">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-4 h-4" />
                </div>
                <Input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter new password"
                  className="pl-10 h-11 rounded-xl bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-sm"
                />
              </div>
            </div>

            <div>
              <Label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                Confirm Password
              </Label>
              <div className="relative mt-1.5">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-4 h-4" />
                </div>
                <Input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm new password"
                  className="pl-10 h-11 rounded-xl bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-sm"
                />
              </div>
            </div>

            <Button
              onClick={handleUpdatePassword}
              disabled={loader}
              className="w-full h-11 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold text-sm shadow-lg shadow-blue-500/25 active:scale-[0.99] transition-all cursor-pointer"
            >
              {loader ? "Updating..." : "Update Password"}
            </Button>
          </div>
        )}

        {step === "done" && (
          <div className="text-center py-4 space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Your password has been successfully updated. You can now log in to the counsellor console.
            </p>
            <Link to="/counsellor/login">
              <Button className="w-full h-11 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold text-sm shadow-lg cursor-pointer">
                Proceed to Login
              </Button>
            </Link>
          </div>
        )}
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

export default CounsellorForgotPassword;
