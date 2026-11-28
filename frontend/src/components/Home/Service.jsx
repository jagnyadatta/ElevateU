import React, { useEffect } from "react";
import { Button } from "../ui/button";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { toast } from "sonner";
import { 
  Compass, 
  GraduationCap, 
  Sparkles, 
  ArrowRight, 
  Clock, 
  CheckCircle2, 
  ShieldCheck, 
  BookOpen, 
  HelpCircle 
} from "lucide-react";

const Service = () => {
  const handleNotification = () => {
    toast.error("This will Available soon!");
  };

  useEffect(() => {
    AOS.init({
      duration: 700,
    });
  }, []);

  return (
    <section id="services" className="relative w-full max-w-full overflow-x-hidden py-20 px-4 sm:px-6 lg:px-8 font-primary bg-slate-50/50 dark:bg-slate-950/40">
      <div className="max-w-7xl mx-auto space-y-16 overflow-hidden">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3" data-aos="fade-up">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200/80 dark:border-blue-800/80 text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5" />
            <span>Our Offerings</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Specialized Mentorship Services
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Choose the counselling stream tailored to your current academic stage and career requirements.
          </p>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* Card 1: Career Counselling (Active Feature) */}
          <div
            className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-slate-900 border-2 border-blue-600/30 dark:border-blue-500/30 shadow-xl flex flex-col justify-between relative overflow-hidden"
            data-aos="fade-right"
          >
            <div className="absolute top-0 right-0 -mr-12 -mt-12 w-48 h-48 rounded-full bg-blue-500/10 blur-2xl pointer-events-none"></div>

            <div className="space-y-5 relative z-10">
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-md shadow-blue-500/25">
                  <Compass className="w-7 h-7" />
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/60">
                  Available Now
                </span>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                  Career Counsellors
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mt-2">
                  Connect with verified counsellors from premier Indian institutions (IITs, NITs, BITS, and State Universities). Receive targeted guidance on branch selection, curriculum realities, industry placements, and future post-grad pathways.
                </p>
              </div>

              {/* Service Details & Features */}
              <div className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>Filtered by exam rank, state, and specific academic branch</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>Individual 1-on-1 scheduled video mentoring slots</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>Verified credentials backed by institute ID & rank proofs</span>
                </div>
              </div>
            </div>

            <div className="pt-8 relative z-10">
              <Link to="/counsellor/all">
                <Button className="w-full sm:w-auto px-7 h-12 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-lg shadow-blue-500/25 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer">
                  <span>Browse Counsellors</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Card 2: Admission Guidance (Coming Soon / Preserved Action) */}
          <div
            className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-sm flex flex-col justify-between relative overflow-hidden"
            data-aos="fade-left"
          >
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center border border-slate-200 dark:border-slate-700">
                  <GraduationCap className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 border border-amber-200/60 dark:border-amber-800/60 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  Coming Soon
                </span>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                  Admission Counsellors
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mt-2">
                  Comprehensive admission assistance covering college entrance cutoff analysis, counseling rounds (JoSAA, CSAB, state-level counseling), documentation preparation, and deadline tracking for college applicants.
                </p>
              </div>

              {/* Planned Feature List */}
              <div className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-slate-400" />
                  <span>Centralized counseling seat allocation simulations</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-slate-400" />
                  <span>College application dossier & document checklists</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-slate-400" />
                  <span>Cutoff trends and previous year opening/closing ranks</span>
                </div>
              </div>
            </div>

            <div className="pt-8">
              <Button
                onClick={handleNotification}
                variant="outline"
                className="w-full sm:w-auto px-7 h-12 rounded-xl border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 font-semibold text-sm cursor-not-allowed hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                Notify Me When Live
              </Button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Service;
