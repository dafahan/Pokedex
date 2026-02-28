import PokedexLogo from "@/components/ui/PokedexLogo";

const navLinks = [
  { label: "Pokédex", href: "#", active: true },
  { label: "Games", href: "#" },
  { label: "Anime", href: "#" },
  { label: "TCG", href: "#" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 dark:bg-[#1a0b0b]/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <PokedexLogo className="w-8 h-8 text-primary" />
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">Pokédex</h1>
        </div>

        {/* Nav links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) =>
            link.active ? (
              <a
                key={link.label}
                className="text-sm font-medium text-primary border-b-2 border-primary pb-0.5"
                href={link.href}
              >
                {link.label}
              </a>
            ) : (
              <a
                key={link.label}
                className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors"
                href={link.href}
              >
                {link.label}
              </a>
            )
          )}
        </nav>

        {/* Auth */}
        <div className="flex items-center gap-4">
          <a
            className="hidden sm:block text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
            href="#"
          >
            Log in
          </a>
          <button className="bg-primary hover:bg-red-700 text-white text-sm font-bold py-2 px-5 rounded-xl transition-colors shadow-lg shadow-red-500/30">
            Sign Up
          </button>
        </div>
      </div>
    </header>
  );
}
