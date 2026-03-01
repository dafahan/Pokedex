import { notFound } from "next/navigation";
import Link from "next/link";
import GuestLayout from "@/components/layout/GuestLayout";
import StatBar from "@/components/pokemon/StatBar";
import type { Stat } from "@/types";

// ─── Constants ───────────────────────────────────────────────────────────────

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api/v1";

const typeMap: Record<
  string,
  { icon: string; bgClass: string; textClass: string; borderClass: string }
> = {
  fire:     { icon: "local_fire_department", bgClass: "bg-orange-500/10", textClass: "text-orange-600 dark:text-orange-400", borderClass: "border-orange-200 dark:border-orange-900/30" },
  water:    { icon: "water_drop",            bgClass: "bg-blue-500/10",   textClass: "text-blue-600 dark:text-blue-400",     borderClass: "border-blue-200 dark:border-blue-900/30" },
  grass:    { icon: "grass",                 bgClass: "bg-green-500/10",  textClass: "text-green-600 dark:text-green-400",   borderClass: "border-green-200 dark:border-green-900/30" },
  electric: { icon: "bolt",                  bgClass: "bg-yellow-400/10", textClass: "text-yellow-600 dark:text-yellow-400", borderClass: "border-yellow-200 dark:border-yellow-900/30" },
  psychic:  { icon: "psychology",            bgClass: "bg-pink-500/10",   textClass: "text-pink-600 dark:text-pink-400",     borderClass: "border-pink-200 dark:border-pink-900/30" },
  ghost:    { icon: "dark_mode",             bgClass: "bg-purple-500/10", textClass: "text-purple-600 dark:text-purple-400", borderClass: "border-purple-200 dark:border-purple-900/30" },
  dragon:   { icon: "mode_heat",             bgClass: "bg-indigo-500/10", textClass: "text-indigo-600 dark:text-indigo-400", borderClass: "border-indigo-200 dark:border-indigo-900/30" },
  ice:      { icon: "ac_unit",               bgClass: "bg-cyan-400/10",   textClass: "text-cyan-600 dark:text-cyan-400",     borderClass: "border-cyan-200 dark:border-cyan-900/30" },
  fighting: { icon: "sports_mma",            bgClass: "bg-red-700/10",    textClass: "text-red-700 dark:text-red-400",       borderClass: "border-red-200 dark:border-red-900/30" },
  poison:   { icon: "science",               bgClass: "bg-purple-400/10", textClass: "text-purple-600 dark:text-purple-400", borderClass: "border-purple-200 dark:border-purple-900/30" },
  ground:   { icon: "terrain",               bgClass: "bg-amber-600/10",  textClass: "text-amber-700 dark:text-amber-400",   borderClass: "border-amber-200 dark:border-amber-900/30" },
  flying:   { icon: "air",                   bgClass: "bg-sky-500/10",    textClass: "text-sky-600 dark:text-sky-400",       borderClass: "border-sky-200 dark:border-sky-900/30" },
  bug:      { icon: "bug_report",            bgClass: "bg-lime-500/10",   textClass: "text-lime-700 dark:text-lime-400",     borderClass: "border-lime-200 dark:border-lime-900/30" },
  rock:     { icon: "landscape",             bgClass: "bg-stone-500/10",  textClass: "text-stone-600 dark:text-stone-400",   borderClass: "border-stone-200 dark:border-stone-900/30" },
  steel:    { icon: "hardware",              bgClass: "bg-slate-400/10",  textClass: "text-slate-600 dark:text-slate-400",   borderClass: "border-slate-200 dark:border-slate-800" },
  dark:     { icon: "nightlight",            bgClass: "bg-neutral-700/10",textClass: "text-neutral-700 dark:text-neutral-300",borderClass: "border-neutral-200 dark:border-neutral-800" },
  normal:   { icon: "circle",               bgClass: "bg-slate-300/10",  textClass: "text-slate-600 dark:text-slate-400",   borderClass: "border-slate-200 dark:border-slate-700" },
  fairy:    { icon: "flare",                 bgClass: "bg-rose-300/10",   textClass: "text-rose-600 dark:text-rose-400",     borderClass: "border-rose-200 dark:border-rose-900/30" },
};

const heroBgMap: Record<string, string> = {
  fire:     "from-orange-50 to-red-100 dark:from-slate-800 dark:to-slate-900",
  water:    "from-blue-50 to-cyan-100 dark:from-slate-800 dark:to-slate-900",
  grass:    "from-green-50 to-emerald-100 dark:from-slate-800 dark:to-slate-900",
  electric: "from-yellow-50 to-amber-100 dark:from-slate-800 dark:to-slate-900",
  psychic:  "from-pink-50 to-rose-100 dark:from-slate-800 dark:to-slate-900",
  ghost:    "from-purple-50 to-violet-100 dark:from-slate-800 dark:to-slate-900",
  dragon:   "from-indigo-50 to-blue-100 dark:from-slate-800 dark:to-slate-900",
  ice:      "from-cyan-50 to-sky-100 dark:from-slate-800 dark:to-slate-900",
  fighting: "from-red-50 to-orange-100 dark:from-slate-800 dark:to-slate-900",
  poison:   "from-purple-50 to-fuchsia-100 dark:from-slate-800 dark:to-slate-900",
  ground:   "from-amber-50 to-yellow-100 dark:from-slate-800 dark:to-slate-900",
  flying:   "from-sky-50 to-blue-100 dark:from-slate-800 dark:to-slate-900",
  bug:      "from-lime-50 to-green-100 dark:from-slate-800 dark:to-slate-900",
  rock:     "from-stone-50 to-gray-100 dark:from-slate-800 dark:to-slate-900",
  steel:    "from-slate-50 to-gray-100 dark:from-slate-800 dark:to-slate-900",
  dark:     "from-neutral-100 to-gray-200 dark:from-slate-800 dark:to-slate-900",
  normal:   "from-slate-50 to-gray-100 dark:from-slate-800 dark:to-slate-900",
  fairy:    "from-rose-50 to-pink-100 dark:from-slate-800 dark:to-slate-900",
};

const statMap: Record<string, { label: string; barColor: string }> = {
  hp:               { label: "HP",       barColor: "bg-green-500" },
  attack:           { label: "Attack",   barColor: "bg-orange-500" },
  defense:          { label: "Defense",  barColor: "bg-orange-400" },
  "special-attack": { label: "Sp. Atk", barColor: "bg-blue-500" },
  "special-defense":{ label: "Sp. Def", barColor: "bg-blue-400" },
  speed:            { label: "Speed",    barColor: "bg-pink-500" },
};

// ─── Helpers ─────────────────────────────────────────────────────────────────

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function formatHeight(decimetres: number) {
  return (decimetres / 10).toFixed(1) + " m";
}

function formatWeight(hectograms: number) {
  return (hectograms / 10).toFixed(1) + " kg";
}

// ─── Data fetch ───────────────────────────────────────────────────────────────

async function fetchPokemon(id: string) {
  const res = await fetch(`${API_BASE}/pokemon/${id}`, {
    next: { revalidate: 3600 },
  });
  if (res.status === 404) notFound();
  if (!res.ok) throw new Error(`API error ${res.status}`);
  return res.json() as Promise<{
    id: number;
    name: string;
    height: number;
    weight: number;
    base_experience: number;
    description?: string;
    category?: string;
    sprites: { official_artwork: string | null; front_default: string | null };
    types: { slot: number; name: string }[];
    stats: { base_stat: number; name: string }[];
    abilities: { slot: number; is_hidden: boolean; name: string }[];
  }>;
}

// ─── Metadata ─────────────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const raw = await fetchPokemon(id);
  const name = capitalize(raw.name);
  return {
    title: `${name} | Pokédex`,
    description: raw.description ?? `View ${name}'s stats, types, and abilities.`,
  };
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function PokemonDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const raw = await fetchPokemon(id);

  const name       = capitalize(raw.name);
  const number     = `#${String(raw.id).padStart(4, "0")}`;
  const img        = raw.sprites.official_artwork ?? raw.sprites.front_default ?? "";
  const primaryType = raw.types[0]?.name ?? "normal";
  const heroBg     = heroBgMap[primaryType] ?? heroBgMap.normal;

  const types = raw.types.map((t) => ({
    name: capitalize(t.name),
    ...(typeMap[t.name] ?? typeMap.normal),
  }));

  const stats: Stat[] = raw.stats.map((s) => ({
    label:    statMap[s.name]?.label    ?? capitalize(s.name),
    barColor: statMap[s.name]?.barColor ?? "bg-slate-400",
    value:    s.base_stat,
  }));

  const abilities = raw.abilities
    .filter((a) => !a.is_hidden)
    .map((a) => capitalize(a.name.replace(/-/g, " ")))
    .join(", ");

  const hiddenAbility = raw.abilities.find((a) => a.is_hidden);

  const infoRows = [
    { label: "Height",          value: formatHeight(raw.height) },
    { label: "Weight",          value: formatWeight(raw.weight) },
    { label: "Category",        value: raw.category ?? "—" },
    { label: "Abilities",       value: abilities || "—" },
    ...(hiddenAbility
      ? [{ label: "Hidden Ability", value: capitalize(hiddenAbility.name.replace(/-/g, " ")) }]
      : []),
    { label: "Base Experience", value: String(raw.base_experience ?? "—") },
  ];

  return (
    <GuestLayout>
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* ── Left sidebar — Quick Info ─────────────────────────── */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-24">
            <div className="bg-white dark:bg-slate-900 rounded-xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 space-y-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Quick Info</h3>
              {infoRows.map(({ label, value }) => (
                <div key={label} className="flex flex-col gap-0.5">
                  <span className="text-xs text-slate-400 uppercase tracking-wider">{label}</span>
                  <span className="font-semibold text-slate-900 dark:text-white">{value}</span>
                </div>
              ))}
            </div>
          </aside>

          {/* ── Center ───────────────────────────────────────────── */}
          <div className="col-span-1 lg:col-span-6 flex flex-col gap-6">
            {/* Breadcrumb + Heading */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-sm">
                <Link className="text-slate-500 hover:text-primary transition-colors" href="/">
                  Home
                </Link>
                <span className="text-slate-300">/</span>
                <Link className="text-slate-500 hover:text-primary transition-colors" href="/">
                  Pokédex
                </Link>
                <span className="text-slate-300">/</span>
                <span className="text-primary font-medium">{name}</span>
              </div>
              <div className="flex items-end justify-between mt-2">
                <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white tracking-tight">
                  {name}
                </h1>
                <span className="text-2xl font-mono text-slate-400 dark:text-slate-600 mb-1">
                  {number}
                </span>
              </div>
            </div>

            {/* Hero Image */}
            <div
              className={`relative w-full rounded-2xl overflow-hidden bg-gradient-to-br ${heroBg} border border-slate-200 dark:border-slate-800 shadow-sm group`}
            >
              {/* Action buttons */}
              <div className="absolute top-4 right-4 z-10 flex gap-2">
                <button className="size-10 rounded-full bg-white/50 dark:bg-black/30 backdrop-blur-sm flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition-colors">
                  <span className="material-symbols-outlined">favorite</span>
                </button>
                <button className="size-10 rounded-full bg-white/50 dark:bg-black/30 backdrop-blur-sm flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition-colors">
                  <span className="material-symbols-outlined">share</span>
                </button>
              </div>

              {/* Pokemon image */}
              <div className="aspect-[4/3] w-full p-8 flex items-center justify-center relative">
                <div className="absolute inset-0 opacity-10 dark:opacity-5 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary to-transparent" />
                {img && (
                  <img
                    alt={`${name} official artwork`}
                    className="w-full h-full object-contain drop-shadow-2xl z-0 transform group-hover:scale-105 transition-transform duration-500"
                    src={img}
                  />
                )}
              </div>

              {/* Type badges */}
              <div className="absolute bottom-4 left-4 flex gap-2 flex-wrap">
                {types.map((t) => (
                  <div
                    key={t.name}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full ${t.bgClass} ${t.textClass} border ${t.borderClass}`}
                  >
                    <span className="material-symbols-outlined text-lg">{t.icon}</span>
                    <span className="text-sm font-semibold">{t.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            {raw.description && (
              <div className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-100 dark:border-slate-800 shadow-sm">
                <h3 className="text-lg font-bold mb-3 flex items-center gap-2 text-slate-900 dark:text-white">
                  <span className="material-symbols-outlined text-primary">info</span>
                  About
                </h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                  {raw.description}
                </p>
              </div>
            )}

            {/* Quick Info (mobile only) */}
            <div className="lg:hidden bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-100 dark:border-slate-800 shadow-sm">
              <h3 className="text-lg font-bold mb-4 text-slate-900 dark:text-white">Quick Info</h3>
              <div className="grid grid-cols-2 gap-4">
                {infoRows.map(({ label, value }) => (
                  <div key={label} className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800">
                    <p className="text-xs text-slate-400 mb-1">{label}</p>
                    <p className="font-semibold text-slate-900 dark:text-white">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Right sidebar — Base Stats ───────────────────────── */}
          <aside className="lg:col-span-3 sticky top-24">
            <div className="bg-white dark:bg-slate-900 rounded-xl p-6 shadow-sm border border-slate-100 dark:border-slate-800">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-slate-900 dark:text-white">
                <span className="material-symbols-outlined text-primary">bar_chart</span>
                Base Stats
              </h3>
              <div className="space-y-4">
                {stats.map((stat) => (
                  <StatBar key={stat.label} {...stat} />
                ))}
              </div>
            </div>
          </aside>

        </div>
      </div>
    </GuestLayout>
  );
}
