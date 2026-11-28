import { ADMIN_API_END_POINT } from "@/utils/constant";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { toast } from "sonner";
import Loader from "../ui/Loader";
import ApprovedLoader from "../ui/ApprovedLoader";
import { 
  Building, 
  GraduationCap, 
  ShieldCheck, 
  ArrowLeft, 
  CheckCircle2, 
  XCircle, 
  FileText,
  Mail,
  Calendar
} from "lucide-react";
import { Button } from "../ui/button";

const CounsellorDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [counsellor, setCounsellor] = useState(null);
  const [loading, setLoading] = useState(false);
  const [approveLoader, setApproveLoader] = useState(false);

  const fetchCounsellor = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${ADMIN_API_END_POINT}/counsellor/${id}`, {
        withCredentials: true,
      });
      if (res.data.success) {
        setCounsellor(res.data.counsellor);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to load counsellor details.");
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async () => {
    try {
      setApproveLoader(true);
      const res = await axios.put(
        `${ADMIN_API_END_POINT}/approve/${id}`,
        {},
        { withCredentials: true }
      );
      if (res.data.success) {
        toast.success("Counsellor approved successfully");
        navigate("/elevateu/admin"); // back to dashboard
      }
    } catch (err) {
      toast.error("Approval failed");
    } finally {
      setApproveLoader(false);
    }
  };

  useEffect(() => {
    fetchCounsellor();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <Loader />
      </div>
    );
  }

  return (
    <div className="min-h-screen font-primary bg-slate-50/50 dark:bg-slate-950/50 text-slate-900 dark:text-slate-100 p-4 sm:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Back navigation */}
        <button
          onClick={() => navigate("/elevateu/admin")}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-blue-600 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Admin Dashboard</span>
        </button>

        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Counsellor Verification Review
          </h2>
          <span
            className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
              counsellor?.verification === "approved"
                ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                : "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
            }`}
          >
            {counsellor?.verification}
          </span>
        </div>

        {/* Profile Details Card */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <img
              src={counsellor?.profileImage || "/image/ElevateU.png"}
              alt="Profile"
              className="w-24 h-24 rounded-2xl object-cover ring-4 ring-blue-500/20 shadow-sm shrink-0"
            />
            <div className="space-y-2 text-center sm:text-left flex-1">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                {counsellor?.name}
              </h3>
              <p className="text-xs text-slate-500 flex items-center justify-center sm:justify-start gap-2">
                <Mail className="w-3.5 h-3.5 text-blue-500" />
                <span>{counsellor?.email}</span>
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 text-xs">
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                  <span className="text-[10px] text-slate-400 block">College</span>
                  <span className="font-bold truncate block">{counsellor?.collegeName}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                  <span className="text-[10px] text-slate-400 block">Branch</span>
                  <span className="font-bold truncate block">{counsellor?.branch}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                  <span className="text-[10px] text-slate-400 block">Exam & Rank</span>
                  <span className="font-bold truncate block">{counsellor?.examName} #{counsellor?.rank}</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                  <span className="text-[10px] text-slate-400 block">Passout Year</span>
                  <span className="font-bold truncate block">{counsellor?.passoutYear}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Uploaded Documents */}
          <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800">
            <h4 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <FileText className="w-4 h-4 text-blue-600" />
              <span>Official Verification Documents</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                  College ID Card
                </span>
                <div className="rounded-xl overflow-hidden bg-white dark:bg-slate-900 h-64 flex items-center justify-center border">
                  <img
                    src={counsellor?.collegeIdCard}
                    alt="College ID"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                  Exam Rank Card
                </span>
                <div className="rounded-xl overflow-hidden bg-white dark:bg-slate-900 h-64 flex items-center justify-center border">
                  <img
                    src={counsellor?.rankCard}
                    alt="Rank Card"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-3">
            {counsellor?.verification === "pending" && (
              <Button
                onClick={handleApprove}
                disabled={approveLoader}
                className="h-10 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-md cursor-pointer flex items-center gap-2"
              >
                {approveLoader ? <ApprovedLoader /> : (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Approve Counsellor</span>
                  </>
                )}
              </Button>
            )}

            <Button
              onClick={() => navigate("/elevateu/admin")}
              variant="outline"
              className="h-10 px-5 rounded-xl border-slate-300 dark:border-slate-700 text-xs font-semibold cursor-pointer"
            >
              Back to Dashboard
            </Button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CounsellorDetails;
