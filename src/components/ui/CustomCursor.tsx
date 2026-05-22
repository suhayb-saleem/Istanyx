"use client";

import { useEffect, useRef, useCallback } from "react";

type CursorState = "default" | "button" | "project" | "hero" | "link";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const stateRef = useRef<CursorState>("default");
  const rafId = useRef(0);

  const animate = useCallback(function tick() {
    const state = stateRef.current;
    const x = pos.current.x;
    const y = pos.current.y;

    if (dotRef.current) {
      const size = state === "button" ? 44 : state === "project" ? 52 : state === "hero" ? 36 : 10;
      const half = size / 2;
      // Direct position — no smoothing, exactly on cursor
      dotRef.current.style.transform = `translate(${x - half}px, ${y - half}px)`;
      dotRef.current.style.width = `${size}px`;
      dotRef.current.style.height = `${size}px`;
      dotRef.current.style.borderRadius = "50%";
      dotRef.current.style.backgroundColor =
        state === "button" || state === "project" ? "transparent"
        : "rgba(214,179,106,0.85)";
      dotRef.current.style.border =
        state === "button" ? "1.5px solid rgba(214,179,106,0.6)"
        : state === "project" ? "1.5px solid rgba(43,170,122,0.6)"
        : state === "hero" ? "1px solid rgba(214,179,106,0.35)"
        : "none";
      dotRef.current.style.boxShadow =
        state === "button" ? "0 0 18px rgba(214,179,106,0.3)"
        : state === "project" ? "0 0 20px rgba(43,170,122,0.3)"
        : state === "hero" ? "0 0 24px rgba(214,179,106,0.25)"
        : "0 0 6px rgba(214,179,106,0.25)";
      dotRef.current.style.mixBlendMode = state === "default" ? "difference" : "normal";
    }

    rafId.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    rafId.current = requestAnimationFrame(animate);

    const onMove = (e: MouseEvent) => { pos.current = { x: e.clientX, y: e.clientY }; };
    const onOver = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      const cursorAttr = el.closest("[data-cursor]")?.getAttribute("data-cursor") as CursorState | null;
      if (cursorAttr) { stateRef.current = cursorAttr; return; }
      if (el.tagName === "A" || el.tagName === "BUTTON" || el.closest("button") || el.closest("a") || el.classList.contains("interactive")) {
        stateRef.current = "button";
      }
    };
    const onOut = () => { stateRef.current = "default"; };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver);
    window.addEventListener("mouseout", onOut);

    return () => {
      cancelAnimationFrame(rafId.current);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mouseout", onOut);
    };
  }, [animate]);

  return (
    <div
      ref={dotRef}
      className="fixed top-0 left-0 pointer-events-none rounded-full z-[9999]"
      style={{
        willChange: "transform",
        transition: "width 0.35s cubic-bezier(0.22,1,0.36,1), height 0.35s cubic-bezier(0.22,1,0.36,1), background-color 0.3s, border 0.3s, box-shadow 0.4s",
      }}
    />
  );
}
