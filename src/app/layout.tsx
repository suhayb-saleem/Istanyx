import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { AppShell } from "@/components/providers/AppShell";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/CTAFooter";
import { EnvironmentSystem } from "@/components/ui/EnvironmentSystem";
import { SpeedInsights } from "@vercel/speed-insights/next";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// Using Outfit as a geometric sans stand-in for Satoshi 
const satoshi = Outfit({
  variable: "--font-satoshi",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"]
});

export const metadata: Metadata = {
  metadataBase: new URL("https://istanyx.com"),
  title: {
    default: "ISTANYX | Cognitive Systems & High-Fidelity Digital Engineering",
    template: "%s | ISTANYX",
  },
  description: "Istanyx engineers high-performance cognitive systems, advanced enterprise AI architectures, and cinematic, high-fidelity digital experiences for industry leaders.",
  keywords: [
    "Cognitive Systems",
    "Enterprise AI",
    "Digital Engineering Studio",
    "Custom AI Solutions",
    "High-Fidelity Interfaces",
    "Istanyx",
    "Software Architecture",
    "Bespoke Digital Systems",
    "Next.js Development",
    "Interactive UI Design",
  ],
  authors: [{ name: "Istanyx Engineering" }],
  creator: "Istanyx",
  publisher: "Istanyx",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "ISTANYX | Cognitive Systems & High-Fidelity Digital Engineering",
    description: "Istanyx engineers high-performance cognitive systems, advanced enterprise AI architectures, and cinematic digital experiences.",
    url: "https://istanyx.com",
    siteName: "ISTANYX",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Istanyx - Engineering Intelligent Digital Systems",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ISTANYX | Cognitive Systems & High-Fidelity Digital Engineering",
    description: "Istanyx engineers high-performance cognitive systems, advanced enterprise AI architectures, and cinematic digital experiences.",
    images: ["/og-image.jpg"],
    creator: "@istanyx",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${satoshi.variable}`}>
      <body className="antialiased bg-obsidian text-frost-white selection:bg-emerald-accent selection:text-frost-white">
        <ThemeProvider>
          <SmoothScrollProvider>
            <AppShell>
              {/* Persistent environmental system — unified atmosphere across all pages */}
              <EnvironmentSystem />
              <CustomCursor />
              <Navbar />
              {children}
              <Footer />
            </AppShell>
          </SmoothScrollProvider>
        </ThemeProvider>
        <SpeedInsights />
      </body>
    </html>
  );
}
