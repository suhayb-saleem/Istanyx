"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatedLogo } from "./AnimatedLogo";
import { MagneticButton } from "./MagneticButton";
import { Menu, X } from "lucide-react";

const navItems = [
  { name: "Home", path: "/" },
  { name: "Work", path: "/work" },
  { name: "Services", path: "/services" },
  { name: "About", path: "/about" },
  { name: "Process", path: "/process" },
];

export function Navbar() {
  const pathname = usePathname();
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  /* ── Logo interactive glow tracking ── */
  const logoAreaRef = useRef<HTMLAnchorElement>(null);
  const [logoGlow, setLogoGlow] = useState({ x: 50, y: 50, active: false });

  const handleLogoMove = useCallback((e: React.MouseEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setLogoGlow({ x, y, active: true });
  }, []);

  const handleLogoLeave = useCallback(() => {
    setLogoGlow((prev) => ({ ...prev, active: false }));
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 12;
      setIsScrolled((prev) => {
        if (prev !== scrolled) return scrolled;
        return prev;
      });
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* ── Close mobile menu on route change ── */
  const prevPathRef = useRef(pathname);
  useEffect(() => {
    if (prevPathRef.current !== pathname) {
      prevPathRef.current = pathname;
      // Defer to avoid synchronous setState in effect body
      queueMicrotask(() => setMenuOpen(false));
    }
  }, [pathname]);

  return (
    <>
      <div className="fixed top-5 left-0 right-0 z-50 flex justify-center px-6 pointer-events-none">
        <motion.nav
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
          className="pointer-events-auto"
        >
          <div
            className={`
              relative flex items-center gap-2 rounded-2xl backdrop-blur-lg
              transition-all duration-700 ease-out overflow-hidden
              ${isScrolled
                ? "px-2.5 py-1.5 bg-obsidian/60 border border-white/[0.08] shadow-[0_8px_40px_rgba(0,0,0,0.4),0_0_1px_rgba(43,170,122,0.12),inset_0_0.5px_0_rgba(255,255,255,0.06)]"
                : "px-3 py-2 bg-obsidian/40 border border-white/[0.06] shadow-[0_12px_48px_rgba(0,0,0,0.3),0_0_1px_rgba(43,170,122,0.08),inset_0_0.5px_0_rgba(255,255,255,0.05)]"
              }
            `}
          >
            {/* ── Ambient top edge reflection ── */}
            <div
              className="absolute top-0 left-[10%] right-[10%] h-[1px] pointer-events-none"
              style={{
                background: "linear-gradient(90deg, transparent, rgba(214,179,106,0.12) 30%, rgba(43,170,122,0.15) 50%, rgba(214,179,106,0.12) 70%, transparent)",
              }}
            />

            {/* ── LOGO AREA with interactive glow ── */}
            <MagneticButton magneticStrength={3}>
              <Link
                ref={logoAreaRef}
                href="/"
                className="interactive relative flex items-center gap-2.5 px-4 py-2 group rounded-xl overflow-hidden"
                onMouseMove={handleLogoMove}
                onMouseLeave={handleLogoLeave}
              >
                {/* Reactive glow field behind logo */}
                <div
                  className="absolute inset-0 transition-opacity duration-500 pointer-events-none"
                  style={{
                    opacity: logoGlow.active ? 1 : 0,
                    background: `radial-gradient(120px circle at ${logoGlow.x}% ${logoGlow.y}%, rgba(43,170,122,0.18), rgba(214,179,106,0.08) 40%, transparent 70%)`,
                  }}
                />
                {/* Idle ambient glow */}
                <div
                  className="absolute inset-0 pointer-events-none transition-opacity duration-700"
                  style={{
                    opacity: logoGlow.active ? 0 : 0.4,
                    background: "radial-gradient(ellipse 80% 80% at 50% 50%, rgba(43,170,122,0.06), transparent 70%)",
                  }}
                />

                <AnimatedLogo className="w-[22px] h-[22px] group-hover:scale-110 transition-transform duration-500 relative z-10" />
                <span className="relative z-10 font-heading font-bold text-[15px] tracking-[0.28em] text-frost-white/90 group-hover:text-premium-gold transition-colors duration-400">
                  ISTANYX
                </span>
              </Link>
            </MagneticButton>

            {/* ── Subtle divider ── */}
            <div className="hidden md:block w-[1px] h-5 bg-gradient-to-b from-transparent via-white/10 to-transparent mx-1" />

            {/* ── NAV LINKS (desktop) ── */}
            <div className="hidden md:flex items-center gap-0.5 relative px-1">
              {navItems.map((item) => {
                const isActive = item.path === pathname;
                const isHovered = item.path === hoveredPath;

                return (
                  <MagneticButton key={item.path} magneticStrength={4} className="z-10">
                    <Link
                      href={item.path}
                      onMouseEnter={() => setHoveredPath(item.path)}
                      onMouseLeave={() => setHoveredPath(null)}
                      className="interactive block relative px-4 py-2 text-[11px] font-medium tracking-[0.22em] uppercase text-frost-white/50 hover:text-frost-white/95 transition-colors duration-300"
                    >
                      {item.name}

                      {isActive && !hoveredPath && (
                        <motion.div
                          layoutId="navPill"
                          className="absolute inset-0 rounded-xl -z-10"
                          style={{
                            background: "linear-gradient(135deg, rgba(15,61,52,0.3), rgba(43,170,122,0.1))",
                            border: "1px solid rgba(43,170,122,0.2)",
                            boxShadow: "0 0 16px rgba(43,170,122,0.12), inset 0 0.5px 0 rgba(255,255,255,0.04)",
                          }}
                          transition={{ type: "spring", stiffness: 350, damping: 30 }}
                        />
                      )}

                      {isHovered && (
                        <motion.div
                          layoutId="navPill"
                          className="absolute inset-0 rounded-xl -z-10"
                          style={{
                            background: "linear-gradient(135deg, rgba(214,179,106,0.1), rgba(255,255,255,0.03))",
                            border: "1px solid rgba(214,179,106,0.18)",
                            boxShadow: "0 0 14px rgba(214,179,106,0.08), inset 0 0.5px 0 rgba(255,255,255,0.03)",
                          }}
                          transition={{ type: "spring", stiffness: 350, damping: 30 }}
                        />
                      )}
                    </Link>
                  </MagneticButton>
                );
              })}
            </div>

            {/* ── CTA BUTTON (desktop) ── */}
            <div className="hidden md:flex items-center pl-1 pr-1">
              <MagneticButton magneticStrength={5}>
                <Link href="/contact" className="block">
                  <button className="interactive relative overflow-hidden px-5 py-2 rounded-xl border border-emerald-accent/35 bg-gradient-to-br from-emerald-accent/90 to-[rgba(43,170,122,0.6)] text-frost-white text-[11px] font-semibold tracking-[0.22em] uppercase transition-all duration-500 group hover:shadow-[0_0_30px_rgba(43,170,122,0.5)] hover:border-premium-gold/40">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-premium-gold/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out pointer-events-none"></div>
                    <span className="relative z-10">Contact</span>
                  </button>
                </Link>
              </MagneticButton>
            </div>

            {/* ── MOBILE HAMBURGER ── */}
            <button
              className="md:hidden flex items-center justify-center w-11 h-11 text-frost-white/70 hover:text-frost-white transition-colors duration-300"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </motion.nav>
      </div>

      {/* ── MOBILE MENU OVERLAY ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[9998] flex flex-col bg-obsidian/98 backdrop-blur-xl pt-24 px-8"
          >
            {/* Close button at top-right */}
            <button
              className="absolute top-6 right-6 w-11 h-11 flex items-center justify-center text-frost-white/70 hover:text-frost-white transition-colors"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
            >
              <X size={24} />
            </button>

            {/* Nav links */}
            <nav className="flex flex-col gap-1">
              {navItems.map((item, index) => {
                const isActive = item.path === pathname;
                return (
                  <motion.div
                    key={item.path}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.06, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      href={item.path}
                      className={`block py-5 text-xl font-heading font-bold tracking-[0.18em] uppercase border-b border-white/10 transition-colors duration-300 min-h-[44px] ${
                        isActive ? "text-premium-gold" : "text-frost-white/70 hover:text-frost-white"
                      }`}
                      onClick={() => setMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10"
            >
              <Link
                href="/contact"
                className="block w-full text-center py-4 rounded-full bg-gradient-to-r from-emerald-accent/90 to-emerald-accent/60 border border-emerald-accent/35 text-frost-white font-heading font-bold text-sm tracking-[0.22em] uppercase shadow-[0_0_30px_rgba(43,170,122,0.3)] min-h-[44px]"
                onClick={() => setMenuOpen(false)}
              >
                Contact
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
