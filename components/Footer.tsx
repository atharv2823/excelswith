import React from "react";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#F1F3EB] text-[#151912] border-t border-[#151912]/10 font-serif font-bold">
      {/* Architectural Graphics & "Excel Switch" Banner Watermark Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden"
      >
        {/* Subtle Stage Light Aura & Architectural Blueprint Grid */}
        <div
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 75% 60% at 50% 100%, rgba(175, 202, 7, 0.22), transparent 72%), linear-gradient(to right, rgba(21, 25, 18, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(21, 25, 18, 0.04) 1px, transparent 1px)",
            backgroundSize: "100% 100%, 48px 48px, 48px 48px",
          }}
        />

        {/* Angled Stage Truss Accent Graphics */}
        <svg
          className="absolute inset-0 h-full w-full opacity-35"
          viewBox="0 0 1400 420"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M0 390 L420 150 L980 150 L1400 390"
            stroke="#151912"
            strokeOpacity="0.16"
            strokeWidth="1.5"
          />
          <path
            d="M160 420 L500 205 L900 205 L1240 420"
            stroke="#6F8700"
            strokeOpacity="0.32"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />
          <circle cx="700" cy="410" r="320" stroke="#AFCA07" strokeOpacity="0.22" strokeWidth="1.5" />
        </svg>

        {/* Banner Backdrop Ribbon */}
        <div className="absolute inset-x-0 bottom-0 flex flex-col items-center justify-end pb-1 sm:pb-2">

          <div
            className="flex w-full items-baseline justify-center gap-[0.22em] px-2 text-center font-serif font-bold tracking-[-0.04em] leading-[0.84] whitespace-nowrap"
            style={{ fontSize: "clamp(3.25rem, 13.5vw, 11.75rem)" }}
          >
            <span
              className="text-[#151912]/[0.11]"
              style={{ WebkitTextStroke: "1px rgba(21, 25, 18, 0.14)" }}
            >
              Excel
            </span>
            <span
              className="text-[#728C00]/[0.26]"
              style={{ WebkitTextStroke: "1px rgba(114, 140, 0, 0.28)" }}
            >
              Switch
            </span>
          </div>
        </div>
      </div>

      {/* Foreground Footer Content */}
      <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-20 sm:pb-28 lg:pb-36">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#151912]/12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <Image
                src="/ES-LOGO.jpg"
                alt="ExcelSwith logo"
                width={40}
                height={40}
                className="h-10 w-10 object-cover ring-2 ring-[#AFCA07]/40"
              />
              <span className="font-serif text-2xl sm:text-3xl font-bold tracking-tight">
                ExcelSwith
              </span>
            </div>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[#4A5244]">
              Architectural event production, structural rigging, spatial CAD,
              and live show-calling for organizations that cannot afford a
              missed cue.
            </p>
          </div>

          <div className="md:col-span-3 font-serif text-sm font-bold space-y-2.5">
            <span className="inline-block rounded-full bg-[#AFCA07]/25 px-3 py-0.5 text-xs font-bold text-[#3F4B00]">
              Field Bureaus
            </span>
            <p className="text-[#151912]">Mumbai · Ballard Estate Dock 4</p>
            <p className="text-[#151912]">Zurich · Hardturmstrasse 161</p>
            <p className="text-[#151912]">London · Bankside Wharf</p>
          </div>

          <div className="md:col-span-4 font-serif text-sm font-bold space-y-2.5">
            <span className="inline-block rounded-full bg-[#AFCA07]/25 px-3 py-0.5 text-xs font-bold text-[#3F4B00]">
              Show Desk Channels
            </span>
            <p className="text-[#151912]">
              New Commissions: deck@excelswith.co
            </p>
            <p className="text-[#151912]">
              Technical Specs &amp; CAD: rigging@excelswith.co
            </p>
            <p className="text-[#151912]">
              Press &amp; Dossiers: archive@excelswith.co
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-serif text-xs font-bold text-[#4A5244]">
          <span>© 2026 ExcelSwith Event Architecture.</span>
          <span className="rounded-full bg-white/90 px-3 py-1 font-bold text-[#3F4B00] border border-[#151912]/10 backdrop-blur-sm">
            All Cues Synced · Precision Live Production
          </span>
        </div>
      </div>
    </footer>
  );
}
