"use client";

import { AnimatedLogo } from "@/components/ui/AnimatedLogo";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, Settings, History, ArrowLeft } from "lucide-react";

const adminNav = [
  { name: "New Invoice", path: "/tools/invoice-generator", icon: FileText },
  { name: "History", path: "/tools/invoice-generator?tab=history", icon: History },
  { name: "Settings", path: "/tools/invoice-generator?tab=settings", icon: Settings },
];

export function AdminHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Emerald accent line */}
      <div
        className="h-[2px] w-full"
        style={{
          background:
            "linear-gradient(90deg, #0F3D34, #2BAA7A, #a7f3d0, #2BAA7A, #0F3D34)",
        }}
      />

      <div
        className="flex items-center justify-between px-6 py-3 backdrop-blur-xl border-b"
        style={{
          background: "rgba(13, 15, 18, 0.85)",
          borderColor: "rgba(43, 170, 122, 0.15)",
        }}
      >
        {/* Left — Logo & Title */}
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="flex items-center gap-2 group"
            title="Back to website"
          >
            <ArrowLeft
              size={14}
              className="text-frost-white/40 group-hover:text-[#2baa7a] transition-colors duration-300"
            />
          </Link>

          <div className="w-[1px] h-6 bg-white/10" />

          <Link
            href="/tools/invoice-generator"
            className="flex items-center gap-3 group"
          >
            <AnimatedLogo className="w-[22px] h-[22px] group-hover:scale-110 transition-transform duration-500" />
            <div>
              <span className="font-heading font-bold text-[14px] tracking-[0.2em] text-frost-white/90 group-hover:text-[#2baa7a] transition-colors duration-400">
                ISTANYX
              </span>
              <span className="ml-2 text-[10px] tracking-[0.15em] uppercase text-frost-white/40 font-medium">
                Invoice Generator
              </span>
            </div>
          </Link>
        </div>

        {/* Right — Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {adminNav.map((item) => {
            const isActive =
              item.path === pathname ||
              (item.path.includes("?tab=") &&
                typeof window !== "undefined" &&
                window.location.search.includes(
                  item.path.split("?")[1]
                ));

            return (
              <Link
                key={item.name}
                href={item.path}
                className={`
                  flex items-center gap-2 px-4 py-2 rounded-lg text-[11px] font-medium
                  tracking-[0.12em] uppercase transition-all duration-300
                  ${
                    isActive
                      ? "text-[#2baa7a] bg-[#2baa7a]/10 border border-[#2baa7a]/20"
                      : "text-frost-white/50 hover:text-frost-white/80 hover:bg-white/5 border border-transparent"
                  }
                `}
              >
                <item.icon size={14} />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
