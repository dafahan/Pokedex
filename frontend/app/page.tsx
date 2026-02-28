import GuestLayout from "@/components/layout/GuestLayout";
import HeroCarousel from "@/components/home/HeroCarousel";
import PokemonCard from "@/components/home/PokemonCard";
import SearchSection from "@/components/home/SearchSection";
import type { Pokemon } from "@/types";

const pokemonList: Pokemon[] = [
  {
    id: "#0002",
    name: "Ivysaur",
    glowColor: "bg-green-500/10 group-hover:bg-green-500/20",
    types: [
      { label: "Grass", className: "bg-green-500 shadow-green-500/30" },
      { label: "Poison", className: "bg-purple-500 shadow-purple-500/30" },
    ],
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAKp-mp3mHh59qpmRCUj5HSpXJkZbAvJLNSQK-1fmV4-HUvHhdBoEDZLwSkcVFVF4MeXHMSizhZdoqaimZ2gOO-Y1aTdTev8STJOYqPiExEK4NyQC_qb6SnDRVwk8I2nEyfCbtf9zD7_LT2Cs4monNLzMCK_QjMKgIR91IurYeQhi7akjahr9hVoWl5Eh03YkUBbFWAgcNTF2_ZUZvSiejT9XwsF4dtbOPc-019xYpONHZrYfrhNpTnuE0Z7wctsSGPYRp-EG6TERMg",
    imgAlt: "Ivysaur official artwork",
  },
  {
    id: "#0006",
    name: "Charizard",
    glowColor: "bg-orange-500/10 group-hover:bg-orange-500/20",
    types: [
      { label: "Fire", className: "bg-orange-500 shadow-orange-500/30" },
      { label: "Flying", className: "bg-sky-500 shadow-sky-500/30" },
    ],
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAfKwaFvS9HAY1ELqNCyMBb-s9xCcIft0m7PffehaGKVHYctOHAXTHOm8BvO4ERENKEYKonYS86HnG4TDk1AvDw30NR8_zvq2WanYmME2O-eRVAqKZr-Rik0UBbFMGvziMYmWJhANG4SvzczCljqM1l2RlNj83RL4_sdRQQT6P7O7AqTC3rHZ0rM5qZxjapvx4S1qyGk-tSedjN0dRVfrQMnuejxO4Llr1vwCtdGmYRvY5OckCwr3hmwma7bcKDsm6V8TFt3bMM9QFZ",
    imgAlt: "Charizard official artwork",
  },
  {
    id: "#0100",
    name: "Voltorb",
    glowColor: "bg-yellow-500/10 group-hover:bg-yellow-500/20",
    types: [{ label: "Electric", className: "bg-yellow-500 shadow-yellow-500/30" }],
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCp6vId2qf6MAfRBjJ5OqEJ5fyF-BtzH8_NFcGAWygeBkS1beYfcsyCG0lA99ILmDCUQFInjIymTEJJqWloeBMxTCCwFviKOy6_0NmlwvIKn4T4OKIzTM8u26CdEWNnTz-zSk0nctGtlxm5sgytFHxRrHo2SvzTR7Axg-5Ro0wrJK975Zo3JXbpiGJUSMLV6cGIy0x0CepbXdB-jcBuPNDnxcdKqBcL3-m67SR1UPvUbJZpfEtrTik4zOEwSRzdEIlk53dUmryi_AOQ",
    imgAlt: "Voltorb official artwork",
  },
  {
    id: "#0094",
    name: "Gengar",
    glowColor: "bg-purple-500/10 group-hover:bg-purple-500/20",
    types: [
      { label: "Ghost", className: "bg-purple-600 shadow-purple-600/30" },
      { label: "Poison", className: "bg-purple-500 shadow-purple-500/30" },
    ],
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAgrcsM7l28hv5h2CJLLmYkT2D2xzsjadx0rq8uzg123S9YccjXDBBL-Is7OFaMZJKyotKQ3FrJkWVsIJynSA1P6nc5eVI4DOSsLYSlEGyzDQuv9fxw8XsCA4GMktsIVP1fkVOkN9i7eRonEGKDPQtu3vG2SHis67IiTqc9MHEWfXeXBHLb3LETsmY4D884arIsZuCKa_Dq7bxHTOjQ-r6lStwzPfzdmrZjy11D3NPhXRXPbAdtY80YLWTLtz9EO9sTNYlc6W91uAGW",
    imgAlt: "Gengar official artwork",
  },
  {
    id: "#0025",
    name: "Pikachu",
    glowColor: "bg-yellow-400/10 group-hover:bg-yellow-400/20",
    types: [{ label: "Electric", className: "bg-yellow-500 shadow-yellow-500/30" }],
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBa_vwQZQM-hjzM1-rqxUWx7tlsjA54S1YXGKYgIa0UrAnwfzB1_az8CylGdukV4tc3a43fwKql-u2JGmTmOsSO8bdgAG3PmN10v1KQZhdAjp-_7gSEcy9kPnvs-KYTjyVi13LrbEhrsxrdrnRAp100CBgxLroQGGjqZc8xRkMkgJdvg7VX2vhdxJv1Fc-ooRA4UBQAvpjioRQf9a_8rDnko8bkCp_zPay9DCU-Z1Po6jPvCd5LkTY2HxoPQploVX2TaI0Xu65JhE6f",
    imgAlt: "Pikachu official artwork",
  },
  {
    id: "#0007",
    name: "Squirtle",
    glowColor: "bg-blue-500/10 group-hover:bg-blue-500/20",
    types: [{ label: "Water", className: "bg-blue-500 shadow-blue-500/30" }],
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBWW3WcQuIGLYPALyRpuwUxJzSshDjSJT0d3RYOq2l3w5oPcOV-CVj3hOKAvPbcC-dlloJXx_pvtBTx-dJBGBG1s_BEQDltpnIMO6LEwELd9d8aODOG5FFC-fMrg7zC95IbwLjqSgK6qN11zlgmbzFgJNBz69RoRkGeccI65PQwto2yAqv6cEKrYIvO3Zy0y8irjyMlDml2VXwam_Fh4XgU4ArRDD5JxIhyvmQFk2ATZX_ZO8jEwgYGrYuPfcS6C0X8QGejwgfo_rWp",
    imgAlt: "Squirtle official artwork",
  },
];

export default function HomePage() {
  return (
    <GuestLayout>
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-8 text-sm">
          <a className="text-slate-500 hover:text-primary transition-colors" href="#">
            Home
          </a>
          <span className="text-slate-300">/</span>
          <span className="text-slate-900 dark:text-white font-medium">Dashboard</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Sidebar */}
          <aside className="hidden lg:block lg:col-span-2 space-y-6">
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-4 shadow-sm border border-slate-100 dark:border-slate-700 sticky top-24">
              <div className="aspect-[2/3] w-full rounded-xl bg-slate-100 dark:bg-slate-700 mb-4 overflow-hidden">
                <img
                  alt="Trainer holding a pokeball ready for battle"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAza1n9pVUsL5ZfTd4IHmonuJ6TDajWezePqRoAYB7IEnSZMDqJJQVymvQuAGVXKV85FDtRxEFs61j3ytpag6DvkdnQ-eUuodC4Kr5UVg_um6HLETWyyxpzvX7InN9DbfJ_dYyxYINzsycSKBNb7VC7YN7tta_iagHp2cGySCgUPqtVctMZq_6YC_QsVOYpYZJ5qE02PV1BvzN3iR8ePfHwCfJ8ztljVq69VgSoJfxmKFdhL1-gJsRE1HBcTdKxQfUnh-BXo9pYTzc"
                />
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-1">Trainer Tips</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Remember to stock up on Potions before entering the gym!
              </p>
              <button className="mt-3 w-full py-2 text-xs font-bold text-primary bg-primary/10 rounded-lg hover:bg-primary/20 transition-colors">
                Read Guide
              </button>
            </div>
          </aside>

          {/* Main Content */}
          <div className="col-span-1 lg:col-span-8 space-y-8">
            {/* Hero Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-auto md:h-80">
              {/* Carousel — 2/3 width */}
              <div className="md:col-span-2 h-64 md:h-full">
                <HeroCarousel />
              </div>

              {/* Static side banners — 1/3 width */}
              <div className="flex flex-col gap-4 h-full">
                <div className="flex-1 relative rounded-2xl overflow-hidden group cursor-pointer">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                    style={{
                      backgroundImage:
                        "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCqNNU9tfngo3oGfQYH6OwB47fBDpz3sgF4Ei33LlK-RlHUHQvwvQrHhZYjM5WhKe6bMbJez488j0ddln5nmo-WIPm08UkFuc5joactg5gJxXunHoZCGct2y-FooFtRsZCfbCXkxDHJk3QCdk3i5Rwiuyx2ZPsgfx5nSUoZQ7Ld--kAlZXoqlMMa4svUWWL033oRc4S0eyJ-fui37V1jvfGb84Ap2wvKaYeeMocv70-LuKhUca1zue5uG_glpGUGeMhqltNAD7v0ltS')",
                    }}
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-white font-bold text-lg leading-tight">Latest News</h3>
                    <p className="text-slate-200 text-xs mt-1">Version 3.0 Update Notes</p>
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
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-white font-bold text-lg leading-tight">Battle Events</h3>
                    <p className="text-slate-200 text-xs mt-1">Summer Cup Qualifiers</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Search */}
            <SearchSection />

            {/* Pokédex Grid */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">grid_view</span>
                  Captured Pokémon
                </h2>
                <button className="text-sm font-medium text-primary hover:text-red-700 flex items-center gap-1">
                  View All{" "}
                  <span className="material-symbols-outlined text-lg">arrow_forward</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {pokemonList.map((pokemon) => (
                  <PokemonCard key={pokemon.id} pokemon={pokemon} />
                ))}
              </div>
            </div>

            {/* Pagination */}
            <div className="flex justify-center pt-8">
              <nav className="flex gap-2" aria-label="Pagination">
                <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800">
                  <span className="material-symbols-outlined text-sm">arrow_back_ios</span>
                </button>
                <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary text-white font-bold shadow-lg shadow-primary/30">
                  1
                </button>
                <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 font-medium">
                  2
                </button>
                <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 font-medium">
                  3
                </button>
                <span className="w-10 h-10 flex items-center justify-center text-slate-400">
                  ...
                </span>
                <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800">
                  <span className="material-symbols-outlined text-sm">arrow_forward_ios</span>
                </button>
              </nav>
            </div>
          </div>

          {/* Right Sidebar */}
          <aside className="hidden lg:block lg:col-span-2 space-y-6">
            {/* Ad Card */}
            <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-6 text-white text-center shadow-lg relative overflow-hidden group">
              <div className="relative z-10">
                <p className="text-xs font-bold uppercase tracking-widest text-indigo-200 mb-2">
                  Sponsored
                </p>
                <h3 className="text-xl font-bold mb-3">Master Ball Sale!</h3>
                <div className="w-20 h-20 bg-white/20 rounded-full mx-auto mb-4 flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-4xl">shopping_bag</span>
                </div>
                <p className="text-sm text-indigo-100 mb-4">
                  Get 50% off on all rare items this weekend.
                </p>
                <button className="w-full py-2 bg-white text-indigo-700 rounded-lg text-sm font-bold hover:bg-indigo-50 transition-colors">
                  Shop Now
                </button>
              </div>
            </div>

            {/* Daily Fact */}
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
