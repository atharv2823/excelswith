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
    time: "T-90 DAYS",
    phase: "Phase 01 · Pre-Production",
    owner: "Spatial + Logistics",
    title: "Site Laser-Scan, CAD Plots & Municipal Clearances",
    summary:
      "Before creative renders are signed off, ExcelSheet engineers laser-scan the venue, verify dock weight tolerances, map power drops, and submit stamped fire & acoustic dossiers.",
    redundancy: "Backup generator siting & weather-contingency roof plots locked.",
  },
  {
    time: "T-48 HOURS",
    phase: "Phase 02 · Rigging & Scenic",
    owner: "Technical Director",
    title: "Truss Fly-In, Fiber Backbone & Architectural Build",
    summary:
      "Overhead chain hoists, dual-redundant fiber audio rings, and custom milled timber scenic decks lock into place cleanly with zero exposed cable clutter.",
    redundancy: "Dual A/B power legs & mirror-synced playback servers on deck.",
  },
  {
    time: "T-04 HOURS",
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
    time: "T+06 HOURS",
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
      className="border-b border-[#F7F9F5]/15 bg-[#0F1D17] text-[#F7F9F5] py-14 sm:py-20 lg:py-28 drafting-grid-dark"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 pb-8 sm:pb-12 border-b border-[#F7F9F5]/15">
          <div className="lg:col-span-7">
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#9ED4A8]">
              04 // Run-of-Show Choreography
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight">
              Five phases.{" "}
              <span className="italic font-normal text-[#5CB87E]">
                Zero improvised chaos.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-col justify-end">
            <p className="text-sm sm:text-base leading-relaxed text-[#F7F9F5]/80">
              Watch our playhead track the full lifecycle of a live show—from
              T-90 days laser scanning through T+06 hours silent strike. Click
              any cue block to inspect the crew redundancy built into it.
            </p>
          </div>
        </div>

        {/* Scroll-Driven Playhead Rail */}
        <div className="mt-8 sm:mt-10 mb-8 sm:mb-10">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#F7F9F5]/65 mb-2.5">
            <span>SHOW TIMELINE PLAYHEAD</span>
            <span className="text-[#9ED4A8]">
              SCRUBBED {Math.round(scrollProgress * 100)}%
            </span>
          </div>
          <div className="relative h-3 w-full bg-[#162920] border border-[#F7F9F5]/15">
            <div
              className="h-full bg-[#1E6B45] transition-all duration-150 ease-out"
              style={{ width: `${Math.max(8, scrollProgress * 100)}%` }}
            />
            <div
              className="absolute -top-1.5 h-6 w-1 bg-[#F7F9F5] transition-all duration-150"
              style={{
                left: `calc(${Math.max(2, Math.min(98, scrollProgress * 100))}% - 2px)`,
              }}
            />
          </div>
        </div>

        {/* Interactive Phase Cards */}
        <div className="space-y-4">
          {TIMELINE_PHASES.map((item, idx) => {
            const isOpen = idx === activePhaseIdx;
            return (
              <div
                key={item.time}
                className={`border transition-colors duration-300 ${
                  isOpen
                    ? "border-[#5CB87E] bg-[#162920]"
                    : "border-[#F7F9F5]/14 bg-[#0F1D17] hover:border-[#F7F9F5]/35"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActivePhaseIdx(idx)}
                  className="w-full cursor-pointer p-4 sm:p-6 text-left grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-center"
                >
                  <div className="flex items-center justify-between md:col-span-2">
                    <span className="inline-block bg-[#0F1D17] border border-[#9ED4A8]/45 px-3 py-1 font-mono text-xs font-semibold text-[#9ED4A8]">
                      {item.time}
                    </span>
                    <span className="md:hidden font-mono text-xs text-[#F7F9F5]/75">
                      {isOpen ? "[ − ]" : "[ + ]"}
                    </span>
                  </div>
                  <div className="md:col-span-3">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#F7F9F5]/60">
                      {item.phase}
                    </span>
                    <span className="mt-0.5 block font-mono text-xs text-[#5CB87E]">
                      Lead: {item.owner}
                    </span>
                  </div>
                  <div className="md:col-span-6">
                    <h3 className="font-display text-lg sm:text-xl lg:text-2xl font-medium text-[#F7F9F5]">
                      {item.title}
                    </h3>
                  </div>
                  <div className="hidden md:flex md:col-span-1 justify-end font-mono text-xs text-[#F7F9F5]/65">
                    {isOpen ? "[ − ]" : "[ + ]"}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 sm:px-6 pt-2 border-t border-[#F7F9F5]/12 grid grid-cols-1 md:grid-cols-12 gap-6 animate-split-flap">
                    <div className="md:col-start-3 md:col-span-6">
                      <p className="text-sm sm:text-base leading-relaxed text-[#F7F9F5]/85">
                        {item.summary}
                      </p>
                    </div>
                    <div className="md:col-span-4 border-l border-[#5CB87E]/65 pl-4">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#9ED4A8]">
                        Built-In Redundancy
                      </span>
                      <p className="mt-1 text-sm text-[#F7F9F5]/90">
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
