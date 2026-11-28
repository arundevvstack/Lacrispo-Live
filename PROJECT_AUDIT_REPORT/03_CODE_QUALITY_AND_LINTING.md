# 03 — Code Quality, TypeScript & ESLint Analysis

## 1. TypeScript Verification

A complete type-check was executed across all `.ts` and `.tsx` source files using the TypeScript compiler with `--noEmit`:

```bash
npx tsc --noEmit
```

- **Exit Code:** `0` (Success)
- **Compilation Errors:** `0`
- **Warnings:** `0`

### Strengths Identified:
- Strict mode (`"strict": true`) is active in `tsconfig.json`.
- Next.js 16 App Router types (`Metadata`, `Viewport`, `MetadataRoute`) are accurately implemented.
- Dynamic route parameters (`params: Promise<{ slug: string }>`) adhere to Next.js 15/16 asynchronous parameter requirements.
- Strong typing on canvas buffer objects (`ImageBitmap | HTMLImageElement`).

---

## 2. ESLint Audit & Rule Violations

The codebase was audited using ESLint 9 against the `next/core-web-vitals` ruleset:

```bash
npm run lint
```

- **Exit Code:** `1`
- **Total Problems:** 16 (12 Errors, 4 Warnings)

### Detailed Inventory of ESLint Issues:

#### Category A: React 19 Effect Rule Violations (`react-hooks/set-state-in-effect`)
*Rule:* In React 19, synchronously calling `setState` inside a `useEffect` triggers immediate cascading re-renders and violates the unidirectional data-flow model.

1. **`src/components/scenes/Particles.tsx:28:5`** (Error)
   ```tsx
   useEffect(() => {
     setMounted(true); // Direct synchronous setState in effect
   }, []);
   ```
   *Remediation Guide:* Use `useSyncExternalStore` or read state from window directly, or initialize state lazily.

2. **`src/components/scenes/SpatialProductCollection.tsx:19:7`** (Error)
   ```tsx
   useEffect(() => {
     if (typeof window !== "undefined") {
       setIsReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
       setIsMobile(window.matchMedia("(max-width: 768px)").matches);
     }
   }, []);
   ```
   *Remediation Guide:* Initialize state lazily with `useState(() => typeof window !== "undefined" ? ... : false)` or subscribe to media query changes directly.

#### Category B: React 19 Hook Purity Violations (`react-hooks/purity`)
*Rule:* Components and hooks must be idempotent. Calling impure functions like `Math.random()` during render (including inside `useMemo`) creates unpredictable results across render cycles.

3. **`src/components/scenes/Particles.tsx:36-43`** (8 Errors)
   `Math.random()` called 8 times inside `useMemo` for calculating `x`, `y`, `size`, `blur`, `opacity`, `duration`, and `delay`.
   *Remediation Guide:* Generate deterministic pseudorandom particle seeds (e.g., using a deterministic PRNG with seed indices) or generate particle values once inside a ref or outside component render.

#### Category C: Unused Variables & Imports (`@typescript-eslint/no-unused-vars`)

4. **`src/app/PageClient.tsx:6:8`** (Warning): `Navbar` is imported but never rendered in `PageClient.tsx` (it is rendered globally in `src/app/layout.tsx`).
5. **`src/app/products/ProductsClient.tsx:9:7`** (Warning): `getProductTint` function is declared but never referenced.
6. **`src/components/Navbar.tsx:18:10`** (Warning): `scrolled` state is set on scroll but not read anywhere in the component render tree.
7. **`src/components/scenes/ProductWorldScene.tsx:34:9`** (Warning): `craftBadgeRef` ref is created but never attached to a DOM node or animated.

---

## 3. Dead Code & Orphaned Component Analysis

A static dependency grep reveals three component files that are completely orphaned:

| File Path | Description | Lines of Code | Recommendation |
| :--- | :--- | :--- | :--- |
| `src/components/ProductsSection.tsx` | Horizontal GSAP scroll container from an earlier revision | 135 lines | Archive or safely delete |
| `src/components/MergingSnackCard.tsx` | Interactive hover card with converging ingredients | 188 lines | Archive or safely delete |
| `src/components/scenes/HeroScene.tsx` | Alternative hero scene variant | 100+ lines | Archive or safely delete |

*Impact:* Eliminating these three orphaned components will shave ~420 lines of dead code from the project tree without altering any visible webpage behavior.
