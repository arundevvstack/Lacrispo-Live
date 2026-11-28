# 02 — Architecture, Route Map & Component Inventory

## 1. System Architecture Overview

La Crispo is architected as a Next.js App Router application leveraging modern React server and client components, optimized for static-site generation (SSG) with client-side interactive enhancements.

```
                          ┌───────────────────────────┐
                          │   Next.js 16 App Router   │
                          │   (Turbopack Compiler)    │
                          └─────────────┬─────────────┘
                                        │
             ┌──────────────────────────┼──────────────────────────┐
             ▼                          ▼                          ▼
   ┌──────────────────┐       ┌──────────────────┐       ┌──────────────────┐
   │   Static Routes  │       │  Dynamic Routes  │       │ SEO & Manifests  │
   │  /, /about, etc. │       │ /products/[slug] │       │ robots, sitemap  │
   └─────────┬────────┘       └─────────┬────────┘       └──────────────────┘
             │                          │
             └─────────────┬────────────┘
                           ▼
             ┌──────────────────────────┐
             │   Client-Side Runtime    │
             │ Lenis Smooth Scroll      │
             │ GSAP ScrollTrigger       │
             │ Framer Motion Physics    │
             │ Canvas 2D Sequence Engine│
             │ ThemeProvider (Store)    │
             └──────────────────────────┘
```

---

## 2. Full Route Inventory

| Route Path | File Location | Rendering Strategy | Description / Responsibility |
| :--- | :--- | :--- | :--- |
| `/` | `src/app/page.tsx` | Static (`force-static`) | Homepage featuring dynamic canvas sequence, 3D flavor world, and brand narrative. |
| `/about` | `src/app/about/page.tsx` | Static (`force-static`) | Brand heritage, Hebron Group backstory, craftsmanship, and core philosophy. |
| `/products` | `src/app/products/page.tsx` | Static (`force-static`) | Full catalog view with category filters, interactive hover sequences, and ingredient modals. |
| `/collection` | `src/app/collection/page.tsx` | Static (`force-static`) | Alternative curated showcase layout rendering the catalog in a studio spotlight format. |
| `/contact` | `src/app/contact/page.tsx` | Static (`force-static`) | Inquiry portal, wholesale / retail distribution contact, and direct WhatsApp links. |
| `/products/[slug]` | `src/app/products/[slug]/page.tsx` | SSG (`generateStaticParams`) | Pre-rendered individual product deep-dive pages (15 products). |
| `/sitemap.xml` | `src/app/sitemap.ts` | Static Metadata Route | Search engine index route for crawlers. |
| `/robots.txt` | `src/app/robots.ts` | Static Metadata Route | Search crawler access permissions and sitemap pointer. |
| `/manifest.webmanifest`| `src/app/manifest.ts` | Static Metadata Route | Progressive Web App (PWA) manifest configuration. |

### Dynamic Product Route Breakdown (15 SSG Endpoints):
1. `/products/andhra-murukku`
2. `/products/banana-chips`
3. `/products/dal-mixture`
4. `/products/garlic-murukku`
5. `/products/jackfruit-chips`
6. `/products/kara-seva`
7. `/products/kerala-mixture`
8. `/products/masala-murukku`
9. `/products/onion-pakoda`
10. `/products/potato-chips-classic-salted`
11. `/products/potato-chips-cream-onion`
12. `/products/potato-chips-spanish-tomato`
13. `/products/potato-chips-spicy-masala`
14. `/products/ribbon-pakoda`
15. `/products/tapioca-chips`

---

## 3. Component Hierarchy & Dependency Graph

### Root Shell (`src/app/layout.tsx`)
- `Geist` & `Geist_Mono` typography loaders
- `ThemeProvider` (Global theme synchronization store)
- `Navbar` (Persistent luxury floating header with auto-hide logic)
- `ThemeToggle` (Floating dark/light switch in bottom right)
- `SchemaOrg` (Organization & WebSite structured metadata)

### Homepage Flow (`src/app/page.tsx` -> `PageClient.tsx`)
1. `<SmoothScroll>` (Lenis scroll wrapper)
2. `<LoadingScreen>` (Progress loader monitoring canvas frame downloads)
3. `<ProductWorldScene>` (ScrollTrigger pinned sequence running canvas frames)
   - `<CanvasSequence>` (HTML5 Canvas 2D frame renderer with `requestAnimationFrame`)
   - `<Particles>` (Ambient seasoning particle field)
4. `<FlavourTextureScene>` (Interactive multi-slide flavor anatomy walkthrough)
5. `<SpatialProductCollection>` (3D card tilt gallery of featured snack items)
6. `<AboutSection>` (GSAP stagger typography philosophy reveal)
7. `<FactorySection>` (Parallax statistics and craft certifications)
8. `<BlogSection>` (News, sourcing stories, and upcoming flavor announcements)
9. `<Footer>` (Brand wordmark parallax, contact points, legal, and Hebron Group credits)

---

## 4. State Management & Data Patterns

The application adopts a clean, zero-external-state-library architecture:
1. **Theme Management:** Managed via React 19's native `useSyncExternalStore` in `ThemeProvider.tsx`. It subscribes to both `storage` events and `window.matchMedia("(prefers-color-scheme: dark)")` for seamless cross-tab and system-driven updates.
2. **Product Data:** Static TypeScript dataset in `src/data/products.ts`, serving as the single source of truth for all catalog views, SEO schemas, and dynamic route generators.
3. **Canvas State:** Controlled via imperative handles (`useImperativeHandle`) in `CanvasSequence.tsx` to decouple heavy scroll ticks from React render cycles.
