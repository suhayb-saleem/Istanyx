"use client";

import { motion } from "framer-motion";
import { RevealText, RevealLine } from "./RevealText";

export function About() {
  return (
    <section id="company" data-section="company" className="py-24 bg-obsidian relative overflow-hidden flex items-center justify-center min-h-[56vh] section-fog">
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
          Architecting cognitive systems and high-fidelity interfaces.
        </RevealText>
      </div>
    </section>
  );
}

const processSteps = [
  {
    title: "Strategic Blueprinting",
    desc: "Aligning architectural scope with enterprise objectives, establishing clear performance criteria and system parameters."
  },
  {
    title: "Systems Design",
    desc: "Mapping data topologies, API boundaries, security parameters, and detailing secure cognitive routing structures."
  },
  {
    title: "High-Fidelity Dev",
    desc: "Developing low-latency UI interfaces and GPU-accelerated graphics utilizing TypeScript, Next.js, and WebGL."
  },
  {
    title: "Cognitive Integration",
    desc: "Deploying vector database indices, setting up secure AI models, and optimizing prompt-routing logic."
  },
  {
    title: "Operational Launch",
    desc: "Automating container deployments, running final builds, and establishing global serverless replication."
  }
];

export function Process() {
  return (
    <section id="process" data-section="services" className="py-24 bg-obsidian relative section-fog">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-16 text-center">
          <RevealText as="h2" delay={0} className="text-3xl md:text-4xl font-heading font-black mb-3">
            The Methodology
          </RevealText>
        </div>

        <div className="relative max-w-6xl mx-auto">
          {/* Connector line - aligned with center of circles (28px from top) */}
          <div className="absolute top-[28px] left-[5%] right-[5%] h-[1px] bg-premium-gold/10 hidden md:block z-0"></div>
          
          <div className="flex flex-col md:flex-row justify-between relative z-10 gap-10 md:gap-4">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center group flex-1"
              >
                <div className="w-14 h-14 rounded-full bg-midnight-emerald border border-emerald-accent flex items-center justify-center text-lg font-heading font-bold text-premium-gold shadow-[0_0_15px_rgba(15,61,52,0.5)] group-hover:scale-110 group-hover:bg-emerald-accent group-hover:text-frost-white transition-all duration-300 relative">
                  {index + 1}
                  <div className="absolute inset-0 rounded-full bg-premium-gold/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <h3 className="mt-5 font-medium tracking-[0.14em] text-frost-white/90 group-hover:text-premium-gold transition-colors duration-300 uppercase text-xs md:text-sm text-center">
                  {step.title}
                </h3>
                <p className="mt-3 text-frost-white/50 text-xs font-light text-center leading-relaxed max-w-[200px] px-2">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
