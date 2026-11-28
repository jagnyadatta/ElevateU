import * as React from "react";
import { Link } from "react-router-dom";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious
} from "@/components/ui/carousel";
import { Building, ShieldCheck, Star, ArrowRight } from "lucide-react";

export function CarouselSize({ persons = [] }) {
  const [api, setApi] = React.useState(null);

  React.useEffect(() => {
    if (!api || persons.length === 0) return;

    const interval = setInterval(() => {
      api.scrollNext();
    }, 3500);

    return () => clearInterval(interval);
  }, [api, persons]);

  return (
    <div className="w-full relative z-10 px-4 sm:px-8">
      <Carousel
        opts={{ align: "start", loop: true }}
        setApi={setApi}
        className="w-full relative"
      >
        <CarouselContent className="-ml-4">
          {persons.slice(0, 8).map((person, index) => (
            <CarouselItem key={person._id || index} className="pl-4 sm:basis-1/2 md:basis-1/3 lg:basis-1/4">
              <Link to={`/profilecouncil/${person._id}`} className="block group">
                <div className="relative rounded-2xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all p-3">
                  <div className="relative h-44 w-full rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 mb-3">
                    <img
                      src={person.profileImage || "/image/ElevateU.png"}
                      alt={person.name || "Mentor"}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-2 left-2 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-2 py-0.5 rounded-full text-[10px] font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" />
                      <span>Verified</span>
                    </div>
                  </div>

                  <h5 className="font-bold text-sm text-slate-900 dark:text-white truncate">
                    {person.name || "Counsellor"}
                  </h5>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate flex items-center gap-1 mt-0.5">
                    <Building className="w-3 h-3 flex-shrink-0" />
                    <span>{person.collegeName || "Top College"}</span>
                  </p>

                  <div className="mt-2.5 pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-blue-600 dark:text-blue-400">
                    <span>View Profile</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden sm:flex -left-4" />
        <CarouselNext className="hidden sm:flex -right-4" />
      </Carousel>
    </div>
  );
}
