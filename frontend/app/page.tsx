import GuestLayout from "@/components/layout/GuestLayout";
import HeroCarousel from "@/components/home/HeroCarousel";
import PokemonSection from "@/components/home/PokemonSection";

export default function HomePage() {
  return (
    <GuestLayout>
      <div className="max-w-7xl mx-auto px-6 py-6 space-y-6">

        {/* ── HERO BOX ─────────────────────────────────────────────
            One unified container: Trainer Tips | Carousel | Banners | Master Ball
        ──────────────────────────────────────────────────────────── */}
        <div className="grid grid-cols-12 gap-4 h-72">

          {/* Trainer Tips — col 1–2 */}
          <div className="hidden lg:flex lg:col-span-2 flex-col bg-white dark:bg-slate-800 rounded-2xl p-4 shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
            <div className="flex-1 rounded-xl bg-slate-100 dark:bg-slate-700 overflow-hidden mb-3">
              <img
                alt="Trainer holding a pokeball ready for battle"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAza1n9pVUsL5ZfTd4IHmonuJ6TDajWezePqRoAYB7IEnSZMDqJJQVymvQuAGVXKV85FDtRxEFs61j3ytpag6DvkdnQ-eUuodC4Kr5UVg_um6HLETWyyxpzvX7InN9DbfJ_dYyxYINzsycSKBNb7VC7YN7tta_iagHp2cGySCgUPqtVctMZq_6YC_QsVOYpYZJ5qE02PV1BvzN3iR8ePfHwCfJ8ztljVq69VgSoJfxmKFdhL1-gJsRE1HBcTdKxQfUnh-BXo9pYTzc"
              />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-sm mb-0.5">Trainer Tips</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-snug">
              Stock up on Potions before entering the gym!
            </p>
            <button className="mt-2 w-full py-1.5 text-xs font-bold text-primary bg-primary/10 rounded-lg hover:bg-primary/20 transition-colors">
              Read Guide
            </button>
          </div>

          {/* Carousel + Side banners — col-span-8 (same width as search+list panel) */}
          <div className="col-span-12 lg:col-span-8 h-full flex gap-3">
            {/* Carousel */}
            <div className="flex-1 h-full">
              <HeroCarousel />
            </div>

            {/* Side banners — stacked, 1/4 of the 8-col block */}
            <div className="hidden lg:flex w-1/4 flex-col gap-3 h-full">
              <div className="flex-1 relative rounded-2xl overflow-hidden group cursor-pointer">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{
                    backgroundImage:
                      "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCqNNU9tfngo3oGfQYH6OwB47fBDpz3sgF4Ei33LlK-RlHUHQvwvQrHhZYjM5WhKe6bMbJez488j0ddln5nmo-WIPm08UkFuc5joactg5gJxXunHoZCGct2y-FooFtRsZCfbCXkxDHJk3QCdk3i5Rwiuyx2ZPsgfx5nSUoZQ7Ld--kAlZXoqlMMa4svUWWL033oRc4S0eyJ-fui37V1jvfGb84Ap2wvKaYeeMocv70-LuKhUca1zue5uG_glpGUGeMhqltNAD7v0ltS')",
                  }}
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
                <div className="absolute bottom-3 left-3 right-3">
                  <h3 className="text-white font-bold text-sm leading-tight">Latest News</h3>
                  <p className="text-slate-200 text-xs mt-0.5">Version 3.0 Update Notes</p>
                </div>
              </div>
              <div className="flex-1 relative rounded-2xl overflow-hidden group cursor-pointer">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{
                    backgroundImage:
                      "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB6HXPsbVdBg2re6ACW-8P-66I8CsDvwJjWcq6PB_jM7967QUiJu_OQ-mK2tBK1ZfmP6UI6iA4lM2-XJBxeSdPMI5u4EgWBijRfR0yRQBLfKbP3ws6FmE92UOr6ySppTCQbuFvXwzk_yoVRO-v9_eo94rjzPc2zvq-PmFxrj3pAktgh_P9cqY8O135gInkoVoApL8kfRC0M15KsjFaeuw14uusnTcDB1k025k9keec4Q4kG8LNsUhTWjrkH67NIX1yNm6p6VnYbyyNY')",
                  }}
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
                <div className="absolute bottom-3 left-3 right-3">
                  <h3 className="text-white font-bold text-sm leading-tight">Battle Events</h3>
                  <p className="text-slate-200 text-xs mt-0.5">Summer Cup Qualifiers</p>
                </div>
              </div>
            </div>
          </div>

          {/* Master Ball Sale — col-span-2 (mirrors left sidebar width) */}
          <div className="hidden lg:flex lg:col-span-2 bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-5 text-white flex-col items-center justify-center text-center shadow-lg relative overflow-hidden group">
            <p className="text-xs font-bold uppercase tracking-widest text-indigo-200 mb-1">
              Sponsored
            </p>
            <h3 className="text-lg font-bold mb-2">Master Ball Sale!</h3>
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform mb-3">
              <span className="material-symbols-outlined text-3xl">shopping_bag</span>
            </div>
            <p className="text-xs text-indigo-100 mb-4 leading-snug">
              Get 50% off on all rare items this weekend.
            </p>
            <button className="w-full py-2 bg-white text-indigo-700 rounded-lg text-sm font-bold hover:bg-indigo-50 transition-colors">
              Shop Now
            </button>
          </div>
        </div>

        {/* ── 3-COLUMN LAYOUT ──────────────────────────────────────
            Sidebars: sticky top-20 (stick as page grows with pokemon).
            Center: search bar sticky top-16, list grows page naturally
            so the IntersectionObserver sentinel fires on window scroll.
        ──────────────────────────────────────────────────────────── */}
        <div className="grid grid-cols-12 gap-6 items-start">

          {/* Left sidebar — Pokédex stats card */}
          <aside className="hidden lg:block lg:col-span-2 sticky top-20">
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 shadow-sm border border-slate-100 dark:border-slate-700 space-y-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">menu_book</span>
                <h3 className="font-bold text-slate-900 dark:text-white text-sm">Pokédex</h3>
              </div>
              <div className="space-y-3">
                {[
                  { icon: "database", label: "Total Pokémon", value: "1,302" },
                  { icon: "category", label: "Types", value: "18" },
                  { icon: "flag", label: "Generations", value: "9" },
                ].map((stat) => (
                  <div key={stat.label} className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                      <span className="material-symbols-outlined text-base">{stat.icon}</span>
                      <span className="text-xs">{stat.label}</span>
                    </div>
                    <span className="text-xs font-bold text-slate-800 dark:text-white">
                      {stat.value}
                    </span>
                  </div>
                ))}
              </div>
              <div className="h-px bg-slate-100 dark:bg-slate-700" />
              <div className="flex items-start gap-2 text-slate-500 dark:text-slate-400">
                <span className="material-symbols-outlined text-base text-yellow-500 mt-0.5">star</span>
                <p className="text-xs leading-snug">
                  Eevee has the most evolutions of any Pokémon — 8 forms!
                </p>
              </div>
            </div>
          </aside>

          {/* Center — search + infinite list (client component owns state) */}
          <div className="col-span-12 lg:col-span-8">
            <PokemonSection />
          </div>

          {/* Right sidebar — Daily Fact card */}
          <aside className="hidden lg:block lg:col-span-2 sticky top-20">
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 shadow-sm border border-slate-100 dark:border-slate-700">
              <div className="flex items-center gap-2 mb-3">
                <span className="material-symbols-outlined text-primary">lightbulb</span>
                <h3 className="font-bold text-slate-900 dark:text-white text-sm">Did you know?</h3>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Clefairy was originally going to be the mascot of Pokémon instead of Pikachu.
              </p>
            </div>
          </aside>
        </div>

      </div>
    </GuestLayout>
  );
}
