"use client";

import { motion } from "framer-motion";

const partners = [
  "ACME HOLDINGS",
  "NEXUS DYNAMICS",
  "AETHER LABS",
  "QUANTUM LOGISTICS",
  "SYNERGY GLOBAL",
  "VERTEX SYSTEMS"
];

export function Trust() {
  return (
    <aside id="trust" data-section="trust" aria-label="Trusted Partners" className="py-20 border-y border-premium-gold/5 relative overflow-hidden bg-obsidian">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-emerald-accent/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col items-center gap-12">
          <motion.h2
            initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-[11px] uppercase tracking-[0.26em] text-frost-white/40 font-medium"
          >
            Trusted by Fortune 500 Innovators & Global Enterprises
          </motion.h2>

          <div className="flex flex-wrap justify-center gap-10 md:gap-20 opacity-70">
            {partners.map((partner, index) => (
              <motion.div
                key={partner}
                initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ scale: 1.05, opacity: 1, filter: "drop-shadow(0 0 8px rgba(214, 179, 106, 0.4))" }}
                className="text-base sm:text-xl md:text-2xl font-heading font-bold tracking-[0.18em] text-frost-white/60 hover:text-premium-gold transition-all duration-300 cursor-none"
              >
                {partner}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
