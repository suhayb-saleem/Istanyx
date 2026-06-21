"use client";

import { useState, useEffect } from "react";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { RevealText } from "./RevealText";
import { MagneticButton } from "./MagneticButton";

export function CTA() {
  return (
    <section id="cta" data-section="cta" className="py-28 bg-obsidian relative overflow-hidden flex flex-col items-center justify-center text-center border-t border-premium-gold/5 depth-haze">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-emerald-accent/20 via-obsidian to-obsidian pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-10 relative z-10">
        <RevealText
          as="h2"
          delay={0}
          duration={0.9}
          staggerDelay={0.07}
          className="text-3xl sm:text-5xl md:text-7xl lg:text-[8rem] font-heading font-black tracking-tight text-frost-white mb-10"
        >
          Scale your digital infrastructure.
        </RevealText>

        <MagneticButton magneticStrength={8} className="inline-block mt-4">
          <Link href="/contact" className="inline-block">
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="interactive group relative px-10 py-5 rounded-full bg-premium-gold text-obsidian font-heading font-bold text-lg tracking-[0.18em] uppercase overflow-hidden shadow-[0_0_40px_rgba(214,179,106,0.3)] hover:shadow-[0_0_60px_rgba(214,179,106,0.6)] hover:border-premium-gold transition-all duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out pointer-events-none"></div>
              <span className="relative z-10 flex items-center gap-4">
                Initiate Sequence
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform group-hover:translate-x-2 transition-transform duration-300">
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
            </motion.button>
          </Link>
        </MagneticButton>
      </div>
    </section>
  );
}

export function Footer() {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || pathname?.startsWith("/admin")) return null;

  return (
    <footer className="bg-obsidian relative overflow-hidden pt-20 pb-8 border-t border-premium-gold/10">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-24">
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-heading font-bold text-2xl tracking-widest text-frost-white mb-6">ISTANYX</h3>
            <p className="text-frost-white/60 font-light max-w-sm">
              An elite digital engineering agency delivering Next.js-powered applications, hyper-scalable cloud infrastructure, and cognitive AI architectures that generate measurable ROI for global enterprises.
            </p>
          </div>
          <div>
            <h4 className="text-emerald-accent text-sm font-medium tracking-[0.2em] uppercase mb-6">Navigation</h4>
            <ul className="space-y-4">
              {[
                { name: "Home", path: "/" },
                { name: "Services", path: "/services" },
                { name: "Work", path: "/work" },
                { name: "Process", path: "/process" },
                { name: "Company", path: "/about" }
              ].map(item => (
                <li key={item.name}><Link href={item.path} className="interactive text-frost-white/70 hover:text-premium-gold transition-colors duration-300 text-sm tracking-wider uppercase">{item.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-emerald-accent text-sm font-medium tracking-[0.2em] uppercase mb-6">Connect</h4>
            <ul className="space-y-4">
              {["Twitter", "LinkedIn", "Instagram", "GitHub"].map(item => (
                <li key={item}><a href="#" className="interactive text-frost-white/70 hover:text-premium-gold transition-colors duration-300 text-sm tracking-wider uppercase">{item}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-frost-white/10">
          <p className="text-frost-white/40 text-xs tracking-widest uppercase mb-4 md:mb-0">&copy; {new Date().getFullYear()} Istanyx. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="interactive text-frost-white/40 hover:text-frost-white text-xs tracking-widest uppercase transition-colors">Privacy Policy</a>
            <a href="#" className="interactive text-frost-white/40 hover:text-frost-white text-xs tracking-widest uppercase transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
