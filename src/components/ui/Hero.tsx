"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useRef, useCallback } from "react";
import { AmbientBackground } from "./AmbientBackground";
import { RevealText, RevealLine } from "./RevealText";

/* ─── Lazy load the entire 3D canvas to prevent route-transition lag ─── */
const HeroCanvas = dynamic(() => import("./HeroCanvas"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="relative w-24 h-24">
        <div className="absolute inset-0 rounded-full border border-emerald-accent/30 animate-pulse" />
        <div className="absolute inset-3 rounded-full bg-emerald-accent/10" />
        <div className="absolute inset-6 rounded-full border border-premium-gold/30" />
      </div>
    </div>
  ),
});

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 }); // Normalized -1 to 1
  const smoothMouse = useRef({ x: 0, y: 0 });
  const textRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const rafId = useRef(0);

  // Parallax animation loop
  const animateParallax = useCallback(function tick() {
    // Smooth spring interpolation
    smoothMouse.current.x += (mouseRef.current.x - smoothMouse.current.x) * 0.04;
    smoothMouse.current.y += (mouseRef.current.y - smoothMouse.current.y) * 0.04;

    const mx = smoothMouse.current.x;
    const my = smoothMouse.current.y;

    // Apply parallax to text layer (subtle, 3px max)
    if (textRef.current) {
      textRef.current.style.transform = `translate(${mx * 3}px, ${my * 2}px)`;
    }

    // Apply parallax to background (opposite direction for depth, 8px max)
    if (bgRef.current) {
      bgRef.current.style.transform = `translate(${-mx * 8}px, ${-my * 5}px)`;
    }

    rafId.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      };
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    rafId.current = requestAnimationFrame(animateParallax);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(rafId.current);
    };
  }, [animateParallax]);

  return (
    <section
      ref={containerRef}
      id="hero"
      data-section="hero"
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden"
    >
      {/* === FULL ATMOSPHERIC BACKGROUND with parallax === */}
      <div ref={bgRef} className="absolute inset-[-5%] will-change-transform">
        <AmbientBackground variant="hero" />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 flex flex-col lg:flex-row items-center w-full h-full">
        {/* Left Side: Typography with parallax */}
        <div
          ref={textRef}
          className="w-full lg:w-1/2 flex flex-col items-start gap-7 relative z-30 mt-10 lg:mt-0 max-w-3xl will-change-transform"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <RevealText
              as="h1"
              delay={0.5}
              duration={0.9}
              staggerDelay={0.06}
              className="relative z-30 text-3xl md:text-5xl lg:text-6xl font-black font-heading leading-[0.96] tracking-[-0.04em] text-balance max-w-[16ch] pr-2 drop-shadow-[0_10px_30px_rgba(0,0,0,0.35)]"
            >
              Designing intelligent systems for the future of business.
            </RevealText>
          </motion.div>

          <RevealLine delay={0.9} duration={0.8}>
            <p className="text-base md:text-lg text-frost-white/60 max-w-xl font-light tracking-wide leading-relaxed">
              We are a futuristic intelligence company blending cinematic digital experiences with advanced AI architecture.
            </p>
          </RevealLine>

          <RevealLine delay={1.1} duration={0.8}>
            <div className="flex flex-wrap gap-3.5 mt-2">
              <Link href="/contact" className="block">
                <button
                  data-cursor="button"
                  className="interactive relative overflow-hidden group px-7 py-3.5 rounded-full bg-emerald-accent/20 border border-emerald-accent text-frost-white text-sm font-medium tracking-[0.22em] uppercase shadow-[0_0_20px_rgba(15,61,52,0.5)] hover:shadow-[0_0_30px_rgba(43,170,122,0.6)] transition-all duration-500"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-accent via-premium-gold to-emerald-accent opacity-0 group-hover:opacity-20 transition-opacity duration-500 bg-[length:200%_auto]"></div>
                  <span className="relative z-10">Initiate Sequence</span>
                </button>
              </Link>

              <button
                data-cursor="button"
                className="interactive px-7 py-3.5 rounded-full border border-frost-white/20 text-frost-white text-sm font-medium tracking-[0.22em] uppercase hover:bg-frost-white/5 transition-all duration-300"
              >
                Explore Work
              </button>
            </div>
          </RevealLine>
        </div>

        {/* Right Side: Intelligence Core 3D Visual — LAZY LOADED */}
        <div className="w-full lg:w-1/2 h-[56vh] lg:h-[92vh] absolute lg:relative right-0 top-0 lg:top-auto opacity-35 lg:opacity-100 z-0 lg:z-10 pointer-events-none lg:pointer-events-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, delay: 0.6, ease: "easeOut" }}
            className="relative w-full h-full overflow-visible"
          >
            <div className="absolute inset-[-38%]">
              <HeroCanvas />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
