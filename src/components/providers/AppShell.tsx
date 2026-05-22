"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PageLoader } from "@/components/ui/PageLoader";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [showMorph, setShowMorph] = useState(false);

  const handleComplete = useCallback(() => {
    setReady(true);
    setShowMorph(true);
  }, []);

  useEffect(() => {
    if (!showMorph) return;
    const timeout = window.setTimeout(() => setShowMorph(false), 900);
    return () => window.clearTimeout(timeout);
  }, [showMorph]);

  return (
    <>
      {!ready && <PageLoader onComplete={handleComplete} />}
      <AnimatePresence>
        {showMorph && (
          <motion.div
            key="morph-transition"
            className="fixed inset-0 z-[9985] pointer-events-none"
            initial={{ opacity: 1, scale: 1 }}
            animate={{ opacity: 0, scale: 1.08 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              style={{
                background:
                  "radial-gradient(120% 120% at 50% 50%, rgba(7,8,9,0.92) 0%, rgba(15,61,52,0.5) 45%, rgba(214,179,106,0.25) 65%, transparent 100%)",
              }}
            />
            <motion.div
              className="absolute inset-0"
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              style={{
                background:
                  "radial-gradient(circle at 50% 50%, rgba(43,170,122,0.25), rgba(7,8,9,0.6) 55%, rgba(7,8,9,0.9) 75%)",
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {ready && (
          <motion.div
            key="app-content"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
