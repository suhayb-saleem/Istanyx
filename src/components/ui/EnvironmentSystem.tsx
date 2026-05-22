"use client";

import { useEffect, useRef, useCallback } from "react";
import { useSectionLighting } from "../hooks/useSectionLighting";

/**
 * EnvironmentSystem
 *
 * Minimal persistent layout-level component.
 * Provides a single cursor-following green glow effect.
 */
export function EnvironmentSystem() {
  const cursorGlowRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const rafId = useRef(0);

  // Keep section lighting for CSS variable updates
  useSectionLighting();

  const tick = useCallback(function loop() {
    const x = mouseRef.current.x;
    const y = mouseRef.current.y;

    // Update CSS vars for any components that read cursor position
    const root = document.documentElement;
    root.style.setProperty("--cursor-x", `${(x * 100).toFixed(1)}%`);
    root.style.setProperty("--cursor-y", `${(y * 100).toFixed(1)}%`);

    // Move the glow div
    if (cursorGlowRef.current) {
      cursorGlowRef.current.style.transform = `translate(${x * 100}vw, ${y * 100}vh) translate(-50%, -50%)`;
    }

    rafId.current = requestAnimationFrame(loop);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      };
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    rafId.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(rafId.current);
    };
  }, [tick]);

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 0 }}
      aria-hidden="true"
    >
      {/* Cursor-following green glow */}
      <div
        ref={cursorGlowRef}
        className="absolute w-[500px] h-[500px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(43, 170, 122, 0.06) 0%, rgba(43, 170, 122, 0.02) 40%, transparent 65%)",
          willChange: "transform",
          top: 0,
          left: 0,
        }}
      />
    </div>
  );
}
