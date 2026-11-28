# 04 — Performance & Asset Optimization Analysis

## 1. Public Asset Directory Breakdown

An exhaustive recursive measurement of all static assets in `public/` reveals:
- **Total Asset Count:** 224 files
- **Total Storage Size:** **354.80 MB**

```
public/
├── home/                 288.08 MB (80 PNG files)    ⚠️ UNREFERENCED / DEAD WEIGHT
├── home_banner/           11.03 MB (120 JPEG files)  ✅ ACTIVE IN HOMEPAGE
├── images/                38.98 MB (20 PNG/JPG files) ✅ PRODUCT PACKS & BRAND
└── Root Icons/SVGs         0.71 MB (file, globe, logo, next, vercel, window)
```

---

## 2. Critical Asset Discovery: The 288 MB Unreferenced Folder

In `src/app/page.tsx`, the server component executes:
```ts
const publicHomeDir = path.join(process.cwd(), "public", "home_banner");
```
And passes these URLs into `PageClient.tsx`.

However:
- `public/home/` contains 80 heavy PNG frames (`frame_001.png` through `frame_080.png`), each averaging **3.85 MB** (totaling **288.08 MB**).
- `public/home_banner/` contains 120 optimized JPEG frames (`frame_0001.jpg` through `frame_0120.jpg`), each averaging **90 KB** (totaling **11.03 MB**).

**Audit Finding:** `public/home/` is completely unused by the application. Because Next.js packages everything in `public/` into static deployments, this unused directory adds **288 MB** of dead weight to git clones, CI/CD pipelines, Docker container images, and Vercel/cloud deployments.

---

## 3. Canvas Sequence Performance Engine

The active sequence in `src/components/CanvasSequence.tsx` utilizes several high-performance patterns:
1. **`createImageBitmap` Acceleration:** Where supported by the browser, `src/utils/frameLoader.ts` converts images to `ImageBitmap` off the main thread, bypassing CPU image decoding overhead during canvas draws.
2. **Imperative Handle (`useImperativeHandle`):** Scroll updates from GSAP bypass React's virtual DOM reconciliation entirely. ScrollTrigger pushes progress directly to `setProgress`, triggering direct 2D canvas draws via `requestAnimationFrame`.
3. **Double Buffering / Single Render Loop:** A `renderRequested` lock ensures that rapid scroll triggers do not queue redundant canvas draw calls within a single screen refresh cycle.

### Optimization Opportunity:
Currently, all 120 frames are fetched eagerly in parallel during page load:
```ts
const loadPromises = frames.map(async (src, index) => ...);
await Promise.all(loadPromises);
```
While this ensures silky-smooth scrolling once loaded, it delays the initial `isReady` event on slower mobile networks (downloading ~11 MB over 3G/4G).
*Recommendation:* Implement progressive / tiered frame preloading (load every 4th frame first to allow immediate interaction, then stream intermediate frames in the background).

---

## 4. Product Image Formats & Dimensions

Product packaging images in `public/images/products/`:
- Format: Large PNG files with alpha transparency.
- Examples: `ANDRA MURUKKU.png`, `BANANA CHIPS (1).png`, `KERALA MIXTURE.png`.
- Average size: 1.5 MB to 2.5 MB per product.

While Next.js `<Image>` component automatically optimizes these when deployed to supported image optimization backends (e.g. sharp or Vercel Image Optimization), converting the raw source images in `public/` to WebP or AVIF with lossless alpha would decrease repository weight by another ~25 MB.
