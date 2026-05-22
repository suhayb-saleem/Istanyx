"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useMotionValue, useMotionTemplate } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { AmbientBackground } from "./AmbientBackground";

/* ─── Project mood definitions ─── */
interface ProjectMood {
  glow: string;
  secondary: string;
  tint: string;
  particleColor: string;
  bgGradient: string;
}

const projectMoods: Record<string, ProjectMood> = {
  "nova-ai": {
    glow: "rgba(43, 170, 122, 0.12)",
    secondary: "rgba(0, 220, 160, 0.06)",
    tint: "rgba(43, 170, 122, 0.08)",
    particleColor: "rgba(43, 170, 122, 0.3)",
    bgGradient: "radial-gradient(circle at 50% 45%, rgba(12,60,50,0.55) 0%, rgba(7,8,9,0.92) 72%)",
  },
  aurel: {
    glow: "rgba(214, 179, 106, 0.1)",
    secondary: "rgba(184, 135, 58, 0.06)",
    tint: "rgba(214, 179, 106, 0.06)",
    particleColor: "rgba(214, 179, 106, 0.25)",
    bgGradient: "radial-gradient(circle at 50% 45%, rgba(50,38,20,0.55) 0%, rgba(7,8,9,0.92) 72%)",
  },
  synq: {
    glow: "rgba(30, 140, 180, 0.1)",
    secondary: "rgba(43, 170, 122, 0.05)",
    tint: "rgba(30, 140, 180, 0.06)",
    particleColor: "rgba(30, 140, 180, 0.25)",
    bgGradient: "radial-gradient(circle at 50% 45%, rgba(12,40,55,0.55) 0%, rgba(7,8,9,0.92) 72%)",
  },
  velora: {
    glow: "rgba(80, 200, 140, 0.08)",
    secondary: "rgba(200, 230, 220, 0.04)",
    tint: "rgba(80, 200, 140, 0.05)",
    particleColor: "rgba(80, 200, 140, 0.2)",
    bgGradient: "radial-gradient(circle at 50% 45%, rgba(20,50,40,0.5) 0%, rgba(7,8,9,0.92) 72%)",
  },
  orvex: {
    glow: "rgba(140, 150, 160, 0.1)",
    secondary: "rgba(100, 110, 120, 0.05)",
    tint: "rgba(140, 150, 160, 0.06)",
    particleColor: "rgba(160, 170, 180, 0.2)",
    bgGradient: "radial-gradient(circle at 50% 45%, rgba(30,32,38,0.6) 0%, rgba(7,8,9,0.92) 72%)",
  },
  nexara: {
    glow: "rgba(91, 60, 136, 0.1)",
    secondary: "rgba(214, 179, 106, 0.05)",
    tint: "rgba(91, 60, 136, 0.06)",
    particleColor: "rgba(91, 60, 136, 0.25)",
    bgGradient: "radial-gradient(circle at 50% 45%, rgba(35,20,55,0.55) 0%, rgba(7,8,9,0.92) 72%)",
  },
  lumina: {
    glow: "rgba(214, 179, 106, 0.12)",
    secondary: "rgba(245, 241, 232, 0.04)",
    tint: "rgba(214, 179, 106, 0.07)",
    particleColor: "rgba(214, 179, 106, 0.3)",
    bgGradient: "radial-gradient(circle at 50% 45%, rgba(55,42,22,0.55) 0%, rgba(7,8,9,0.92) 72%)",
  },
};

const projects = [
  { id: "nova-ai", name: "NOVA AI", type: "Cognitive AI Platform", image: "/nova_ai.png", description: "Enterprise AI analytics engine processing over 250M daily data streams with real-time vector embeddings and predictive intelligence models." },
  { id: "aurel", name: "AUREL", type: "Spatial Architecture App", image: "/aurel_arch.png", description: "Immersive 3D spatial web application for a premier real estate firm, delivering 60 FPS architectural walkthroughs and interactive layout modifications." },
  { id: "synq", name: "SYNQ", type: "Fintech Data Core", image: "/synq_fintech.png", description: "High-throughput financial intelligence dashboard integrating global transactional ledger feeds, reducing anomaly detection latency to <45ms." },
  { id: "velora", name: "VELORA", type: "Clinical Telemetry Interface", image: "/velora_health.png", description: "Clinical operating suite interface integrated with robotic-assisted surgery telemetry, handling high-fidelity data feeds with zero-jitter performance." },
  { id: "orvex", name: "ORVEX", type: "Robotic IoT Orchestrator", image: "/orvex_robotics.png", description: "Industrial IoT automation dashboard monitoring 12,000+ telemetry points across automated factory assemblies to optimize floor planning." },
  { id: "nexara", name: "NEXARA", type: "Enterprise SaaS Engine", image: "/nexara_saas.png", description: "Next-gen enterprise SaaS orchestration engine automating administrative resource routing and reducing task execution times by 40%." },
  { id: "lumina", name: "LUMINA", type: "Immersive E-Commerce Platform", image: "/lumina_ecommerce.png", description: "High-conversion digital retail experience with 3D product simulation, dynamic styling nodes, and personal AI-driven purchasing guides." },
];

const TOTAL = projects.length;
const ANGLE_STEP = 360 / TOTAL;
const RADIUS = 400;
const AUTO_INTERVAL = 5000;
const IDLE_RESTART = 4000;

/* ─── Utility: get depth tier for a card ─── */
function getDepthTier(index: number, active: number): "active" | "adjacent" | "far" {
  const diff = Math.abs(((index - active) % TOTAL + TOTAL) % TOTAL);
  const shortest = Math.min(diff, TOTAL - diff);
  if (shortest === 0) return "active";
  if (shortest === 1) return "adjacent";
  return "far";
}

/* ─── Project Card ─── */
function ProjectCard({
  project,
  index,
  activeIndex,
}: {
  project: (typeof projects)[0];
  index: number;
  activeIndex: number;
}) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const tier = getDepthTier(index, activeIndex);
  const isActive = tier === "active";
  const mood = projectMoods[project.id] || projectMoods["nova-ai"];

  const spotlightBg = useMotionTemplate`radial-gradient(800px circle at ${mouseX}px ${mouseY}px, rgba(214, 179, 106, 0.08), transparent 80%)`;

  function handleMouseMove(e: React.MouseEvent) {
    const { left, top } = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - left);
    mouseY.set(e.clientY - top);
  }

  // Per-card positioning on the cylinder
  const cardAngle = index * ANGLE_STEP;
  const cardStyle: React.CSSProperties = {
    position: "absolute",
    width: "min(80vw, 360px)",
    height: "460px",
    transformStyle: "preserve-3d",
    transform: `rotateX(${cardAngle}deg) translateZ(${RADIUS}px)`,
    backfaceVisibility: "hidden",
  };

  // Depth-dependent visual styles
  const depthStyles: Record<string, React.CSSProperties> = {
    active: { opacity: 1, filter: "brightness(1)" },
    adjacent: { opacity: 0.5, filter: "brightness(0.7)" },
    far: { opacity: 0.15, filter: "brightness(0.4)" },
  };

  return (
    <div style={cardStyle} data-cursor="project" className="group">
      <div
        style={{
          ...depthStyles[tier],
          transition: "opacity 1.2s cubic-bezier(0.22,1,0.36,1), filter 1.2s cubic-bezier(0.22,1,0.36,1)",
          width: "100%",
          height: "100%",
        }}
      >
        <div
          onMouseMove={handleMouseMove}
          className={`relative w-full h-full rounded-[1.5rem] overflow-hidden border transition-all duration-1000 flex flex-col ${
            isActive ? "border-premium-gold/25 bg-obsidian/85 backdrop-blur-md" : "border-transparent bg-obsidian/45 backdrop-blur-none"
          }`}
          style={{
            boxShadow: isActive
              ? "0 8px 40px rgba(0,0,0,0.2), inset 0 0.5px 0 rgba(255,255,255,0.06), 0 0 1px rgba(43,170,122,0.15), 1px 0 1px rgba(214,179,106,0.1), -1px 0 1px rgba(91,60,136,0.1)"
              : "0 4px 20px rgba(0,0,0,0.1)",
          }}
        >
          {/* Project image (Top Half) */}
          <div className="relative w-full h-[55%] overflow-hidden bg-obsidian/50 flex-shrink-0">
            <Image
              src={project.image}
              alt={project.name}
              fill
              sizes="(max-width: 768px) 80vw, 360px"
              className={`object-cover object-center transition-all duration-[1200ms] ${
                isActive ? "scale-100 opacity-100" : "scale-110 opacity-60"
              }`}
            />
            {/* Fog overlay */}
            <div
              className="absolute inset-0 transition-all duration-[1500ms]"
              style={{ background: isActive ? mood.tint : "transparent" }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian to-transparent opacity-80" />
          </div>

          {/* Mouse spotlight */}
          {isActive && (
            <motion.div
              className="pointer-events-none absolute inset-0 z-15 opacity-60"
              style={{ background: spotlightBg }}
            />
          )}

          {/* Content (Bottom Half) */}
          <div className="relative z-20 flex-1 p-6 flex flex-col justify-between">
            <div>
              <h3 className="text-xl md:text-2xl font-heading font-bold text-frost-white mb-2 tracking-tight transition-colors duration-500 group-hover:text-premium-gold">
                {project.name}
              </h3>
              <p className="text-frost-white/60 text-sm font-light leading-relaxed line-clamp-3">
                {project.description}
              </p>
            </div>

            {isActive && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="pt-4 border-t border-white/5 mt-4"
              >
                <Link href={`/project/${project.id}`} className="inline-flex items-center gap-2 text-emerald-accent text-sm font-medium hover:text-premium-gold transition-colors">
                  Explore Project
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform group-hover:translate-x-1 transition-transform">
                    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </Link>
              </motion.div>
            )}
          </div>

          {/* Edge reflection */}
          {isActive && (
            <motion.div
              className="absolute top-0 left-0 right-0 h-[1px] z-30"
              style={{
                background: "linear-gradient(90deg, transparent 10%, rgba(214,179,106,0.15) 30%, rgba(43,170,122,0.2) 50%, rgba(214,179,106,0.15) 70%, transparent 90%)",
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            />
          )}
        </div>
      </div>
    </div>
  );
}

/* ─── Arrow Button ─── */
function ArrowButton({ direction, onClick }: { direction: "up" | "down"; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="w-10 h-10 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-md flex items-center justify-center text-frost-white/50 hover:text-frost-white/90 hover:border-premium-gold/30 hover:scale-110 active:scale-95 transition-all duration-300"
      aria-label={`Go to ${direction === "up" ? "previous" : "next"} project`}
    >
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className={direction === "down" ? "rotate-180" : ""}>
        <path d="M7 12V2M7 2L2.5 6.5M7 2L11.5 6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

/* ─── Main Projects Component ─── */
export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const wheelRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const autoTweenRef = useRef<gsap.core.Tween | null>(null);
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wheelRotationRef = useRef({ value: 0 });
  const activeRef = useRef(0);

  const currentMood = projectMoods[projects[activeIndex]?.id] || projectMoods["nova-ai"];

  /* ── Sync ref with state ── */
  useEffect(() => { activeRef.current = activeIndex; }, [activeIndex]);

  /* ── Apply wheel rotation via GSAP ── */
  const applyRotation = useCallback((targetAngle: number, duration = 1.0) => {
    if (!wheelRef.current) return;
    setIsTransitioning(true);
    gsap.to(wheelRotationRef.current, {
      value: targetAngle,
      duration,
      ease: "expo.out",
      onUpdate: () => {
        if (wheelRef.current) {
          wheelRef.current.style.transform = `rotateX(${wheelRotationRef.current.value}deg)`;
        }
      },
      onComplete: () => setIsTransitioning(false),
    });
  }, []);

  /* ── Navigate to specific index ── */
  const goTo = useCallback((index: number, duration = 1.0) => {
    const wrappedIndex = ((index % TOTAL) + TOTAL) % TOTAL;
    const currentAngle = wheelRotationRef.current.value;
    const currentNormalized = ((currentAngle % 360) + 360) % 360;
    const targetAngle = -wrappedIndex * ANGLE_STEP;
    // Find the shortest rotation path
    const targetNorm = ((targetAngle % 360) + 360) % 360;
    let diff = targetNorm - currentNormalized;
    if (diff > 180) diff -= 360;
    if (diff < -180) diff += 360;
    const finalAngle = currentAngle + diff;

    setActiveIndex(wrappedIndex);
    applyRotation(finalAngle, duration);
  }, [applyRotation]);

  /* ── Next / Previous ── */
  const goNext = useCallback(() => {
    goTo(activeRef.current + 1, 1.0);
  }, [goTo]);

  const goPrev = useCallback(() => {
    goTo(activeRef.current - 1, 1.0);
  }, [goTo]);

  /* ── Auto-rotation ── */
  const startAutoRotation = useCallback(() => {
    if (autoTweenRef.current) autoTweenRef.current.kill();
    const tick = () => {
      goNext();
      autoTweenRef.current = gsap.delayedCall(AUTO_INTERVAL / 1000, tick);
    };
    autoTweenRef.current = gsap.delayedCall(AUTO_INTERVAL / 1000, tick);
  }, [goNext]);

  const stopAutoRotation = useCallback(() => {
    if (autoTweenRef.current) {
      autoTweenRef.current.kill();
      autoTweenRef.current = null;
    }
  }, []);

  const scheduleAutoRestart = useCallback(() => {
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    idleTimerRef.current = setTimeout(() => {
      startAutoRotation();
    }, IDLE_RESTART);
  }, [startAutoRotation]);

  /* ── Start auto-rotation on mount ── */
  useEffect(() => {
    startAutoRotation();
    return () => {
      stopAutoRotation();
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    };
  }, [startAutoRotation, stopAutoRotation]);

  /* ── Arrow key navigation ── */
  const handleArrowClick = useCallback((dir: "up" | "down") => {
    stopAutoRotation();
    if (dir === "up") goPrev();
    else goNext();
    scheduleAutoRestart();
  }, [goNext, goPrev, stopAutoRotation, scheduleAutoRestart]);

  /* ── Indicator dot click ── */
  const handleDotClick = useCallback((index: number) => {
    stopAutoRotation();
    goTo(index, 1.2);
    scheduleAutoRestart();
  }, [goTo, stopAutoRotation, scheduleAutoRestart]);

  return (
    <section
      ref={sectionRef}
      id="work"
      data-section="work"
      className="relative w-full h-screen min-h-screen overflow-hidden transition-all duration-[1500ms]"
      style={{ background: currentMood.bgGradient }}
    >
      <div className="absolute left-[6vw] top-[12vh] z-20">
        <h2 className="text-3xl md:text-4xl font-heading font-black text-frost-white">
          Selected Projects
        </h2>
      </div>
      {/* Background layers */}
      <div className="absolute inset-0 z-0">
        <AmbientBackground variant="dense" glowColor={currentMood.glow} secondaryColor={currentMood.secondary} />
      </div>
      <div
        className="absolute inset-0 z-[1] pointer-events-none transition-all duration-[1500ms]"
        style={{ background: `radial-gradient(circle at 50% 50%, ${currentMood.glow}, transparent 70%)` }}
      />
      <div className="absolute inset-0 z-[2] pointer-events-none bg-gradient-to-b from-obsidian/30 via-transparent to-obsidian/45" />



      {/* ─── 3D VIEWPORT ─── */}
      <div
        className="absolute inset-0 z-10 flex items-center justify-center"
        style={{ perspective: "1400px" }}
      >
        <div
          ref={wheelRef}
          style={{
            transformStyle: "preserve-3d",
            transform: `rotateX(0deg)`,
            width: "min(80vw, 360px)",
            height: "460px",
            position: "relative",
          }}
        >
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              activeIndex={activeIndex}
            />
          ))}
        </div>
      </div>

      {/* ─── RIGHT SIDE NAVIGATION ─── */}
      <div
        className="absolute z-[60] flex flex-col items-center gap-5 top-1/2 -translate-y-1/2"
        style={{ right: "clamp(1.5rem, 4vw, 3.5rem)" }}
      >
        {/* Up arrow */}
        <ArrowButton direction="up" onClick={() => handleArrowClick("up")} />

          {/* Gooey indicator track */}
          <div className="relative rounded-[1.15rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] px-1.5 py-2 shadow-[0_12px_28px_rgba(0,0,0,0.22)] backdrop-blur-xl">
            {/* SVG Gooey filter */}
            <svg xmlns="http://www.w3.org/2000/svg" className="hidden" aria-hidden="true">
              <defs>
                <filter id="goo-indicator">
                  <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
                  <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" result="goo" />
                  <feBlend in="SourceGraphic" in2="goo" />
                </filter>
              </defs>
            </svg>

            <div
              className="relative flex flex-col gap-1.5 p-0.5"
              style={{ filter: isTransitioning ? "url(#goo-indicator)" : "none" }}
            >
              {/* Active indicator blob */}
              <motion.div
                className="absolute left-1/2 w-2.5 -translate-x-1/2 rounded-full z-10"
                style={{
                  top: 0,
                  height: 20,
                  background: "radial-gradient(circle at 35% 28%, rgba(255,255,255,0.35), rgba(43,170,122,1) 45%, rgba(43,170,122,1) 100%)",
                  boxShadow: "0 0 12px rgba(43,170,122,0.9), 0 0 28px rgba(43,170,122,0.55), 0 0 48px rgba(43,170,122,0.24)",
                }}
                animate={{
                  y: activeIndex * 26,
                  scaleY: isTransitioning ? [1, 1.3, 1] : [1, 1.04, 1],
                  scaleX: isTransitioning ? [1, 0.85, 1] : [1, 0.97, 1],
                }}
                transition={{
                  y: { type: "spring", stiffness: 300, damping: 25, mass: 0.5 },
                  scaleY: { duration: isTransitioning ? 0.3 : 2.2, ease: "easeInOut", repeat: Infinity, repeatType: "mirror" },
                  scaleX: { duration: isTransitioning ? 0.3 : 2.2, ease: "easeInOut", repeat: Infinity, repeatType: "mirror" },
                }}
              />

              {/* Ambient glow behind indicator */}
              <motion.div
                aria-hidden
                className="absolute left-1/2 w-5 -translate-x-1/2 rounded-full bg-emerald-accent/20 blur-lg z-0"
                style={{ top: 0, height: 24 }}
                animate={{
                  y: activeIndex * 26,
                  opacity: [0.12, 0.3, 0.12],
                }}
                transition={{
                  y: { type: "spring", stiffness: 300, damping: 25 },
                  opacity: { duration: 1.8, ease: "easeInOut", repeat: Infinity, repeatType: "mirror" },
                }}
              />

              {/* Dot buttons */}
              {projects.map((_, i) => (
                i === activeIndex ? (
                  <div key={i} className="h-5 w-2.5 rounded-full opacity-0 pointer-events-none" aria-hidden />
                ) : (
                  <button
                    key={i}
                    onClick={() => handleDotClick(i)}
                    aria-label={`Go to project ${i + 1}`}
                    className="h-5 w-2.5 rounded-full bg-white/14 ring-1 ring-inset ring-white/10 shadow-[0_0_8px_rgba(214,179,106,0.06)] relative z-20 hover:scale-110 hover:-translate-x-0.5 active:scale-90 transition-all duration-300"
                  />
                )
              ))}
            </div>
          </div>

        {/* Down arrow */}
        <ArrowButton direction="down" onClick={() => handleArrowClick("down")} />
      </div>
    </section>
  );
}
