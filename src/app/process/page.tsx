import type { Metadata } from "next";
import { Process } from "@/components/ui/AboutProcess";
import { CTA } from "@/components/ui/CTAFooter";
import { AmbientBackground } from "@/components/ui/AmbientBackground";

export const metadata: Metadata = {
  title: "Our Process | Systems-Flow & Engineering Methodology",
  description: "Explore the Istanyx development lifecycle, including strategic architecture blueprinting, cognitive intelligence integration, and high-fidelity product engineering.",
};

export default function ProcessPage() {
  return (
    <main className="relative min-h-screen bg-obsidian pt-28 pb-20">
      <AmbientBackground variant="dense" />
      <div className="container mx-auto px-6 md:px-12 mb-8 text-center relative z-10">
        <p className="text-premium-gold text-xs font-medium tracking-[0.26em] uppercase mb-5">Methodology</p>
        <h1 className="text-4xl md:text-6xl font-heading font-black text-frost-white mb-5">Our Process</h1>
        <p className="text-frost-white/60 max-w-2xl mx-auto text-base md:text-lg">
          A futuristic systems-flow to take ideas from concept to deployment.
        </p>
      </div>
      <Process />
      <CTA />
    </main>
  );
}
