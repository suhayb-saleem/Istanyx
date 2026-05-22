import type { Metadata } from "next";
import { Services } from "@/components/ui/Services";
import { CTA } from "@/components/ui/CTAFooter";
import { AmbientBackground } from "@/components/ui/AmbientBackground";

export const metadata: Metadata = {
  title: "Services | High-Performance Enterprise Architecture & AI Solutions",
  description: "Explore our capabilities in Cognitive AI, Immersive Digital Ecosystems, High-Fidelity Design, Advanced Automation, and Digital Transformation Architecture.",
};

export default function ServicesPage() {
  return (
    <main className="relative min-h-screen bg-obsidian pt-28">
      <AmbientBackground variant="default" />
      <div className="container mx-auto px-6 md:px-12 mb-8 text-center relative z-10">
        <p className="text-premium-gold text-xs font-medium tracking-[0.26em] uppercase mb-5">Capabilities</p>
        <h1 className="text-4xl md:text-6xl font-heading font-black text-frost-white mb-5">Our Services</h1>
        <p className="text-frost-white/60 max-w-2xl mx-auto text-base md:text-lg">
          Comprehensive digital architecture and intelligence solutions.
        </p>
      </div>
      <Services />
      <CTA />
    </main>
  );
}
