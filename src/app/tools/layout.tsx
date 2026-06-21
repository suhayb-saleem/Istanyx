import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Invoice Generator",
  description: "Istanyx internal invoice generator — create, manage, and download professional invoices.",
  robots: { index: false, follow: false },
};

export default function ToolsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-obsidian">
      {children}
    </div>
  );
}
