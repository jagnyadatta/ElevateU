import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import Footer from "../shared/Footer";
import Navbar from "../shared/Navbar";
import Loader from "../ui/Loader";
import {
  FIND_USER_API_END_POINT,
  STUDENT_API_END_POINT,
} from "@/utils/constant";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import AleartLogin from "../ui/AleartLogin";
import { setUser } from "@/redux/authSlice";
import StudentSlotBooking from "../Home/StudentSlotBooking";
import { 
  Building, 
  GraduationCap, 
  Award, 
  ShieldCheck, 
  Star, 
  MessageSquare, 
  Calendar,
  CheckCircle2,
  ArrowLeft
} from "lucide-react";
import { Button } from "../ui/button";

const CounsellorProfile = () => {
  const concernsList = [
    "Branch vs. College trade-offs (IIT/NIT/BITS)",
    "Realistic curriculum rigor & academic workload",
    "On-campus placement statistics & internship hunt",
    "Postgraduate avenues (GATE, CAT, MS abroad)",
    "Hostel culture, clubs, and extracurricular life",
    "Specialized subject preparation & book recommendations",
  ];

  const { user } = useSelector((store) => store.auth);
  const [currUser, setCurrUser] = useState({});
  const [loader, setLoader] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const studentId = user?._id;
  const counsellorId = id;

  const handleOperation = async (studentId, counsellorId) => {
    if (user?.role === currUser.role) {
      toast.error(
        "You cannot chat with a counsellor!. You are a counsellor too!"
      );
    } else {
      try {
        const res = await axios.put(
          `${STUDENT_API_END_POINT}/add-counsellor/${studentId}/${counsellorId}`,
          {},
          { withCredentials: true }
        );

        if (res.data.success) {
          const updatedUserRes = await axios.post(
            `${FIND_USER_API_END_POINT}/find`,
            user,
            {
              headers: { "Content-Type": "application/json" },
              withCredentials: true,
            }
          );

          if (updatedUserRes.data.success) {
            const updatedUser =
              updatedUserRes.data.user1 || updatedUserRes.data.user2;
            dispatch(setUser(updatedUser));
          }

          toast.success("Counsellor connected successfully!");
          navigate("/student/dashboard");
        }
      } catch (err) {
        const backendMessage =
          err?.response?.data?.message || "Something went wrong.";
        toast.error(backendMessage);
        navigate("/student/dashboard");
      }
    }
  };

  const fetchUser = async () => {
    try {
      setLoader(true);
      const res = await axios.get(`${FIND_USER_API_END_POINT}/${id}`, {
        withCredentials: true,
      });
      if (res.data.success) {
        setCurrUser(res.data.user);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoader(false);
    }
  };

  useEffect(() => {
    fetchUser();
    window.scrollTo(0, 0); 
  }, [id]);

  if (loader) {
    return (
      <div className="bg-[#cbd3e9] fixed top-[49%] left-[49%] p-2 rounded">
        <Loader />
      </div>
    );
  }

  if (!user) {
    return <AleartLogin />;
  }

  return (
    <div className="min-h-screen font-primary bg-slate-50/50 dark:bg-slate-950/50 text-slate-900 dark:text-slate-100 flex flex-col justify-between">
      
      {/* Top Navbar */}
      <div className="fixed w-full top-5 flex justify-center z-50">
        <Navbar />
      </div>

      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-16">
        
        {/* Back Link */}
        <Link
          to="/counsellor/all"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-blue-600 mb-6 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to All Counsellors</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Fixed/Sticky Counsellor Card */}
          <div className="lg:col-span-4 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-6 lg:sticky lg:top-28">
            <div className="flex flex-col items-center text-center">
              <div className="relative mb-4">
                <img
                  src={currUser.profileImage || "/image/ElevateU.png"}
                  alt={currUser.name}
                  className="w-36 h-36 rounded-2xl object-cover ring-4 ring-blue-500/20 shadow-md"
                />
                <span className="absolute bottom-1 right-1 bg-emerald-500 text-white p-1 rounded-full ring-2 ring-white dark:ring-slate-900">
                  <ShieldCheck className="w-3.5 h-3.5" />
                </span>
              </div>

              <h2 className="text-xl font-black text-slate-900 dark:text-white">
                {currUser.name}
              </h2>
              <p className="text-xs text-blue-600 dark:text-blue-400 font-semibold mt-0.5">
                Verified Counsellor & Mentor
              </p>
            </div>

            <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                <span className="text-[11px] text-slate-400 block">Current College</span>
                <span className="font-bold text-sm text-slate-800 dark:text-slate-200 flex items-center gap-1.5 mt-0.5">
                  <Building className="w-4 h-4 text-blue-500" />
                  {currUser.collegeName}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                <span className="text-[11px] text-slate-400 block">Stream / Branch</span>
                <span className="font-bold text-sm text-slate-800 dark:text-slate-200 block mt-0.5">
                  {currUser.branch}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                  <span className="text-[11px] text-slate-400 block">Exam Rank</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">
                    #{currUser.rank || "Verified"}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                  <span className="text-[11px] text-slate-400 block">Passout Year</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">
                    {currUser.passoutYear || "2025"}
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <Button
                className="w-full h-11 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-md shadow-blue-500/20 cursor-pointer flex items-center justify-center gap-2"
                onClick={() => handleOperation(studentId, counsellorId)}
              >
                <MessageSquare className="w-4 h-4" />
                <span>Connect & Start Chat</span>
              </Button>
            </div>
          </div>

          {/* Right Column: About, Slot Booking Calendar & Concerns */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* About Card */}
            <div className="bg-white dark:bg-slate-900 p-6 sm:p-7 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-blue-600" />
                <span>About Mentor</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {currUser.about || "Senior mentor providing 1-on-1 career guidance, branch comparisons, and admission preparation assistance."}
              </p>
            </div>

            {/* LIVE SLOT BOOKING ENGINE */}
            <div className="bg-white dark:bg-slate-900 p-6 sm:p-7 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
              <StudentSlotBooking
                counsellorId={counsellorId}
                counsellorName={currUser.name}
                counsellorCollege={currUser.collegeName}
                onBookingSuccess={() => {
                  toast.success("Appointment successfully registered! You can view it in your dashboard.");
                }}
              />
            </div>

            {/* Topics You Can Discuss */}
            <div className="bg-white dark:bg-slate-900 p-6 sm:p-7 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                <span>Topics You Can Discuss with {currUser.name}</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                {concernsList.map((concern, index) => (
                  <div
                    key={index}
                    className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex items-center gap-2.5 text-slate-700 dark:text-slate-300"
                  >
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>{concern}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </main>

      <Footer />
    </div>
  );
};

export default CounsellorProfile;
