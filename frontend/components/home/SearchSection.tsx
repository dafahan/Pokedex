"use client";

import { useState } from "react";

const typeFilters = [
  { label: "Grass", className: "bg-green-100 text-green-700 hover:bg-green-200 dark:bg-green-900/30 dark:text-green-300" },
  { label: "Fire", className: "bg-red-100 text-red-700 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-300" },
  { label: "Water", className: "bg-blue-100 text-blue-700 hover:bg-blue-200 dark:bg-blue-900/30 dark:text-blue-300" },
  { label: "Electric", className: "bg-yellow-100 text-yellow-700 hover:bg-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-300" },
];

export default function SearchSection() {
  const [query, setQuery] = useState("");

  return (
    <div className="bg-primary/5 dark:bg-slate-800/50 p-6 rounded-2xl border border-primary/10">
      <label className="relative flex items-center group">
        <span className="absolute left-4 text-primary group-focus-within:text-red-600 transition-colors">
          <span className="material-symbols-outlined">search</span>
        </span>
        <input
          className="w-full pl-12 pr-32 py-4 bg-white dark:bg-slate-900 border-2 border-transparent focus:border-primary/30 rounded-xl text-slate-900 dark:text-white placeholder:text-slate-400 focus:ring-0 shadow-sm transition-all outline-none"
          placeholder="Search Pokémon by name or ID #..."
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="absolute right-2 top-2 bottom-2 bg-primary hover:bg-red-700 text-white font-bold px-6 rounded-lg transition-colors shadow-md">
          Search
        </button>
      </label>

      {/* Quick type filters */}
      <div className="flex flex-wrap gap-2 mt-4">
        <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider py-1.5">
          Popular Types:
        </span>
        {typeFilters.map((type) => (
          <button
            key={type.label}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${type.className}`}
          >
            {type.label}
          </button>
        ))}
      </div>
    </div>
  );
}
