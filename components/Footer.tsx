import React from "react";

export function Footer() {
  return (
    <footer className="bg-[#0F1D17] text-[#F7F9F5] border-t border-[#F7F9F5]/15">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-[#F7F9F5]/12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center bg-[#1E6B45] text-[#F7F9F5] font-mono text-xs font-semibold clip-chamfer-sm">
                ES
              </span>
              <span className="font-display text-2xl font-medium">
                excelswith
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F7F9F5]/75">
              Architectural event production, structural rigging, spatial CAD,
              and live show-calling for organizations that cannot afford a
              missed cue.
            </p>
          </div>

          <div className="md:col-span-3 font-mono text-xs space-y-2.5">
            <span className="block text-[10px] uppercase tracking-[0.18em] text-[#9ED4A8]">
              Field Bureaus
            </span>
            <p className="text-[#F7F9F5]/80">Mumbai · Ballard Estate Dock 4</p>
            <p className="text-[#F7F9F5]/80">Zurich · Hardturmstrasse 161</p>
            <p className="text-[#F7F9F5]/80">London · Bankside Wharf</p>
          </div>

          <div className="md:col-span-4 font-mono text-xs space-y-2.5">
            <span className="block text-[10px] uppercase tracking-[0.18em] text-[#9ED4A8]">
              Show Desk Channels
            </span>
            <p className="text-[#F7F9F5]/80">
              New Commissions: deck@excelswith.co
            </p>
            <p className="text-[#F7F9F5]/80">
              Technical Specs &amp; CAD: rigging@excelswith.co
            </p>
            <p className="text-[#F7F9F5]/80">
              Press &amp; Dossiers: archive@excelswith.co
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F7F9F5]/55">
          <span>© 2026 excelswith EVENT ARCHITECTURE.</span>
          <span>ALL CUES SYNCED · PRECISION LIVE PRODUCTION</span>
        </div>
      </div>
    </footer>
  );
}
