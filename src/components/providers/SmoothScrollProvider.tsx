"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1, // Highly optimized linear interpolation for maximum responsiveness
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.0,
    });

    // Synchronize Lenis update frames directly with GSAP's rendering ticker
    const tick = (time: number) => {
      lenis.raf(time * 1000); // GSAP uses seconds, Lenis expects milliseconds
    };
    gsap.ticker.add(tick);

    // Disable lag smoothing to prevent scroll catches or frame jumps
    gsap.ticker.lagSmoothing(0);

    const updateScrollTrigger = () => {
      ScrollTrigger.update();
    };

    lenis.on("scroll", updateScrollTrigger);

    return () => {
      lenis.off("scroll", updateScrollTrigger);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return <div className="relative">{children}</div>;
}
