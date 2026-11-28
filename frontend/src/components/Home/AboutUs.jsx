import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { 
  Users, 
  MapPin, 
  Target, 
  ShieldCheck, 
  Sparkles, 
  ChevronDown, 
  HelpCircle,
  Award,
  ArrowRight
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../ui/button";

const AboutUs = () => {
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    AOS.init({ duration: 700 });
  }, []);

  const faqs = [
    {
      question: "How are counsellors verified on ElevateU?",
      answer: "Every counsellor on ElevateU undergoes strict document verification. We inspect their official college ID card, enrollment/registration numbers, and official competitive examination rank cards before approving their mentoring profile."
    },
    {
      question: "How do 1-on-1 slot bookings work?",
      answer: "Students can browse verified counsellors by college, exam, or branch, review their profile and guidance experience, and select available consultation slots directly on their personalized booking calendar."
    },
    {
      question: "What is the AI Suggestion feature?",
      answer: "ElevateU includes an AI Career assistant that analyzes your interests, current academic qualifications, and target fields to provide personalized career suggestions and educational roadmaps."
    },
    {
      question: "Can I register as both a student and a counsellor?",
      answer: "Accounts are role-specific to maintain high mentorship standards. Students register to receive guidance, while college seniors and graduates register with verification credentials to provide guidance."
    }
  ];

  return (
    <section id="aboutus" className="relative w-full max-w-full overflow-x-hidden py-20 px-4 sm:px-6 lg:px-8 font-primary bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
      <div className="max-w-7xl mx-auto space-y-24 overflow-hidden">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3" data-aos="fade-up">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200/80 dark:border-blue-800/80 text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-wider">
            <Users className="w-3.5 h-3.5" />
            <span>About ElevateU</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Our Mission & Commitment
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Empowering students across India with genuine, transparent peer guidance and academic clarity.
          </p>
        </div>

        {/* Narrative & Visual Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center" data-aos="fade-up">
          
          {/* Narrative Content */}
          <div className="space-y-6">
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white leading-tight">
              Real guidance from mentors who have already conquered the journey.
            </h3>
            
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Choosing an undergraduate program, college campus, or career branch is among the most consequential choices a student ever makes. Yet, most students rely on incomplete forums or commercial marketing brochures.
            </p>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              ElevateU eliminates this opacity by creating direct, peer-to-peer mentorship pipelines. Students can connect with senior scholars from top-tier colleges who share uncensored insights on course rigor, faculty, campus culture, placement statistics, and career reality.
            </p>

            {/* Platform Highlights */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                <ShieldCheck className="w-6 h-6 text-blue-600 dark:text-blue-400 mb-2" />
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">Strict Verification</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">College ID & Rank card checks</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
                <Target className="w-6 h-6 text-indigo-600 dark:text-indigo-400 mb-2" />
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">Goal-Oriented</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Direct 1-on-1 slot consultations</p>
              </div>
            </div>
          </div>

          {/* Visual Images Showcase */}
          <div className="relative flex flex-col items-center justify-center gap-6" data-aos="fade-left">
            <div className="w-full max-w-md rounded-3xl overflow-hidden bg-blue-50/60 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-700/80 p-6 flex items-center justify-center shadow-lg">
              <img
                src="/image/peoples.png"
                alt="ElevateU Community"
                className="w-full max-h-[220px] object-contain drop-shadow"
              />
            </div>

            <div className="w-full max-w-md rounded-3xl overflow-hidden bg-indigo-50/60 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-700/80 p-6 flex items-center justify-center shadow-lg">
              <img
                src="/image/location_png2.png"
                alt="Nationwide coverage"
                className="w-full max-h-[160px] object-contain drop-shadow"
              />
            </div>
          </div>

        </div>

        {/* Section 4: Interactive Accordion FAQ */}
        <div className="max-w-3xl mx-auto space-y-6" data-aos="fade-up">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Got Questions?</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Frequently Asked Questions
            </h3>
          </div>

          <div className="space-y-3 pt-4">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-xs transition-colors"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full p-4 sm:p-5 flex items-center justify-between text-left cursor-pointer focus:outline-none"
                  >
                    <span className="font-semibold text-sm sm:text-base text-slate-900 dark:text-white">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-blue-600 dark:text-blue-400" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 sm:px-5 pb-5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-800/60 pt-3 animate-in fade-in duration-200">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Section 5: Final Call-to-Action Banner */}
        <div
          className="relative rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 p-8 sm:p-12 text-white overflow-hidden shadow-2xl"
          data-aos="zoom-in"
        >
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-white/10 blur-2xl pointer-events-none"></div>

          <div className="max-w-2xl space-y-4 relative z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-xs font-semibold text-blue-100">
              <Sparkles className="w-3.5 h-3.5" />
              Take The Next Step
            </span>
            <h3 className="text-2xl sm:text-4xl font-extrabold leading-tight">
              Ready to clarify your college and career roadmap?
            </h3>
            <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed">
              Join students and counsellors across India. Book a personalized guidance session or register to become a verified mentor.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-4">
              <Link to="/counsellor/all">
                <Button className="w-full sm:w-auto px-7 h-11 rounded-xl bg-white hover:bg-slate-100 text-blue-600 font-semibold text-sm shadow-md cursor-pointer flex items-center justify-center gap-2">
                  <span>Explore Mentors</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/choicesignup">
                <Button
                  variant="outline"
                  className="w-full sm:w-auto px-6 h-11 rounded-xl border-white/40 text-white hover:bg-white/10 font-semibold text-sm cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>Sign Up on ElevateU</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutUs;
