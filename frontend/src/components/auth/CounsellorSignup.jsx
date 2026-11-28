import React, { useEffect, useState } from "react";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useNavigate, Link } from "react-router-dom";
import { COUNSELLOR_API_END_POINT } from "../../utils/constant.js";
import axios from "axios";
import { toast } from "sonner";
import Loader from "../ui/Loader";
import { 
  User, 
  Mail, 
  Phone, 
  Lock, 
  Eye, 
  EyeOff, 
  CheckCircle2, 
  GraduationCap, 
  Briefcase, 
  ShieldCheck, 
  Sparkles, 
  KeyRound,
  Building,
  Award,
  Calendar,
  FileCheck
} from "lucide-react";

const CounsellorSignup = () => {
  const [input, setInput] = useState({
    name: "",
    email: "",
    gender: "",
    phoneNumber: "",
    password: "",
    otp: "",
    collegeName: "",
    branch: "",
    examName: "",
    rank: "",
    passoutYear: "",
    about: "",
    registrationNumber: "",
    profileImage: null,
    collegeIdCard: null,
    rankCard: null,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isOTPRequested, setIsOTPRequested] = useState(false);
  const [isOTPVerified, setIsOTPVerified] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(false);
  const [countdown, setCountdown] = useState(60);
  const [loader, setLoader] = useState(false);
  const navigate = useNavigate();

  const changeEventHandler = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setInput({ ...input, [name]: files[0] });
    } else {
      setInput({ ...input, [name]: value });
    }
  };

  // Function to send OTP to email
  const sendOTPHandler = async (e) => {
    e.preventDefault();
    if (!input.email.endsWith("@gmail.com")) {
      toast.error("Only @gmail.com email addresses are allowed.");
      return; // Stop if email is not Gmail
    }
    console.log(COUNSELLOR_API_END_POINT);

    try {
      setLoader(true);
      const otpRes = await axios.post(`${COUNSELLOR_API_END_POINT}/send-otp`, {
        email: input.email,
      });

      if (otpRes.data.success) {
        setIsOTPRequested(true); // Mark OTP as requested
        setResendCooldown(true);
        setCountdown(60);
        toast.success("OTP sent to your email. Please check your inbox.");
      } else {
        toast.error("Failed to send OTP.");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "An error occurred.");
    } finally {
      setLoader(false);
    }
  };

  //function for resend OTP
  const resendOTPHandler = async (e) => {
    e.preventDefault();

    try {
      setLoader(true);
      const resendRes = await axios.post(
        `${COUNSELLOR_API_END_POINT}/resend-otp`,
        { email: input.email }
      );
      if (resendRes.data.success) {
        setIsOTPRequested(true);
        setIsOTPVerified(false);
        setResendCooldown(true);
        setCountdown(60);
        toast.success("New OTP sent successfully.");
      } else {
        toast.error("Failed to resend OTP.");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "An error occurred.");
    } finally {
      setLoader(false);
    }
  };

  // Function to verify OTP
  const verifyOTPHandler = async (e) => {
    e.preventDefault();

    try {
      setLoader(true);
      const verifyRes = await axios.post(
        `${COUNSELLOR_API_END_POINT}/verify-otp`,
        { email: input.email, otp: input.otp }
      );

      if (verifyRes.data.success) {
        setIsOTPVerified(true); // Mark OTP as verified
        toast.success("OTP verified successfully. You can now fill the form.");
      } else {
        toast.error("Invalid OTP. Please try again.");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "An error occurred.");
    } finally {
      setLoader(false);
    }
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    Object.keys(input).forEach((key) => {
      formData.append(key, input[key]);
    });

    try {
      setLoader(true);
      const res = await axios.post(
        `${COUNSELLOR_API_END_POINT}/register`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          withCredentials: true,
        }
      );
      if (res.data.success) {
        toast.success(res.data.message);
        navigate("/");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong!");
    } finally {
      setLoader(false);
    }
  };

  //useEffect for resend otp timer
  useEffect(() => {
    let timer;
    if (resendCooldown) {
      timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev === 1) {
            clearInterval(timer);
            setResendCooldown(false);
            return 60;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [resendCooldown]);

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-24 sm:py-28 font-primary bg-slate-50/50 dark:bg-slate-950/50">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200/80 dark:border-slate-800/80 overflow-hidden">
        
        {/* Left Side: Brand Banner */}
        <div className="lg:col-span-4 bg-gradient-to-br from-indigo-700 via-blue-800 to-slate-900 p-8 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-white/10 blur-2xl pointer-events-none"></div>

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
                Counsellor Registration
              </span>
              <h2 className="text-2xl font-extrabold text-white leading-tight">
                Join our elite mentor network.
              </h2>
              <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed">
                Connect with aspiring students across India. Provide guidance on engineering, medical, and management admissions.
              </p>
            </div>
          </div>

          <div className="relative z-10 mt-8 pt-6 border-t border-white/20 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                <FileCheck className="w-3.5 h-3.5 text-emerald-300" />
              </div>
              <span className="text-xs text-blue-50 font-medium">Official ID & Rank Verification</span>
            </div>
            <div className="flex items-center gap-2.5">
              <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              </div>
              <span className="text-xs text-blue-50 font-medium">Flexible Slot Booking Console</span>
            </div>
          </div>
        </div>

        {/* Right Side: Signup Form */}
        <div className="lg:col-span-8 p-6 sm:p-10 flex flex-col justify-center">
          {/* Role Switching Tabs */}
          <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl mb-8">
            <button
              type="button"
              onClick={() => navigate("/student/signup")}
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
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Counsellor Application</h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              Verify your email and submit your academic credentials for peer review.
            </p>
          </div>

          <form onSubmit={submitHandler} className="space-y-4">
            {/* Step 1: Email & OTP Verification */}
            <div className="p-4 rounded-2xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-200/60 dark:border-blue-900/60 space-y-3">
              <div>
                <div className="flex items-center justify-between">
                  <Label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                    Gmail Address
                  </Label>
                  {isOTPVerified && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Email Verified
                    </span>
                  )}
                </div>
                <div className="flex gap-2 mt-1.5">
                  <div className="relative flex-1">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Mail className="w-4 h-4" />
                    </div>
                    <Input
                      type="email"
                      value={input.email}
                      name="email"
                      onChange={changeEventHandler}
                      placeholder="demo123@gmail.com"
                      disabled={isOTPVerified}
                      className="pl-10 h-11 rounded-xl bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-sm"
                    />
                  </div>

                  {isOTPRequested ? (
                    <Button
                      type="button"
                      onClick={resendOTPHandler}
                      disabled={resendCooldown || isOTPVerified}
                      variant="outline"
                      className={`h-11 px-4 rounded-xl text-xs font-semibold border-rose-300 text-rose-600 hover:bg-rose-50 dark:border-rose-800 dark:text-rose-400 ${
                        isOTPVerified ? "hidden" : ""
                      }`}
                    >
                      Resend
                    </Button>
                  ) : (
                    <Button
                      type="button"
                      onClick={sendOTPHandler}
                      disabled={isOTPRequested}
                      className="h-11 px-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium text-xs sm:text-sm shadow-sm cursor-pointer"
                    >
                      Send OTP
                    </Button>
                  )}
                </div>
              </div>

              {!isOTPVerified && resendCooldown && isOTPRequested && (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  You can request a new OTP in <span className="font-semibold text-rose-600">{countdown}s</span>
                </p>
              )}

              {/* OTP Input Field */}
              {isOTPRequested && !isOTPVerified && (
                <div>
                  <Label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                    Enter OTP
                  </Label>
                  <div className="flex gap-2 mt-1.5">
                    <div className="relative flex-1">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                        <KeyRound className="w-4 h-4" />
                      </div>
                      <Input
                        type="text"
                        value={input.otp}
                        name="otp"
                        onChange={changeEventHandler}
                        placeholder="6-digit OTP"
                        className="pl-10 h-11 rounded-xl bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-sm"
                      />
                    </div>
                    <Button
                      type="button"
                      onClick={verifyOTPHandler}
                      className="h-11 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs sm:text-sm shadow-sm cursor-pointer"
                    >
                      Verify OTP
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Personal Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                  Full Name
                </Label>
                <div className="relative mt-1.5">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <User className="w-4 h-4" />
                  </div>
                  <Input
                    type="text"
                    name="name"
                    value={input.name}
                    onChange={changeEventHandler}
                    placeholder="Enter your name"
                    required
                    className="pl-10 h-11 rounded-xl bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-sm"
                  />
                </div>
              </div>

              <div>
                <Label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                  Phone Number
                </Label>
                <div className="relative mt-1.5">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Phone className="w-4 h-4" />
                  </div>
                  <Input
                    type="text"
                    value={input.phoneNumber}
                    name="phoneNumber"
                    onChange={changeEventHandler}
                    placeholder="7070707709"
                    className="pl-10 h-11 rounded-xl bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-sm"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                  Gender
                </Label>
                <select
                  name="gender"
                  value={input.gender}
                  onChange={changeEventHandler}
                  className="w-full h-11 px-3.5 mt-1.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:border-blue-500"
                  required
                >
                  <option value="">Select Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="prefer_not_to_say">Prefer not to say</option>
                </select>
              </div>

              <div>
                <Label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                  Password
                </Label>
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
                    className="pl-10 pr-10 h-11 rounded-xl bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-sm"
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
            </div>

            {/* Academic & College Background */}
            <div className="pt-2">
              <h3 className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2">
                Academic & Institution Details
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                    Current College Name
                  </Label>
                  <Input
                    type="text"
                    name="collegeName"
                    value={input.collegeName}
                    onChange={changeEventHandler}
                    placeholder="IIT / NIT / BITS / State College"
                    required
                    className="mt-1.5 h-11 rounded-xl bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-sm"
                  />
                </div>

                <div>
                  <Label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                    Branch / Stream
                  </Label>
                  <Input
                    type="text"
                    name="branch"
                    value={input.branch}
                    onChange={changeEventHandler}
                    placeholder="Computer Science, Mechanical, etc."
                    required
                    className="mt-1.5 h-11 rounded-xl bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-sm"
                  />
                </div>

                <div>
                  <Label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                    Competitive Exam
                  </Label>
                  <select
                    name="examName"
                    value={input.examName}
                    onChange={changeEventHandler}
                    className="w-full h-11 px-3.5 mt-1.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:border-blue-500"
                    required
                  >
                    <option value="">Select Exam</option>
                    <option value="JEE">JEE (Engineering UG)</option>
                    <option value="OJEE">OJEE (State UG Entrance)</option>
                    <option value="NEET">NEET (Medical UG)</option>
                    <option value="BITSAT">BITSAT (Engineering UG)</option>
                    <option value="VITEEE">VITEEE (Engineering UG)</option>
                    <option value="SRMJEEE">SRMJEEE (Engineering UG)</option>
                    <option value="CUET UG">CUET UG (Central Universities)</option>
                    <option value="CLAT">CLAT (Law UG)</option>
                    <option value="AILET">AILET (Law UG)</option>
                    <option value="NDA">NDA (Defense UG)</option>
                    <option value="IPU CET">IPU CET (Various UG Courses)</option>
                    <option value="NIFT">NIFT (Fashion Design UG)</option>
                    <option value="NID">NID (Design UG)</option>
                    <option value="ICAR UG">ICAR AIEEA UG</option>
                    <option value="GATE">GATE (Engineering PG)</option>
                    <option value="CAT">CAT (MBA PG)</option>
                    <option value="MAT">MAT (MBA PG)</option>
                    <option value="XAT">XAT (MBA PG)</option>
                    <option value="CMAT">CMAT (MBA PG)</option>
                    <option value="GRE">GRE (International PG)</option>
                    <option value="GMAT">GMAT (MBA International)</option>
                    <option value="NET">UGC NET (PG/PhD)</option>
                    <option value="IIT JAM">IIT JAM (MSc PG)</option>
                    <option value="TANCET">TANCET (State PG)</option>
                    <option value="AP PGCET">AP PGCET (State PG)</option>
                    <option value="TS PGCET">TS PGCET (State PG)</option>
                    <option value="CUET PG">CUET PG (Central Universities)</option>
                    <option value="ICAR PG">ICAR AIEEA PG</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <Label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                    Exam Rank
                  </Label>
                  <Input
                    type="number"
                    name="rank"
                    value={input.rank}
                    onChange={changeEventHandler}
                    placeholder="e.g. 1540"
                    required
                    className="mt-1.5 h-11 rounded-xl bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-sm"
                  />
                </div>

                <div>
                  <Label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                    Passout Year
                  </Label>
                  <Input
                    type="number"
                    name="passoutYear"
                    value={input.passoutYear}
                    onChange={changeEventHandler}
                    placeholder="e.g. 2025"
                    required
                    className="mt-1.5 h-11 rounded-xl bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-sm"
                  />
                </div>

                <div>
                  <Label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                    College Registration Number
                  </Label>
                  <Input
                    type="text"
                    name="registrationNumber"
                    value={input.registrationNumber}
                    onChange={changeEventHandler}
                    placeholder="College Reg / Roll No"
                    required
                    className="mt-1.5 h-11 rounded-xl bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-sm"
                  />
                </div>
              </div>
            </div>

            <div>
              <Label className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                About Yourself & Mentorship Background
              </Label>
              <textarea
                name="about"
                value={input.about}
                onChange={changeEventHandler}
                placeholder="Describe your counselling focus, college experience, and guidance methodology..."
                className="w-full mt-1.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:border-blue-500"
                rows="3"
                required
              ></textarea>
            </div>

            {/* Document Verification Uploads */}
            <div className="pt-2">
              <h3 className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2">
                Document Uploads (Verification)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                  <Label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                    Profile Photo
                  </Label>
                  <Input
                    type="file"
                    name="profileImage"
                    accept="image/*"
                    onChange={changeEventHandler}
                    className="text-xs h-9 p-1"
                    required
                  />
                </div>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                  <Label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                    College ID Card
                  </Label>
                  <Input
                    type="file"
                    name="collegeIdCard"
                    accept="image/*"
                    onChange={changeEventHandler}
                    className="text-xs h-9 p-1"
                    required
                  />
                </div>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                  <Label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                    Exam Rank Card
                  </Label>
                  <Input
                    type="file"
                    name="rankCard"
                    accept="image/*"
                    onChange={changeEventHandler}
                    className="text-xs h-9 p-1"
                    required
                  />
                </div>
              </div>
            </div>

            <Button
              type="submit"
              disabled={!isOTPVerified || loader}
              className={`w-full h-11 mt-2 rounded-xl text-white font-semibold text-sm shadow-lg transition-all ${
                isOTPVerified
                  ? "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-blue-500/25 active:scale-[0.99] cursor-pointer"
                  : "bg-slate-300 dark:bg-slate-700 cursor-not-allowed shadow-none"
              }`}
            >
              {loader ? "Submitting Application..." : "Submit Counsellor Registration"}
            </Button>

            {!isOTPVerified && (
              <p className="text-center text-xs font-medium text-rose-500 dark:text-rose-400">
                * Please verify your Gmail with OTP above to enable form submission.
              </p>
            )}
          </form>

          <p className="text-center text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-6">
            Already registered as a Counsellor?{" "}
            <Link to="/counsellor/login" className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">
              Log in here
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

export default CounsellorSignup;
