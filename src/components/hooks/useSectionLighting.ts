"use client";

import { useEffect, useRef } from "react";

/**
 * useSectionLighting
 *
 * Observes which section is in the viewport and sets
 * CSS custom properties on :root for section-aware ambient lighting.
 * Relies on CSS transitions for smooth interpolation.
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

export function useSectionLighting() {
  const currentSection = useRef<string>("default");

  useEffect(() => {
    // Create IntersectionObserver for each section
    const observer = new IntersectionObserver(
      (entries) => {
        // Find the most visible section
        let maxRatio = 0;
        let activeSection = currentSection.current;

        entries.forEach((entry) => {
          if (entry.intersectionRatio > maxRatio) {
            maxRatio = entry.intersectionRatio;
            const id = entry.target.getAttribute("data-section") || entry.target.id || "default";
            activeSection = id;
          }
        });

        if (maxRatio > 0.15 && SECTION_THEMES[activeSection] && activeSection !== currentSection.current) {
          currentSection.current = activeSection;
          const target = SECTION_THEMES[activeSection];
          
          const root = document.documentElement;
          root.style.setProperty("--section-glow-r", String(Math.round(target.r)));
          root.style.setProperty("--section-glow-g", String(Math.round(target.g)));
          root.style.setProperty("--section-glow-b", String(Math.round(target.b)));
          root.style.setProperty("--section-glow-intensity", target.intensity.toFixed(4));
          root.style.setProperty("--section-glow-secondary-r", String(Math.round(target.secondaryR)));
          root.style.setProperty("--section-glow-secondary-g", String(Math.round(target.secondaryG)));
          root.style.setProperty("--section-glow-secondary-b", String(Math.round(target.secondaryB)));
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
      observer.disconnect();
    };
  }, []);
}

export { SECTION_THEMES };
export type { SectionTheme };
