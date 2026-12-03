"use client";

import React, { useEffect, useRef, useState } from "react";

interface TimelinePhase {
  time: string;
  phase: string;
  owner: string;
  title: string;
  summary: string;
  redundancy: string;
}

const TIMELINE_PHASES: TimelinePhase[] = [
  {
    time: "T-90 Days",
    phase: "Phase 01 · Pre-Production",
    owner: "Spatial + Logistics",
    title: "Site Laser-Scan, CAD Plots & Municipal Clearances",
    summary:
      "Before creative renders are signed off, ExcelSwith engineers laser-scan the venue, verify dock weight tolerances, map power drops, and submit stamped fire & acoustic dossiers.",
    redundancy: "Backup generator siting & weather-contingency roof plots locked.",
  },
  {
    time: "T-48 Hours",
    phase: "Phase 02 · Rigging & Scenic",
    owner: "Technical Director",
    title: "Truss Fly-In, Fiber Backbone & Architectural Build",
    summary:
      "Overhead chain hoists, dual-redundant fiber audio rings, and custom milled timber scenic decks lock into place cleanly with zero exposed cable clutter.",
    redundancy: "Dual A/B power legs & mirror-synced playback servers on deck.",
  },
  {
    time: "T-04 Hours",
    phase: "Phase 03 · Cue-to-Cue",
    owner: "Show Caller + Protocol",
    title: "Full Technical Rehearsal & Floor Captain Briefing",
    summary:
      "Every speaker walk-on, lectern micro-lift, lighting wash, and catering tray path is rehearsed against SMPTE timecode. Radios are tested across every dead-zone.",
    redundancy: "Hardcopy cue bible distributed to all 5 department leads.",
  },
  {
    time: "T+00:00",
    phase: "Phase 04 · Live Execution",
    owner: "All 5 Channels Live",
    title: "Calm Room Control & Precision Cue Calling",
    summary:
      "Guests experience unhurried pacing while our caller orchestrates audio, cameras, stagehands, and culinary drops silently across five isolated intercom channels.",
    redundancy: "Real-time floating floor runner ready for 15-second speaker swaps.",
  },
  {
    time: "T+06 Hours",
    phase: "Phase 05 · Quiet Strike",
    owner: "Strike Chief",
    title: "Zero-Waste Load-Out & Venue Handover",
    summary:
      "Modular scenic timber is catalogued for reuse, florals are composted or donated, freight docks clear on schedule, and the venue returns spotless before sunrise.",
    redundancy: "Signed post-event facility sign-off & asset recovery manifest.",
  },
];

export function RunOfShowTimeline() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0.2);
  const [activePhaseIdx, setActivePhaseIdx] = useState(2);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const total = rect.height - window.innerHeight * 0.55;
      if (total <= 0) return;
      const passed = window.innerHeight * 0.45 - rect.top;
      const ratio = Math.max(0, Math.min(1, passed / total));
      setScrollProgress(ratio);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="run-of-show"
      ref={sectionRef}
      className="border-b border-[#151912]/8 bg-[#F9FAF6] py-20 sm:py-28 lg:py-32 studio-grid"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 sm:pb-14 border-b border-[#151912]/8">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#AFCA07]/45 bg-[#AFCA07]/15 px-3.5 py-1 font-serif text-xs font-bold text-[#3F4B00]">
              04 · Run-of-Show Choreography
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-5xl lg:text-[52px] font-bold tracking-[-0.03em] leading-[1.06] text-[#151912]">
              Five phases.{" "}
              <span className="text-[#5D6E00]">Zero improvised chaos.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-col justify-end">
            <p className="text-base sm:text-lg leading-relaxed text-[#4A5244]">
              Watch our playhead track the full lifecycle of a live show—from
              T-90 days laser scanning through T+06 hours silent strike. Click
              any phase to inspect its built-in redundancy.
            </p>
          </div>
        </div>

        {/* Smooth Rounded Playhead Rail */}
        <div className="mt-10 mb-10 rounded-2xl border border-[#151912]/8 bg-white p-5 shadow-[0_4px_18px_rgba(21,25,18,0.03)]">
          <div className="flex items-center justify-between font-serif text-xs sm:text-sm font-bold text-[#4A5244] mb-3">
            <span>Show Timeline Playhead</span>
            <span className="rounded-full bg-[#AFCA07]/20 px-3 py-0.5 font-bold text-[#3F4B00]">
              {Math.round(scrollProgress * 100)}% Scrubbed
            </span>
          </div>
          <div className="relative h-3 w-full rounded-full bg-[#E6EADC] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#AFCA07] transition-all duration-150 ease-out"
              style={{ width: `${Math.max(8, scrollProgress * 100)}%` }}
            />
          </div>
        </div>

        {/* Interactive Rounded Phase Cards */}
        <div className="space-y-4">
          {TIMELINE_PHASES.map((item, idx) => {
            const isOpen = idx === activePhaseIdx;
            return (
              <div
                key={item.time}
                className={`rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? "border-[#AFCA07] bg-white shadow-[0_14px_40px_rgba(21,25,18,0.06)]"
                    : "border-[#151912]/10 bg-white/75 hover:border-[#AFCA07] hover:bg-white"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActivePhaseIdx(idx)}
                  className="w-full cursor-pointer p-5 sm:p-6 text-left grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
                >
                  <div className="flex items-center justify-between md:col-span-2">
                    <span
                      className={`inline-block rounded-full px-3.5 py-1.5 font-serif text-xs font-bold ${
                        isOpen
                          ? "bg-[#AFCA07] text-[#151912]"
                          : "bg-[#F1F3EB] text-[#3F4B00]"
                      }`}
                    >
                      {item.time}
                    </span>
                    <span className="md:hidden font-serif text-sm font-bold text-[#151912]">
                      {isOpen ? "−" : "+"}
                    </span>
                  </div>
                  <div className="md:col-span-3">
                    <span className="block font-serif text-xs font-bold text-[#707968]">
                      {item.phase}
                    </span>
                    <span className="mt-1 block font-serif text-xs sm:text-sm font-bold text-[#4E5C00]">
                      Lead: {item.owner}
                    </span>
                  </div>
                  <div className="md:col-span-6">
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#151912]">
                      {item.title}
                    </h3>
                  </div>
                  <div className="hidden md:flex md:col-span-1 justify-end">
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-full font-serif text-sm font-bold ${
                        isOpen
                          ? "bg-[#151912] text-white"
                          : "bg-[#F1F3EB] text-[#151912]"
                      }`}
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 sm:px-6 pt-4 border-t border-[#151912]/8 grid grid-cols-1 md:grid-cols-12 gap-6 animate-split-flap">
                    <div className="md:col-start-3 md:col-span-6">
                      <p className="text-base leading-relaxed text-[#4A5244]">
                        {item.summary}
                      </p>
                    </div>
                    <div className="md:col-span-4 rounded-2xl bg-[#F1F3EB] p-4">
                      <span className="block font-serif text-xs font-bold text-[#3F4B00]">
                        Built-In Redundancy
                      </span>
                      <p className="mt-1 text-sm sm:text-base leading-relaxed text-[#151912]">
                        {item.redundancy}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
