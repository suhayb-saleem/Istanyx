import type { Metadata } from "next";
import { ContactForm } from "@/components/ui/ContactForm";
import { AmbientBackground } from "@/components/ui/AmbientBackground";
import { Mail, Clock, ShieldCheck, Terminal, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us | Initiate System Design Consultation",
  description: "Connect with the Istanyx intelligence network. Contact our engineering team to start blueprinting your enterprise cognitive systems and interactive platforms.",
};

export default function ContactPage() {
  return (
    <main className="relative min-h-screen bg-obsidian pt-28 pb-20 overflow-hidden">
      <AmbientBackground variant="dense" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-12">
          <p className="text-premium-gold text-xs font-medium tracking-[0.26em] uppercase mb-5">Open Channel</p>
          <h1 className="text-4xl md:text-6xl font-heading font-black text-frost-white mb-5">Initialize Contact</h1>
          <p className="text-frost-white/60 max-w-2xl mx-auto text-base md:text-lg">
            Connect with our intelligence network to start building the future of your enterprise.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 max-w-6xl mx-auto items-stretch">
          {/* Direct Uplink Card */}
          <div className="lg:col-span-5 flex flex-col justify-between glass-panel p-8 md:p-12 rounded-[1.75rem] relative overflow-hidden">
            {/* Ambient gold glow in card background */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-premium-gold/5 blur-3xl rounded-full -mr-24 -mt-24 pointer-events-none"></div>
            
            <div className="relative z-10 flex flex-col gap-8 h-full justify-between">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <Terminal className="w-5 h-5 text-premium-gold" />
                  <span className="text-premium-gold text-[11px] tracking-[0.18em] uppercase font-semibold">Direct Transmission</span>
                </div>
                
                <h2 className="text-2xl md:text-3xl font-heading font-bold text-frost-white mb-4">Uplink Specifications</h2>
                <p className="text-frost-white/60 text-sm md:text-base font-light leading-relaxed mb-8">
                  For RFPs, engineering architecture inquiries, and security assessments, establish a direct link with our neural node.
                </p>

                <div className="space-y-6">
                  {/* Email Section */}
                  <a 
                    href="mailto:contact@istanyx.dev"
                    className="group flex items-start gap-4 p-4 rounded-2xl bg-frost-white/[0.02] border border-frost-white/5 hover:border-premium-gold/30 hover:bg-frost-white/[0.04] transition-all duration-300"
                  >
                    <div className="p-3 rounded-xl bg-premium-gold/10 text-premium-gold group-hover:scale-110 transition-transform duration-300">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-frost-white/40 text-[10px] tracking-wider uppercase font-medium">Secure Email</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-premium-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>
                      <span className="text-frost-white group-hover:text-premium-gold transition-colors font-mono text-sm md:text-base block truncate">
                        contact@istanyx.dev
                      </span>
                    </div>
                  </a>

                  {/* Response Protocol Section */}
                  <div className="flex items-start gap-4 p-4 rounded-2xl bg-frost-white/[0.02] border border-frost-white/5">
                    <div className="p-3 rounded-xl bg-emerald-accent/10 text-emerald-accent">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-frost-white/40 text-[10px] tracking-wider uppercase font-medium block mb-1">Response Protocol</span>
                      <span className="text-frost-white text-sm md:text-base font-light">
                        24 Standard Hours
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-frost-white/5 flex items-center justify-between mt-8 lg:mt-0">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-accent opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-accent"></span>
                  </span>
                  <span className="text-emerald-accent text-xs font-mono tracking-wider uppercase">System Node Online</span>
                </div>
                <div className="flex items-center gap-2 text-frost-white/30 text-xs">
                  <ShieldCheck className="w-4 h-4 text-emerald-accent/60" />
                  <span className="font-mono">TLS 1.3 Active</span>
                </div>
              </div>
            </div>
          </div>

          {/* Form Card */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </main>
  );
}
