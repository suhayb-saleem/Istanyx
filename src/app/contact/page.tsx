import type { Metadata } from "next";
import { ContactForm } from "@/components/ui/ContactForm";
import { AmbientBackground } from "@/components/ui/AmbientBackground";

export const metadata: Metadata = {
  title: "Contact Us | Initiate System Design Consultation",
  description: "Connect with the Istanyx intelligence network. Contact our engineering team to start blueprinting your enterprise cognitive systems and interactive platforms.",
};

export default function ContactPage() {
  return (
    <main className="relative min-h-screen bg-obsidian pt-28 pb-20 overflow-hidden">
      <AmbientBackground variant="dense" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center">
          <p className="text-premium-gold text-xs font-medium tracking-[0.26em] uppercase mb-5">Open Channel</p>
          <h1 className="text-4xl md:text-6xl font-heading font-black text-frost-white mb-5">Initialize Contact</h1>
          <p className="text-frost-white/60 max-w-2xl mx-auto text-base md:text-lg">
            Connect with our intelligence network to start building the future of your enterprise.
          </p>
        </div>

        <ContactForm />
      </div>
    </main>
  );
}
