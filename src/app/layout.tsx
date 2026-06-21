import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/config";
import { AppShell } from "@/components/providers/AppShell";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/CTAFooter";
import { EnvironmentSystem } from "@/components/ui/EnvironmentSystem";
import { ScrollTop } from "@/components/ui/ScrollTop";
import { SchemaOrg } from "@/components/ui/SchemaOrg";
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
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Istanyx | AI Solutions & Web Development Agency",
    template: "%s | Istanyx",
  },
  description: siteConfig.description,
  keywords: [
    "AI solutions",
    "web development",
    "Custom software",
    "Enterprise AI",
    "Cloud solutions",
    "digital agency",
    "software development",
    "automation",
    "Next.js agency",
  ],
  authors: [{ name: "Istanyx", url: siteConfig.url }],
  creator: "Istanyx",
  publisher: "Istanyx",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: "Istanyx | AI Solutions & Web Development Agency",
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Istanyx — AI Solutions & Web Development Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Istanyx | AI Solutions & Web Development Agency",
    description: siteConfig.description,
    images: ["/og-image.jpg"],
    creator: "@istanyx",
  },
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
  alternates: {
    canonical: siteConfig.url,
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
        <SchemaOrg />
        <ThemeProvider>
          <SmoothScrollProvider>
            <AppShell>
              {/* Persistent environmental system — unified atmosphere across all pages */}
              <EnvironmentSystem />
              <ScrollTop />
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
