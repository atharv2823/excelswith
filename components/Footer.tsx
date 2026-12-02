import React from "react";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-[#F1F3EB] text-[#151912] border-t border-[#151912]/10">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#151912]/10">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <Image
                src="/ES-LOGO.jpg"
                alt="ExcelSwith logo"
                width={40}
                height={40}
                className="h-10 w-10 object-cover ring-2 ring-[#AFCA07]/40"
              />
              <span className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                ExcelSwith
              </span>
            </div>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[#4A5244]">
              Architectural event production, structural rigging, spatial CAD,
              and live show-calling for organizations that cannot afford a
              missed cue.
            </p>
          </div>

          <div className="md:col-span-3 font-mono text-sm space-y-2.5">
            <span className="inline-block rounded-full bg-[#AFCA07]/20 px-3 py-0.5 text-xs font-bold text-[#3F4B00]">
              Field Bureaus
            </span>
            <p className="text-[#151912]">Mumbai · Ballard Estate Dock 4</p>
            <p className="text-[#151912]">Zurich · Hardturmstrasse 161</p>
            <p className="text-[#151912]">London · Bankside Wharf</p>
          </div>

          <div className="md:col-span-4 font-mono text-sm space-y-2.5">
            <span className="inline-block rounded-full bg-[#AFCA07]/20 px-3 py-0.5 text-xs font-bold text-[#3F4B00]">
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

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-xs text-[#707968]">
          <span>© 2026 ExcelSwith Event Architecture.</span>
          <span className="rounded-full bg-white px-3 py-1 font-semibold text-[#3F4B00] border border-[#151912]/8">
            All Cues Synced · Precision Live Production
          </span>
        </div>
      </div>
    </footer>
  );
}
