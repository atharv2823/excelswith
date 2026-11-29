import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "excelswith — Architectural Event Production & Live Show-Calling",
  description:
    "excelswith is an event management and live show-calling house specializing in precision run-of-show, spatial architecture, technical rigging, and calm hospitality.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="scroll-smooth antialiased">
      <body className="min-h-screen bg-[#EEF2EC] text-[#0F1D17] font-sans selection:bg-[#1E6B45] selection:text-[#F7F9F5]">
        {children}
      </body>
    </html>
  );
}
