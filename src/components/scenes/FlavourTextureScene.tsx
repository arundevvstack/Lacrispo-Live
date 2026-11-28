"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { products, Product } from "@/data/products";

gsap.registerPlugin(ScrollTrigger);

// =========================================================================
// SCROLL SPEED CONSTANTS (Easily tunable scroll pacing)
// Pacing: roughly 85–95vh per packet on desktop, 65–75vh on mobile
// =========================================================================
const SCROLL_PER_PACKET_VH_DESKTOP = 90;
const SCROLL_PER_PACKET_VH_MOBILE = 70;

// Exactly 6 distinct signature products with clean transparent artwork
const SELECTED_SLUGS = [
  "andhra-murukku",
  "banana-chips",
  "dal-mixture",
  "garlic-murukku",
  "jackfruit-chips",
  "kerala-mixture",
];

export default function FlavourTextureScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const ctaBtnRef = useRef<HTMLDivElement>(null);
  const packetRefs = useRef<(HTMLDivElement | null)[]>([]);
  const labelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrubberMarkerRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  const [isReducedMotion, setIsReducedMotion] = useState(false);

  // Filter exactly the 6 selected products from products.ts
  const railProducts: Product[] = SELECTED_SLUGS.map(
    (slug) => products.find((p) => p.slug === slug)!
  ).filter(Boolean);

  const totalPackets = railProducts.length; // exactly 6

  useEffect(() => {
    if (typeof window !== "undefined") {
      const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      setIsReducedMotion(mediaQuery.matches);

      const handleChange = (e: MediaQueryListEvent) => {
        setIsReducedMotion(e.matches);
      };
      mediaQuery.addEventListener("change", handleChange);
      return () => mediaQuery.removeEventListener("change", handleChange);
    }
  }, []);

  useEffect(() => {
    if (isReducedMotion) return;

    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    const ctx = gsap.context(() => {
      let lastActiveIdx = -1;

      const updateRail = (progress: number) => {
        const vw = window.innerWidth;
        const isMobile = vw < 768;
        const isTablet = vw >= 768 && vw < 1024;

        // Packet dimensions and horizontal spacing tuned for full-page fit
        const packetWidth = isMobile ? 150 : isTablet ? 190 : 230;
        const packetSpacing = isMobile ? 70 : isTablet ? 110 : 150;
        const unitStep = packetWidth + packetSpacing;
        const centerX = vw / 2;
        const startX = vw - packetWidth * 0.75;

        // Measure actual rendered position of the target button ("View All Collection" / "View All Products")
        const btn = ctaBtnRef.current;
        const targetCenterX = btn
          ? btn.getBoundingClientRect().left + btn.getBoundingClientRect().width / 2
          : centerX;

        // Exact rendered position calculation for Kerala Mixture (6th packet, index 5)
        const keralaIndex = railProducts.findIndex((p) => p.slug === "kerala-mixture");
        const targetIndex = keralaIndex >= 0 ? keralaIndex : totalPackets - 1;
        const keralaEl = packetRefs.current[targetIndex];

        let keralaOffsetInTrack = targetIndex * unitStep + packetWidth / 2;
        if (keralaEl && track) {
          const keralaRect = keralaEl.getBoundingClientRect();
          const trackRect = track.getBoundingClientRect();
          if (trackRect.width > 0) {
            keralaOffsetInTrack = (keralaRect.left - trackRect.left) + keralaRect.width / 2;
          }
        }

        // Natural end point of horizontal rail animation: Kerala Mixture aligns directly at the button
        const endX = targetCenterX - keralaOffsetInTrack;

        // Transition trigger threshold: Kerala Mixture reaches target position at 85% scroll progress
        const RAIL_TRIGGER_PROGRESS = 0.85;

        // Rail travels horizontally from 0.0 to RAIL_TRIGGER_PROGRESS
        const railProgress = Math.min(progress / RAIL_TRIGGER_PROGRESS, 1.0);
        const currentTrackX = startX + (endX - startX) * railProgress;

        // Move the entire hanging track with GPU-accelerated translate3d
        track.style.transform = `translate3d(${currentTrackX}px, 0px, 0px)`;

        // Smooth transition to Featured Products once Kerala Mixture reaches target position
        if (stageRef.current) {
          if (progress > RAIL_TRIGGER_PROGRESS) {
            const transitionT = (progress - RAIL_TRIGGER_PROGRESS) / (1.0 - RAIL_TRIGGER_PROGRESS);
            // Smoothly complete Anatomy of Crunch interaction: subtle lift and opacity softening
            const translateY = -transitionT * 40;
            const opacity = 1 - transitionT * 0.15;
            stageRef.current.style.transform = `translate3d(0px, ${translateY}px, 0px)`;
            stageRef.current.style.opacity = `${opacity}`;
          } else {
            stageRef.current.style.transform = "translate3d(0px, 0px, 0px)";
            stageRef.current.style.opacity = "1";
          }
        }

        let closestDist = Infinity;
        let activeIdx = 0;

        packetRefs.current.forEach((el, idx) => {
          if (!el) return;

          const packetCenterX = currentTrackX + idx * unitStep + packetWidth / 2;
          const distFromCenter = packetCenterX - centerX;
          const absDist = Math.abs(distFromCenter);

          if (absDist < closestDist) {
            closestDist = absDist;
            activeIdx = idx;
          }

          const normDist = Math.max(-1.5, Math.min(1.5, distFromCenter / (vw * 0.5)));

          // Hanging pendulum sway: pivots anchored to the clip at top (transform-origin: top center)
          const swayFactor = Math.sin(railProgress * Math.PI * 6 + idx * 0.8) * 3;
          const rotateZ = -normDist * 7 + swayFactor;

          // Subtle 3D tilt
          const rotateY = -normDist * 8;

          // Center proximity scale (active packet is 1.06x upright; edge packets are 0.90x)
          const proximity = Math.max(0, 1 - Math.abs(normDist));
          const scale = 0.90 + proximity * 0.16;

          el.style.transform = `rotateZ(${rotateZ}deg) rotateY(${rotateY}deg) scale(${scale})`;
          el.style.opacity = `${0.55 + proximity * 0.45}`;

          // Highlight label for active item
          const labelEl = labelRefs.current[idx];
          if (labelEl) {
            labelEl.style.opacity = `${0.35 + proximity * 0.65}`;
            labelEl.style.transform = `scale(${0.92 + proximity * 0.12})`;
          }
        });

        // Update read-only scrubber marker position (0% to 100%)
        if (scrubberMarkerRef.current) {
          const fillPct = -100 + Math.min(Math.max(railProgress * 100, 0), 100);
          scrubberMarkerRef.current.style.transform = `translate3d(${fillPct}%, 0, 0)`;
        }

        // Update counter via direct DOM write (zero React re-renders during scroll)
        if (activeIdx !== lastActiveIdx && railProducts[activeIdx]) {
          lastActiveIdx = activeIdx;

          if (counterRef.current) {
            const formattedCurrent = String(activeIdx + 1).padStart(2, "0");
            const formattedTotal = String(totalPackets).padStart(2, "0");
            counterRef.current.textContent = `${formattedCurrent} / ${formattedTotal}`;
          }
        }
      };

      // GSAP ScrollTrigger with scrub: 0.35 for responsive, damped settling within ~250ms
      ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.35,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          updateRail(self.progress);
        },
      });

      // Initial layout pass
      updateRail(0);
    }, container);

    return () => ctx.revert();
  }, [isReducedMotion, totalPackets]);

  return (
    <section
      ref={containerRef}
      id="flavours"
      className="relative w-full bg-[var(--background)] text-[var(--text-primary)] select-none border-t border-[var(--border)] overflow-clip h-[calc(100svh+350vh)] md:h-[calc(100svh+450vh)]"
      style={{
        height: isReducedMotion ? "auto" : undefined,
      }}
      aria-label="Anatomy of Crunch: La Crispo Flavour Selection"
    >
      {/* Pinned Stage: fills exactly 100svh so entire composition is visible with zero cut-off */}
      <div
        ref={stageRef}
        className={`${
          isReducedMotion
            ? "relative py-20 px-6 max-w-7xl mx-auto"
            : "sticky top-0 h-[100svh] min-h-[580px] w-full flex flex-col justify-between py-6 sm:py-8 md:py-10 overflow-hidden"
        }`}
        style={{ perspective: "1400px" }}
      >
        {/* Subtle Ambient Background Lighting */}
        <div
          className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,rgba(229,168,85,0.06),transparent_70%)]"
          aria-hidden="true"
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[320px] bg-[radial-gradient(ellipse_at_center,rgba(201,111,50,0.07),transparent_70%)] blur-[90px] pointer-events-none"
          aria-hidden="true"
        />

        {/* ================= 1. HEADER (TOP-LEFT) ================= */}
        <div className="relative z-20 px-6 sm:px-12 lg:px-20 max-w-xl pointer-events-none">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--surface-secondary)] border border-[var(--border)] text-[10px] sm:text-xs font-mono font-bold uppercase tracking-[0.25em] text-[var(--accent-gold)] mb-2 shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-gold)]" />
            <span>THE RACK — 0{totalPackets} FLAVOURS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif italic tracking-tight leading-tight bg-gradient-to-r from-[var(--text-primary)] via-[#E5A855] to-[#C96F32] bg-clip-text text-transparent">
            Anatomy of Crunch
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] font-light mt-1 max-w-sm hidden sm:block">
            Scroll to inspect every signature crunch hanging in sequence
          </p>
        </div>

        {/* ================= 2. HANGING RAIL & 6 PACKETS ================= */}
        {!isReducedMotion ? (
          <div className="relative w-full my-auto flex flex-col items-center justify-center pointer-events-none z-10 overflow-visible">
            {/* FULL-WIDTH METALLIC RAIL LINE */}
            <div
              className="w-full relative h-[3px] bg-gradient-to-r from-transparent via-[var(--accent-gold)]/40 to-transparent shadow-[0_1px_8px_rgba(229,168,85,0.25)] z-20"
              aria-hidden="true"
            >
              <div className="absolute inset-x-0 top-0 h-[1px] bg-white/30" />
            </div>

            {/* TRACK OF SUSPENDED PACKETS */}
            <div className="relative w-full h-[clamp(240px,36vh,320px)] flex items-start overflow-visible pt-0">
              <div
                ref={trackRef}
                className="flex items-start will-change-transform"
                style={{
                  transform: "translate3d(100vw, 0px, 0px)",
                  transformStyle: "preserve-3d",
                }}
              >
                {railProducts.map((prod, idx) => {
                  const itemNumber = String(idx + 1).padStart(2, "0");

                  return (
                    <div
                      key={prod.slug}
                      className="flex-shrink-0 flex flex-col items-center"
                      style={{
                        width: "clamp(150px, 18vw, 230px)",
                        marginRight: "clamp(70px, 9vw, 150px)",
                      }}
                    >
                      {/* SUSPENSION CLIP / HOOK ATTACHMENT */}
                      <div
                        className="flex flex-col items-center mb-1 z-30 pointer-events-none"
                        aria-hidden="true"
                      >
                        <div className="w-3.5 h-3.5 rounded-full border-2 border-[var(--accent-gold)] bg-[#0B0C0E] shadow-[0_0_6px_rgba(229,168,85,0.4)] -mt-1.5" />
                        <div className="w-5 h-2 rounded-xs bg-gradient-to-b from-[#C96F32] to-[#8C5510] border border-[var(--accent-gold)]/50 -mt-0.5 shadow-sm" />
                      </div>

                      {/* HANGING PACKET CONTAINER (Pivots from top center) */}
                      <div
                        ref={(el) => {
                          packetRefs.current[idx] = el;
                        }}
                        className="relative w-full aspect-[4/5] flex items-center justify-center will-change-transform transition-opacity duration-300 pointer-events-auto cursor-pointer"
                        style={{
                          transformStyle: "preserve-3d",
                          transformOrigin: "top center",
                        }}
                      >
                        {/* NUMBERED TAG (Upper Right Corner of Packet) */}
                        <div
                          className="absolute top-2 right-2 z-20 px-2 py-0.5 rounded-full bg-[var(--surface-secondary)]/90 backdrop-blur-md border border-[var(--accent-gold)]/50 shadow-md text-[9px] sm:text-[10px] font-mono font-bold text-[var(--accent-gold)] tracking-widest select-none pointer-events-none"
                          aria-label={`Flavour ${itemNumber}`}
                        >
                          {itemNumber}
                        </div>

                        {/* Restrained Soft Shadow / Glow */}
                        <div
                          className="absolute inset-4 rounded-full blur-[30px] bg-[var(--accent-gold)]/10 pointer-events-none -z-10"
                          aria-hidden="true"
                        />

                        {/* Clickable Packet Artwork connecting to product detail */}
                        <Link
                          href={`/products/${prod.slug}`}
                          className="relative w-full h-full block group"
                          aria-label={`View ${prod.name} details`}
                        >
                          <Image
                            src={prod.image}
                            alt={prod.name}
                            fill
                            sizes="(max-width: 768px) 150px, (max-width: 1200px) 190px, 230px"
                            className="object-contain object-top drop-shadow-[0_14px_28px_rgba(0,0,0,0.7)] group-hover:scale-105 transition-transform duration-300 select-none"
                            priority={idx < 3}
                          />
                        </Link>
                      </div>

                      {/* FLAVOUR NAME LABEL */}
                      <div
                        ref={(el) => {
                          labelRefs.current[idx] = el;
                        }}
                        className="mt-2.5 text-center transition-all duration-300 pointer-events-none"
                      >
                        <p className="font-serif italic text-sm sm:text-base font-bold text-[var(--text-primary)] tracking-tight">
                          {prod.name}
                        </p>
                        <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-[var(--accent-gold)] block mt-0.5 opacity-80">
                          {prod.ingredients?.[0] || "Artisan Crisp"}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* ================= FIXED CENTRAL DOCKING "VIEW ALL COLLECTION" BUTTON ================= */}
            <div
              ref={ctaBtnRef}
              className="relative z-30 mt-7 sm:mt-11 lg:mt-12 flex justify-center pointer-events-auto"
            >
              <Link
                href="/products"
                aria-label="View all collection"
                className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#E5A855] to-[#C96F32] text-[#0B0C0E] hover:from-white hover:to-[#EAD0A1] font-mono font-bold text-xs uppercase tracking-[0.2em] transition-all duration-300 shadow-[0_4px_20px_rgba(229,168,85,0.3)] hover:scale-105 active:scale-95 flex items-center gap-2.5 group focus:outline-none focus:ring-2 focus:ring-[var(--accent-gold)] focus:ring-offset-2 focus:ring-offset-[#0B0C0E]"
              >
                <span>VIEW ALL COLLECTION</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </div>
          </div>
        ) : (
          /* ================= REDUCED-MOTION STATIC 6-PACK GRID FALLBACK ================= */
          <div className="flex flex-col items-center w-full z-10 my-8 px-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 w-full mb-8">
              {railProducts.map((prod, idx) => (
                <div
                  key={prod.slug}
                  className="flex flex-col items-center p-3 rounded-2xl bg-[var(--surface-secondary)] border border-[var(--border)] relative group"
                >
                  <span className="absolute top-2 right-2 text-[10px] font-mono font-bold text-[var(--accent-gold)]">
                    0{idx + 1}
                  </span>
                  <Link
                    href={`/products/${prod.slug}`}
                    className="relative w-full aspect-[4/5] max-w-[140px] block"
                    aria-label={`View ${prod.name} details`}
                  >
                    <Image
                      src={prod.image}
                      alt={prod.name}
                      fill
                      sizes="140px"
                      className="object-contain group-hover:scale-105 transition-transform"
                    />
                  </Link>
                  <p className="font-serif italic text-xs sm:text-sm text-[var(--text-primary)] mt-2 text-center font-bold">
                    {prod.name}
                  </p>
                </div>
              ))}
            </div>
            <Link
              href="/products"
              aria-label="View all collection"
              className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#E5A855] to-[#C96F32] text-[#0B0C0E] hover:from-white hover:to-[#EAD0A1] font-mono font-bold text-xs uppercase tracking-[0.2em] transition-all duration-300 shadow-md hover:scale-105 flex items-center gap-2.5"
            >
              <span>VIEW ALL COLLECTION</span>
              <span>→</span>
            </Link>
          </div>
        )}

        {/* ================= 3. READ-ONLY PROGRESS SCRUBBER & COUNTER (BOTTOM) ================= */}
        <div className="relative z-20 px-6 sm:px-12 lg:px-20 flex items-center justify-between gap-6 pointer-events-none">
          {/* Read-Only Track with 6 Tick Marks (One per packet) */}
          <div className="flex-1 max-w-md relative flex items-center">
            <div className="w-full h-[2px] bg-white/10 rounded-full overflow-hidden relative">
              <div
                ref={scrubberMarkerRef}
                className="w-full h-full bg-gradient-to-r from-[var(--accent-orange)] to-[var(--accent-gold)] origin-left will-change-transform"
                style={{ transform: "translate3d(-100%, 0, 0)" }}
              />
            </div>

            {/* Exactly 6 discrete tick markers (one per packet) */}
            <div
              className="absolute inset-x-0 flex justify-between pointer-events-none -top-1"
              aria-hidden="true"
            >
              {Array.from({ length: totalPackets }).map((_, i) => (
                <div key={i} className="w-[1px] h-3 bg-white/20" />
              ))}
            </div>
          </div>

          {/* Read-Only Counter: e.g. "01 / 06" to "06 / 06" */}
          <div className="flex items-center gap-2 font-mono text-xs sm:text-sm font-bold text-[var(--accent-gold)] bg-[var(--surface-secondary)] px-4 py-1.5 rounded-full border border-[var(--border)] shadow-xs">
            <span
              className="w-1.5 h-1.5 rounded-full bg-[var(--accent-gold)] animate-pulse"
              aria-hidden="true"
            />
            <span ref={counterRef} aria-live="polite">
              01 / 0{totalPackets}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
