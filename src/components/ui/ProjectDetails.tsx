"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";
import { ProjectData } from "@/app/project/[id]/page";
import { AmbientBackground } from "./AmbientBackground";
import { MagneticButton } from "./MagneticButton";

export function ProjectDetails({ project }: { project: ProjectData }) {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 20,
      },
    },
  };

  return (
    <main className="relative min-h-screen bg-obsidian text-frost-white pt-32 pb-24 overflow-hidden">
      {/* volumentric overlay for immersive design */}
      <div className="absolute inset-0 z-0">
        <AmbientBackground variant="dense" />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 max-w-5xl">
        {/* Back Link */}
        <motion.div 
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <Link 
            href="/work" 
            className="group inline-flex items-center gap-2 text-frost-white/60 hover:text-premium-gold transition-colors duration-300 text-xs font-semibold tracking-[0.2em] uppercase"
          >
            <svg 
              width="16" 
              height="16" 
              viewBox="0 0 24 24" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
              className="transform group-hover:-translate-x-1 transition-transform duration-300"
            >
              <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Back to Work
          </Link>
        </motion.div>

        <motion.article
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-16"
        >
          {/* Header Area */}
          <header className="space-y-6">
            <motion.div variants={itemVariants} className="flex flex-wrap gap-3 items-center">
              <span className="px-3 py-1 rounded-full text-[10px] font-mono tracking-[0.2em] uppercase bg-emerald-accent/15 border border-emerald-accent/30 text-emerald-accent">
                {project.type}
              </span>
              <span className="text-frost-white/30 text-xs font-light tracking-[0.15em] uppercase">|</span>
              <span className="text-frost-white/50 text-[11px] font-mono tracking-[0.2em] uppercase">
                {project.sector}
              </span>
            </motion.div>

            <motion.h1 
              variants={itemVariants} 
              className="text-4xl md:text-6xl lg:text-7xl font-heading font-black tracking-tight text-frost-white leading-none"
            >
              {project.name}
            </motion.h1>

            <motion.p 
              variants={itemVariants} 
              className="text-lg md:text-xl text-frost-white/70 max-w-3xl font-light leading-relaxed"
            >
              {project.description}
            </motion.p>
          </header>

          {/* Quick Specifications Dashboard */}
          <motion.div 
            variants={itemVariants}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-8 border-y border-white/[0.08] bg-white/[0.01] backdrop-blur-3xl rounded-2xl px-6 md:px-10"
          >
            <div>
              <h4 className="text-premium-gold text-xs font-bold tracking-[0.2em] uppercase mb-2">Duration</h4>
              <p className="text-frost-white/80 font-light text-base">{project.duration}</p>
            </div>
            <div>
              <h4 className="text-premium-gold text-xs font-bold tracking-[0.2em] uppercase mb-2">Tech Stack</h4>
              <div className="flex flex-wrap gap-2 mt-1.5">
                {project.stack.map((tech) => (
                  <span 
                    key={tech} 
                    className="text-[10px] font-mono tracking-[0.1em] px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.06] text-frost-white/70"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-premium-gold text-xs font-bold tracking-[0.2em] uppercase mb-2">Client Sector</h4>
              <p className="text-frost-white/80 font-light text-base">{project.sector}</p>
            </div>
          </motion.div>

          {/* Impact Metrics Grid */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h2 className="text-xs uppercase tracking-[0.3em] font-medium text-frost-white/40">Performance Telemetry</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {project.metrics.map((metric, i) => (
                <div 
                  key={i} 
                  className="glass-panel p-8 rounded-2xl border border-white/[0.04] bg-[#101216] flex flex-col gap-2 hover:border-premium-gold/25 transition-all duration-500"
                  style={{
                    boxShadow: "0 4px 24px rgba(0,0,0,0.2), inset 0 0.5px 0 rgba(255,255,255,0.02)",
                  }}
                >
                  <span className="text-4xl md:text-5xl font-heading font-black text-transparent bg-clip-text bg-gradient-to-br from-emerald-accent to-premium-gold leading-none">
                    {metric.value}
                  </span>
                  <span className="text-[11px] font-mono tracking-[0.18em] uppercase text-frost-white/50">
                    {metric.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Case Study Copy Sections */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pt-6">
            <motion.div variants={itemVariants} className="md:col-span-1">
              <h2 className="text-xl md:text-2xl font-heading font-black text-frost-white tracking-tight border-b border-premium-gold/20 pb-4 mb-4">
                The Challenge
              </h2>
            </motion.div>
            <motion.div variants={itemVariants} className="md:col-span-2">
              <p className="text-frost-white/70 font-light text-base md:text-lg leading-relaxed">
                {project.challenge}
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pt-6">
            <motion.div variants={itemVariants} className="md:col-span-1">
              <h2 className="text-xl md:text-2xl font-heading font-black text-frost-white tracking-tight border-b border-premium-gold/20 pb-4 mb-4">
                The Architecture
              </h2>
            </motion.div>
            <motion.div variants={itemVariants} className="md:col-span-2">
              <p className="text-frost-white/70 font-light text-base md:text-lg leading-relaxed">
                {project.architecture}
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pt-6">
            <motion.div variants={itemVariants} className="md:col-span-1">
              <h2 className="text-xl md:text-2xl font-heading font-black text-frost-white tracking-tight border-b border-premium-gold/20 pb-4 mb-4">
                The Outcomes
              </h2>
            </motion.div>
            <motion.div variants={itemVariants} className="md:col-span-2">
              <p className="text-frost-white/70 font-light text-base md:text-lg leading-relaxed">
                {project.results}
              </p>
            </motion.div>
          </div>

          {/* Bottom Action CTA */}
          <motion.div 
            variants={itemVariants} 
            className="pt-12 border-t border-white/[0.08] flex flex-col sm:flex-row justify-between items-center gap-6"
          >
            <div>
              <h3 className="text-xl font-heading font-bold text-frost-white mb-2">Have a similar project blueprint?</h3>
              <p className="text-frost-white/50 text-sm font-light">Initiate a system design consultation to scale your digital infrastructure.</p>
            </div>
            <MagneticButton magneticStrength={6}>
              <Link href="/contact" className="block">
                <button
                  data-cursor="button"
                  className="interactive relative overflow-hidden group px-8 py-4 rounded-full bg-premium-gold text-obsidian font-heading font-bold text-xs tracking-[0.2em] uppercase hover:shadow-[0_0_40px_rgba(214,179,106,0.5)] transition-all duration-500"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out pointer-events-none"></div>
                  <span className="relative z-10">Initiate Sequence</span>
                </button>
              </Link>
            </MagneticButton>
          </motion.div>
        </motion.article>
      </div>
    </main>
  );
}
