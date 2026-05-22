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
  metadataBase: new URL("http://localhost:3000"),
  title: "ISTANYX | Engineering Intelligent Digital Experiences",
  description: "Istanyx is a futuristic intelligence company designing elegant, cinematic, and intelligent systems for the future of business.",
  openGraph: {
    title: "ISTANYX | Engineering Intelligent Digital Experiences",
    description: "Designing intelligent systems for the future of business.",
    url: "https://istanyx.com",
    siteName: "ISTANYX",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Istanyx Og Image",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${satoshi.variable}`}>
      <body className="antialiased bg-obsidian text-frost-white selection:bg-emerald-accent selection:text-frost-white bg-grain">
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
