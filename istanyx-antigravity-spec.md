# Istanyx — Antigravity Agent Instruction Spec
**Project:** istanyx.vercel.app (Next.js / TypeScript / Tailwind CSS / Framer Motion)
**Scope:** Performance, UX, SEO, and accessibility improvements
**Colour scheme:** Do NOT change any colours. Leave all existing colour values exactly as they are.
**Content:** Do NOT replace or remove any text content unless explicitly instructed below.
**Approach:** Read the existing file before editing it. Never overwrite something without understanding what is already there.

---

## BEFORE YOU START — Codebase Orientation

Run these first to understand the project structure. Do not skip this step.

```bash
# 1. Print the full directory tree (2 levels)
find . -maxdepth 3 -not -path '*/node_modules/*' -not -path '*/.git/*' -not -path '*/.next/*'

# 2. Find the root layout file
find . -name "layout.tsx" -not -path '*/node_modules/*'

# 3. Find where fonts are currently imported
grep -r "googleapis.com/css" . --include="*.tsx" --include="*.ts" --include="*.css" --include="*.html" -l
grep -r "@import" . --include="*.css" -l
grep -r "next/font" . --include="*.tsx" --include="*.ts" -l

# 4. Find the boot/loader component
grep -r "boot\|loader\|intro\|splash\|preloader\|loading" . --include="*.tsx" --include="*.ts" -li

# 5. Find all <img> tags (not next/image)
grep -r "<img " . --include="*.tsx" --include="*.ts" --include="*.jsx" -l

# 6. Find metadata / head configuration
grep -r "og:image\|og:url\|openGraph\|canonical\|metadataBase" . --include="*.tsx" --include="*.ts" -l

# 7. Find the hero section component
grep -r "Engineering\|Intelligent\|hero\|Hero" . --include="*.tsx" -l

# 8. Check package.json for installed packages
cat package.json
```

Use the output of these commands to locate the exact files for each task below.

---

## TASK 1 — Boot Loader: Cap to 800ms, Skip on Repeat Visits

### Goal
The intro/boot animation (labelled internally as something like `AI_BOOT.SEQ_00`, `Loader`, `Preloader`, `SplashScreen`, or similar) currently blocks all visible content for 2–4 seconds on every visit. This is the single largest bounce-rate driver on the site. Fix it so:
- It only shows on the **very first visit** per browser session
- It is **capped at a maximum of 800ms** including any internal delays
- On all subsequent visits within the same session, it is **skipped entirely** — the main content loads instantly
- Content behind the loader is **not mounted with display:none** — it should be rendered and ready, only visually hidden by the loader overlay

### Step 1 — Find the loader component
```bash
# Search for the boot screen / loader component
grep -r "boot\|BOOT\|preload\|Preload\|splash\|Splash\|loader\|Loader\|intro\|Intro" \
  ./components ./app ./src --include="*.tsx" -l 2>/dev/null || \
grep -r "boot\|BOOT\|preload\|Preload\|splash\|Splash\|loader\|Loader\|intro\|Intro" \
  . --include="*.tsx" -l --exclude-dir=node_modules
```

Open every file returned and read them fully before proceeding.

### Step 2 — Add sessionStorage skip logic

In the loader component file, apply this logic pattern. Adapt it to the existing component's state management style (useState/useEffect). Do not rewrite the animation — only wrap it with the skip logic.

```tsx
// At the top of the loader component:
import { useEffect, useState } from 'react'

// Inside the component:
const [shouldShow, setShouldShow] = useState(false) // default false prevents flash
const [isComplete, setIsComplete] = useState(false)

useEffect(() => {
  const hasSeenLoader = sessionStorage.getItem('istanyx_loader_seen')

  if (hasSeenLoader) {
    // Skip immediately — content renders without any delay
    setIsComplete(true)
    return
  }

  // First visit this session — show the loader
  setShouldShow(true)
  sessionStorage.setItem('istanyx_loader_seen', 'true')

  // Hard cap: force-complete after 800ms regardless of animation state
  const hardCap = setTimeout(() => {
    setIsComplete(true)
  }, 800)

  return () => clearTimeout(hardCap)
}, [])

// If skipping or complete, render nothing (let children through)
if (!shouldShow || isComplete) return <>{children}</>
```

### Step 3 — Audit internal timers

Inside the loader component, search for any `setTimeout`, `delay`, `duration`, `sleep`, or `await` calls. Any individual delay or total combined delay exceeding **800ms must be reduced**. Examples:

```tsx
// BEFORE (too slow)
await sleep(1200)
setTimeout(done, 2000)
transition={{ duration: 1.5, delay: 0.8 }}

// AFTER (within budget)
await sleep(400)
setTimeout(done, 600)
transition={{ duration: 0.4, delay: 0.1 }}
```

The total time from component mount to `isComplete = true` must not exceed 800ms.

### Step 4 — Ensure content renders behind loader

The page content (main layout, hero, nav) must be rendered in the DOM even while the loader is visible. The loader should sit on top as an overlay, not replace the content. Check the root layout or the page using the loader:

```tsx
// WRONG — content blocked from rendering
if (loading) return <Loader />

// RIGHT — content renders, loader overlays it
return (
  <>
    {!isComplete && shouldShow && <Loader />}  {/* overlay */}
    <main>{children}</main>                    {/* always rendered */}
  </>
)
```

### Acceptance Criteria
- [ ] Open the site in a fresh browser tab → loader shows for ≤ 800ms, then disappears
- [ ] Refresh the page in the same tab → loader does NOT appear at all, content is instant
- [ ] Open DevTools → Network → Slow 3G → content is still visible within 1 second of DOM load
- [ ] No console errors related to sessionStorage or the loader component

---

## TASK 2 — Fix OG Image, Canonical URL, and All Metadata URLs

### Goal
All Open Graph URLs, canonical URLs, and social image URLs currently point to `https://istanyx.com` — a domain that may not match the live deployment. This breaks social share previews on WhatsApp, LinkedIn, and Twitter. Every URL in metadata must be driven by a single environment variable so it works correctly in all environments (local, preview, production).

### Step 1 — Add environment variable

**⚠️ MANUAL STEP for Suhayb (not Antigravity):**
After Antigravity makes the code changes below, Suhayb must add this to Vercel:
1. Go to vercel.com → Istanyx project → Settings → Environment Variables
2. Add: `NEXT_PUBLIC_SITE_URL` = `https://istanyx.vercel.app` (or your custom domain once live)
3. Apply to: Production, Preview, Development
4. Redeploy for it to take effect

Also create a local `.env.local` file in the project root:
```
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### Step 2 — Create a site config utility

Create this file if it doesn't exist:

```ts
// lib/config.ts  (or src/lib/config.ts — match your project structure)

export const siteConfig = {
  name: 'Istanyx',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://istanyx.vercel.app',
  ogImage: `${process.env.NEXT_PUBLIC_SITE_URL ?? 'https://istanyx.vercel.app'}/og-image.jpg`,
  description:
    'Istanyx builds AI-powered software solutions, intelligent workflows, and scalable digital platforms that drive real business impact across the Gulf region.',
  links: {
    linkedin: 'https://linkedin.com/company/istanyx',
    twitter: 'https://twitter.com/istanyx',
  },
}
```

### Step 3 — Update the root layout metadata

Find the root `layout.tsx` (usually `app/layout.tsx`). Replace or update the `metadata` export and any `<Head>` content to use `siteConfig`. The full metadata object should look like this:

```tsx
// app/layout.tsx
import { siteConfig } from '@/lib/config'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),  // ← THIS is the key fix. Resolves all relative URLs.
  title: {
    default: 'Istanyx | AI Solutions & Web Development Agency',
    template: `%s | Istanyx`,
  },
  description: siteConfig.description,
  keywords: [
    'AI solutions', 'web development', 'Gulf region', 'UAE', 'Saudi Arabia',
    'digital agency', 'software development', 'automation', 'Next.js agency',
  ],
  authors: [{ name: 'Istanyx', url: siteConfig.url }],
  creator: 'Istanyx',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.url,
    title: 'Istanyx | AI Solutions & Web Development Agency',
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: '/og-image.jpg',   // relative — metadataBase resolves it correctly
        width: 1200,
        height: 630,
        alt: 'Istanyx — AI Solutions & Web Development Agency',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Istanyx | AI Solutions & Web Development Agency',
    description: siteConfig.description,
    images: ['/og-image.jpg'],  // relative — resolved by metadataBase
    creator: '@istanyx',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: siteConfig.url,
  },
}
```

**Important:** The `metadataBase` field is the correct Next.js 13+ way to resolve all relative image/url paths. Do not hardcode absolute URLs anywhere else in metadata — use relative paths and let `metadataBase` do the work.

### Step 4 — Verify og-image.jpg exists

```bash
# Check if the OG image file exists in the public folder
ls public/og-image.jpg 2>/dev/null && echo "EXISTS" || echo "MISSING"
```

If it is MISSING: Create a placeholder. Do not generate an image — just note it in a comment:

```bash
# Create a placeholder note
echo "OG image needed: 1200x630px, place at /public/og-image.jpg" > public/OG_IMAGE_NEEDED.txt
```

Suhayb will create and add the real OG image manually.

### Acceptance Criteria
- [ ] `metadataBase` is set in root layout using `siteConfig.url`
- [ ] No hardcoded `https://istanyx.com` strings remain anywhere in metadata
- [ ] `NEXT_PUBLIC_SITE_URL` env var is used in `siteConfig`
- [ ] Paste the live URL into https://opengraph.xyz to verify preview resolves correctly

---

## TASK 3 — Migrate Fonts to next/font, Images to next/image

### PART A — Font Migration

#### Goal
Replace all Google Fonts loaded via `<link>` tags, `@import` in CSS, or raw CDN URLs with Next.js's built-in `next/font/google`. This eliminates:
- Layout shift (CLS) caused by font swap
- Extra DNS lookup + network round-trip to Google
- Flash of unstyled text (FOUT)

#### Step 1 — Identify current font setup
```bash
# Find how fonts are currently loaded
grep -r "googleapis.com\|@import.*font\|font-face" \
  . --include="*.css" --include="*.tsx" --include="*.ts" --include="*.html" \
  --exclude-dir=node_modules

# Find which font families are used
grep -r "font-family\|fontFamily" \
  . --include="*.css" --include="*.tsx" --include="*.ts" \
  --exclude-dir=node_modules | grep -v "node_modules"
```

Read the output carefully. Note the exact font families and weights in use.

#### Step 2 — Create a fonts utility file

Create `lib/fonts.ts` (or `src/lib/fonts.ts`). Map every font you found in Step 1:

```ts
// lib/fonts.ts
import { Cormorant_Garamond, Syne, DM_Sans } from 'next/font/google'

// IMPORTANT: Only include weights/subsets actually used in the project.
// Check the grep output from Step 1 to confirm which weights are needed.
// Unused weights add bundle size — do not include extras.

export const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
  preload: true,
})

export const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
  preload: true,
})

export const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-dm-sans',
  display: 'swap',
  preload: true,
})

// Add or remove fonts to match exactly what the project uses.
// If the project uses different fonts, import those instead.
```

**If the project uses different font families** (e.g. Inter, Geist, Manrope), import those from `next/font/google` instead. Match exactly what was found in Step 1.

#### Step 3 — Apply fonts in root layout

In `app/layout.tsx`, import the fonts and apply their CSS variables to the `<html>` element:

```tsx
// app/layout.tsx
import { cormorant, syne, dmSans } from '@/lib/fonts'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${syne.variable} ${dmSans.variable}`}
    >
      <body>
        {children}
      </body>
    </html>
  )
}
```

#### Step 4 — Remove old font loading

After confirming the fonts render correctly via CSS variables:

1. Remove any `<link rel="stylesheet" href="https://fonts.googleapis.com/...">` from layout or `_document`
2. Remove any `@import url('https://fonts.googleapis.com/...')` from global CSS files
3. Do NOT remove the CSS variable references in Tailwind config or CSS (`--font-cormorant`, etc.) — those should stay. Only remove the import/link that fetches from Google.

#### Step 5 — Update Tailwind config (if Tailwind is used)

Check `tailwind.config.ts` or `tailwind.config.js`. If it defines font families, update to use the CSS variables:

```ts
// tailwind.config.ts
theme: {
  extend: {
    fontFamily: {
      cormorant: ['var(--font-cormorant)', 'serif'],
      syne: ['var(--font-syne)', 'sans-serif'],
      sans: ['var(--font-dm-sans)', 'sans-serif'],
      // Add or rename to match existing Tailwind class usage in the project
    },
  },
},
```

---

### PART B — Image Migration to next/image

#### Goal
Every `<img>` tag in the project must be replaced with `next/image`'s `<Image>` component. This gives automatic WebP conversion, responsive sizing, lazy loading, and prevents layout shift from images.

#### Step 1 — Find all img tags
```bash
grep -rn "<img " . --include="*.tsx" --include="*.jsx" --exclude-dir=node_modules
```

Print the file path and line number for every result. Read each file before editing.

#### Step 2 — Replacement rules

Apply these rules for each `<img>` found:

**Rule A — Image with known dimensions (most common):**
```tsx
// BEFORE
<img src="/images/hero-bg.jpg" alt="Hero background" className="w-full h-full object-cover" />

// AFTER
import Image from 'next/image'
<Image
  src="/images/hero-bg.jpg"
  alt="Hero background"
  width={1920}
  height={1080}
  className="w-full h-full object-cover"
/>
```

**Rule B — Image that fills its container (backgrounds, covers):**
```tsx
// BEFORE
<img src="/logo.svg" alt="Istanyx Logo" className="absolute inset-0 w-full h-full object-cover" />

// AFTER
import Image from 'next/image'
// The parent div must have position: relative (or relative class) and a defined size
<div className="relative w-full h-64">  {/* ensure parent has defined dimensions */}
  <Image
    src="/logo.svg"
    alt="Istanyx Logo"
    fill
    className="object-cover"
  />
</div>
```

**Rule C — The LCP (above-the-fold / hero) image — add priority:**
```tsx
// Any image visible without scrolling on desktop gets priority={true}
<Image
  src="/hero-image.jpg"
  alt="Hero"
  width={1200}
  height={800}
  priority={true}      // ← only on the first visible image(s), not all images
  className="..."
/>
```

**Rule D — External image URLs (from CDN or remote):**
If any `<img>` uses an external URL (e.g., `https://cdn.example.com/image.jpg`), you must add the domain to `next.config.ts`:

```ts
// next.config.ts
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.example.com', // replace with the actual hostname
      },
    ],
  },
}
```

#### Step 3 — SVG handling

For SVG files used as images (logos, icons), prefer inline SVG or `next/image` with `width`/`height`. Do not use `fill` for small SVG icons — it's overkill. Use explicit `width` and `height` props.

#### Step 4 — Verify no img tags remain
```bash
# After changes, run this — output should be empty
grep -rn "<img " . --include="*.tsx" --include="*.jsx" --exclude-dir=node_modules
```

### Acceptance Criteria (Part A + B)
- [ ] Zero `<link>` tags to Google Fonts in rendered HTML (check DevTools → Elements → `<head>`)
- [ ] Zero `@import url(googleapis...)` in CSS files
- [ ] Fonts render correctly visually — no style change, no fallback fonts visible
- [ ] Zero `<img>` tags remain in TSX/JSX files
- [ ] All images load as WebP in Chrome (DevTools → Network → filter by Img → check Type column)
- [ ] No `next/image` console warnings about missing width/height or unoptimised images
- [ ] LCP image (hero) has `priority={true}` and no lazy loading

---

## TASK 4 — Page Transitions with Framer Motion AnimatePresence

### Goal
Navigation between pages currently triggers a hard re-render with no transition. Adding a subtle fade/slide transition makes the site feel fluid, premium, and intentional. This uses Framer Motion's `AnimatePresence` which is likely already installed.

### Step 1 — Verify Framer Motion is installed
```bash
cat package.json | grep framer
```

If NOT installed:
```bash
npm install framer-motion
```

### Step 2 — Create a PageTransition wrapper component

Create this file:

```tsx
// components/PageTransition.tsx
'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { usePathname } from 'next/navigation'

const variants = {
  initial: {
    opacity: 0,
    y: 12,        // subtle upward drift — feels intentional, not cheap
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: [0.22, 1, 0.36, 1],  // custom cubic-bezier — smooth deceleration
    },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: {
      duration: 0.2,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}                // re-triggers animation on route change
        variants={variants}
        initial="initial"
        animate="animate"
        exit="exit"
        style={{ willChange: 'opacity, transform' }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
```

**Design rationale:** `mode="wait"` ensures the exiting page fully disappears before the entering page animates in. This prevents content overlap. The `y: 12` entry + `y: -8` exit creates a natural "page scrolling up" feel without being theatrical. Duration is 350ms in / 200ms out — fast enough to feel snappy, slow enough to feel premium.

### Step 3 — Wrap layout children

In `app/layout.tsx`, wrap `{children}` with the `PageTransition` component:

```tsx
// app/layout.tsx
import { PageTransition } from '@/components/PageTransition'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`...font variables...`}>
      <body>
        <Navbar />                       {/* outside PageTransition — stays fixed/static */}
        <PageTransition>
          {children}                     {/* only page content transitions */}
        </PageTransition>
        <Footer />                       {/* outside PageTransition — optional */}
      </body>
    </html>
  )
}
```

**Important:** The Navbar and Footer (if they appear on all pages) should sit OUTSIDE the `PageTransition` wrapper. Only the page body content should transition. This prevents the nav from fading in and out on every route change.

### Step 4 — Prevent scroll position issues

Add a scroll-to-top effect on route change. Create this hook if it doesn't exist:

```tsx
// hooks/useScrollTop.ts
'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

export function useScrollTop() {
  const pathname = usePathname()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
}
```

Use it in the root layout or a client component that wraps the layout:

```tsx
// components/ScrollTop.tsx
'use client'
import { useScrollTop } from '@/hooks/useScrollTop'
export function ScrollTop() {
  useScrollTop()
  return null
}
```

Then add `<ScrollTop />` inside `RootLayout` body, above `PageTransition`.

### Step 5 — Verify existing scroll animations still work

After adding PageTransition, test that any existing Framer Motion `useInView`, `whileInView`, or scroll-triggered animations still fire correctly. They may need `viewport={{ once: true }}` to avoid re-triggering on transition.

### Acceptance Criteria
- [ ] Clicking a nav link shows a smooth fade+slide out of old content and fade+slide in of new content
- [ ] Transition completes in under 600ms total (350ms in + 200ms out)
- [ ] Navbar does NOT fade/transition — it stays static
- [ ] Page scrolls to top on every route change
- [ ] No console errors about AnimatePresence or motion keys
- [ ] Browser back/forward button also triggers the transition

---

## TASK 5 — Mobile Breakpoint Audit (375px, 428px, 768px)

### Goal
Audit and fix every layout section that breaks, overflows, or becomes unusable at the three target viewports. Do not redesign — only fix what is broken. Preserve all existing visual design decisions.

### Step 1 — Run a quick audit first

Before making any changes, open DevTools in Chrome → Toggle Device Toolbar → set width to 375px. Scroll through the entire page and note every section that:
- Has horizontal overflow (content wider than viewport)
- Has text that is too large to read
- Has buttons/links too small to tap (minimum 44px × 44px touch target)
- Has grid columns that are too cramped to read
- Has decorative elements that overlap content

### Known breakpoint issues to fix — apply these:

#### A. Navigation / Header
```css
/* The nav links row likely collapses poorly */
/* At 768px and below: hide nav links, show hamburger menu */
/* If a hamburger menu already exists — verify it works */
/* If no mobile nav exists — create a minimal one: */

/* In the Navbar component: */
/* Desktop: show full nav links */
/* Mobile: show logo + hamburger button only */
/* On hamburger click: show a fullscreen overlay menu */
```

If no mobile nav exists at all, create a minimal one:

```tsx
// Inside Navbar component — add mobile menu toggle
'use client'
import { useState } from 'react'
import { X, Menu } from 'lucide-react'  // or use existing icon library

// Add state:
const [menuOpen, setMenuOpen] = useState(false)

// In JSX — add this alongside existing nav:
{/* Mobile menu toggle — visible on small screens only */}
<button
  className="md:hidden flex items-center justify-center w-11 h-11"
  onClick={() => setMenuOpen(!menuOpen)}
  aria-label={menuOpen ? 'Close menu' : 'Open menu'}
>
  {menuOpen ? <X size={22} /> : <Menu size={22} />}
</button>

{/* Mobile menu overlay */}
{menuOpen && (
  <div className="fixed inset-0 z-50 flex flex-col bg-[var(--background-color)] pt-20 px-6"
    style={{ background: 'inherit' }}>
    {/* Map all nav links here */}
    {navLinks.map(link => (
      <a key={link.href} href={link.href}
        className="py-5 text-xl border-b border-white/10"
        onClick={() => setMenuOpen(false)}>
        {link.label}
      </a>
    ))}
    {/* CTA button */}
  </div>
)}
```

#### B. Hero Section
```css
/* Hero headline is likely too large on mobile */
/* Apply responsive text sizes: */

/* In the hero h1 element — add responsive classes: */
/* className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl" */
/* (adjust exact sizes to match existing visual proportions) */

/* Hero layout: 2-col grid on desktop → single column stack on mobile */
/* className="grid grid-cols-1 lg:grid-cols-2 gap-12" */

/* Hero dashboard mockup: hide on mobile (below md), show on tablet+ */
/* Add className="hidden md:block" to the dashboard/mockup element */
```

#### C. Stats Row
```css
/* 4-column stats row → 2×2 grid on mobile */
/* className="grid grid-cols-2 sm:grid-cols-4 gap-6" */
```

#### D. Services Grid
```css
/* 3-column service grid → 1 column on mobile, 2 on tablet */
/* className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px" */
```

#### E. Process / Steps Section
```css
/* 5-step horizontal line → vertical stack on mobile */
/* The connector line between steps must be hidden on mobile */

/* Hide horizontal connector line on mobile: */
/* Add className="hidden lg:block" to the ::before connector line element */
/* OR if it's a div: className="hidden lg:flex" */

/* Steps: flex-row on desktop → flex-col on mobile */
/* className="flex flex-col lg:flex-row gap-10 lg:gap-0" */

/* Each step: centered on desktop → left-aligned on mobile for readability */
```

#### F. Portfolio / Work Grid
```css
/* 3-column portfolio → 1 column on mobile */
/* className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px" */
/* First card (featured/wide): remove grid-col-span on mobile */
/* className="col-span-1 lg:col-span-2" — span only on desktop */
```

#### G. Why Us / Pillars Grid
```css
/* 5-column grid → 2-col on tablet, 1-col on mobile */
/* className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-px" */
```

#### H. Contact Section
```css
/* 2-col contact layout → single column stack on mobile */
/* className="grid grid-cols-1 lg:grid-cols-2 gap-16" */

/* Contact form fields: 2-col form grid → 1-col on mobile */
/* className="grid grid-cols-1 sm:grid-cols-2 gap-4" */
```

#### I. Footer
```css
/* 4-col footer → 2-col on tablet, 1-col on mobile */
/* className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10" */
/* Footer bottom: stack vertically on mobile */
/* className="flex flex-col sm:flex-row justify-between items-center gap-4" */
```

#### J. Touch targets
Every button, link, and interactive element must have a minimum tap target of 44px × 44px on mobile. Add padding if needed:
```css
/* className="min-h-[44px] min-w-[44px] flex items-center justify-center" */
```

#### K. Horizontal overflow fix
```css
/* Add to globals.css or root layout — prevents any section causing horizontal scroll */
html, body {
  overflow-x: hidden;
}

/* For sections with decorative elements that overflow: */
.section-with-overflow {
  overflow: hidden;  /* clip decorative glows/lines that extend beyond edge */
}
```

### Step 2 — Test checklist

After all changes, test at each breakpoint in Chrome DevTools:

**375px (iPhone SE / small Android):**
- [ ] No horizontal scrollbar appears
- [ ] All text is readable (minimum 14px)
- [ ] Nav collapses to hamburger
- [ ] Hero is single column
- [ ] Process steps stack vertically, connector line hidden
- [ ] All buttons are tappable (44px+ height)

**428px (iPhone 14 Pro Max):**
- [ ] 2-col service grid renders without overflow
- [ ] Stats are 2×2
- [ ] Form fields are full width

**768px (iPad / tablet):**
- [ ] Decide per-section: 2-col or desktop layout
- [ ] Portfolio shows 2 columns
- [ ] Contact form shows 2-col fields
- [ ] Footer shows 2-col

---

## TASK 6 — Add JSON-LD Organisation Schema

### Goal
Add structured data so Google can create a Knowledge Panel for Istanyx, show sitelinks in search results, and understand the business entity. This is 30 minutes of work with significant long-term SEO upside.

### Step 1 — Create the schema component

```tsx
// components/SchemaOrg.tsx
import { siteConfig } from '@/lib/config'

export function SchemaOrg() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${siteConfig.url}/#organization`,
    name: 'Istanyx',
    alternateName: 'Istanyx Agency',
    url: siteConfig.url,
    logo: {
      '@type': 'ImageObject',
      url: `${siteConfig.url}/logo.png`,   // ensure logo.png exists in /public/
      width: 512,
      height: 512,
    },
    image: `${siteConfig.ogImage}`,
    description: siteConfig.description,
    slogan: 'Intelligent · Instant · Infinite',
    foundingDate: '2024',
    areaServed: [
      { '@type': 'Country', name: 'United Arab Emirates' },
      { '@type': 'Country', name: 'Saudi Arabia' },
      { '@type': 'Country', name: 'Qatar' },
      { '@type': 'Country', name: 'Kuwait' },
      { '@type': 'Country', name: 'Pakistan' },
    ],
    serviceType: [
      'AI Systems Development',
      'Web Application Development',
      'Custom Software Development',
      'UI/UX Design',
      'Workflow Automation',
      'Digital Transformation',
    ],
    knowsLanguage: ['en', 'ar'],
    sameAs: [
      siteConfig.links.linkedin,
      siteConfig.links.twitter,
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      availableLanguage: ['English', 'Arabic'],
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
```

### Step 2 — Add to root layout

In `app/layout.tsx`, add `<SchemaOrg />` inside the `<head>` section or directly in the body before `{children}`:

```tsx
// app/layout.tsx
import { SchemaOrg } from '@/components/SchemaOrg'

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <SchemaOrg />       {/* ← add here */}
      </head>
      <body>
        {children}
      </body>
    </html>
  )
}
```

In Next.js App Router, if you cannot use `<head>` directly, place it anywhere in the body — Google reads JSON-LD from body too.

### Step 3 — Also add WebSite schema for sitelinks search box

Add a second schema object in `SchemaOrg.tsx`:

```tsx
// Add to SchemaOrg.tsx — second schema for website search
const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${siteConfig.url}/#website`,
  url: siteConfig.url,
  name: 'Istanyx',
  description: siteConfig.description,
  publisher: {
    '@id': `${siteConfig.url}/#organization`,
  },
  inLanguage: 'en-US',
}

// In the JSX, render both:
return (
  <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
    />
  </>
)
```

### Acceptance Criteria
- [ ] View page source → search for `application/ld+json` → two schema blocks found
- [ ] Paste URL into https://validator.schema.org — no errors, only warnings acceptable
- [ ] `@type` is `ProfessionalService` (more specific than Organization for an agency)
- [ ] `areaServed` includes Gulf countries
- [ ] No hardcoded URLs — all use `siteConfig`

---

## TASK 7 — Rewrite Hero Headline Copy

### Goal
The current headline "Engineering Intelligent Digital Systems" is generic and makes no claim about audience, geography, or differentiator. It could belong to any of 10,000 agencies. Rewrite it to speak directly to the Gulf business audience with specificity and confidence.

### Step 1 — Find the hero headline

```bash
grep -rn "Engineering\|Intelligent\|Digital Systems\|hero" \
  . --include="*.tsx" --include="*.ts" --exclude-dir=node_modules
```

Read the hero component/section file fully before editing.

### Step 2 — Replace the headline copy

Apply the following copy changes. Do NOT change any styling, classes, animation, or structure — only the text content:

#### Main Headline (H1)
```
BEFORE: "Engineering Intelligent Digital Systems"

AFTER:  "Built for the Gulf.
         Powered by
         AI."
```

If the headline has a styled/highlighted word (e.g. "Intelligent" in a different colour), preserve that styling by applying it to the word **"AI"** in the new copy.

Alternative if the above doesn't fit the layout character count:
```
"Your Business,
 Engineered by
 AI."
```

Second alternative (more action-oriented):
```
"From Idea to
 Intelligent Platform —
 In Weeks."
```

Use whichever fits the existing layout's line breaks and visual rhythm best. The goal is: **short, specific, audience-targeted, and bold**. Do not use long sentences.

#### Supporting Subheading / Body text (the paragraph below the H1)
```
BEFORE: "Istanyx builds AI-powered software solutions, intelligent workflows,
         and scalable digital platforms that drive innovation and real business impact."

AFTER:  "We help Gulf businesses automate operations, launch digital products,
         and scale with AI — from strategy to production, end to end."
```

#### Primary CTA Button
```
BEFORE: "Start Your Project →"
AFTER:  "Start Building →"
```

#### Secondary CTA / Link
```
BEFORE: "Explore Services →"
AFTER:  "See Our Work →"
```

#### Small eyebrow label (above the headline, if present)
```
BEFORE: "AI-Powered Software & Systems"
AFTER:  "Gulf-Ready AI & Digital Solutions"
```

### Step 3 — Update the page title and meta description

In the metadata for the homepage specifically (not the root layout — check if there is a `metadata` export in `app/page.tsx`):

```tsx
// app/page.tsx
export const metadata = {
  title: 'Istanyx | AI Solutions & Web Development — Gulf Region',
  description:
    'Istanyx helps Gulf businesses automate operations, build digital products, and scale with AI. From strategy to production — end to end.',
}
```

### Acceptance Criteria
- [ ] H1 text is changed to the new copy
- [ ] Highlighted/styled word styling is preserved (just applied to a different word)
- [ ] Subheading is updated
- [ ] Both CTA buttons are updated
- [ ] Eyebrow label is updated
- [ ] No visual layout change — no padding, sizing, or colour changes
- [ ] Page title in browser tab reflects the new meta title

---

## FINAL — After All Tasks Complete

### Run a full quality check:

```bash
# 1. Build the project — must complete with zero errors
npm run build

# 2. Check for TypeScript errors
npx tsc --noEmit

# 3. Lint check
npm run lint
```

Fix any errors before considering the work complete. Warnings are acceptable. Errors are not.

### Manual verification checklist (Suhayb does this):

**Performance:**
- [ ] Open https://pagespeed.web.dev → paste live URL → Mobile score should be above 70
- [ ] LCP under 2.5s on desktop (3G simulated)
- [ ] No CLS score above 0.1

**Visual:**
- [ ] Site looks identical on desktop to before (colours unchanged, layout unchanged)
- [ ] Fonts render correctly — same typefaces, same weights
- [ ] Page transitions feel smooth on nav click
- [ ] Mobile layout is clean at 375px, 428px, 768px

**SEO:**
- [ ] https://opengraph.xyz shows correct preview for the live URL
- [ ] https://validator.schema.org shows no errors
- [ ] View page source → confirm no Google Fonts link tags remain

**Loader:**
- [ ] First visit → loader shows briefly (≤800ms)
- [ ] Second visit (same tab, refresh) → loader does not appear

---

## Notes for Antigravity

- **Read every file before editing it.** Never assume structure.
- **Do not change any colour values, design tokens, or visual style** unless explicitly stated in a task above.
- **Do not install new packages** unless stated (Framer Motion, next/font, next/image are all already part of Next.js or likely installed).
- **Commit after each task completes** with a clear commit message: `feat: [task name]`.
- **If you encounter a pattern that doesn't match what's described here**, adapt the intent of the instruction to the actual codebase. The goal of each task is clearly described — use judgment.
- **If any task is blocked** (e.g. a font name can't be found in next/font/google), stop, note the blocker clearly, and move to the next task.
