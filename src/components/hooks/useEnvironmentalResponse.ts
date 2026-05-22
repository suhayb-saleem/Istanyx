"use client";

import { useEffect, useRef, useCallback } from "react";

/**
 * useEnvironmentalResponse
 *
 * Makes the website environment react intelligently to user behavior:
 * - Scroll velocity → particle momentum
 * - Cursor inactivity → calmer environment
 * - Time-based ambient cycles
 *
 * Exposes environmental state via CSS custom properties for consumption
 * by EnvironmentSystem and other components.
 */

export interface EnvironmentState {
  scrollVelocity: number; // 0-1 normalized
  cursorActive: boolean;
  idleTime: number; // seconds
  energyLevel: number; // 0-1, higher = more active
}

export function useEnvironmentalResponse() {
  const stateRef = useRef<EnvironmentState>({
    scrollVelocity: 0,
    cursorActive: true,
    idleTime: 0,
    energyLevel: 0.5,
  });

  const lastScrollY = useRef(0);
  const lastScrollTime = useRef(0);
  const lastMouseTime = useRef(0);
  const rafId = useRef(0);

  const update = useCallback(function tick() {
    const state = stateRef.current;
    const now = Date.now();

    // Decay scroll velocity
    state.scrollVelocity *= 0.95;

    // Check cursor inactivity
    const timeSinceMove = (now - lastMouseTime.current) / 1000;
    state.idleTime = timeSinceMove;
    state.cursorActive = timeSinceMove < 3;

    // Compute energy level
    const scrollEnergy = Math.min(1, state.scrollVelocity);
    const cursorEnergy = state.cursorActive ? 0.6 : 0.2;
    const targetEnergy = Math.max(scrollEnergy, cursorEnergy);
    state.energyLevel += (targetEnergy - state.energyLevel) * 0.02;

    // Push to CSS custom properties
    const root = document.documentElement;
    root.style.setProperty("--env-energy", state.energyLevel.toFixed(3));
    root.style.setProperty("--env-scroll-velocity", state.scrollVelocity.toFixed(3));
    root.style.setProperty("--env-idle", state.cursorActive ? "0" : "1");

    rafId.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    const now = Date.now();
    lastScrollTime.current = now;
    lastMouseTime.current = now;
    rafId.current = requestAnimationFrame(update);

    const handleScroll = () => {
      const now = Date.now();
      const dt = Math.max(1, now - lastScrollTime.current);
      const dy = Math.abs(window.scrollY - lastScrollY.current);
      const velocity = Math.min(1, (dy / dt) * 8); // Normalize

      stateRef.current.scrollVelocity = Math.max(stateRef.current.scrollVelocity, velocity);
      lastScrollY.current = window.scrollY;
      lastScrollTime.current = now;
    };

    const handleMouseMove = () => {
      lastMouseTime.current = Date.now();
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    return () => {
      cancelAnimationFrame(rafId.current);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [update]);

  return stateRef;
}
