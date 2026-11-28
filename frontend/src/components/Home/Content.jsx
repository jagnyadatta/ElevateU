import React from "react";
import { Link } from "react-router-dom";
import { 
  Sparkles, 
  GraduationCap, 
  Briefcase, 
  Compass, 
  Calendar, 
  Search, 
  CheckCircle2, 
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  Brain
} from "lucide-react";
import { Button } from "../ui/button";

export default function Content() {
  return (
    <section className="w-full py-16 px-4 sm:px-6 lg:px-8 font-primary relative z-10 border-t border-slate-100 dark:border-slate-850">
      <div className="max-w-7xl mx-auto space-y-20">
        
        {/* Section 1: Platform Introduction & Mission */}
        <div className="text-center max-w-3xl mx-auto space-y-4" data-aos="fade-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200/80 dark:border-blue-800/80 text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5" />
            <span>Why ElevateU</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Bridging the gap between aspiration and achievement
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Every year, lakhs of students take engineering, medical, and competitive exams without clear guidance on college cutoffs, branch prospects, or mentorship. ElevateU provides direct, transparent access to verified seniors who have walked the path before you.
          </p>
        </div>

        {/* Section 2: 3-Step Interactive Process / How it Works */}
        <div className="space-y-10" data-aos="fade-up">
          <div className="text-center">
            <h3 className="text-xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              How ElevateU Works
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              Your seamless roadmap to mentorship in three simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Step 1 */}
            <div className="relative p-6 sm:p-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-lg mb-5 border border-blue-100 dark:border-blue-800/60">
                01
              </div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                Discover & Filter
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Browse verified counsellors across top institutes (IITs, NITs, BITS) filtered by exam (JEE, NEET, BITSAT), branch, and college rank.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative p-6 sm:p-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-lg mb-5 border border-indigo-100 dark:border-indigo-800/60">
                02
              </div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                Book a 1-on-1 Slot
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Choose convenient consultation slots directly from the counsellor's calendar. Get real-time answers to your admission queries.
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative p-6 sm:p-7 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold text-lg mb-5 border border-emerald-100 dark:border-emerald-800/60">
                03
              </div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                Execute Your Strategy
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Receive personalized college roadmaps, career outlook guidance, and continuous support through your student dashboard.
              </p>
            </div>
          </div>
        </div>

        {/* Section 3: Dual Experience (For Students & For Counsellors) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8" data-aos="fade-up">
          
          {/* Student Experience Card */}
          <div className="p-8 rounded-3xl bg-gradient-to-br from-blue-50/70 to-indigo-50/40 dark:from-slate-900 dark:to-slate-900/60 border border-blue-200/60 dark:border-slate-800 relative overflow-hidden flex flex-col justify-between">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 text-xs font-semibold">
                <GraduationCap className="w-4 h-4" />
                <span>For Aspiring Students</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                Find the right direction before making life-changing admission choices.
              </h3>
              <ul className="space-y-3 pt-2 text-sm text-slate-700 dark:text-slate-300">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                  <span>Explore 100+ accredited counsellors across disciplines</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                  <span>Real-time slot reservation and instant appointment management</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                  <span>AI career recommendations tailored to your profile</span>
                </li>
              </ul>
            </div>

            <div className="pt-8">
              <Link to="/student/signup">
                <Button className="w-full sm:w-auto px-6 h-11 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-md shadow-blue-500/20 cursor-pointer flex items-center justify-center gap-2">
                  <span>Register as Student</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Counsellor Experience Card */}
          <div className="p-8 rounded-3xl bg-gradient-to-br from-indigo-50/70 to-slate-100/50 dark:from-slate-900 dark:to-slate-900/60 border border-indigo-200/60 dark:border-slate-800 relative overflow-hidden flex flex-col justify-between">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-100 dark:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 text-xs font-semibold">
                <Briefcase className="w-4 h-4" />
                <span>For Mentors & Seniors</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                Share your college journey and empower aspiring juniors.
              </h3>
              <ul className="space-y-3 pt-2 text-sm text-slate-700 dark:text-slate-300">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400 flex-shrink-0" />
                  <span>Official verification via student ID and exam rank cards</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400 flex-shrink-0" />
                  <span>Flexible consultation schedule management dashboard</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400 flex-shrink-0" />
                  <span>Direct 1-on-1 interaction with motivated aspirants</span>
                </li>
              </ul>
            </div>

            <div className="pt-8">
              <Link to="/counsellor/signup">
                <Button className="w-full sm:w-auto px-6 h-11 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-md shadow-indigo-500/20 cursor-pointer flex items-center justify-center gap-2">
                  <span>Apply as Counsellor</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
