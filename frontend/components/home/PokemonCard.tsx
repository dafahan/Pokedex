import Link from "next/link";
import type { Pokemon } from "@/types";

interface PokemonCardProps {
  pokemon: Pokemon;
  href?: string;
}

export default function PokemonCard({ pokemon, href }: PokemonCardProps) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl p-4 shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden">
      {/* Glow blob */}
      <div
        className={`absolute -right-4 -top-4 w-32 h-32 rounded-full blur-2xl transition-all ${pokemon.glowColor}`}
      />

      {/* Clickable overlay (sits below the favourite button) */}
      {href && (
        <Link
          href={href}
          className="absolute inset-0 z-20"
          aria-label={`View ${pokemon.name} details`}
        />
      )}

      {/* Header */}
      <div className="flex justify-between items-start mb-4 relative z-30">
        <div>
          <span className="text-xs font-bold text-slate-400">{pokemon.id}</span>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">{pokemon.name}</h3>
        </div>
        {/* z-30 keeps the button above the Link overlay */}
        <button
          aria-label={`Favourite ${pokemon.name}`}
          className="text-slate-300 hover:text-primary transition-colors relative z-30"
        >
          <span className="material-symbols-outlined">favorite</span>
        </button>
      </div>

      {/* Image */}
      <div className="flex justify-center py-4 relative z-10">
        <img
          alt={pokemon.imgAlt}
          className="w-32 h-32 object-contain drop-shadow-xl group-hover:scale-110 transition-transform duration-300"
          src={pokemon.img}
        />
      </div>

      {/* Type badges */}
      <div className="flex gap-2 mt-4 relative z-10">
        {pokemon.types.map((type) => (
          <span
            key={type.label}
            className={`px-3 py-1 rounded-lg text-xs font-bold text-white shadow-sm ${type.className}`}
          >
            {type.label}
          </span>
        ))}
      </div>
    </div>
  );
}
