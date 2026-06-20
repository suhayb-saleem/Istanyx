"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export function ContactForm() {
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const inputClasses = "w-full bg-transparent border-b-2 border-frost-white/20 pb-3 pt-2 text-frost-white text-base md:text-lg font-light tracking-wide focus:outline-none focus:border-premium-gold transition-colors duration-300 placeholder:text-frost-white/40";

  return (
    <div className="relative w-full max-w-2xl mx-auto mt-12 glass-panel p-8 md:p-12 rounded-[1.75rem] overflow-hidden">
      {/* Background terminal grid glow — stronger */}
      <div className="absolute inset-0 opacity-[0.06] pointer-events-none"
           style={{ backgroundImage: 'linear-gradient(rgba(43, 170, 122, 0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(43, 170, 122, 0.4) 1px, transparent 1px)', backgroundSize: '40px 40px' }}
      ></div>

      <div className="relative z-10">
        <form className="flex flex-col gap-8" onSubmit={(e) => e.preventDefault()}>
          <div className="relative group">
            <label className="block text-premium-gold text-[11px] tracking-[0.18em] uppercase mb-3 font-medium">Your Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              className={inputClasses}
              onFocus={() => setFocusedField('name')}
              onBlur={() => setFocusedField(null)}
            />
            {focusedField === 'name' && (
              <motion.div layoutId="formGlow" className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-emerald-accent to-premium-gold shadow-[0_0_20px_rgba(214,179,106,0.6)]" />
            )}
          </div>

          <div className="relative group">
            <label className="block text-premium-gold text-[11px] tracking-[0.18em] uppercase mb-3 font-medium">Email Address</label>
            <input
              type="email"
              placeholder="your@email.com"
              className={inputClasses}
              onFocus={() => setFocusedField('email')}
              onBlur={() => setFocusedField(null)}
            />
            {focusedField === 'email' && (
              <motion.div layoutId="formGlow" className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-emerald-accent to-premium-gold shadow-[0_0_20px_rgba(214,179,106,0.6)]" />
            )}
          </div>

          <div className="relative group">
            <label className="block text-premium-gold text-[11px] tracking-[0.18em] uppercase mb-3 font-medium">Your Message</label>
            <textarea
              placeholder="Tell us about your project..."
              rows={5}
              className={`${inputClasses} resize-none`}
              onFocus={() => setFocusedField('message')}
              onBlur={() => setFocusedField(null)}
            ></textarea>
            {focusedField === 'message' && (
              <motion.div layoutId="formGlow" className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-emerald-accent to-premium-gold shadow-[0_0_20px_rgba(214,179,106,0.6)]" />
            )}
          </div>

          <motion.button 
            whileTap={{ scale: 0.98 }}
            className="interactive group relative w-full py-4 mt-2 rounded-full bg-gradient-to-r from-emerald-accent to-emerald-accent/80 text-frost-white font-heading font-bold text-base tracking-[0.15em] uppercase overflow-hidden transition-all duration-500 hover:shadow-[0_0_40px_rgba(43,170,122,0.5)] hover:border-premium-gold/50 border border-transparent min-h-[44px]"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-premium-gold/30 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out pointer-events-none"></div>
            <span className="relative z-10 flex items-center justify-center gap-3">
              Send Message
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform group-hover:translate-x-2 transition-transform duration-300">
                <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          </motion.button>
        </form>
      </div>
    </div>
  );
}
