"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Pokemon } from "@/types";
import PokemonCard from "./PokemonCard";

const LIMIT = 20;
const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api/v1";

const typeColors: Record<string, { glow: string; badge: string }> = {
  fire:     { glow: "bg-orange-500/10 group-hover:bg-orange-500/20", badge: "bg-orange-500 shadow-orange-500/30" },
  water:    { glow: "bg-blue-500/10 group-hover:bg-blue-500/20",     badge: "bg-blue-500 shadow-blue-500/30" },
  grass:    { glow: "bg-green-500/10 group-hover:bg-green-500/20",   badge: "bg-green-500 shadow-green-500/30" },
  electric: { glow: "bg-yellow-400/10 group-hover:bg-yellow-400/20", badge: "bg-yellow-500 shadow-yellow-500/30" },
  psychic:  { glow: "bg-pink-500/10 group-hover:bg-pink-500/20",     badge: "bg-pink-500 shadow-pink-500/30" },
  ghost:    { glow: "bg-purple-500/10 group-hover:bg-purple-500/20", badge: "bg-purple-600 shadow-purple-600/30" },
  dragon:   { glow: "bg-indigo-500/10 group-hover:bg-indigo-500/20", badge: "bg-indigo-600 shadow-indigo-600/30" },
  ice:      { glow: "bg-cyan-400/10 group-hover:bg-cyan-400/20",     badge: "bg-cyan-500 shadow-cyan-500/30" },
  fighting: { glow: "bg-red-700/10 group-hover:bg-red-700/20",       badge: "bg-red-700 shadow-red-700/30" },
  poison:   { glow: "bg-purple-400/10 group-hover:bg-purple-400/20", badge: "bg-purple-500 shadow-purple-500/30" },
  ground:   { glow: "bg-amber-600/10 group-hover:bg-amber-600/20",   badge: "bg-amber-600 shadow-amber-600/30" },
  flying:   { glow: "bg-sky-400/10 group-hover:bg-sky-400/20",       badge: "bg-sky-500 shadow-sky-500/30" },
  bug:      { glow: "bg-lime-500/10 group-hover:bg-lime-500/20",     badge: "bg-lime-500 shadow-lime-500/30" },
  rock:     { glow: "bg-stone-500/10 group-hover:bg-stone-500/20",   badge: "bg-stone-500 shadow-stone-500/30" },
  steel:    { glow: "bg-slate-400/10 group-hover:bg-slate-400/20",   badge: "bg-slate-500 shadow-slate-500/30" },
  dark:     { glow: "bg-neutral-700/10 group-hover:bg-neutral-700/20", badge: "bg-neutral-700 shadow-neutral-700/30" },
  normal:   { glow: "bg-slate-300/10 group-hover:bg-slate-300/20",   badge: "bg-slate-400 shadow-slate-400/30" },
  fairy:    { glow: "bg-rose-300/10 group-hover:bg-rose-300/20",     badge: "bg-rose-400 shadow-rose-400/30" },
};

function mapToPokemon(raw: {
  id: number;
  name: string;
  sprites: { official_artwork?: string | null; front_default?: string | null };
  types: { name: string }[];
}): Pokemon {
  const primaryType = raw.types[0]?.name ?? "normal";
  const colors = typeColors[primaryType] ?? {
    glow: "bg-slate-300/10 group-hover:bg-slate-300/20",
    badge: "bg-slate-400",
  };
  return {
    id: `#${String(raw.id).padStart(4, "0")}`,
    name: raw.name.charAt(0).toUpperCase() + raw.name.slice(1),
    glowColor: colors.glow,
    img: raw.sprites?.official_artwork ?? raw.sprites?.front_default ?? "",
    imgAlt: `${raw.name} official artwork`,
    types: raw.types.map((t) => ({
      label: t.name.charAt(0).toUpperCase() + t.name.slice(1),
      className: typeColors[t.name]?.badge ?? "bg-slate-400",
    })),
  };
}

interface Props {
  filter?: string;
  typeFilter?: string | null;
}

export default function PokemonInfiniteList({ filter = "", typeFilter = null }: Props) {
  const [items, setItems]     = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError]     = useState(false);

  // Refs for values used inside the IO callback (avoids stale closures)
  const offsetRef    = useRef(0);
  const loadingRef   = useRef(false);
  const hasMoreRef   = useRef(true);
  const sentinelRef  = useRef<HTMLDivElement>(null);

  const loadMore = useCallback(async () => {
    if (loadingRef.current || !hasMoreRef.current) return;
    loadingRef.current = true;
    setLoading(true);
    setError(false);

    try {
      const res = await fetch(
        `${API_BASE}/pokemon?limit=${LIMIT}&offset=${offsetRef.current}`
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const data = await res.json();
      const mapped = (data.results as Parameters<typeof mapToPokemon>[0][]).map(mapToPokemon);

      setItems((prev) => [...prev, ...mapped]);
      offsetRef.current += LIMIT;
      hasMoreRef.current = data.next !== null;
      setHasMore(data.next !== null);
    } catch {
      setError(true);
    } finally {
      loadingRef.current = false;
      setLoading(false);
    }
  }, []); // stable — uses refs internally

  // Initial load
  useEffect(() => {
    loadMore();
  }, [loadMore]);

  // IntersectionObserver — fires when sentinel scrolls into the sticky panel's view
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) loadMore();
      },
      { threshold: 0 }
    );
    obs.observe(sentinel);
    return () => obs.disconnect();
  }, [loadMore]); // loadMore is stable, so this runs once on mount

  // Client-side filter — applied after load; infinite scroll still runs in background
  const q = filter.toLowerCase();
  const displayItems = items.filter((p) => {
    const nameMatch = !q || p.name.toLowerCase().includes(q) || p.id.includes(q);
    const typeMatch = !typeFilter || p.types.some((t) => t.label.toLowerCase() === typeFilter.toLowerCase());
    return nameMatch && typeMatch;
  });

  const isFiltering = q.length > 0 || typeFilter !== null;
  const noResults   = isFiltering && displayItems.length === 0 && !loading;

  return (
    <>
      {/* Grid */}
      {displayItems.length > 0 && (
        <div className="grid grid-cols-2 gap-3 p-4">
          {displayItems.map((p) => (
            <PokemonCard
              key={p.id}
              pokemon={p}
              href={`/pokemon/${p.name.toLowerCase()}`}
            />
          ))}
        </div>
      )}

      {/* No results */}
      {noResults && !hasMore && (
        <div className="flex flex-col items-center gap-2 py-12 text-slate-400">
          <span className="material-symbols-outlined text-4xl">search_off</span>
          <p className="text-sm">No Pokémon match your search.</p>
        </div>
      )}
      {noResults && hasMore && (
        <div className="flex flex-col items-center gap-2 py-8 text-slate-400">
          <p className="text-xs">No matches yet — loading more…</p>
        </div>
      )}

      {/* Loading skeletons */}
      {loading && (
        <div className="grid grid-cols-2 gap-3 px-4 pb-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="bg-slate-100 dark:bg-slate-700 rounded-2xl h-48 animate-pulse"
            />
          ))}
        </div>
      )}

      {/* Error state */}
      {error && (
        <div className="flex flex-col items-center gap-3 py-10 text-slate-400">
          <span className="material-symbols-outlined text-4xl">wifi_off</span>
          <p className="text-sm">Could not reach the API.</p>
          <button
            onClick={loadMore}
            className="text-xs font-bold text-primary hover:underline"
          >
            Retry
          </button>
        </div>
      )}

      {/* IntersectionObserver sentinel */}
      {hasMore && !error && <div ref={sentinelRef} className="h-1" />}

      {/* End of list */}
      {!hasMore && !noResults && (
        <p className="text-center text-slate-400 dark:text-slate-500 text-xs py-6">
          {isFiltering
            ? `${displayItems.length} Pokémon match`
            : `All ${items.length} Pokémon loaded`}
        </p>
      )}
    </>
  );
}
