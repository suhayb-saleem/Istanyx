"use client";

import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

/**
 * Template — Full Morphing Gradient Page Transitions
 *
 * Wraps all page content in AnimatePresence for cinematic
 * environment transitions with gradient morphing and lighting carryover.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Morphing gradient transition overlay — entrance */}
        <motion.div
          className="fixed inset-0 z-[9980] pointer-events-none"
          initial={{
            background: "radial-gradient(ellipse 120% 100% at 50% 50%, rgba(7,8,9,0.95), rgba(15,61,52,0.3), transparent)",
            opacity: 1,
          }}
          animate={{
            opacity: 0,
          }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          style={{ willChange: "opacity" }}
        />

        {/* Soft spatial fade — content reveal */}
        <motion.div
          initial={{ y: 8, filter: "blur(2px)" }}
          animate={{ y: 0, filter: "blur(0px)" }}
          exit={{ y: -4, filter: "blur(1px)" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{ willChange: "transform, filter" }}
        >
          {children}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
