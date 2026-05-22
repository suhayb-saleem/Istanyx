"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";

const MIN_DURATION_MS = 1400;
const LOADING_TEXT = "LOADING ISTANYX AI CORE";

export function PageLoader({ onComplete }: { onComplete?: () => void }) {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [typedIndex, setTypedIndex] = useState(0);
  const [dotCount, setDotCount] = useState(0);
  const startRef = useRef(0);

  const typedText = useMemo(() => {
    const base = LOADING_TEXT.slice(0, typedIndex);
    return typedIndex >= LOADING_TEXT.length ? `${base}${".".repeat(dotCount)}` : base;
  }, [dotCount, typedIndex]);

  useEffect(() => {
    startRef.current = typeof performance !== "undefined" ? performance.now() : Date.now();
    void import("./HeroCanvas");
  }, []);

  useEffect(() => {
    const handleReady = () => setReady(true);
    if (document.readyState === "complete") {
      handleReady();
    } else {
      window.addEventListener("load", handleReady, { once: true });
    }

    return () => {
      window.removeEventListener("load", handleReady);
    };
  }, []);

  useEffect(() => {
    const typeInterval = window.setInterval(() => {
      setTypedIndex((prev) => (prev < LOADING_TEXT.length ? prev + 1 : prev));
    }, 70);

    const dotsInterval = window.setInterval(() => {
      setDotCount((prev) => (prev + 1) % 4);
    }, 350);

    return () => {
      window.clearInterval(typeInterval);
      window.clearInterval(dotsInterval);
    };
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setProgress((prev) => {
        if (ready) {
          return Math.min(prev + 12, 100);
        }
        const next = prev + 6 + Math.random() * 8;
        return next > 92 ? 92 : next;
      });
    }, 120);

    return () => window.clearInterval(interval);
  }, [ready]);

  useEffect(() => {
    if (!ready) {
      return;
    }

    const elapsed = (typeof performance !== "undefined" ? performance.now() : Date.now()) - startRef.current;
    const remaining = Math.max(0, MIN_DURATION_MS - elapsed);
    const timeout = window.setTimeout(() => setProgress(100), remaining);

    return () => window.clearTimeout(timeout);
  }, [ready]);

  useEffect(() => {
    if (progress < 100) {
      return;
    }

    const timeout = window.setTimeout(() => setLoading(false), 320);
    return () => window.clearTimeout(timeout);
  }, [progress]);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.8, ease: [0.43, 0.13, 0.23, 0.96] }}
          className="fixed inset-0 z-[9990] flex items-center justify-center bg-obsidian text-frost-white overflow-hidden"
        >
          <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(rgba(43,170,122,0.16)_1px,transparent_1px),linear-gradient(90deg,rgba(43,170,122,0.16)_1px,transparent_1px)] bg-[size:44px_44px]" />

          <div className="relative z-10 flex flex-col items-center gap-6 max-w-md w-full px-10 text-center">
            <motion.div
              className="relative w-24 h-24"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <motion.div
                className="absolute inset-0 rounded-full border border-emerald-accent/35"
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute -inset-2 rounded-full border border-premium-gold/30"
                animate={{ opacity: [0.2, 0.6, 0.2], scale: [1, 1.06, 1] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              />
              <div className="absolute inset-2 rounded-full border border-emerald-accent/20 bg-obsidian/80 shadow-[0_0_20px_rgba(15,61,52,0.35)]">
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center justify-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-premium-gold/90 shadow-[0_0_10px_rgba(214,179,106,0.6)]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-premium-gold/60 shadow-[0_0_8px_rgba(214,179,106,0.35)]" />
                </div>
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-9 h-[2px] rounded-full bg-emerald-accent/70" />
              </div>
            </motion.div>

            <div className="text-3xl md:text-4xl font-black font-heading tracking-[0.5em] text-frost-white">
              ISTANYX
            </div>

            <div className="h-4 text-[10px] md:text-[11px] font-mono tracking-[0.35em] text-emerald-accent/70">
              {typedText}
              <span className="inline-block w-3 text-premium-gold/70 animate-pulse">_</span>
            </div>

            <div className="w-full max-w-xs h-[2px] bg-frost-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-emerald-accent via-premium-gold to-emerald-accent"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.2, ease: "linear" }}
              />
            </div>

            <div className="text-[10px] font-mono tracking-[0.3em] text-frost-white/40">
              AI_BOOT.SEQ_{String(Math.min(99, Math.floor(progress))).padStart(2, "0")}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
