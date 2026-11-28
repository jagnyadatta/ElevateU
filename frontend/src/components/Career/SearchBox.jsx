import React from "react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Search, X } from "lucide-react";

function SearchBox({ value, onChange, onClear }) {
  return (
    <div className="w-full max-w-2xl mx-auto relative z-10">
      <div className="relative flex items-center">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
          <Search className="w-5 h-5 text-blue-600 dark:text-blue-400" />
        </div>
        <Input
          type="text"
          placeholder="Search by counsellor name, college (e.g. IIT, NIT), or exam..."
          className="w-full pl-11 pr-24 h-13 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg shadow-slate-200/50 dark:shadow-slate-950/50 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
          value={value}
          onChange={onChange}
        />
        {value && (
          <button
            type="button"
            onClick={onClear}
            className="absolute inset-y-0 right-14 pr-2 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
        <div className="absolute right-2">
          <Button
            type="button"
            className="h-9 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium text-xs shadow-md shadow-blue-500/20 cursor-pointer"
          >
            Search
          </Button>
        </div>
      </div>
    </div>
  );
}

export default SearchBox;
