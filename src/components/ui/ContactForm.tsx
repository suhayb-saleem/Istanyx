"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { CheckCircle } from "lucide-react";

export function ContactForm() {
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setIsSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to transmit message.");
      }

      setIsSubmitted(true);
    } catch (err: any) {
      console.error("Submission error:", err);
      setError(err?.message || "An unexpected error occurred during uplink transmission.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClasses = "w-full bg-transparent border-b-2 border-frost-white/20 pb-3 pt-2 text-frost-white text-base md:text-lg font-light tracking-wide focus:outline-none focus:border-premium-gold transition-colors duration-300 placeholder:text-frost-white/40";

  return (
    <div className="relative w-full glass-panel p-8 md:p-12 rounded-[1.75rem] overflow-hidden">
      {/* Background terminal grid glow — stronger */}
      <div className="absolute inset-0 opacity-[0.06] pointer-events-none"
           style={{ backgroundImage: 'linear-gradient(rgba(43, 170, 122, 0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(43, 170, 122, 0.4) 1px, transparent 1px)', backgroundSize: '40px 40px' }}
      ></div>

      <div className="relative z-10">
        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            <motion.form 
              key="form"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col gap-8" 
              onSubmit={handleSubmit}
            >
              <div className="relative group">
                <label className="block text-premium-gold text-[11px] tracking-[0.18em] uppercase mb-3 font-medium">Your Name</label>
                <input
                  type="text"
                  required
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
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
                  required
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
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
                  required
                  placeholder="Tell us about your project..."
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className={`${inputClasses} resize-none`}
                  onFocus={() => setFocusedField('message')}
                  onBlur={() => setFocusedField(null)}
                ></textarea>
                {focusedField === 'message' && (
                  <motion.div layoutId="formGlow" className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-emerald-accent to-premium-gold shadow-[0_0_20px_rgba(214,179,106,0.6)]" />
                )}
              </div>
              {error && (
                <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-sm font-mono text-center">
                  {error}
                </div>
              )}

              <motion.button 
                type="submit"
                disabled={isSubmitting}
                whileTap={{ scale: 0.98 }}
                className="interactive group relative w-full py-4 mt-2 rounded-full bg-gradient-to-r from-emerald-accent to-emerald-accent/80 text-frost-white font-heading font-bold text-base tracking-[0.15em] uppercase overflow-hidden transition-all duration-500 hover:shadow-[0_0_40px_rgba(43,170,122,0.5)] hover:border-premium-gold/50 border border-transparent disabled:opacity-50 disabled:cursor-not-allowed min-h-[44px]"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-premium-gold/30 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out pointer-events-none"></div>
                <span className="relative z-10 flex items-center justify-center gap-3">
                  {isSubmitting ? "Initiating Uplink..." : "Send Message"}
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform group-hover:translate-x-2 transition-transform duration-300">
                    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </motion.button>
            </motion.form>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, type: "spring" }}
              className="text-center py-8 flex flex-col items-center justify-center gap-6"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-emerald-accent/20 blur-xl rounded-full scale-150"></div>
                <CheckCircle className="w-16 h-16 text-emerald-accent relative z-10 animate-pulse" />
              </div>
              <div>
                <h3 className="text-frost-white font-heading font-bold text-2xl mb-3">Transmission Sent</h3>
                <p className="text-frost-white/60 max-w-md mx-auto text-base">
                  Uplink established. Your message has been sent directly to the engineering team. We will review your transmission and establish a response link soon.
                </p>
              </div>
              <button
                onClick={() => {
                  setName("");
                  setEmail("");
                  setMessage("");
                  setError(null);
                  setIsSubmitted(false);
                }}
                className="text-premium-gold/80 hover:text-premium-gold transition-colors text-sm font-medium tracking-wider uppercase mt-4"
              >
                Send Another Transmission
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
