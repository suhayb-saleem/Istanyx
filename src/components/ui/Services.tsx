"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { MouseEvent, useRef, useEffect, useState } from "react";
import { RevealText } from "./RevealText";

/* ─── Services ─── */
const services = [
  { 
    title: "Cognitive AI Systems", 
    description: "Bespoke neural pipelines, custom agentic workflows, and semantic RAG systems engineered to automate complex reasoning and operations.", 
    iconColorHex: "#34D399",
    icon: '<path fill="currentColor" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>'
  },
  { 
    title: "High-Fidelity Platforms", 
    description: "Immersive web products combining Next.js performance with interactive WebGL rendering, custom math models, and fluid layouts.", 
    iconColorHex: "#60A5FA",
    icon: '<path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>'
  },
  { 
    title: "Product Engineering", 
    description: "State-of-the-art interface engineering focusing on human-computer interaction, fluid micro-motion, and reusable design systems.", 
    iconColorHex: "#C084FC",
    icon: '<path fill="currentColor" d="M12 2l-5.5 9h11L12 2zm0 3.84L13.93 9h-3.87L12 5.84zM2 13h20v8H2v-8zm2 2v4h16v-4H4z"/>'
  },
  { 
    title: "Intelligent Automation", 
    description: "Robust enterprise pipeline orchestration, distributed databases, cloud architecture, and end-to-end telemetry systems.", 
    iconColorHex: "#FB923C",
    icon: '<path fill="currentColor" d="M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.06-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.73,8.87 C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.06,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54 c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.43-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.49-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6 s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z"/>'
  },
  { 
    title: "Systems Architecture", 
    description: "Technical roadmaps, infrastructure reviews, scalability blueprints, and system performance tuning for high-load platforms.", 
    iconColorHex: "#F472B6",
    icon: '<path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>'
  },
];

/* ─── Tech Stack with fully colored inline SVGs ─── */
const techStack = [
  // Row 1
  [
    { name: "React", svg: '<circle cx="12" cy="12" r="2.5" fill="#61DAFB"/><g stroke="#61DAFB" stroke-width="1" fill="none"><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/></g>' },
    { name: "Next.js", svg: '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1 14.5V9l7 9.5" fill="none" stroke="#fff" stroke-width="1.2"/>' },
    { name: "TypeScript", svg: '<rect x="2" y="2" width="20" height="20" rx="3" fill="#3178C6"/><text x="12" y="16" text-anchor="middle" font-size="10" font-weight="bold" fill="#fff">TS</text>' },
    { name: "Python", svg: '<path d="M12 2C6.5 2 7 4.5 7 4.5V7h5v1H5.5S2 7.5 2 12s2.5 5 4 5h2v-3s-.1-2.5 2.5-2.5h4S17 11.5 17 9.5v-4S17.5 2 12 2zm-1.5 2a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" fill="#3776AB"/><path d="M12 22c5.5 0 5-2.5 5-2.5V17h-5v-1h6.5S22 16.5 22 12s-2.5-5-4-5h-2v3s.1 2.5-2.5 2.5h-4S7 12.5 7 14.5v4S6.5 22 12 22zm1.5-2a1 1 0 1 1 0-2 1 1 0 0 1 0 2z" fill="#FFD43B"/>' },
    { name: "Node.js", svg: '<path d="M12 2L3 7v10l9 5 9-5V7l-9-5z" fill="#339933"/><text x="12" y="15" text-anchor="middle" font-size="7" font-weight="bold" fill="#fff">N</text>' },
    { name: "Docker", svg: '<path d="M4 12h3v3H4zM8 12h3v3H8zM12 12h3v3h-3zM8 8h3v3H8zM12 8h3v3h-3zM16 10c1 0 2-.5 2.5-1-1-1.5-2.5-2-4-2h-.5c-.5-1.5-2-2.5-3.5-2.5" fill="#2496ED"/><path d="M2 13c0 4 3.5 7 8 7s9-3 9-7" fill="none" stroke="#2496ED" stroke-width="1.2"/>' },
    { name: "AWS", svg: '<text x="12" y="15" text-anchor="middle" font-size="8" font-weight="bold" fill="#FF9900">AWS</text><path d="M4 16c2 2 5 3 8 3s6-1 8-3" fill="none" stroke="#FF9900" stroke-width="1.2"/>' },
    { name: "PostgreSQL", svg: '<ellipse cx="12" cy="6" rx="7" ry="3" fill="#336791"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6" fill="#336791"/><path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" fill="#336791"/>' },
    { name: "Tailwind", svg: '<path d="M6 8c1-3 3.5-4 6-4 4 0 5 3 7 3.5C20.5 8 22 6.5 22 5M2 16c1-3 3.5-4 6-4 4 0 5 3 7 3.5 1.5.5 3-1 3-2.5" fill="none" stroke="#06B6D4" stroke-width="1.5" stroke-linecap="round"/>' },
    { name: "Redis", svg: '<path d="M21 12l-9 5-9-5m18-4l-9 5-9-5m9-4l9 5-9 5-9-5 9-5z" fill="#DC382D"/>' },
    { name: "OpenAI", svg: '<circle cx="12" cy="12" r="9" fill="none" stroke="#10A37F" stroke-width="1.2"/><path d="M12 3v18M3 12h18M6 6l12 12M18 6L6 18" stroke="#10A37F" stroke-width="0.7" opacity="0.5"/><circle cx="12" cy="12" r="3" fill="none" stroke="#10A37F" stroke-width="1.2"/>' },
    { name: "GSAP", svg: '<rect x="2" y="4" width="20" height="16" rx="3" fill="#88CE02"/><text x="12" y="16" text-anchor="middle" font-size="7" font-weight="bold" fill="#fff">GSAP</text>' },
  ],
  // Row 2
  [
    { name: "Three.js", svg: '<path d="M3 20L12 4l9 16H3z" fill="none" stroke="#fff" stroke-width="1.2"/><path d="M7.5 12L12 4l4.5 8H7.5z" fill="none" stroke="#fff" stroke-width="0.8" opacity="0.5"/>' },
    { name: "FastAPI", svg: '<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" fill="#009688"/>' },
    { name: "Java", svg: '<text x="12" y="16" text-anchor="middle" font-size="9" font-weight="bold" font-style="italic" fill="#E76F00">J</text><path d="M7 19c2 2 6 2 10 0" fill="none" stroke="#5382A1" stroke-width="1.2" stroke-linecap="round"/>' },
    { name: "Go", svg: '<circle cx="12" cy="12" r="9" fill="#00ADD8"/><text x="12" y="16" text-anchor="middle" font-size="9" font-weight="bold" fill="#fff">Go</text>' },
    { name: "PyTorch", svg: '<circle cx="12" cy="14" r="6" fill="none" stroke="#EE4C2C" stroke-width="1.2"/><circle cx="14" cy="12" r="1.5" fill="#EE4C2C"/><path d="M12 2v6" stroke="#EE4C2C" stroke-width="1.2" stroke-linecap="round"/>' },
    { name: "Kubernetes", svg: '<path d="M12 2l8 5v10l-8 5-8-5V7l8-5z" fill="#326CE5"/><circle cx="12" cy="12" r="3" fill="none" stroke="#fff" stroke-width="1"/><path d="M12 9v-3M15 10.5l2.5-1.5M15 13.5l2.5 1.5M12 15v3M9 13.5l-2.5 1.5M9 10.5L6.5 9" stroke="#fff" stroke-width="0.8"/>' },
    { name: "Vercel", svg: '<path d="M12 3L22 20H2L12 3z" fill="#fff"/>' },
    { name: "Supabase", svg: '<path d="M14 20.5c-.3.4-.9.1-.9-.4V13h6.3c.7 0 1.1-.8.6-1.3L10 2" fill="#3ECF8E"/><path d="M10 3.5c.3-.4.9-.1.9.4V11H4.6c-.7 0-1.1.8-.6 1.3L14 22" fill="#3ECF8E"/>' },
    { name: "TensorFlow", svg: '<rect x="3" y="4" width="18" height="16" rx="2" fill="#FF6F00"/><text x="12" y="16" text-anchor="middle" font-size="7" font-weight="bold" fill="#fff">TF</text>' },
    { name: "LangChain", svg: '<path d="M8 6h8M6 10h12M4 14h16M6 18h12" stroke="#fff" stroke-width="1.3" stroke-linecap="round"/><circle cx="18" cy="6" r="2" fill="none" stroke="#fff" stroke-width="1"/>' },
    { name: "Framer", svg: '<path d="M5 2h14v7H12l7 7H5v-7h7L5 2z" fill="#0055FF"/><path d="M5 16l7 6v-6" fill="#0055FF"/>' },
    { name: "GitHub", svg: '<path d="M12 2C6.5 2 2 6.5 2 12c0 4.4 2.9 8.2 6.8 9.5.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.8.8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.5-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c2-1.3 2.8-1 2.8-1 .6 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10 10 0 0 0 22 12c0-5.5-4.5-10-10-10z" fill="#fff"/>' },
  ],
];

/* ─── Tech Pill Component ─── */
function TechPill({ tech }: { tech: { name: string; svg: string } }) {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <motion.div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="flex-shrink-0 flex items-center gap-3 px-5 py-3 rounded-xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-sm hover:border-emerald-accent/30 hover:bg-white/[0.05] transition-all duration-500 group cursor-default hover:-translate-y-1 hover:scale-105"
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
    >
      <div className="w-9 h-9 flex-shrink-0">
        <svg viewBox="0 0 24 24" className="w-full h-full drop-shadow-md" dangerouslySetInnerHTML={{ __html: tech.svg }} />
      </div>
      <span className="text-[10px] md:text-[11px] font-medium tracking-[0.18em] uppercase text-frost-white/80 transition-colors duration-400 whitespace-nowrap">
        {tech.name}
      </span>
      {isHovered && (
        <motion.div
          className="absolute inset-0 rounded-xl pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{ boxShadow: "0 0 20px rgba(43,170,122,0.12), inset 0 0.5px 0 rgba(255,255,255,0.06)" }}
        />
      )}
    </motion.div>
  );
}

/* ─── Marquee Row ─── */
function MarqueeRow({ items, direction = "left", speed = 35 }: { items: typeof techStack[0]; direction?: "left" | "right"; speed?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);
  const rafRef = useRef(0);
  const targetSpeedMult = useRef(1);
  const currentSpeedMult = useRef(1);

  useEffect(() => {
    let lastTime = performance.now();
    const tick = (now: number) => {
      const delta = (now - lastTime) / 1000;
      lastTime = now;
      
      // Smooth interpolation for speed multiplier
      currentSpeedMult.current += (targetSpeedMult.current - currentSpeedMult.current) * 5 * delta;

      setOffset((prev) => {
        const next = prev + speed * currentSpeedMult.current * delta;
        return next;
      });
      
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [speed]);

  // Duplicate items for seamless loop
  const doubled = [...items, ...items, ...items];

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden py-2"
      onMouseEnter={() => { targetSpeedMult.current = 0.35; }}
      onMouseLeave={() => { targetSpeedMult.current = 1; }}
    >
      {/* Edge fades */}
      <div className="absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-[#0d0f12] to-transparent pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-[#0d0f12] to-transparent pointer-events-none" />

      <div
        className="flex gap-4"
        style={{
          transform: `translateX(${direction === "left" ? -offset % (items.length * 180) : (offset % (items.length * 180)) - items.length * 180}px)`,
          willChange: "transform",
        }}
      >
        {doubled.map((tech, i) => (
          <TechPill key={`${tech.name}-${i}`} tech={tech} />
        ))}
      </div>
    </div>
  );
}

/* ─── Service Card ─── */
function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  const spotlight = useMotionTemplate`radial-gradient(500px circle at ${mouseX}px ${mouseY}px, rgba(43, 170, 122, 0.05), transparent 80%)`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      data-cursor="button"
      className="interactive relative group rounded-[20px] overflow-hidden border border-white/[0.04] bg-[#101216] p-7 md:p-8 flex flex-col gap-6 transition-all duration-500 hover:border-white/[0.08] hover:-translate-y-1.5"
      style={{
        boxShadow: "0 4px 24px rgba(0,0,0,0.2), inset 0 0.5px 0 rgba(255,255,255,0.02)",
      }}
    >
      {/* Spotlight overlay */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-[20px] opacity-0 transition duration-500 group-hover:opacity-100"
        style={{ background: spotlight }}
      />

      {/* Hover edge glow */}
      <div className="absolute top-0 left-[15%] right-[15%] h-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
        style={{ background: `linear-gradient(90deg, transparent, ${service.iconColorHex}40, transparent)` }}
      />

      {/* Icon Container (matches screenshot layout) */}
      <div className="relative z-10 w-[54px] h-[54px] rounded-[14px] border border-white/5 flex items-center justify-center bg-white/[0.02] overflow-hidden group-hover:border-white/10 transition-all duration-500 mb-2">
        <div className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity duration-500" style={{ backgroundColor: service.iconColorHex, filter: "blur(12px)" }} />
        <svg viewBox="0 0 24 24" className="w-[22px] h-[22px] relative z-10 transition-transform duration-500 group-hover:scale-110" style={{ color: service.iconColorHex, filter: `drop-shadow(0 0 6px ${service.iconColorHex}60)` }} dangerouslySetInnerHTML={{ __html: service.icon }} />
      </div>

      {/* Content */}
      <div className="relative z-10 mt-auto">
        <h3 className="text-[19px] md:text-[21px] font-heading font-bold text-white mb-2.5 tracking-wide group-hover:text-premium-gold transition-colors duration-400">
          {service.title}
        </h3>
        <p className="text-white/50 text-[14px] font-light leading-relaxed">
          {service.description}
        </p>
      </div>
    </motion.div>
  );
}

/* ─── Main Section ─── */
export function Services() {
  return (
    <section id="services" data-section="services" className="py-28 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="mb-10 flex flex-col items-start">
          <RevealText
            as="h2"
            delay={0}
            duration={0.8}
            staggerDelay={0.05}
            className="text-3xl md:text-4xl font-heading font-black mb-4"
          >
            Capabilities & Expertise
          </RevealText>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "84px" }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="h-[1px] bg-gradient-to-r from-emerald-accent to-premium-gold/50"
          />
        </div>

        {/* Tech Ecosystem Slider */}
        <div className="mb-16">
          <div className="flex flex-col gap-3">
            <MarqueeRow items={techStack[0]} direction="left" speed={30} />
            <MarqueeRow items={techStack[1]} direction="right" speed={25} />
          </div>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
