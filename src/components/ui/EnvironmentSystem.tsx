"use client";

import { useSectionLighting } from "../hooks/useSectionLighting";

/**
 * EnvironmentSystem
 *
 * Minimal persistent layout-level component.
 * Provides section lighting and a static ambient glow.
 */
export function EnvironmentSystem() {
  // Keep section lighting for CSS variable updates
  useSectionLighting();

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 0 }}
      aria-hidden="true"
    >
      {/* Static ambient center glow instead of cursor-following to save performance */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-[100%]"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(43, 170, 122, 0.08) 0%, rgba(43, 170, 122, 0.03) 40%, transparent 70%)",
        }}
      />
    </div>
  );
}
