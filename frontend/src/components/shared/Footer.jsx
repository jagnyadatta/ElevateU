import React from "react";
import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import { 
  GraduationCap, 
  Mail, 
  MapPin, 
  Phone, 
  Compass, 
  Sparkles, 
  ShieldCheck, 
  ArrowUpRight 
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="w-full bg-slate-900 text-slate-300 font-primary border-t border-slate-800 relative z-10 pt-16 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Top Grid: Brand & Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand Presentation */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-blue-600/20 p-1.5 flex items-center justify-center border border-blue-500/30">
                <img src="/image/ElevateUNightMode.png" alt="ElevateU" className="w-full h-full object-contain" />
              </div>
              <span className="font-extrabold text-xl tracking-tight text-white">ElevateU</span>
            </Link>

            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              ElevateU is a dedicated student career guidance and mentorship platform connecting college aspirants with verified seniors across premier Indian universities.
            </p>

            <div className="flex items-center gap-3 pt-2 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 border border-slate-700">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                Verified Mentors
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 border border-slate-700">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                AI Enabled
              </span>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm uppercase tracking-wider text-white">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <HashLink smooth to="/#home" className="hover:text-blue-400 transition-colors">
                  Home
                </HashLink>
              </li>
              <li>
                <HashLink smooth to="/#services" className="hover:text-blue-400 transition-colors">
                  Services
                </HashLink>
              </li>
              <li>
                <HashLink smooth to="/#aboutus" className="hover:text-blue-400 transition-colors">
                  About Us
                </HashLink>
              </li>
              <li>
                <Link to="/aisuggest" className="hover:text-blue-400 transition-colors inline-flex items-center gap-1">
                  <span>AI Suggestions</span>
                  <ArrowUpRight className="w-3 h-3 text-slate-500" />
                </Link>
              </li>
              <li>
                <Link to="/counsellor/all" className="hover:text-blue-400 transition-colors inline-flex items-center gap-1">
                  <span>All Counsellors</span>
                  <ArrowUpRight className="w-3 h-3 text-slate-500" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Platform & Roles */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm uppercase tracking-wider text-white">
              Portals
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link to="/student/login" className="hover:text-blue-400 transition-colors">
                  Student Login
                </Link>
              </li>
              <li>
                <Link to="/student/signup" className="hover:text-blue-400 transition-colors">
                  Student Registration
                </Link>
              </li>
              <li>
                <Link to="/counsellor/login" className="hover:text-blue-400 transition-colors">
                  Counsellor Login
                </Link>
              </li>
              <li>
                <Link to="/counsellor/signup" className="hover:text-blue-400 transition-colors">
                  Counsellor Application
                </Link>
              </li>
              <li>
                <Link to="/elevateu/admin/login" className="hover:text-blue-400 transition-colors">
                  Admin Console
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Support */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm uppercase tracking-wider text-white">
              Contact & Help
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-slate-500 flex-shrink-0" />
                <span>support@elevateu.in</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-slate-500 flex-shrink-0" />
                <span>+91 7070707709</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-slate-500 flex-shrink-0" />
                <span>India</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Strip: Copyright & Disclaimers */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>
            &copy; {new Date().getFullYear()} ElevateU Platform. All rights reserved. Your Journey, Our Guidance.
          </p>
          <div className="flex items-center gap-4">
            <a href="#aboutus" className="hover:text-slate-400 transition-colors">Terms of Service</a>
            <span>•</span>
            <a href="#aboutus" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#aboutus" className="hover:text-slate-400 transition-colors">Safety Guidelines</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
