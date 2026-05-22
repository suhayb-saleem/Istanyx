"use client";

import { motion } from "framer-motion";
import { RevealText, RevealLine } from "./RevealText";

export function About() {
  return (
    <section id="company" data-section="company" className="py-24 bg-obsidian relative overflow-hidden flex items-center justify-center min-h-[56vh] section-fog">
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none opacity-[0.04]">
        <h2 className="text-[12vw] font-heading font-black text-frost-white whitespace-nowrap">INTELLIGENCE</h2>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 text-center max-w-4xl">
        <RevealLine delay={0} duration={0.7}>
          <p className="text-emerald-accent text-xs font-medium tracking-[0.26em] uppercase mb-6">Philosophy</p>
        </RevealLine>

        <RevealText
          as="h2"
          delay={0.2}
          duration={0.9}
          staggerDelay={0.06}
          className="text-3xl md:text-5xl lg:text-6xl font-heading font-black leading-[1.08] text-frost-white"
        >
          We engineer intelligent digital experiences.
        </RevealText>
      </div>
    </section>
  );
}

const processSteps = ["Strategy", "Systems Design", "Development", "Intelligence Layer", "Deployment"];

export function Process() {
  return (
    <section id="process" data-section="services" className="py-24 bg-obsidian relative section-fog">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-16 text-center">
          <RevealText as="h2" delay={0} className="text-3xl md:text-4xl font-heading font-black mb-3">
            The Methodology
          </RevealText>
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-premium-gold/10 -translate-y-1/2 hidden md:block z-0"></div>
          <div className="flex flex-col md:flex-row justify-between relative z-10 gap-10 md:gap-0">
            {processSteps.map((step, index) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center group"
              >
                <div className="w-14 h-14 rounded-full bg-midnight-emerald border border-emerald-accent flex items-center justify-center text-lg font-heading font-bold text-premium-gold shadow-[0_0_15px_rgba(15,61,52,0.5)] group-hover:scale-110 group-hover:bg-emerald-accent transition-all duration-300 relative">
                  {index + 1}
                  <div className="absolute inset-0 rounded-full bg-premium-gold/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <p className="mt-5 font-medium tracking-[0.14em] text-frost-white/80 group-hover:text-premium-gold transition-colors duration-300 uppercase text-xs md:text-sm">
                  {step}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
