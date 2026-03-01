"use client";

import { useEffect, useState } from "react";
import PokemonInfiniteList from "./PokemonInfiniteList";

const typeFilters = [
  { label: "Grass",    className: "bg-green-100 text-green-700 hover:bg-green-200 dark:bg-green-900/30 dark:text-green-300",   activeClassName: "bg-green-500 text-white hover:bg-green-600" },
  { label: "Fire",     className: "bg-red-100 text-red-700 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-300",             activeClassName: "bg-red-500 text-white hover:bg-red-600" },
  { label: "Water",    className: "bg-blue-100 text-blue-700 hover:bg-blue-200 dark:bg-blue-900/30 dark:text-blue-300",        activeClassName: "bg-blue-500 text-white hover:bg-blue-600" },
  { label: "Electric", className: "bg-yellow-100 text-yellow-700 hover:bg-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-300", activeClassName: "bg-yellow-400 text-white hover:bg-yellow-500" },
];

export default function PokemonSection() {
  const [query, setQuery]               = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [activeType, setActiveType]     = useState<string | null>(null);

  // 300ms debounce on the text input
  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(query.trim()), 300);
    return () => clearTimeout(t);
  }, [query]);

  function toggleType(label: string) {
    setActiveType((prev) => (prev === label ? null : label));
  }

  return (
    <div className="space-y-3">
      {/* ── Sticky search bar ──────────────────────────────────── */}
      <div className="sticky top-16 z-40">
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 p-4">

          {/* Text input — no submit button, real-time */}
          <label className="relative flex items-center group">
            <span className="absolute left-4 text-primary group-focus-within:text-red-600 transition-colors">
              <span className="material-symbols-outlined">search</span>
            </span>
            <input
              className="w-full pl-12 pr-10 py-3 bg-slate-50 dark:bg-slate-900 border-2 border-transparent focus:border-primary/30 rounded-xl text-slate-900 dark:text-white placeholder:text-slate-400 focus:ring-0 shadow-sm transition-all outline-none"
              placeholder="Search Pokémon by name or #ID…"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {/* Clear button */}
            {query && (
              <button
                className="absolute right-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                onClick={() => setQuery("")}
                aria-label="Clear search"
              >
                <span className="material-symbols-outlined text-xl">close</span>
              </button>
            )}
          </label>

          {/* Type filter pills */}
          <div className="flex flex-wrap gap-2 mt-3">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider py-1">
              Filter:
            </span>
            {typeFilters.map((type) => {
              const isActive = activeType === type.label;
              return (
                <button
                  key={type.label}
                  onClick={() => toggleType(type.label)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                    isActive ? type.activeClassName : type.className
                  }`}
                >
                  {type.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Pokemon list ───────────────────────────────────────── */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
        <PokemonInfiniteList filter={debouncedQuery} typeFilter={activeType} />
      </div>
    </div>
  );
}
