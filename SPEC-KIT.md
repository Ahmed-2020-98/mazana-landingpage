# Luxury Corporate Website — Spec Kit
### Reusable Architecture & Design System Reference

> Use this spec kit as a starting point for any similar corporate/real-estate website.
> Replace brand values, colors, content, and images to create a new project in hours instead of days.

---

## 1. Tech Stack

| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| Framework | Next.js (App Router) | 15.x | SSR, routing, SEO, image optimization |
| UI Library | React | 19.x | Component model |
| Language | TypeScript | 5.x | Type safety |
| Styling | Tailwind CSS | 4.x | Utility-first CSS with `@theme` tokens |
| Animation | Framer Motion | 12.x | Scroll, entrance, hover, layout animations |
| Icons | lucide-react | latest | Consistent icon set |
| Font | next/font (Google) | — | Zero-layout-shift font loading |

### Install Command

```bash
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --use-npm
npm install framer-motion lucide-react
```

---

## 2. Project Structure Template

```
project/
├── public/
│   └── images/                   # All static images
├── src/
│   ├── app/
│   │   ├── globals.css           # Tailwind imports + @theme tokens
│   │   ├── layout.tsx            # Root layout (dir, lang, font, nav, footer)
│   │   ├── page.tsx              # Home
│   │   ├── loading.tsx           # Global loading spinner
│   │   ├── not-found.tsx         # 404
│   │   └── [page-name]/page.tsx  # Each route
│   ├── components/
│   │   ├── layout/               # Navbar, Footer, WhatsAppButton
│   │   ├── home/                 # Homepage section components
│   │   ├── [page-name]/          # Page-specific components
│   │   └── ui/                   # Reusable primitives
│   └── lib/
│       └── data.ts               # All content, types, and configuration
├── .gitignore
├── tailwind.config.ts            # (only if customizing beyond @theme)
├── postcss.config.mjs
├── next.config.ts
├── tsconfig.json
└── package.json
```

### Rules
- **One component per file.** Name matches export.
- **`"use client"` only** on interactive components (animations, state, event handlers).
- **Page files** (`page.tsx`) stay thin — import and compose section components.
- **All translatable text** lives in `lib/data.ts`, never hardcoded in components.

---

## 3. Design Token System

Define all brand values in `globals.css` using Tailwind v4 `@theme`:

```css
@import "tailwindcss";

@theme {
  /* ── Brand Colors ── */
  --color-primary:       #REPLACE;   /* Darkest — headings, nav, footer bg */
  --color-secondary:     #REPLACE;   /* Medium  — buttons, accents, gradients */
  --color-accent:        #REPLACE;   /* Lighter — hover states */
  --color-surface:       #REPLACE;   /* Very light tint — alternating section bg */
  --color-primary-light: #REPLACE;   /* Between primary/secondary — subtle use */

  /* ── Typography ── */
  --font-family-brand: "REPLACE_FONT", sans-serif;
}
```

These tokens automatically become Tailwind classes:
- `text-primary`, `bg-secondary`, `border-accent`, `bg-surface`

### Color Roles

| Token | Role | Usage |
|-------|------|-------|
| `primary` | Brand dark | Headings, navbar solid, footer bg, body text |
| `secondary` | Brand medium | Buttons, links, icon backgrounds, gradient start |
| `accent` | Brand light | Hover states, gradient end, focus rings |
| `surface` | Tinted white | Alternating section backgrounds, input fields |
| White | Neutral | Page background, card backgrounds, light text on dark |

### How to Derive Colors
Given a single brand hex (e.g. `#36235B`):
1. **primary** = the given color
2. **secondary** = +15 lightness in HSL
3. **accent** = +30 lightness in HSL
4. **surface** = same hue, 5% saturation, 97% lightness

---

## 4. Typography System

### Font Setup (layout.tsx)

```tsx
import { Tajawal } from "next/font/google"; // Replace with any Google Font

const font = Tajawal({
  subsets: ["arabic", "latin"],
  weight: ["200", "300", "400", "500", "700", "800", "900"],
  display: "swap",
  variable: "--font-brand",
});

// On <html>:  className={font.variable}
// On <body>:  className="font-[family-name:var(--font-brand)]"
```

### Scale

| Element | Classes | Weight |
|---------|---------|--------|
| Hero heading | `text-4xl sm:text-5xl md:text-6xl lg:text-7xl` | `font-extrabold` |
| Page title | `text-4xl sm:text-5xl` | `font-extrabold` |
| Section heading | `text-3xl sm:text-4xl` | `font-extrabold` |
| Card heading | `text-lg` to `text-2xl` | `font-bold` |
| Body text | `text-base` | `font-normal` |
| Caption/label | `text-sm` or `text-xs` | `font-medium` or `font-bold` |

### Arabic-Specific
- Always set `leading-relaxed` or `leading-loose` on body text.
- Use `dir="rtl"` and `lang="ar"` on `<html>`.
- For LTR content (phone, email), add `dir="ltr"` on the element.

---

## 5. Reusable UI Components

### AnimatedSection

Wraps any content to fade-in on scroll.

```tsx
interface Props {
  children: ReactNode;
  className?: string;
  direction?: "up" | "down" | "left" | "right";  // default: "up"
  delay?: number;      // seconds, default: 0
  duration?: number;   // seconds, default: 0.6
}
```

**Implementation pattern:**
```tsx
const offsets = {
  up:    { y: 40 },
  down:  { y: -40 },
  left:  { x: 40 },
  right: { x: -40 },
};

<motion.div
  initial={{ opacity: 0, ...offsets[direction] }}
  whileInView={{ opacity: 1, x: 0, y: 0 }}
  viewport={{ once: true, amount: 0.15 }}
  transition={{ duration, delay, ease: "easeOut" }}
/>
```

### SectionHeading

Centered title + optional subtitle + accent bar.

```tsx
interface Props {
  title: string;
  subtitle?: string;
  light?: boolean;    // true for dark backgrounds
  className?: string;
}
```

**Structure:** `mb-12 text-center` → `<h2>` → `<p>` → accent bar `h-1 w-16 rounded-full`

### Button

Polymorphic — renders `<Link>` if `href` provided, `<button>` otherwise.

```tsx
interface Props {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "outline" | "white";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
}
```

| Variant | Style |
|---------|-------|
| `primary` | `bg-secondary text-white` + shadow + hover `bg-accent` |
| `outline` | `border-2 border-white/30 text-white backdrop-blur-sm` |
| `white` | `bg-white text-primary` + shadow |

| Size | Padding |
|------|---------|
| `sm` | `px-5 py-2.5 text-sm` |
| `md` | `px-7 py-3 text-base` |
| `lg` | `px-9 py-4 text-lg` |

All buttons: `rounded-xl font-bold`, `whileHover={{ scale: 1.03 }}`, `whileTap={{ scale: 0.97 }}`

### PageHero

Inner-page hero banner (not the full-screen home hero).

```tsx
interface Props {
  title: string;
  subtitle?: string;
}
```

**Style:** `min-h-[40vh]` + `bg-primary` + radial gradient overlays + animated text entrance.

---

## 6. Layout Components

### Navbar Pattern

| State | Style |
|-------|-------|
| Top of home page | `bg-transparent`, white text |
| Scrolled (> 50px) or inner page | `bg-white/80 backdrop-blur-xl shadow-lg` |
| Mobile menu open | Full-screen `bg-white/95 backdrop-blur-2xl` overlay |

**Key logic:**
```tsx
const [scrolled, setScrolled] = useState(false);
const isHome = pathname === "/";
const showGlass = scrolled || !isHome;
```

**Active link:** Framer Motion `layoutId` animated indicator bar.

### Footer Pattern

- Background: `bg-primary text-white`
- 4-column responsive grid: brand info | quick links | services | contact
- Contact items use icons (`Phone`, `Mail`, `MapPin`) from lucide-react
- Bottom bar: copyright with `new Date().getFullYear()`

### Floating Action Button (WhatsApp)

- Position: `fixed bottom-6 left-6 z-50` (left for RTL)
- Style: colored circle + icon + pulse ping animation
- Entry: `initial={{ scale: 0 }}` → `animate={{ scale: 1 }}` with delay

---

## 7. Animation Recipes

### Entrance (scroll-triggered)

```tsx
initial={{ opacity: 0, y: 40 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true, amount: 0.15 }}
transition={{ duration: 0.6, ease: "easeOut" }}
```

### Staggered Grid

```tsx
{items.map((item, i) => (
  <AnimatedSection delay={i * 0.1}>
    <Card />
  </AnimatedSection>
))}
```

### Card Hover

```tsx
<motion.div
  whileHover={{ y: -8, scale: 1.02 }}
  transition={{ type: "spring", stiffness: 300 }}
  className="... transition-shadow hover:shadow-xl hover:shadow-secondary/10"
>
```

### Counter (stats)

```tsx
const [count, setCount] = useState(0);
const inView = useInView(ref, { once: true });

useEffect(() => {
  if (!inView) return;
  let current = 0;
  const step = Math.max(1, Math.floor(target / 60));
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { setCount(target); clearInterval(timer); }
    else setCount(current);
  }, 25);
  return () => clearInterval(timer);
}, [inView, target]);
```

### Hero Text Reveal

```
Tag      → delay
badge       0.0s   (scale 0.8→1)
h1          0.2s   (y 40→0)
paragraph   0.4s   (y 30→0)
buttons     0.6s   (y 20→0)
scroll hint 1.2s   (fade in)
```

### Modal Open/Close

```tsx
<AnimatePresence>
  {selected && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ type: "spring", damping: 25 }}
      />
    </motion.div>
  )}
</AnimatePresence>
```

### Testimonial Carousel

```tsx
<AnimatePresence mode="wait">
  <motion.div
    key={currentIndex}
    initial={{ opacity: 0, x: 40 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -40 }}
    transition={{ duration: 0.4 }}
  />
</AnimatePresence>
```

---

## 8. Page Composition Template

Every page follows the same structure:

```tsx
// src/app/[page]/page.tsx  (Server Component)
import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import SectionComponent from "@/components/[page]/SectionComponent";

export const metadata: Metadata = {
  title: "PAGE_TITLE | BRAND_NAME",
  description: "...",
};

export default function Page() {
  return (
    <>
      <PageHero title="..." subtitle="..." />
      <SectionComponent />
    </>
  );
}
```

### Home Page Sections (typical order)

| # | Section | Background | Content Pattern |
|---|---------|-----------|----------------|
| 1 | Hero | Full-screen image + gradient overlay | Headline + subtitle + 2 CTAs |
| 2 | About Preview | `bg-white` | 2-column: image/graphic + text |
| 3 | Services | `bg-surface` | Card grid (3-col or 5 items) |
| 4 | Featured Work | `bg-white` | Card grid with images |
| 5 | Why Choose Us | `bg-surface` | Icon + text grid (4 items) |
| 6 | Stats | Gradient `primary→secondary` | Counter numbers |
| 7 | Testimonials | `bg-white` | Carousel with quotes |
| 8 | Contact CTA | Gradient `primary→secondary` | Heading + single button |

Alternate `bg-white` and `bg-surface` for visual rhythm.

---

## 9. Data Layer Pattern

All content in a single `lib/data.ts` file with typed exports:

```typescript
// ── Types ──
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Project {
  id: string;
  title: string;
  location: string;
  description: string;
  image: string;
  category: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
}

export interface Stat {
  id: string;
  value: number;
  suffix: string;   // "+", "%", etc.
  label: string;
}

// ── Navigation ──
export const navLinks = [
  { href: "/", label: "REPLACE" },
  // ...
];

// ── Contact ──
export const contactInfo = {
  phone: "REPLACE",
  email: "REPLACE",
  whatsapp: "https://wa.me/REPLACE",
  offices: [
    { label: "REPLACE", address: "REPLACE" },
  ],
};

// ── Content Arrays ──
export const services: Service[] = [/* ... */];
export const projects: Project[] = [/* ... */];
export const testimonials: Testimonial[] = [/* ... */];
export const stats: Stat[] = [/* ... */];
```

**To create a new site:** Replace the values in this file. Components consume the data via imports — no hardcoded strings in JSX.

---

## 10. Glassmorphism & Effects Reference

| Effect | CSS Classes |
|--------|-------------|
| Glass card | `bg-white/80 backdrop-blur-xl shadow-lg` |
| Glass dark | `bg-black/60 backdrop-blur-sm` |
| Soft shadow | `shadow-sm` → `hover:shadow-xl hover:shadow-secondary/10` |
| Gradient overlay | `bg-gradient-to-b from-primary/80 via-primary/60 to-primary/90` |
| Radial glow | `bg-[radial-gradient(ellipse_at_center,_var(--color-secondary)_0%,_transparent_70%)] opacity-20` |
| Gradient text | `bg-gradient-to-l from-white via-white/90 to-white/70 bg-clip-text text-transparent` |
| Expanding bg circle | `absolute rounded-full bg-gradient-to-br from-secondary/5 to-transparent group-hover:scale-150` |
| Growing underline | `h-1 w-0 bg-gradient-to-l from-secondary to-accent group-hover:w-16 transition-all` |
| Image hover zoom | `transition-transform duration-700 group-hover:scale-110` |
| Grayscale map | `grayscale hover:grayscale-0 transition-all` |

---

## 11. Responsive Breakpoints

Tailwind defaults, used consistently:

| Prefix | Min-width | Typical use |
|--------|-----------|-------------|
| (none) | 0px | Mobile-first base |
| `sm:` | 640px | 2-column grids |
| `md:` | 768px | 2-column layouts |
| `lg:` | 1024px | 3-4 column grids, side-by-side layouts |

**Container:** `mx-auto max-w-7xl px-6` on every section's inner div.

**Grid pattern:**
```
grid gap-6 sm:grid-cols-2 lg:grid-cols-3    (services, projects)
grid gap-8 sm:grid-cols-2 lg:grid-cols-4    (stats, why-us)
grid gap-12 lg:grid-cols-2                   (about, contact split)
```

---

## 12. SEO Checklist

- [ ] `metadata` export on every `page.tsx` (title, description)
- [ ] OpenGraph fields (title, description, type, locale)
- [ ] `lang` and `dir` on `<html>`
- [ ] `next/image` with `sizes` and `priority` on hero
- [ ] `next/font` for zero-CLS font loading
- [ ] Semantic HTML (`<main>`, `<section>`, `<nav>`, `<footer>`, `<h1>`-`<h3>`)
- [ ] Single `<h1>` per page
- [ ] `alt` text on all images
- [ ] `aria-label` on icon-only buttons

---

## 13. New Project Checklist

1. **Clone structure** — Copy the project scaffold
2. **Replace brand tokens** — Update 5 colors + font in `globals.css`
3. **Replace content** — Edit `lib/data.ts` with new text, services, projects
4. **Replace images** — Drop new images in `public/images/`
5. **Update layout.tsx** — Company name, metadata, font import
6. **Update contactInfo** — Phone, email, WhatsApp, addresses
7. **Update navLinks** — Add/remove pages as needed
8. **Add/remove page routes** — Create or delete folders in `src/app/`
9. **Adjust section order** — Reorder imports in `page.tsx`
10. **Deploy** — `npm run build` → Vercel / any Node host

---

## 14. File-by-File Quick Reference

| File | Type | Purpose |
|------|------|---------|
| `globals.css` | Config | Design tokens, scrollbar, selection |
| `layout.tsx` | Server | HTML shell, font, RTL, nav/footer |
| `loading.tsx` | Server | Route-change loading spinner |
| `not-found.tsx` | Server | 404 page |
| `lib/data.ts` | Shared | All content + TypeScript interfaces |
| `ui/AnimatedSection.tsx` | Client | Scroll-triggered fade-in wrapper |
| `ui/SectionHeading.tsx` | Client | Reusable section title block |
| `ui/Button.tsx` | Client | Polymorphic CTA button |
| `ui/PageHero.tsx` | Client | Inner-page hero banner |
| `layout/Navbar.tsx` | Client | Sticky glass nav + mobile menu |
| `layout/Footer.tsx` | Server | Dark footer with grid |
| `layout/WhatsAppButton.tsx` | Client | Floating action button |
| `home/Hero.tsx` | Client | Full-screen cinematic hero |
| `home/Stats.tsx` | Client | Animated counter section |
| `home/Testimonials.tsx` | Client | Carousel with quotes |
| `[page]/page.tsx` | Server | Thin page shell: PageHero + sections |
