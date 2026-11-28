# 05 — UI/UX, Accessibility (A11y) & SEO Analysis

## 1. Motion Design & Interaction Architecture

The user experience of La Crispo is crafted around smooth kinetic movement, micro-interactions, and visual depth:

- **Smooth Scrolling (Lenis):** Configured at root client level (`src/components/SmoothScroll.tsx`) with an easing curve `(t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))` and a duration of 1.2s. This prevents jittery mouse wheel scrolling and aligns GSAP ScrollTrigger pins perfectly with scroll position.
- **Scroll-Driven Storytelling:** The transition from the canvas-rendered chip sequence to the flavor ingredients anatomy (`FlavourTextureScene.tsx`) creates an editorial, cinematic experience.
- **Interactive Mouse Tilt:** In `SpatialProductCollection.tsx`, 3D card tilt responds smoothly to cursor coordinates, bounded to small angles (`[-5deg, 5deg]`) to prevent visual disorientation.

---

## 2. Design System & Theming Architecture

The application implements a comprehensive dual-theme palette:

| CSS Variable | Dark Theme (Default) | Light Theme (Alternate) | Description |
| :--- | :--- | :--- | :--- |
| `--background` | `#0B0C0E` (Deep obsidian) | `#FAF7F2` (Warm porcelain) | Main background surface |
| `--foreground` | `#F2F2F0` (Pure white smoke) | `#12100E` (Rich espresso) | Primary text color |
| `--accent-gold` | `#E5A855` (Refined artisan gold) | `#AC6F1E` (Warm harvest gold) | Brand signature accents |
| `--accent-orange`| `#C96F32` (Toasted terracotta) | `#C46227` (Spice ember) | Secondary accent |
| `--surface-card` | `#14161B` (Matte dark slate) | `#FDFBF8` (Linen card surface) | Elevated container cards |

### Theme Persistence & SSR Safety:
- `ThemeProvider` uses `useSyncExternalStore` to avoid SSR hydration mismatches.
- A floating `ThemeToggle` button allows immediate switching with smooth SVG icon transitions between sun and moon.

---

## 3. Accessibility (A11y) & Usability Evaluation

### Strengths:
1. **Reduced Motion Detection:** Components (`SpatialProductCollection`, `ProductWorldScene`) query `prefers-reduced-motion: reduce` and disable parallax tilt and intense animations for users with vestibular sensitivity.
2. **Keyboard Focus States:** Interactive buttons, navigation links, and theme toggle include explicit `:focus-visible` styling (`focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)]`).
3. **Screen Reader Friendly:** The theme toggle and navigation elements include `<span className="sr-only">` helper descriptions.

### Areas for Improvement:
1. **Scroll-Hidden Header Accessibility:** `Navbar.tsx` hides the header during active scrolling and un-hides after 10 seconds of idle time or top mouse movement. Keyboard-only users who tab through links may find the header hidden while tabbing. *Recommendation:* Add an `onFocusCapture` handler on the header to force `isVisible = true` whenever any internal link receives keyboard focus.
2. **Viewport Zoom Restriction:** In `src/app/layout.tsx`:
   ```ts
   export const viewport: Viewport = {
     userScalable: false, // ⚠️ Restricts accessibility pinch-to-zoom
   };
   ```
   *Recommendation:* WCAG 2.1 Success Criterion 1.4.4 recommends avoiding `userScalable: false` so visually impaired users can zoom in on mobile devices.

---

## 4. Search Engine Optimization (SEO) & Schema.org Health

### JSON-LD Structured Data Coverage:
- **Organization Schema:** Embedded in Root Layout containing name, official URL (`https://lacrispo.com`), logo, parent organization Hebron Group, contact coordinates (`+91 999 55 66 396`), and verified social links.
- **WebPage Schema:** Present on `/`, `/about`, `/products`, `/collection`, `/contact`.
- **ProductGroup & Product Schemas:** Dynamic generation of rich product cards with ingredient arrays, calorie counts, nutrition metrics, and price currency.

### Sitemap & Crawler Directives:
- Dynamic XML sitemap at `/sitemap.xml` covering 19 URLs.
- **Audit Finding:** The `/collection` route is pre-rendered and accessible, but was omitted from `src/app/sitemap.ts`.
- `robots.txt` is correctly configured to allow all user agents and directs crawlers to the sitemap URL.
- OpenGraph and Twitter card metadata include high-resolution `summary_large_image` tags and canonical URL definitions.
