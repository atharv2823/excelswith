import type { Metadata } from "next";
import { ExcelSwitchLoader } from "@/components/ExcelSwitchLoader";
import "./globals.css";

export const metadata: Metadata = {
  title: "ExcelSwith — Architectural Event Production & Live Show-Calling",
  description:
    "ExcelSwith is an event management and live show-calling house specializing in precision run-of-show, spatial architecture, technical rigging, and calm hospitality.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="scroll-smooth antialiased">
      <body className="min-h-screen bg-[#F9FAF6] text-[#151912] font-sans selection:bg-[#AFCA07] selection:text-[#151912]">
        <ExcelSwitchLoader light>{children}</ExcelSwitchLoader>
      </body>
    </html>
  );
}
