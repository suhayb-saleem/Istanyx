import { Hero } from "@/components/ui/Hero";
import { Trust } from "@/components/ui/Trust";
import { Services } from "@/components/ui/Services";
import { Projects } from "@/components/ui/Projects";
import { CTA } from "@/components/ui/CTAFooter";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-obsidian selection:bg-emerald-accent selection:text-frost-white overflow-x-hidden">
      <Hero />
      <Trust />
      <Services />
      <Projects />
      <CTA />
    </main>
  );
}
