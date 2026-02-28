"use client";

import { useState, useEffect, useCallback } from "react";
import type { CarouselSlide } from "@/types";

const slides: CarouselSlide[] = [
  {
    id: 1,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCt2u1p0Y3-Vr4okjDThO2lDcibtbhF5-94p0LvpgbFNTldLDiuN4g3iUfM4pMRMLl1Lmyx3omSgkkVSTyR36vsyb7UKNSB3MrVUI356Y4Uz6jO7ghm7mAiRkq6qNS6q0_1UVtSfQPh_yR6opx2GUYhANWdRj9LuMx8frHjULKw3eppnKfwcJzGewxH7OX78GD-xZ_-9uOm9Hssfiw9f05uMfyYaGZvIvYQIzBMYKPohD0q_1f7smtf5PhTV3IFE_JFMu0pZK0NlmTK",
    badge: "Legendary of the Week",
    badgeClassName: "bg-green-500 shadow-green-500/40",
    shadowClassName: "shadow-green-500/20",
    title: "Rayquaza Returns",
    description:
      "The Sky High Pokémon has descended to the Sky Pillar. Prepare your team for an epic battle!",
  },
  {
    id: 2,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCqNNU9tfngo3oGfQYH6OwB47fBDpz3sgF4Ei33LlK-RlHUHQvwvQrHhZYjM5WhKe6bMbJez488j0ddln5nmo-WIPm08UkFuc5joactg5gJxXunHoZCGct2y-FooFtRsZCfbCXkxDHJk3QCdk3i5Rwiuyx2ZPsgfx5nSUoZQ7Ld--kAlZXoqlMMa4svUWWL033oRc4S0eyJ-fui37V1jvfGb84Ap2wvKaYeeMocv70-LuKhUca1zue5uG_glpGUGeMhqltNAD7v0ltS",
    badge: "Latest Update",
    badgeClassName: "bg-blue-500 shadow-blue-500/40",
    shadowClassName: "shadow-blue-500/20",
    title: "Version 3.0 Is Here",
    description:
      "Major new features and improvements are now live. Explore new regions, Pokémon, and battle mechanics.",
  },
  {
    id: 3,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB6HXPsbVdBg2re6ACW-8P-66I8CsDvwJjWcq6PB_jM7967QUiJu_OQ-mK2tBK1ZfmP6UI6iA4lM2-XJBxeSdPMI5u4EgWBijRfR0yRQBLfKbP3ws6FmE92UOr6ySppTCQbuFvXwzk_yoVRO-v9_eo94rjzPc2zvq-PmFxrj3pAktgh_P9cqY8O135gInkoVoApL8kfRC0M15KsjFaeuw14uusnTcDB1k025k9keec4Q4kG8LNsUhTWjrkH67NIX1yNm6p6VnYbyyNY",
    badge: "Battle Events",
    badgeClassName: "bg-orange-500 shadow-orange-500/40",
    shadowClassName: "shadow-orange-500/20",
    title: "Summer Cup Qualifiers",
    description:
      "Register now for the most competitive Pokémon tournament of the year. Glory awaits the strongest trainers.",
  },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % slides.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, 4000);
    return () => clearInterval(id);
  }, [paused, next]);

  return (
    <div
      className={`relative rounded-2xl overflow-hidden h-full shadow-lg group/carousel ${slides[current].shadowClassName} transition-shadow duration-700`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Slides */}
      {slides.map((slide, i) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ${
            i === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
          aria-hidden={i !== current}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${slide.image}')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 p-6 w-full">
            <span
              className={`inline-block px-3 py-1 text-white text-xs font-bold rounded-full mb-3 shadow-lg ${slide.badgeClassName}`}
            >
              {slide.badge}
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">{slide.title}</h2>
            <p className="text-slate-200 text-sm md:text-base line-clamp-2">{slide.description}</p>
          </div>
        </div>
      ))}

      {/* Prev button */}
      <button
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 flex items-center justify-center bg-black/40 hover:bg-black/60 text-white rounded-full opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-200"
      >
        <span className="material-symbols-outlined text-lg">arrow_back_ios</span>
      </button>

      {/* Next button */}
      <button
        onClick={next}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 flex items-center justify-center bg-black/40 hover:bg-black/60 text-white rounded-full opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-200"
      >
        <span className="material-symbols-outlined text-lg">arrow_forward_ios</span>
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-4 right-4 z-20 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === current ? "w-6 bg-white" : "w-1.5 bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
