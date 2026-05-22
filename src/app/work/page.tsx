import type { Metadata } from "next";
import { Projects } from "@/components/ui/Projects";
import { CTA } from "@/components/ui/CTAFooter";
import { AmbientBackground } from "@/components/ui/AmbientBackground";

export const metadata: Metadata = {
  title: "Our Work | High-Fidelity Portfolios and Case Studies",
  description: "Browse the Istanyx portfolio of high-fidelity digital solutions, interactive web architectures, and advanced AI platforms engineered for industry-leading enterprises.",
};

export default function WorkPage() {
  return (
    <main className="relative min-h-screen bg-obsidian pt-28 pb-20">
      <AmbientBackground variant="default" />
      <div className="container mx-auto px-6 md:px-12 mb-16 text-center relative z-10">
        <p className="text-premium-gold text-xs font-medium tracking-[0.26em] uppercase mb-5">Portfolio</p>
        <h1 className="text-4xl md:text-6xl font-heading font-black text-frost-white mb-5">Our Work</h1>
        <p className="text-frost-white/60 max-w-2xl mx-auto text-base md:text-lg">
          Explore our portfolio of premium, intelligent digital experiences crafted for industry leaders.
        </p>
      </div>
      <Projects />
      <CTA />
    </main>
  );
}
