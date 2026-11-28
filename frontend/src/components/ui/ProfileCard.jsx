import React from "react";
import { Link } from "react-router-dom";
import { Button } from "./button";
import { 
  Building, 
  Award, 
  GraduationCap, 
  ArrowRight, 
  ShieldCheck, 
  Star, 
  Sparkles,
  Calendar
} from "lucide-react";

const ProfileCard = ({ name, image, college, id, branch, examName, rank, rating, about }) => {
  return (
    <div className="group relative w-full sm:w-[320px] md:w-[340px] bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200/80 dark:border-slate-800/80 shadow-md hover:shadow-xl hover:border-blue-500/40 dark:hover:border-blue-500/40 transition-all duration-300 flex flex-col justify-between overflow-hidden">
      
      {/* Top Banner Accent */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

      <div className="space-y-4">
        {/* Header: Photo & Verified Badge */}
        <div className="relative w-full h-52 rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800">
          <img
            src={image || "/image/ElevateU.png"}
            alt={name || "Counsellor"}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent"></div>

          {/* Badge: Verification */}
          <div className="absolute top-3 left-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-2.5 py-1 rounded-full text-[11px] font-bold text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 flex items-center gap-1 shadow-sm">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Verified</span>
          </div>

          {/* Exam or Rating Pill on top-right */}
          {examName ? (
            <div className="absolute top-3 right-3 bg-blue-600/90 backdrop-blur-md px-2.5 py-1 rounded-full text-[11px] font-bold text-white shadow-sm">
              {examName} {rank ? `#${rank}` : ""}
            </div>
          ) : (
            <div className="absolute top-3 right-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-2.5 py-1 rounded-full text-[11px] font-bold text-amber-500 flex items-center gap-1 shadow-sm">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span>{rating ? rating.toFixed(1) : "5.0"}</span>
            </div>
          )}

          {/* Name & College on bottom of image for clear visual hierarchy */}
          <div className="absolute bottom-3 left-3 right-3 text-white">
            <h4 className="font-extrabold text-lg leading-tight truncate drop-shadow-sm">
              {name || "Senior Mentor"}
            </h4>
            <p className="text-xs text-blue-100/90 truncate flex items-center gap-1 mt-0.5">
              <Building className="w-3 h-3 flex-shrink-0" />
              <span>{college || "Premier Institute"}</span>
            </p>
          </div>
        </div>

        {/* Info Grid */}
        <div className="space-y-2 pt-1 text-xs">
          {branch && (
            <div className="flex items-center justify-between p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300">
              <span className="text-slate-500 dark:text-slate-400">Stream:</span>
              <span className="font-semibold truncate max-w-[170px]">{branch}</span>
            </div>
          )}

          {about && (
            <p className="text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed text-[11px]">
              "{about}"
            </p>
          )}
        </div>
      </div>

      {/* Action Button */}
      <div className="pt-4 mt-3 border-t border-slate-100 dark:border-slate-800">
        <Link to={`/profilecouncil/${id}`} className="block w-full">
          <Button className="w-full h-10 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold text-xs shadow-md shadow-blue-500/20 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer">
            <span>View Profile & Book</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        </Link>
      </div>

    </div>
  );
};

export default ProfileCard;
