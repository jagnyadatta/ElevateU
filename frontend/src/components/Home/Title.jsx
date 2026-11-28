import React, { useEffect } from "react";
import TypingEffect from "./TypingEffect";
import { Link } from "react-router-dom";
import { Button } from "../ui/button";
import { 
  ArrowRight, 
  Sparkles, 
  GraduationCap, 
  ShieldCheck, 
  Compass, 
  CalendarCheck,
  CheckCircle2, 
  Users, 
  Star 
} from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Title() {
  useEffect(() => {
    AOS.init({ duration: 700 });
  }, []);

  return (
    <div
      id="home"
      className="relative w-full max-w-full min-h-[92vh] flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden font-primary"
    >
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10 overflow-hidden">
        
        {/* Left Column: Headline, Description, CTAs, Highlights */}
        <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6" data-aos="fade-up">
          
          {/* Pill Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200/80 dark:border-blue-800/80 text-blue-600 dark:text-blue-400 text-xs sm:text-sm font-semibold shadow-xs">
            <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-ping"></span>
            <span className="tracking-wide">Personalized Student Mentorship Platform</span>
          </div>

          {/* Main Hero Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.15]">
            Shape your future with{" "}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500 bg-clip-text text-transparent">
              ElevateU
            </span>
          </h1>

          {/* Dynamic Typing Sub-headline */}
          <div className="flex items-center flex-wrap gap-2 text-lg sm:text-2xl font-medium text-slate-700 dark:text-slate-300">
            <span>Specialized guidance in</span>
            <div className="inline-flex items-center px-3 py-1 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/40">
              <TypingEffect />
            </div>
          </div>

          {/* Compelling Value Proposition Copy */}
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
            Connect directly with verified senior counsellors from India's premier institutes. 
            Receive tailored academic guidance, clarify competitive exam dilemmas, and uncover your ideal career trajectory with real-time 1-on-1 consultations.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto pt-2">
            <Link to="/counsellor/all">
              <Button className="w-full sm:w-auto px-7 h-12 rounded-2xl bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold text-base shadow-lg shadow-blue-500/25 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer">
                <span>Explore Counsellors</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>

            <Link to="/aisuggest">
              <Button
                variant="outline"
                className="w-full sm:w-auto px-6 h-12 rounded-2xl border-slate-300 dark:border-slate-700 hover:bg-blue-50/80 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 font-semibold text-base flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>Try AI Career Assistant</span>
              </Button>
            </Link>
          </div>

          {/* Social Proof & Trust Badges */}
          <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800/80 w-full flex flex-wrap items-center gap-6 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span className="font-medium text-slate-700 dark:text-slate-300">Verified Credentials</span>
            </div>
            <div className="flex items-center gap-2">
              <CalendarCheck className="w-4 h-4 text-blue-500" />
              <span className="font-medium text-slate-700 dark:text-slate-300">Live 1-on-1 Slots</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-500" />
              <span className="font-medium text-slate-700 dark:text-slate-300">AI Powered Insights</span>
            </div>
          </div>
        </div>

        {/* Right Column: Thoughtful Product & Guidance Showcase Composition */}
        <div className="lg:col-span-5 relative" data-aos="fade-left">
          
          {/* Subtle Ambient Glow */}
          <div className="absolute -inset-4 bg-gradient-to-tr from-blue-500/15 to-indigo-500/10 rounded-3xl blur-2xl pointer-events-none"></div>

          {/* Main Visual Glass Container */}
          <div className="relative bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/90 dark:border-slate-800/90 rounded-3xl p-6 sm:p-7 shadow-2xl">
            
            {/* Header of the Showcase Card */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 mb-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-lg shadow-sm">
                  EU
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">Counselling Session</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Academic & Admission Roadmap</p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200/50 dark:border-emerald-800/50 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                Active Mentorship
              </span>
            </div>

            {/* Platform Visual Illustration */}
            <div className="relative rounded-2xl overflow-hidden bg-gradient-to-b from-blue-50/60 to-slate-100/60 dark:from-slate-800/40 dark:to-slate-800/20 p-4 flex flex-col items-center justify-center">
              <img
                src="/image/person-laptop.png"
                alt="Student studying with counsellor"
                className="w-full max-h-[260px] object-contain drop-shadow-md"
              />

              {/* Floating Overlay Pill 1 */}
              <div className="absolute top-4 left-4 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-3.5 py-2 rounded-xl shadow-lg border border-slate-200/80 dark:border-slate-700/80 flex items-center gap-2.5 animate-bounce [animation-duration:4s]">
                <div className="w-7 h-7 rounded-lg bg-blue-100 dark:bg-blue-900/60 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-slate-800 dark:text-slate-200">IIT / NIT Guidance</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">100+ Verified Mentors</p>
                </div>
              </div>

              {/* Floating Overlay Pill 2 */}
              <div className="absolute bottom-4 right-4 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-3.5 py-2 rounded-xl shadow-lg border border-slate-200/80 dark:border-slate-700/80 flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-amber-100 dark:bg-amber-900/60 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-slate-800 dark:text-slate-200">Personalized Match</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">Based on your exam rank</p>
                </div>
              </div>
            </div>

            {/* Interactive Bottom Feature Bar */}
            <div className="mt-5 grid grid-cols-2 gap-3">
              <Link
                to="/counsellor/all"
                className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-blue-50/70 dark:hover:bg-slate-800 transition-colors border border-slate-100 dark:border-slate-800 group cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                    Find Counsellor
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 transition-transform group-hover:translate-x-0.5" />
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Book slots by branch & rank</p>
              </Link>

              <Link
                to="/aisuggest"
                className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-blue-50/70 dark:hover:bg-slate-800 transition-colors border border-slate-100 dark:border-slate-800 group cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                    AI Recommendation
                  </span>
                  <Sparkles className="w-3.5 h-3.5 text-blue-500 group-hover:rotate-12 transition-transform" />
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Instant career insights</p>
              </Link>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
