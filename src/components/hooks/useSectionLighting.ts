"use client";

import { useEffect, useRef, useCallback } from "react";

/**
 * useSectionLighting
 *
 * Observes which section is in the viewport and smoothly transitions
 * CSS custom properties on :root for section-aware ambient lighting.
 */

interface SectionTheme {
  r: number;
  g: number;
  b: number;
  intensity: number;
  secondaryR: number;
  secondaryG: number;
  secondaryB: number;
}

const SECTION_THEMES: Record<string, SectionTheme> = {
  hero: { r: 43, g: 170, b: 122, intensity: 0.08, secondaryR: 214, secondaryG: 179, secondaryB: 106 },
  trust: { r: 214, g: 179, b: 106, intensity: 0.04, secondaryR: 43, secondaryG: 170, secondaryB: 122 },
  services: { r: 43, g: 170, b: 122, intensity: 0.06, secondaryR: 91, secondaryG: 60, secondaryB: 136 },
  work: { r: 43, g: 170, b: 122, intensity: 0.1, secondaryR: 214, secondaryG: 179, secondaryB: 106 },
  company: { r: 91, g: 60, b: 136, intensity: 0.05, secondaryR: 214, secondaryG: 179, secondaryB: 106 },
  contact: { r: 214, g: 179, b: 106, intensity: 0.06, secondaryR: 43, secondaryG: 170, secondaryB: 122 },
  cta: { r: 43, g: 170, b: 122, intensity: 0.07, secondaryR: 214, secondaryG: 179, secondaryB: 106 },
  default: { r: 43, g: 170, b: 122, intensity: 0.06, secondaryR: 214, secondaryG: 179, secondaryB: 106 },
};

// Smooth interpolation for CSS custom properties
function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function useSectionLighting() {
  const currentTheme = useRef<SectionTheme>(SECTION_THEMES.hero);
  const targetTheme = useRef<SectionTheme>(SECTION_THEMES.hero);
  const rafId = useRef<number>(0);
  const isActive = useRef(true);

  const animate = useCallback(function tick() {
    if (!isActive.current) return;

    const t = 0.04; // Smooth interpolation speed (lower = smoother)
    const curr = currentTheme.current;
    const target = targetTheme.current;

    const next: SectionTheme = {
      r: lerp(curr.r, target.r, t),
      g: lerp(curr.g, target.g, t),
      b: lerp(curr.b, target.b, t),
      intensity: lerp(curr.intensity, target.intensity, t),
      secondaryR: lerp(curr.secondaryR, target.secondaryR, t),
      secondaryG: lerp(curr.secondaryG, target.secondaryG, t),
      secondaryB: lerp(curr.secondaryB, target.secondaryB, t),
    };

    currentTheme.current = next;

    const root = document.documentElement;
    root.style.setProperty("--section-glow-r", String(Math.round(next.r)));
    root.style.setProperty("--section-glow-g", String(Math.round(next.g)));
    root.style.setProperty("--section-glow-b", String(Math.round(next.b)));
    root.style.setProperty("--section-glow-intensity", next.intensity.toFixed(4));
    root.style.setProperty("--section-glow-secondary-r", String(Math.round(next.secondaryR)));
    root.style.setProperty("--section-glow-secondary-g", String(Math.round(next.secondaryG)));
    root.style.setProperty("--section-glow-secondary-b", String(Math.round(next.secondaryB)));

    rafId.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    isActive.current = true;
    rafId.current = requestAnimationFrame(animate);

    // Create IntersectionObserver for each section
    const observer = new IntersectionObserver(
      (entries) => {
        // Find the most visible section
        let maxRatio = 0;
        let activeSection = "default";

        entries.forEach((entry) => {
          if (entry.intersectionRatio > maxRatio) {
            maxRatio = entry.intersectionRatio;
            const id = entry.target.getAttribute("data-section") || entry.target.id || "default";
            activeSection = id;
          }
        });

        if (maxRatio > 0.15 && SECTION_THEMES[activeSection]) {
          targetTheme.current = SECTION_THEMES[activeSection];
        }
      },
      {
        threshold: [0, 0.15, 0.3, 0.5, 0.7, 1.0],
        rootMargin: "-10% 0px -10% 0px",
      }
    );

    // Observe all sections
    const sections = document.querySelectorAll("section[id], section[data-section]");
    sections.forEach((section) => observer.observe(section));

    return () => {
      isActive.current = false;
      cancelAnimationFrame(rafId.current);
      observer.disconnect();
    };
  }, [animate]);
}

export { SECTION_THEMES };
export type { SectionTheme };
