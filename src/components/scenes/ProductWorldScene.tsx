"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CanvasSequence, { CanvasSequenceHandle } from "../CanvasSequence";

gsap.registerPlugin(ScrollTrigger);

interface ProductWorldSceneProps {
  frameUrls: string[];
  onReady: () => void;
  onProgress: (progress: number) => void;
}

export default function ProductWorldScene({
  frameUrls,
  onReady,
  onProgress,
}: ProductWorldSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<CanvasSequenceHandle>(null);
  const canvasContainerRef = useRef<HTMLDivElement>(null);

  // Flavour Wave Flow Elements (Harmonic Silver & Seasoning Ambient Ribbons)
  const flavourWaveBackRef = useRef<HTMLDivElement>(null);
  const flavourWaveFrontRef = useRef<HTMLDivElement>(null);
  const atmosphericGlowRef = useRef<HTMLDivElement>(null);

  // Minimal Supporting Brand Layer (Revealed post chip emergence)
  const brandingGroupRef = useRef<HTMLDivElement>(null);
  const brandTitleRef = useRef<HTMLHeadingElement>(null);
  const brandSubRef = useRef<HTMLParagraphElement>(null);
  const craftBadgeRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);

  // Synchronized Banner Animation Sound State & Audio Context
  const audioContextRef = useRef<AudioContext | null>(null);
  const [isSoundEnabled, setIsSoundEnabled] = useState(false);
  const isSoundEnabledRef = useRef(false);
  const lastSoundTimeRef = useRef(0);
  const lastProgressRef = useRef(0);

  const initAudio = () => {
    if (!audioContextRef.current && typeof window !== "undefined") {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        audioContextRef.current = new AudioCtx();
      }
    }
    if (audioContextRef.current && audioContextRef.current.state === "suspended") {
      audioContextRef.current.resume();
    }
  };

  const playCrunchSound = (intensity = 0.5) => {
    const ctx = audioContextRef.current;
    if (!ctx || ctx.state !== "running") return;

    try {
      const now = ctx.currentTime;
      // Synthesize authentic crisp snap using micro-burst filtered noise
      const bufferSize = Math.floor(ctx.sampleRate * 0.045);
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }

      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(3200 + Math.random() * 600, now);
      filter.Q.setValueAtTime(3.5, now);

      const gain = ctx.createGain();
      const volume = Math.min(0.2, 0.05 + intensity * 0.12);
      gain.gain.setValueAtTime(volume, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

      whiteNoise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      whiteNoise.start(now);
      whiteNoise.stop(now + 0.045);

      // Warm acoustic kettle resonance tone
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(260 + Math.random() * 40, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.035);
      oscGain.gain.setValueAtTime(volume * 0.35, now);
      oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);

      osc.connect(oscGain);
      oscGain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.035);
    } catch {
      // Audio playback failsafe
    }
  };

  const toggleSound = () => {
    if (!isSoundEnabled) {
      initAudio();
      setIsSoundEnabled(true);
      isSoundEnabledRef.current = true;
      setTimeout(() => playCrunchSound(0.6), 50);
    } else {
      setIsSoundEnabled(false);
      isSoundEnabledRef.current = false;
    }
  };

  useEffect(() => {
    return () => {
      if (audioContextRef.current) {
        audioContextRef.current.close().catch(() => {});
      }
    };
  }, []);

  const [isReducedMotion, setIsReducedMotion] = useState(() => {
    if (typeof window !== "undefined") {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }
    return false;
  });

  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window !== "undefined") {
      return window.matchMedia("(max-width: 768px)").matches;
    }
    return false;
  });

  useEffect(() => {
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileMq = window.matchMedia("(max-width: 768px)");

    const onMotionChange = (e: MediaQueryListEvent) => setIsReducedMotion(e.matches);
    const onMobileChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);

    motionMq.addEventListener("change", onMotionChange);
    mobileMq.addEventListener("change", onMobileChange);

    return () => {
      motionMq.removeEventListener("change", onMotionChange);
      mobileMq.removeEventListener("change", onMobileChange);
    };
  }, []);

  // GSAP Scroll Choreography: THE FLAVOUR WAVE -> CHIP EMERGES -> TEXTURE REVEAL -> BRANDING
  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      // 1. Ambient Flavour Wave Harmonic Flow (Organic Silver & Subtle Seasoning Motion)
      if (!isReducedMotion) {
        gsap.to(flavourWaveBackRef.current, {
          xPercent: 7,
          yPercent: -5,
          rotate: 3,
          duration: 7,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        gsap.to(flavourWaveFrontRef.current, {
          xPercent: -5,
          yPercent: 7,
          rotate: -2,
          duration: 9,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      // 2. Scroll-Driven Timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: isMobile ? "+=135%" : "+=160%",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (canvasRef.current) {
              const p = self.progress;
              // Even, natural frame progression across the entire scroll length
              const frameProgress = Math.min(1, Math.max(0, Math.pow(p, 0.94)));
              canvasRef.current.setProgress(frameProgress);

              // Synchronized Banner Animation Sound Effects
              if (isSoundEnabledRef.current && audioContextRef.current) {
                const now = performance.now();
                const delta = Math.abs(p - lastProgressRef.current);
                if (delta > 0.012 && now - lastSoundTimeRef.current > 50) {
                  lastSoundTimeRef.current = now;
                  lastProgressRef.current = p;
                  playCrunchSound(Math.min(1, delta * 25));
                }
              }
            }
          },
        },
      });

      if (isReducedMotion) {
        tl.to(brandingGroupRef.current, { opacity: 1, duration: 0.1, ease: "none" }, 0.2);
        if (scrollCueRef.current) {
          tl.to(scrollCueRef.current, { opacity: 0, duration: 0.05 }, 0.05);
        }
      } else {
        // Stage 02 -> 03: The Flavour Wave parts as the Chip Emerges & Scales (0.00 -> 0.40)
        tl.fromTo(
          canvasContainerRef.current,
          { scale: 1, opacity: 1, y: 0 },
          { scale: 1.05, opacity: 1, y: 0, duration: 0.42, ease: "power2.out" },
          0.0
        );

        // Refined silver specular glow highlights the chip
        tl.to(
          atmosphericGlowRef.current,
          { scale: 1.2, opacity: 0.8, duration: 0.38, ease: "power2.out" },
          0.05
        );

        // Fade out initial scroll cue
        if (scrollCueRef.current) {
          tl.to(
            scrollCueRef.current,
            { opacity: 0, y: 15, duration: 0.08, ease: "power2.out" },
            0.02
          );
        }

        // Stage 04: Texture Revealed & Minimal Branding Materializes (0.35 -> 0.70)
        tl.fromTo(
          brandTitleRef.current,
          { opacity: 0, scale: 0.97, y: 18 },
          { opacity: 1, scale: 1, y: 0, duration: 0.22, ease: "power3.out" },
          0.32
        )
        .fromTo(
          brandSubRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.18, ease: "power2.out" },
          0.40
        );

        // Stage 05: Seamless Handoff into Scene 02 (Flavour & Texture)
        tl.to(
          brandingGroupRef.current,
          { opacity: 0, y: -25, duration: 0.18, ease: "power2.in" },
          0.82
        );

        tl.to(
          canvasContainerRef.current,
          { scale: 1.12, opacity: 0.35, duration: 0.18, ease: "power2.in" },
          0.84
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [isReducedMotion, isMobile, frameUrls.length]);

  // Subtle Mouse Parallax on Desktop (Subtle spatial depth)
  useEffect(() => {
    if (isReducedMotion || isMobile || !canvasContainerRef.current) return;

    const xTo = gsap.quickTo(canvasContainerRef.current, "x", { duration: 0.8, ease: "power2.out" });
    const yTo = gsap.quickTo(canvasContainerRef.current, "y", { duration: 0.8, ease: "power2.out" });

    const handleMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      const maxDisplacement = 8;
      xTo(nx * -maxDisplacement);
      yTo(ny * -maxDisplacement);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [isReducedMotion, isMobile]);

  return (
    <section
      ref={containerRef}
      id="product-world"
      className="h-screen w-full relative bg-[var(--background)] overflow-hidden select-none"
      aria-label="La Crispo Product World Experience"
    >
      {/* ================= DARK LUXURY GRAPHITE + SILVER ENVIRONMENT ================= */}
      {/* 1. Base Gradient Foundation */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-[var(--lc-bg-deep)] via-[var(--background)] to-[var(--surface-secondary)] z-0" />

      {/* 2. Soft Ambient Specular Studio Spotlight behind the Chip */}
      <div
        ref={atmosphericGlowRef}
        className="absolute inset-0 pointer-events-none z-1 flex items-center justify-center"
      >
        <div className="w-[85vw] md:w-[65vw] h-[85vh] md:h-[65vh] rounded-full bg-[radial-gradient(circle_at_center,rgba(199,203,209,0.12)_0%,rgba(229,168,85,0.06)_30%,transparent_70%)] [data-theme='light']_:bg-[radial-gradient(circle_at_center,rgba(229,168,85,0.15)_0%,rgba(210,115,57,0.08)_35%,transparent_70%)] blur-3xl" />
      </div>

      {/* 3. Flowing Flavour Wave Ribbons (Refined Silver & Restrained Amber Heat in Dark; Delicate Warm Pearl in Light) */}
      <div
        ref={flavourWaveBackRef}
        className="absolute -top-1/4 -left-1/4 w-[150vw] h-[150vh] pointer-events-none z-1 opacity-20 [data-theme='light']_:opacity-15"
      >
        <div className="w-full h-full bg-[radial-gradient(ellipse_at_30%_40%,rgba(199,203,209,0.4)_0%,rgba(17,19,23,0.3)_35%,transparent_65%)] [data-theme='light']_:bg-[radial-gradient(ellipse_at_30%_40%,rgba(229,168,85,0.25)_0%,rgba(245,239,235,0.5)_35%,transparent_65%)] filter blur-3xl transform rotate-12" />
      </div>

      <div
        ref={flavourWaveFrontRef}
        className="absolute -bottom-1/4 -right-1/4 w-[150vw] h-[150vh] pointer-events-none z-1 opacity-15 [data-theme='light']_:opacity-10"
      >
        <div className="w-full h-full bg-[radial-gradient(ellipse_at_70%_60%,rgba(201,111,50,0.3)_0%,rgba(199,203,209,0.15)_40%,transparent_70%)] [data-theme='light']_:bg-[radial-gradient(ellipse_at_70%_60%,rgba(210,115,57,0.2)_0%,rgba(229,168,85,0.15)_40%,transparent_70%)] filter blur-3xl transform -rotate-12" />
      </div>

      {/* ================= THE HERO CHIP CANVAS SEQUENCE ================= */}
      <div
        ref={canvasContainerRef}
        className="absolute inset-0 z-5 flex items-center justify-center pointer-events-none will-change-transform"
      >
        <CanvasSequence
          ref={canvasRef}
          frameUrls={frameUrls}
          onReady={onReady}
          onProgress={onProgress}
        />
      </div>

      {/* ================= SUPPORTING BRANDING OVERLAY ================= */}
      <div
        ref={brandingGroupRef}
        className="absolute inset-0 z-10 flex flex-col justify-between px-6 sm:px-10 py-6 sm:py-10 pointer-events-none text-[var(--text-primary)]"
      >
        {/* Top Indicator Row with Accessible Sound Toggle */}
        <div className="flex items-start justify-between w-full pt-24 sm:pt-20">
          <div />

          <div className="pointer-events-auto z-20">
            <button
              type="button"
              onClick={toggleSound}
              aria-label={isSoundEnabled ? "Mute banner animation sound effects" : "Enable banner animation sound effects"}
              aria-pressed={isSoundEnabled}
              className="flex items-center gap-2.5 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-[var(--surface-secondary)]/90 hover:bg-[var(--surface-secondary)] border border-[var(--border)] text-[var(--text-primary)] shadow-lg backdrop-blur-md transition-all duration-300 hover:border-[var(--accent-gold)] hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)] cursor-pointer text-[10px] sm:text-xs font-mono font-bold tracking-widest uppercase group"
            >
              <div className="relative w-4 h-4 flex items-center justify-center text-[var(--accent-gold)]">
                {isSoundEnabled ? (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M11 5L6 9H2v6h4l5 4V5z" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--text-primary)] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
                  </svg>
                )}
              </div>
              <span>{isSoundEnabled ? "Sound ON" : "Sound OFF"}</span>
            </button>
          </div>
        </div>

        {/* Minimal Supporting Wordmark (Understated, behind & below the chip focus) */}
        <div className="w-full flex flex-col items-center justify-end text-center my-auto pt-52 sm:pt-64">
          <h1
            ref={brandTitleRef}
            className="opacity-0 text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-serif italic tracking-tighter text-[var(--text-primary)] leading-none"
          >
            La Crispo
          </h1>

          <p
            ref={brandSubRef}
            className="opacity-0 mt-4 max-w-lg text-xs sm:text-sm md:text-base text-[var(--text-secondary)] font-medium tracking-wider leading-relaxed px-4"
          >
            Hand-selected potatoes, kettle-cooked to pristine golden crunch.
          </p>
        </div>

        {/* Bottom Metadata & Initial Scroll Direction */}
        <div className="flex items-end justify-between w-full pb-4">
          <div />

          {/* Initial Scroll Cue */}
          <div
            ref={scrollCueRef}
            className="flex items-center gap-3 ml-auto opacity-90 transition-opacity duration-300 pointer-events-none"
          >
            <span className="text-[10px] uppercase tracking-[0.3em] text-[var(--text-secondary)] font-mono font-bold">
              Scroll to Journal
            </span>
            <div className="w-8 h-[1.5px] bg-gradient-to-r from-[var(--text-secondary)] to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
