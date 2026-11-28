"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface StatItem {
  label: string;
  value: string;
}

const STATS: StatItem[] = [
  { label: "LOCALLY SOURCED", value: "100%" },
  { label: "CRUNCH FACTOR", value: "Max" },
  { label: "FLAVORS", value: "24+" },
  { label: "ARTISAN QUALITY", value: "Verified" },
];

export default function FactorySection() {
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const media = window.matchMedia("(prefers-reduced-motion: reduce)");
      setIsReducedMotion(media.matches);
      const listener = (e: MediaQueryListEvent) => setIsReducedMotion(e.matches);
      media.addEventListener("change", listener);
      return () => media.removeEventListener("change", listener);
    }
  }, []);

  return (
    <section
      id="factory"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0D0D0F] text-[#FFF3E0] border-t border-[rgba(251,191,36,0.15)] py-20 sm:py-28 lg:py-36 select-none"
      aria-label="The Factory"
    >
      {/* =======================================================================
          PREMIUM DARK STONE TEXTURE BACKGROUND (INDEPENDENT LAYER)
          - Matte charcoal-black stone base with subtle natural stone grain
          - Soft, diffused golden-amber light entering from the left
          - Gentle bronze reflections sweeping across the lower-right
          - Deep natural edge falloff / perimeter vignette
          ======================================================================= */}
      <div
        className="absolute inset-0 w-full h-full pointer-events-none select-none z-0 overflow-hidden"
        aria-hidden="true"
      >
        {/* 1. Base charcoal stone tonal foundation */}
        <div className="absolute inset-0 bg-[#0D0D0F]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_100%_at_50%_50%,#151518_0%,#0F0F12_50%,#09090B_100%)] opacity-95" />

        {/* 2. Natural stone micro-striations and grain texture */}
        <div
          className="absolute inset-0 opacity-[0.035] mix-blend-overlay"
          style={{
            backgroundImage: `repeating-linear-gradient(118deg, rgba(255,255,255,0.12) 0px, rgba(255,255,255,0.12) 1px, transparent 1px, transparent 18px),
                              repeating-linear-gradient(62deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 1px, transparent 1px, transparent 28px)`,
          }}
        />

        {/* 3. Subtle natural stone grain procedural SVG filter */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.06] mix-blend-overlay"
          xmlns="http://www.w3.org/2000/svg"
        >
          <filter id="factory-stone-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.8"
              numOctaves="4"
              stitchTiles="stitch"
            />
            <feColorMatrix
              type="matrix"
              values="0.33 0.33 0.33 0 0
                      0.33 0.33 0.33 0 0
                      0.33 0.33 0.33 0 0
                      0 0 0 1 0"
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#factory-stone-grain)" />
        </svg>

        {/* 4. Directional soft diffused golden-amber light entering from the left */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_70%_at_5%_35%,rgba(245,158,11,0.12)_0%,rgba(217,119,6,0.055)_35%,rgba(180,83,9,0.015)_60%,transparent_80%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(108deg,rgba(251,191,36,0.05)_0%,rgba(255,122,0,0.02)_25%,transparent_50%)]" />

        {/* 5. Gentle warm bronze reflections across the right */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_80%_65%,rgba(180,83,9,0.045)_0%,rgba(146,64,14,0.018)_40%,transparent_70%)]" />

        {/* 6. Deep perimeter vignette & natural edge falloff */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_90%_at_50%_50%,transparent_45%,rgba(10,10,12,0.55)_75%,rgba(5,5,7,0.92)_100%)]" />
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#0D0D0F] to-transparent opacity-80" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0D0D0F] to-transparent opacity-80" />
      </div>

      {/* =======================================================================
          MAIN CONTENT CONTAINER (TWO-COLUMN EDITORIAL COMPOSITION)
          ======================================================================= */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 w-full flex flex-col lg:flex-row gap-14 sm:gap-16 lg:gap-20 xl:gap-24 items-center justify-between">
        
        {/* =====================================================================
            LEFT SIDE – FACTORY INTRODUCTION
            ===================================================================== */}
        <motion.div
          className="flex-1 w-full max-w-xl lg:max-w-2xl space-y-6 sm:space-y-8 text-left"
          initial={isReducedMotion ? false : { opacity: 0, y: 30 }}
          whileInView={isReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          {/* Eyebrow: THE CRAFT FACILITY */}
          <div className="flex items-center gap-2.5">
            <span
              className="w-2 h-2 rounded-full bg-[#FBBF24] shadow-[0_0_10px_rgba(251,191,36,0.9)] animate-pulse"
              aria-hidden="true"
            />
            <span className="text-xs uppercase tracking-[0.28em] text-[#FBBF24] font-mono font-semibold">
              The Craft Facility
            </span>
          </div>

          {/* Prominent Serif Italic Heading with Dual-Tone and Underline Accent */}
          <div className="space-y-3">
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif italic tracking-tight leading-[1.08] inline-block">
              <span className="text-[#FFF3E0]">The </span>
              <span className="text-[#FF7A00]">Factory</span>
            </h2>
            {/* Fine decorative gold underline */}
            <span
              className="block h-[2px] w-24 sm:w-32 bg-gradient-to-r from-[#FBBF24] via-[#FF7A00] to-transparent rounded-full shadow-[0_1px_10px_rgba(251,191,36,0.6)]"
              aria-hidden="true"
            />
          </div>

          {/* Description Paragraph with Refined Line Spacing */}
          <p className="text-base sm:text-lg md:text-xl text-[#D1D5DB] font-light leading-relaxed max-w-xl tracking-normal">
            Where tradition meets modern precision. We source the finest ingredients from local farms and run them through our state-of-the-art facility to guarantee the perfect crunch in every single bite.
          </p>

          {/* Discover Our Process CTA Button with Orange-to-Gold Gradient */}
          <div className="pt-2">
            <button
              onClick={() => {
                const el = document.getElementById("process") || document.getElementById("about");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="group relative inline-flex items-center justify-center px-8 sm:px-10 py-4 sm:py-4.5 rounded-full bg-gradient-to-r from-[#FF7A00] via-[#F59E0B] to-[#FBBF24] text-[#0D0D0F] font-bold tracking-[0.16em] uppercase text-xs sm:text-sm shadow-[0_6px_25px_rgba(255,122,0,0.35)] hover:shadow-[0_8px_35px_rgba(251,191,36,0.55)] hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 ease-out focus:outline-none focus:ring-2 focus:ring-[#FBBF24]/60"
            >
              <span>Discover Our Process</span>
              <span
                className="ml-2.5 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              >
                &rarr;
              </span>
            </button>
          </div>
        </motion.div>

        {/* =====================================================================
            RIGHT SIDE – 2 × 2 STATISTICS SHOWCASE (DARK GLASS CARDS)
            ===================================================================== */}
        <motion.div
          className="flex-1 w-full max-w-xl lg:max-w-2xl"
          initial={isReducedMotion ? false : { opacity: 0, y: 35 }}
          whileInView={isReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
        >
          <dl
            className="grid grid-cols-2 gap-4 sm:gap-6 lg:gap-7 w-full"
            aria-label="Factory Statistics"
          >
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                className="group relative flex flex-col justify-center px-5 py-6 sm:px-7 sm:py-7 md:px-8 md:py-8 rounded-[1.75rem] sm:rounded-[2rem] bg-[rgba(20,20,24,0.7)] backdrop-blur-md border border-[rgba(251,191,36,0.18)] shadow-[0_15px_35px_rgba(0,0,0,0.55),0_0_20px_rgba(251,191,36,0.04),inset_0_1px_1px_rgba(255,243,224,0.14)] hover:border-[rgba(251,191,36,0.48)] hover:shadow-[0_20px_45px_rgba(0,0,0,0.7),0_0_35px_rgba(251,191,36,0.18)] hover:-translate-y-1.5 transition-all duration-300 ease-out min-h-[140px] sm:min-h-[165px] lg:min-h-[180px] overflow-hidden"
              >
                {/* Subtle card internal ambient glow */}
                <div
                  className="absolute -top-12 -right-12 w-28 h-28 rounded-full bg-[radial-gradient(circle_at_center,rgba(251,191,36,0.12),transparent_70%)] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  aria-hidden="true"
                />

                {/* Number / Value: Large, Bold, Soft Metallic Gold & Cream Gradient */}
                <dd
                  className={`font-serif italic font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-[#FFF3E0] via-[#FDE68A] to-[#F59E0B] m-0 leading-none pr-1.5 ${
                    stat.value.length > 5
                      ? "text-2xl sm:text-3xl md:text-3xl lg:text-4xl xl:text-5xl"
                      : "text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl"
                  }`}
                >
                  {stat.value}
                </dd>

                {/* Label: Smaller, Uppercase, Neatly Spaced Muted Mono */}
                <dt className="text-[10px] sm:text-xs md:text-xs tracking-[0.22em] uppercase text-[#9CA3AF] group-hover:text-[#D1D5DB] font-mono font-semibold mt-3 sm:mt-4 transition-colors duration-200">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </motion.div>

      </div>
    </section>
  );
}
