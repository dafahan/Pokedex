import PokedexLogo from "@/components/ui/PokedexLogo";

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-background-dark border-t border-slate-200 dark:border-slate-800 mt-12 py-10">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <div className="flex items-center justify-center gap-2 mb-4 text-slate-900 dark:text-white font-bold">
          <PokedexLogo className="w-6 h-6 text-primary" />
          Pokedex
        </div>
        <p className="text-slate-500 text-sm">© 2024 Pokemon Data Inc. All rights reserved.</p>
      </div>
    </footer>
  );
}
