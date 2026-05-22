import type { Metadata } from "next";
import { About as AboutSection } from "@/components/ui/AboutProcess";
import { Metrics, Testimonials } from "@/components/ui/MetricsTestimonials";
import { CTA } from "@/components/ui/CTAFooter";
import { AmbientBackground } from "@/components/ui/AmbientBackground";

export const metadata: Metadata = {
  title: "About Us | Cognitive Systems & AI Engineering Studio",
  description: "Learn about Istanyx, our digital philosophy, cognitive systems design approach, and the engineering principles guiding our enterprise intelligence solutions.",
};

export default function AboutPage() {
  return (
    <main className="relative min-h-screen bg-obsidian pt-20">
      <AmbientBackground variant="dense" />
      <AboutSection />
      <Metrics />
      <Testimonials />
      <CTA />
    </main>
  );
}
