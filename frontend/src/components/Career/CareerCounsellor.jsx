import React, { useCallback, useEffect, useState, useMemo } from "react";
import { CarouselSize } from "./CarouselSize";
import SearchBox from "./SearchBox";
import PersonCardList from "./PersonCardList";
import Footer from "../shared/Footer";
import BackgroundImage from "../shared/BackgroundImage";
import axios from "axios";
import Loader from "../ui/Loader";
import { COUNSELLOR_API_END_POINT } from "@/utils/constant";
import Navbar from "../shared/Navbar";
import { 
  Users, 
  Sparkles, 
  ShieldCheck, 
  Search, 
  Filter, 
  RotateCcw, 
  GraduationCap, 
  Building, 
  SlidersHorizontal,
  Flame,
  ChevronDown
} from "lucide-react";
import { Button } from "../ui/button";

const CACHE_KEY = "approvedCounsellors";
const CACHE_EXPIRY_KEY = "approvedCounsellorsExpiry";
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

const CareerCounsellor = () => {
  const [persons, setPersons] = useState([]);
  const [filteredPersons, setFilteredPersons] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedExam, setSelectedExam] = useState("all");
  const [selectedBranch, setSelectedBranch] = useState("all");
  const [sortBy, setSortBy] = useState("default");
  const [loader, setLoader] = useState(false);

  // Fetch counsellor data from backend
  const fetchCounsellor = useCallback(async () => {
    try {
      setLoader(true);

      const cachedData = sessionStorage.getItem(CACHE_KEY);
      const cachedExpiry = sessionStorage.getItem(CACHE_EXPIRY_KEY);
      const now = Date.now();

      // ✅ Use cache if valid
      if (cachedData && cachedExpiry && now < parseInt(cachedExpiry, 10)) {
        const parsed = JSON.parse(cachedData);
        setPersons(parsed);
        setFilteredPersons(parsed);
        return;
      }

      // 🌐 Else, fetch from server
      const res = await axios.get(
        `${COUNSELLOR_API_END_POINT}/fetch-all-data`,
        {
          withCredentials: true,
        }
      );

      if (res.data.success) {
        const approved = res.data.allUser.filter(
          (c) => c.verification === "approved"
        );
        setPersons(approved);
        setFilteredPersons(approved);

        // 💾 Cache data + expiry time
        sessionStorage.setItem(CACHE_KEY, JSON.stringify(approved));
        sessionStorage.setItem(
          CACHE_EXPIRY_KEY,
          (now + CACHE_DURATION).toString()
        );
      }
    } catch (error) {
      console.log("Error fetching counsellors:", error);
    } finally {
      setLoader(false);
    }
  }, []);

  useEffect(() => {
    fetchCounsellor();
  }, [fetchCounsellor]);

  // Extract unique available exams and branches for filter chips from real data
  const availableExams = useMemo(() => {
    const exams = new Set();
    persons.forEach((p) => {
      if (p.examName) exams.add(p.examName);
    });
    return Array.from(exams);
  }, [persons]);

  const availableBranches = useMemo(() => {
    const branches = new Set();
    persons.forEach((p) => {
      if (p.branch) branches.add(p.branch);
    });
    return Array.from(branches);
  }, [persons]);

  // Multi-criteria filtering: Search Query + Exam + Branch + Sort
  const applyFilters = useCallback(() => {
    let result = [...persons];

    // Search Query (name or college)
    if (searchQuery.trim() !== "") {
      const lower = searchQuery.toLowerCase();
      result = result.filter(
        (person) =>
          (person.name && person.name.toLowerCase().includes(lower)) ||
          (person.collegeName && person.collegeName.toLowerCase().includes(lower)) ||
          (person.examName && person.examName.toLowerCase().includes(lower)) ||
          (person.branch && person.branch.toLowerCase().includes(lower))
      );
    }

    // Exam Filter
    if (selectedExam !== "all") {
      result = result.filter((p) => p.examName === selectedExam);
    }

    // Branch Filter
    if (selectedBranch !== "all") {
      result = result.filter((p) => p.branch === selectedBranch);
    }

    // Sort Option
    if (sortBy === "name_asc") {
      result.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
    } else if (sortBy === "name_desc") {
      result.sort((a, b) => (b.name || "").localeCompare(a.name || ""));
    } else if (sortBy === "rating") {
      result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }

    setFilteredPersons(result);
  }, [persons, searchQuery, selectedExam, selectedBranch, sortBy]);

  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  // Handle search query change
  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleClearSearch = () => {
    setSearchQuery("");
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedExam("all");
    setSelectedBranch("all");
    setSortBy("default");
  };

  const isFiltered = searchQuery !== "" || selectedExam !== "all" || selectedBranch !== "all" || sortBy !== "default";

  return (
    <div className="min-h-screen relative z-10 font-primary bg-slate-50/50 dark:bg-slate-950/50 text-slate-900 dark:text-slate-100 flex flex-col justify-between">
      {/* Navbar Container */}
      <div className="fixed w-full top-5 flex justify-center z-50">
        <Navbar />
      </div>

      <BackgroundImage />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-16 space-y-10">
        
        {/* Header Hero Banner */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200/80 dark:border-blue-800/80 text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-wider">
            <Users className="w-3.5 h-3.5" />
            <span>Verified Mentors Directory</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
            Discover & Connect with{" "}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500 bg-clip-text text-transparent">
              Top Counsellors
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Filter certified mentors from premier Indian colleges by examination, academic branch, or college name. Book personalized 1-on-1 consultations directly.
          </p>

          {/* Search Box Component */}
          <div className="pt-2">
            <SearchBox 
              value={searchQuery} 
              onChange={handleSearchChange} 
              onClear={handleClearSearch} 
            />
          </div>
        </div>

        {/* Interactive Filter Bar */}
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          
          {/* Left: Filter Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mr-1">
              <SlidersHorizontal className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span>Filters</span>
            </div>

            {/* Exam Filter Dropdown */}
            {availableExams.length > 0 && (
              <div className="relative">
                <select
                  value={selectedExam}
                  onChange={(e) => setSelectedExam(e.target.value)}
                  className="h-9 px-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-800 dark:text-slate-200 focus:outline-none focus:border-blue-500 cursor-pointer"
                >
                  <option value="all">All Exams</option>
                  {availableExams.map((exam) => (
                    <option key={exam} value={exam}>
                      {exam}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Branch Filter Dropdown */}
            {availableBranches.length > 0 && (
              <div className="relative">
                <select
                  value={selectedBranch}
                  onChange={(e) => setSelectedBranch(e.target.value)}
                  className="h-9 px-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-800 dark:text-slate-200 focus:outline-none focus:border-blue-500 cursor-pointer max-w-[180px] truncate"
                >
                  <option value="all">All Branches</option>
                  {availableBranches.map((branch) => (
                    <option key={branch} value={branch}>
                      {branch}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Reset Button */}
            {isFiltered && (
              <Button
                variant="ghost"
                onClick={handleResetFilters}
                className="h-9 px-3 rounded-xl text-xs text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </Button>
            )}
          </div>

          {/* Right: Results Count & Sort Dropdown */}
          <div className="flex items-center justify-between md:justify-end gap-4 border-t md:border-t-0 pt-3 md:pt-0 border-slate-100 dark:border-slate-800">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Showing <strong className="text-slate-900 dark:text-white">{filteredPersons.length}</strong> counsellor{filteredPersons.length === 1 ? "" : "s"}
            </span>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="h-9 px-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-800 dark:text-slate-200 focus:outline-none focus:border-blue-500 cursor-pointer"
            >
              <option value="default">Default Sorting</option>
              <option value="name_asc">Name: A to Z</option>
              <option value="name_desc">Name: Z to A</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Featured / Carousel Section (Rendered when no custom search query is active) */}
        {!isFiltered && persons.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-amber-500" />
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                Featured Mentors
              </h2>
            </div>
            <div className="w-full">
              <CarouselSize persons={persons} />
            </div>
          </div>
        )}

        {/* Counsellor Directory Grid Header */}
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {isFiltered ? "Filtered Results" : "All Counsellors"}
            </h3>
            <span className="text-xs font-medium text-slate-500">
              Verified & Approved
            </span>
          </div>

          {/* Loading State */}
          {loader ? (
            <div className="py-20 flex flex-col items-center justify-center space-y-4">
              <Loader />
              <p className="text-xs text-slate-500 animate-pulse">Loading counsellors...</p>
            </div>
          ) : filteredPersons.length === 0 ? (
            /* Empty State */
            <div className="py-16 text-center space-y-4 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 max-w-md mx-auto shadow-sm">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center mx-auto">
                <Search className="w-7 h-7" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                No Counsellors Found
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                We couldn't find any counsellors matching your search criteria. Try modifying your keywords or clearing the filters.
              </p>
              <Button
                onClick={handleResetFilters}
                className="rounded-xl px-5 h-10 bg-blue-600 hover:bg-blue-700 text-white font-medium text-xs cursor-pointer"
              >
                Clear All Filters
              </Button>
            </div>
          ) : (
            /* Active Grid Listing */
            <PersonCardList persons={filteredPersons} />
          )}
        </div>

      </main>

      <Footer />
    </div>
  );
};

export default CareerCounsellor;
