Design — Istanyx Website

Overview
- Purpose: Present agency/portfolio content with strong visuals, smooth motion, and clear CTAs.
- Structure: Static site with a main layout, global providers, and page-level routes: Home, About, Services, Work, Process, Contact.

Core Pages
- Home: Hero, animated logo, projects preview, trust indicators, CTA.
- About: Team/mission + `AboutProcess` flow component.
- Services: Service list and details with `Services` component.
- Work: Case studies / project gallery with `Projects` component.
- Process: Step-by-step explanation using `AboutProcess` or similar pattern.
- Contact: `ContactForm` and CTA footer to capture inquiries.

Primary UI Components (purpose)
- Navbar: top navigation, responsive, sticky behavior.
- Hero: prominent entry area with headline, visual canvas, and CTA.
- AnimatedLogo: brand animation used in header and transitions.
- HeroCanvas: WebGL/canvas visuals background for the hero section.
- AmbientBackground: subtle page-level visual depth (particles/gradients).
- Projects: project cards, filters, and links to case views.
- Services: concise service tiles with icons and CTA to contact or read more.
- Trust: logos or testimonials to build credibility.
- MetricsTestimonials: quantitative highlights + client quotes.
- CTAFooter: persistent call-to-action in footer area.
- ContactForm: accessible form handling submissions and validations.
- PageLoader: initial load animation and route transition handling.
- CustomCursor: optional cursor enhancements for interactivity.

Providers & Utilities
- SmoothScrollProvider: global smooth-scrolling behavior across the site.
- ThemeProvider: color mode, typography scales, and design tokens.
- Global CSS: `globals.css` for base resets and variables.
Color Theme / Visual System
- Primary palette: one dominant accent color for brand (e.g., deep electric teal or indigo) used for CTAs, links, and highlights.
- Neutral palette: range of greys for backgrounds, surfaces, borders, and copy (light → dark).
- Semantic colors: `success` (green), `warning` (amber), `danger` (red) for stateful UI and form feedback.
- Elevation & surfaces: subtle tonal shifts and semi-flat shadows to separate layers; use CSS variables for elevation tokens.
- Typography scale and spacing: defined in `ThemeProvider` tokens; ensure contrast ratios meet WCAG AA.
- Dark mode: inverted neutrals + same accent hue with adjusted saturation; respect user system preference and allow toggle where appropriate.
- Implementation: expose tokens as CSS variables in `globals.css` and through `ThemeProvider` for JS access.

Interactions & Behaviors
- Smooth transitions between pages; animated route changes via `PageLoader`.
- Micro-interactions: hover states, animated CTAs, and entry/exit transitions.
- Canvas/GL: performant hero visuals decoupled from DOM interactions.
- Form handling: client-side validation and POST to contact endpoint or third-party form service.

Accessibility & Performance
- Semantic HTML, keyboard navigable Navbar, labelled form controls.
- Respect reduced-motion preference; provide accessible fallbacks for canvas visuals.
- Optimize images (next/image), lazy-load offscreen content, and use CSS containment for expensive animations.

Assets & Content Sources
- Static pages and components in `src/app` and `src/ui`.
- Images in `public/` and optimized at build time.

Deployment
- Production build via Next.js (`next build` + `next start`) and host on a CDN or Vercel.

Notes
- Keep components small and composable; components in `src/ui` map directly to the listed elements.
- Prioritize content-first layout so SEO and accessibility are preserved even when animations are disabled.

Tokens, Colors & Animations (complete, IDE-agnostic)
- Color variables (defined in `src/app/globals.css` - use these exact values):
	- `--obsidian` / `--color-obsidian`: #070809
	- `--midnight-emerald` / `--color-midnight-emerald`: #081A17
	- `--emerald-accent` / `--color-emerald-accent`: #0F3D34
	- `--premium-gold` / `--color-premium-gold`: #D6B36A
	- `--soft-amber`: #B8873A
	- `--frost-white` / `--color-frost-white`: #F5F1E8

- Background & accent gradients (exact):
	- `--hero-gradient`: linear-gradient(135deg, #0F3D34 0%, #1C2B45 40%, #5B3C88 75%, #D6B36A 100%)
	- `--accent-glow`: linear-gradient(90deg, #0F3D34, #2BAA7A, #D6B36A)

- Semantic tokens & usage:
	- Neutral text/background: `--color-frost-white` on `--color-obsidian` background.
	- Accent for CTAs and highlights: `--color-emerald-accent` (#0F3D34) blended with `--color-premium-gold` (#D6B36A).
	- Surface/glass: `rgba(8,26,23,0.4)` plus `backdrop-filter: blur(16px)` (see `.glass-panel`).

- Exact palette uses in components (examples):
	- `AnimatedLogo` gradient stops: #0F3D34 → #2BAA7A → #D6B36A; shimmer uses white at 40% opacity.
	- `HeroCanvas` materials and lights: primary colors #2BAA7A, #D6B36A, #5B3C88, core base #081A17 and #0F3D34.
	- `CustomCursor` default hover colors: rgba(214,179,106,0.8) (premium gold tones).

- Animation libraries and runtime:
	- framer-motion: used across UI components for entry/exit, micro-interactions, and looping transitions.
		- Common durations/easings found in code:
			- logo path reveal: `duration: 2s`, `ease: easeInOut`.
			- shimmer (SVG animate): `dur="6s"` repeating indefinitely.
			- loader exit: `duration: 0.8s`, cubic-bezier [0.43,0.13,0.23,0.96].
			- general UI motion: `duration: 1.2s` with custom springs or `easeOut`/custom bezier.
	- gsap + ScrollTrigger: used for the `Projects` section.
		- ScrollTrigger settings: `scrub: true`, `snapTo: 1/(N-1)`, snap duration `{ min: 0.4, max: 0.8 }`, `pin: true`, `anticipatePin: 1`.
		- `gsap.to(window, { scrollTo: ..., duration: 1.2, ease: "expo.inOut" })` for programmatic navigation.
	- react-three/fiber + @react-three/drei + three: used in `HeroCanvas` for 3D visuals.
		- Float wrapper: `speed: 1.5`, `rotationIntensity: 0.4`, `floatIntensity: 0.8`.
		- Orbital ring rotation speeds: `0.15`, `-0.1`, `0.07` (radians/sec multiplier via frame delta).
		- Inner core rotation: `y += 0.003`, `x += 0.001` (per frame); glow pulse: frequency ~0.8 (sin wave) with pulse amplitude ±0.15.

- Component-level animation specs (copy these into other IDEs as needed):
	- `AnimatedLogo`:
		- Path reveal: framer-motion `initial { pathLength: 0 } -> animate { pathLength: 1 }` with `transition: { duration: 2, ease: "easeInOut" }`.
		- Shimmer SVG `animate` elements: `dur="6s"` repeating.
		- Center crystal pulse: scale cycle `[1,1.5,1]`, opacity cycle `[0.5,1,0.5]`, `duration: 3s`, `repeat: infinite`.
	- `PageLoader`:
		- Container exit: `exit: { opacity: 0, scale: 1.05 }`, `transition.duration: 0.8`.
		- Progress bar motion: linear `transition.duration: 0.2` tied to `progress` updates (~120ms ticks increasing by up to 15).
		- Log swap: `interval: 400ms` with small fade-in using framer-motion `duration: ~0.3-0.5s`.
	- `Projects` (3D carousel / cards):
		- Card rotate/scale transitions: `duration: 1.2s`, custom cubic bezier `[0.22,1,0.36,1]`.
		- Active card entry: framer `delay: 0.4`, `duration: 0.8` on content reveal.
		- GSAP snap timings: see ScrollTrigger config (snap duration 0.4–0.8s).
	- `HeroCanvas`:
		- Data nodes bobbing: speed `0.3 + random*0.5`, y-amplitude `0.15` units.
		- Orbital ring rotation: add `delta * rotationSpeed` each frame (rotationSpeed values above).

- Motion / performance & accessibility:
	- Respect `prefers-reduced-motion` — all looping/float animations should reduce to static or minimal transitions when the user prefers reduced motion.
	- Canvas and three.js elements are decoupled from DOM transitions; avoid animating expensive style properties (use transforms and GPU-friendly properties).

- Implementation notes (how to use these tokens in any IDE):
	- The source of truth for colors/tokens is `src/app/globals.css`. Copy variables or reference them via `var(--color-...)` in other tooling.
	- Tailwind utility mapping: the project uses custom utilities/classnames referencing tokens (e.g., `bg-obsidian`, `text-frost-white`, `bg-gradient-to-r from-emerald-accent to-premium-gold`). Mirror these in other environments by mapping the CSS variables to your utility framework or import `globals.css`.
	- Animation primitives: framer-motion variants and GSAP configs are present inline in components — copy exact objects (durations/easing) when reproducing animations.

If you'd like, I can expand this into a dedicated `design-tokens.md` and generate a small CSS/JSON token file that other IDEs or design tools (Figma tokens plugin) can consume. 
