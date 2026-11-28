# 07 — Actionable Recommendations & Engineering Roadmap

> **IMPORTANT NOTICE:**  
> In accordance with the **Strict Read-Only Mode / Zero Modification Policy**, none of the following recommendations have been implemented. This roadmap is provided exclusively for the engineering team to execute in future maintenance cycles.

---

## Phase 1: High Priority (Quick Wins & Performance Bottlenecks)

### Task 1.1: Remove or Archive Unreferenced `public/home/` Directory
- **Issue:** `public/home/` contains 80 heavy PNG files totaling **288.08 MB** that are not used by any route.
- **Impact:** Reduces static deployment payload by 81.2%, accelerates git clones, and improves CI/CD build speeds.
- **Remediation:** Remove `public/home/` or move it to external cold storage / asset CDN.

### Task 1.2: Add Missing `/collection` Route to `sitemap.ts`
- **Issue:** `src/app/collection/page.tsx` is an active static route but is missing from `src/app/sitemap.ts`.
- **Remediation:**
  ```ts
  // In src/app/sitemap.ts:
  {
    url: `${baseUrl}/collection`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.9,
  },
  ```

### Task 1.3: Clean Up Unused Imports & Variables
- **Files:** `src/app/PageClient.tsx`, `src/app/products/ProductsClient.tsx`, `src/components/Navbar.tsx`, `src/components/scenes/ProductWorldScene.tsx`.
- **Remediation:** Remove unused `Navbar` import in `PageClient.tsx`, remove unreferenced `getProductTint`, remove unused `scrolled` state, and remove unused `craftBadgeRef`.

---

## Phase 2: React 19 & ESLint Modernization

### Task 2.1: Resolve React 19 Effect Rule Violations
- **Issue:** Synchronous `setState` inside `useEffect` in `SpatialProductCollection.tsx` and `Particles.tsx`.
- **Remediation:**
  In `SpatialProductCollection.tsx`:
  ```tsx
  // Replace direct synchronous setState in effect:
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileMq = window.matchMedia("(max-width: 768px)");
    
    setIsReducedMotion(motionMq.matches);
    setIsMobile(mobileMq.matches);

    const onMotion = (e: MediaQueryListEvent) => setIsReducedMotion(e.matches);
    const onMobile = (e: MediaQueryListEvent) => setIsMobile(e.matches);

    motionMq.addEventListener("change", onMotion);
    mobileMq.addEventListener("change", onMobile);

    return () => {
      motionMq.removeEventListener("change", onMotion);
      mobileMq.removeEventListener("change", onMobile);
    };
  }, []);
  ```

### Task 2.2: Ensure Pure Render Logic in `Particles.tsx`
- **Issue:** Impure `Math.random()` calls inside `useMemo` trigger React 19 purity warnings.
- **Remediation:** Precompute deterministic particle positions using a pseudo-random index formula or generate them once upon initial mount.

---

## Phase 3: Dead Code Elimination & Architecture Cleanup

### Task 3.1: Archive Orphaned Components
- **Targets:**
  - `src/components/ProductsSection.tsx` (135 lines)
  - `src/components/MergingSnackCard.tsx` (188 lines)
  - `src/components/scenes/HeroScene.tsx` (100+ lines)
- **Action:** Delete or archive into a separate `_archive/` folder outside the active build tree.

---

## Phase 4: Accessibility & Security Enhancements

### Task 4.1: Accessible Keyboard Focus on Auto-Hide Header
- **Issue:** Keyboard users tabbing through header navigation may lose visual focus when the header hides during scroll.
- **Remediation:** Add `onFocusCapture={() => setIsVisible(true)}` to `<header>` in `Navbar.tsx`.

### Task 4.2: Enable Viewport Pinch-to-Zoom
- **Issue:** `userScalable: false` in `src/app/layout.tsx` inhibits mobile accessibility.
- **Remediation:** Remove `userScalable: false` and `maximumScale: 1` from the `viewport` export.

### Task 4.3: Implement Content-Security-Policy (CSP)
- **Remediation:** Add a robust CSP header in `next.config.ts` allowing self scripts, Google Fonts, and secure image sources.
