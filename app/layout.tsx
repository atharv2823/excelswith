import type { Metadata } from "next";
import { ExcelSwitchLoader } from "@/components/ExcelSwitchLoader";
import { BackToTop } from "@/components/BackToTop";
import "./globals.css";

export const metadata: Metadata = {
  title: "ExcelSwith — Event Production",
  description:
    "ExcelSwith is an event management and live show-calling house specializing in precision run-of-show, spatial architecture, technical rigging, and calm hospitality.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="scroll-smooth antialiased font-serif font-bold">
      <body className="min-h-screen bg-[#F9FAF6] text-[#151912] font-serif font-bold selection:bg-[#AFCA07] selection:text-[#151912]">
        <ExcelSwitchLoader light>
          {children}
          <BackToTop />
        </ExcelSwitchLoader>
      </body>
    </html>
  );
}
