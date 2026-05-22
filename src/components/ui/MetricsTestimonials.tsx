"use client";

import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect } from "react";

function Counter({ from, to, duration = 2, suffix = "" }: { from: number; to: number; duration?: number; suffix?: string }) {
  const count = useMotionValue(from);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    const controls = animate(count, to, { duration: duration, ease: "easeOut" });
    return controls.stop;
  }, [count, to, duration]);

  return (
    <div className="flex items-baseline">
      <motion.span>{rounded}</motion.span>
      <span>{suffix}</span>
    </div>
  );
}

export function Metrics() {
  return (
    <article className="py-20 border-y border-premium-gold/10 relative bg-obsidian">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-panel p-10 rounded-3xl"
          >
            <div className="text-5xl md:text-6xl font-heading font-black text-transparent bg-clip-text bg-gradient-to-br from-emerald-accent to-premium-gold mb-3">
              <Counter from={0} to={45} suffix="M+" />
            </div>
            <p className="text-frost-white/60 tracking-widest uppercase text-sm font-medium">API Requests Orchestrated</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass-panel p-10 rounded-3xl"
          >
            <div className="text-5xl md:text-6xl font-heading font-black text-transparent bg-clip-text bg-gradient-to-br from-emerald-accent to-premium-gold mb-3">
              <Counter from={0} to={99} suffix=".98%" />
            </div>
            <p className="text-frost-white/60 tracking-widest uppercase text-sm font-medium">Core Infrastructure Uptime</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="glass-panel p-10 rounded-3xl"
          >
            <div className="text-5xl md:text-6xl font-heading font-black text-transparent bg-clip-text bg-gradient-to-br from-emerald-accent to-premium-gold mb-3">
              <Counter from={0} to={2} suffix="B+" />
            </div>
            <p className="text-frost-white/60 tracking-widest uppercase text-sm font-medium">Revenue Generated for Clients ($)</p>
          </motion.div>
        </div>
      </div>
    </article>
  );
}

const testimonials = [
  {
    quote: "Istanyx completely re-engineered our operational pipeline. Their cognitive integration layer automated key compliance auditing workflows, reducing our audit cycle time by 60% while maintaining absolute security posture.",
    author: "Sarah Jenkins",
    role: "Chief Technology Officer, Aether Labs"
  }
];

export function Testimonials() {
  return (
    <aside aria-label="Testimonials" className="py-24 bg-obsidian relative overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-midnight-emerald/30 via-obsidian to-obsidian"></div>
      
      <div className="container mx-auto px-6 md:px-12 relative z-10 max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-panel p-10 md:p-16 rounded-[2.5rem] relative"
        >
          <div className="text-5xl text-premium-gold/30 font-heading absolute top-8 left-8">&ldquo;</div>
          <p className="text-xl md:text-3xl font-light leading-relaxed text-frost-white mb-8 relative z-10 italic">
            {testimonials[0].quote}
          </p>
          <div className="relative z-10">
            <h4 className="text-xl font-heading font-bold text-premium-gold mb-1">{testimonials[0].author}</h4>
            <p className="text-sm uppercase tracking-widest text-frost-white/50">{testimonials[0].role}</p>
          </div>
        </motion.div>
      </div>
    </aside>
  );
}
