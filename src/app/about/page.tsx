import { About as AboutSection } from "@/components/ui/AboutProcess";
import { Metrics, Testimonials } from "@/components/ui/MetricsTestimonials";
import { CTA } from "@/components/ui/CTAFooter";
import { AmbientBackground } from "@/components/ui/AmbientBackground";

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
