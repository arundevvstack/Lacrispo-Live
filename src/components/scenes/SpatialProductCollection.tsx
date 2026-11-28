"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

interface ProductShowcase {
  slug: string;
  titleFirst: string;
  titleSecond: string;
  description: string;
  badges: string[];
  chefImage: string;
  packetImage: string;
}

const PRODUCTS: ProductShowcase[] = [
  {
    slug: "andhra-murukku",
    titleFirst: "Andhra",
    titleSecond: "Murukku",
    description:
      "Authentic Andhra-style crispy rice murukku seasoned with toasted cumin and sesame seeds, delivering a bold and aromatic traditional crunch.",
    badges: ["Crispy", "Authentic", "Traditional"],
    chefImage: "/images/chef andhara murukku.png",
    packetImage: "/images/products/ANDRA MURUKKU.png",
  },
  {
    slug: "banana-chips",
    titleFirst: "Banana",
    titleSecond: "Chips",
    description:
      "Crisp and golden sun-ripened Nendran bananas thinly sliced and kettle-cooked in pure coconut oil with a pinch of rock salt.",
    badges: ["Golden Crisp", "Coconut Cooked", "Pure Rock Salt"],
    chefImage: "/images/chef-chips.png",
    packetImage: "/images/products/BANANA CHIPS (1).png",
  },
  {
    slug: "dal-mixture",
    titleFirst: "Dal",
    titleSecond: "Mixture",
    description:
      "A savory medley of premium roasted lentils, moong dal, chana dal, and spiced crispies infused with fresh curry leaves.",
    badges: ["Roasted Lentils", "Curry Leaves", "Savory Crunch"],
    chefImage: "/images/Chef  dal mixture.png",
    packetImage: "/images/products/DAL MIXTURE.png",
  },
];

/* ==========================================================================
   CONCENTRIC RINGS BACKGROUND (ROTATING 180s CLOCKWISE)
   Thin, understated concentric circles in muted gold, bronze, and dark amber
   sharing one common center. Very low opacity background texture.
   ========================================================================== */
const RING_RADII = [
  70, 130, 195, 260, 330, 400, 475, 550, 630, 710, 795, 880, 970, 1060,
  1155, 1250, 1350, 1450, 1555, 1660, 1770, 1880, 1995, 2110, 2230, 2350,
  2475, 2600, 2730, 2860, 2990, 3120,
];

function ConcentricRingsSvg() {
  const center = 1700;
  return (
    <svg
      viewBox="0 0 3400 3400"
      className="w-full h-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="rings-vignette" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.4" />
          <stop offset="25%" stopColor="#FFFFFF" stopOpacity="0.8" />
          <stop offset="65%" stopColor="#FFFFFF" stopOpacity="0.75" />
          <stop offset="90%" stopColor="#FFFFFF" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <mask id="rings-fade-mask">
          <rect width="3400" height="3400" fill="url(#rings-vignette)" />
        </mask>
      </defs>

      <g mask="url(#rings-fade-mask)">
        {RING_RADII.map((r, i) => {
          // Cycle through refined muted gold, bronze, and amber tones with very low opacities
          const strokeColors = [
            "rgba(229, 168, 85, 0.075)", // Muted gold
            "rgba(251, 191, 36, 0.06)",  // Warm gold
            "rgba(217, 119, 6, 0.05)",   // Dark amber
            "rgba(180, 83, 9, 0.055)",   // Bronze
          ];
          const strokeColor = strokeColors[i % strokeColors.length];
          const strokeWidth = i % 4 === 0 ? 1.3 : i % 2 === 0 ? 1.0 : 0.85;

          return (
            <circle
              key={r}
              cx={center}
              cy={center}
              r={r / 2}
              stroke={strokeColor}
              strokeWidth={strokeWidth}
            />
          );
        })}
      </g>
    </svg>
  );
}

export default function SpatialProductCollection() {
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
      id="collection"
      className="relative w-full bg-[#0D0D0F] text-[#FFF3E0] select-none border-t border-[rgba(251,191,36,0.15)] py-20 sm:py-28 lg:py-36 overflow-hidden"
      aria-label="Featured Products"
    >
      {/* Subtle background ambient studio glows */}
      <div
        className="absolute top-12 left-1/2 -translate-x-1/2 w-[900px] h-[450px] bg-[radial-gradient(ellipse_at_top,rgba(251,191,36,0.06),transparent_70%)] blur-[100px] pointer-events-none -z-10"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/3 right-10 w-[550px] h-[550px] bg-[radial-gradient(circle_at_center,rgba(255,122,0,0.04),transparent_70%)] blur-[120px] pointer-events-none -z-10"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/4 left-10 w-[600px] h-[600px] bg-[radial-gradient(circle_at_center,rgba(251,191,36,0.04),transparent_70%)] blur-[120px] pointer-events-none -z-10"
        aria-hidden="true"
      />

      {/* =======================================================================
          CONCENTRIC GOLDEN RINGS BACKGROUND
          Subtle, slowly rotating (180s linear infinite clockwise) concentric
          golden rings texture layer behind all foreground content.
          Oversized, centered at section center, pointer-events: none, z-0.
          ======================================================================= */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0 select-none overflow-visible flex items-center justify-center"
        aria-hidden="true"
      >
        <div
          className="rotate-rings w-[3400px] h-[3400px] min-w-[3400px] min-h-[3400px] flex items-center justify-center"
          style={{
            animation: isReducedMotion ? "none" : "rotate-rings 180s linear infinite",
            transformOrigin: "center center",
            willChange: "transform",
          }}
        >
          <ConcentricRingsSvg />
        </div>
      </div>

      {/* =======================================================================
          1. SINGLE PRIMARY SECTION HEADING (EXACTLY ONE FOR THE ENTIRE SECTION)
          ======================================================================= */}
      <div className="w-full max-w-7xl mx-auto text-center px-6 mb-20 sm:mb-28 lg:mb-32 relative z-20">
        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif italic tracking-tight inline-block relative">
          <span className="text-[#FFF3E0]">Featured </span>
          <span className="text-[#FF7A00]">Products</span>
          {/* Subtle gold underline */}
          <span
            className="block h-[2px] w-28 sm:w-36 mx-auto mt-3 sm:mt-3.5 bg-gradient-to-r from-transparent via-[#FBBF24] to-transparent rounded-full shadow-[0_1px_10px_rgba(251,191,36,0.6)]"
            aria-hidden="true"
          />
        </h2>
      </div>

      {/* =======================================================================
          2. VERTICAL DOWN-BY-DOWN SCROLLING SEQUENCE
              THREE SPACIOUS, PREMIUM PRODUCT SHOWCASES ARRANGED ONE AFTER ANOTHER
              LEFT: CHEF MASCOT WITH WARM GOLDEN RADIAL GLOW & GENTLE FLOAT
              RIGHT: ONE LARGE GLASS DETAILS BOX WITH SMALL PACKET EMBEDDED
          ======================================================================= */}
      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 xl:px-20 flex flex-col gap-32 sm:gap-40 lg:gap-52 relative z-10">
        {PRODUCTS.map((prod, idx) => {
          return (
            <motion.div
              key={prod.slug}
              id={`featured-${prod.slug}`}
              initial={isReducedMotion ? false : { opacity: 0, y: 35 }}
              whileInView={isReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="w-full flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-10 xl:gap-16 relative"
            >
              {/* ----------------- LEFT: CHEF MASCOT ----------------- */}
              <div className="w-full lg:w-[36%] xl:w-[34%] flex flex-col items-center justify-center relative order-1">
                {/* Constant, soft, diffused golden radial light centered behind the chef's standing position */}
                <div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[420px] lg:w-[480px] xl:w-[520px] h-[340px] sm:h-[440px] lg:h-[500px] xl:h-[540px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(245,166,35,0.22)_0%,rgba(201,111,50,0.10)_42%,transparent_72%)] blur-[55px] sm:blur-[70px] pointer-events-none -z-10"
                  aria-hidden="true"
                />

                {/* Soft ground shadow beneath the feet */}
                <div
                  className="absolute bottom-2 sm:bottom-4 w-44 sm:w-56 h-4 bg-black/60 rounded-full blur-md -z-10"
                  aria-hidden="true"
                />

                {/* Mascot with gentle floating animation */}
                <motion.div
                  animate={isReducedMotion ? undefined : { y: [0, -8, 0] }}
                  transition={
                    isReducedMotion
                      ? undefined
                      : {
                          duration: 4 + idx * 0.4,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }
                  }
                  className="relative w-full h-[280px] sm:h-[360px] md:h-[420px] lg:h-[480px] xl:h-[520px] flex items-end justify-center"
                >
                  <Image
                    src={prod.chefImage}
                    alt={`La Crispo Chef mascot for ${prod.titleFirst} ${prod.titleSecond}`}
                    fill
                    sizes="(max-width: 768px) 280px, (max-width: 1200px) 420px, 520px"
                    className="object-contain object-bottom drop-shadow-[0_18px_36px_rgba(0,0,0,0.55)] select-none"
                    priority={idx === 0}
                  />
                </motion.div>
              </div>

              {/* ----------------- RIGHT: ONE LARGE WIDE GLASS DETAILS BOX ----------------- */}
              <div className="w-full lg:w-[64%] xl:w-[66%] flex items-center justify-center order-2">
                <div
                  className="relative w-full max-w-3xl xl:max-w-4xl rounded-[2rem] sm:rounded-[2.5rem] lg:rounded-[2.75rem] bg-[#0D0D0F]/85 backdrop-blur-xl border border-[#FBBF24]/30 px-7 sm:px-11 lg:px-12 xl:px-14 py-7 sm:py-9 lg:py-10 xl:py-11 overflow-hidden transition-all duration-300"
                  style={{
                    boxShadow:
                      "0 20px 50px rgba(0, 0, 0, 0.75), 0 0 35px rgba(251, 191, 36, 0.12), inset 0 1px 1px rgba(255, 243, 224, 0.22)",
                  }}
                >
                  {/* Subtle top edge golden lighting */}
                  <div
                    className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#FFF3E0]/35 to-transparent pointer-events-none"
                    aria-hidden="true"
                  />

                  {/* Restrained warm orange glow near lower edge */}
                  <div
                    className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#FF7A00]/12 via-[#FF7A00]/03 to-transparent pointer-events-none"
                    aria-hidden="true"
                  />

                  {/* Inner Content Grid: Information on Left, Small Product Packet on Right */}
                  <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 sm:gap-10">
                    {/* Left Column inside Box: Text, Badges, Button */}
                    <div className="flex-1 flex flex-col gap-6 sm:gap-7 items-start text-left">
                      {/* 1. PRODUCT NAME (FIRST ELEMENT INSIDE PANEL) */}
                      <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-serif italic tracking-tight leading-[1.1]">
                        <span className="text-[#FFF3E0]">{prod.titleFirst} </span>
                        <span className="text-[#FF7A00]">{prod.titleSecond}</span>
                      </h3>

                      {/* 2. PRODUCT DESCRIPTION */}
                      <p className="text-sm sm:text-base md:text-lg text-[#FFF3E0]/80 font-sans font-light leading-relaxed max-w-lg">
                        {prod.description}
                      </p>

                      {/* 3. THREE PRODUCT-HIGHLIGHT BADGES */}
                      <div className="flex flex-wrap gap-2.5 sm:gap-3 justify-start pt-1">
                        {prod.badges.map((badge) => (
                          <span
                            key={badge}
                            className="px-3.5 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-mono font-medium text-[#FBBF24] bg-[#FBBF24]/10 border border-[#FBBF24]/30 tracking-wider uppercase shadow-xs"
                          >
                            {badge}
                          </span>
                        ))}
                      </div>

                      {/* 5. VIEW DETAILS BUTTON */}
                      <div className="pt-2 sm:pt-4">
                        <Link
                          href={`/products/${prod.slug}`}
                          className="inline-flex items-center gap-3 px-8 sm:px-9 py-3.5 sm:py-4 rounded-full bg-gradient-to-r from-[#FF7A00] to-[#FBBF24] text-[#0D0D0F] font-mono font-bold text-xs uppercase tracking-[0.2em] shadow-[0_4px_20px_rgba(255,122,0,0.35)] hover:shadow-[0_6px_28px_rgba(251,191,36,0.5)] hover:scale-105 active:scale-95 transition-all duration-300 group focus:outline-none focus:ring-2 focus:ring-[#FBBF24] focus:ring-offset-2 focus:ring-offset-[#0D0D0F]"
                          aria-label={`View ${prod.titleFirst} ${prod.titleSecond} details`}
                        >
                          <span>View Details</span>
                          <span className="group-hover:translate-x-1.5 transition-transform duration-300">→</span>
                        </Link>
                      </div>
                    </div>

                    {/* 4. SMALL PRODUCT PACKET INSIDE THE GLASS BOX (RIGHT SIDE) */}
                    <div className="w-[140px] sm:w-[170px] lg:w-[190px] xl:w-[210px] flex-shrink-0 flex items-center justify-center">
                      <div className="relative w-full aspect-[3/4] max-h-[220px] sm:max-h-[260px] lg:max-h-[280px] flex items-center justify-center">
                        {/* Very subtle packet ambient backlight */}
                        <div
                          className="absolute inset-2 rounded-full blur-xl bg-[rgba(251,191,36,0.08)] pointer-events-none -z-10"
                          aria-hidden="true"
                        />
                        <Image
                          src={prod.packetImage}
                          alt={`La Crispo ${prod.titleFirst} ${prod.titleSecond} packet`}
                          fill
                          sizes="(max-width: 768px) 140px, 210px"
                          className="object-contain object-center drop-shadow-[0_12px_24px_rgba(0,0,0,0.5)] select-none hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
