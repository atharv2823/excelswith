"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { StageButton } from "./StageButton";

interface CuePhase {
  id: string;
  code: string;
  timeOffset: string;
  label: string;
  department: string;
  headline: string;
  summary: string;
  rigPower: string;
  cueSync: string;
  guestFlow: string;
  beamAngleLeft: number;
  beamAngleRight: number;
  warmthOpacity: number;
}

const CUE_PHASES: CuePhase[] = [
  {
    id: "rigging",
    code: "CUE 01",
    timeOffset: "T-08:00:00",
    label: "Load-In & Truss Rigging",
    department: "CH-03 // RIGGING & POWER",
    headline: "140 rigged ceiling points calibrated before dawn.",
    summary:
      "PE-stamped structural plots, silent chain hoists, and redundant 400A three-phase distribution laid cleanly beneath oak floor channels.",
    rigPower: "18.4 kW / Load",
    cueSync: "±0.2 mm Laser",
    guestFlow: "Crew Only (42)",
    beamAngleLeft: -16,
    beamAngleRight: 18,
    warmthOpacity: 0.38,
  },
  {
    id: "acoustic",
    code: "CUE 02",
    timeOffset: "T-02:30:00",
    label: "Acoustic & Lux Line-Check",
    department: "CH-02 // AV & LIGHTING",
    headline: "Balanced emerald-filtered stage wash tuned to room reverb.",
    summary:
      "Time-aligned line arrays swept across seating rakes while stage focus narrows to crisp architectural edge beams—zero glare, zero hum.",
    rigPower: "32.8 kW / Wash",
    cueSync: "±0.3 s Timecode",
    guestFlow: "Rehearsal Hold",
    beamAngleLeft: -8,
    beamAngleRight: 10,
    warmthOpacity: 0.62,
  },
  {
    id: "ingress",
    code: "CUE 03",
    timeOffset: "T-00:45:00",
    label: "Doors & Protocol Ingress",
    department: "CH-04 // HOSPITALITY",
    headline: "1,400 guests seated in 19 minutes without a queue.",
    summary:
      "Color-coded usher corridors, credentialed VIP green-room escorts, and ambient foyer soundscapes that pull energy toward the stage.",
    rigPower: "41.0 kW / House",
    cueSync: "74 Pax / Min",
    guestFlow: "1,400 Guests",
    beamAngleLeft: -12,
    beamAngleRight: 14,
    warmthOpacity: 0.76,
  },
  {
    id: "keynote",
    code: "CUE 04",
    timeOffset: "T+00:00:00",
    label: "House Down & Keynote Cue",
    department: "CH-01 // SHOW CALLER",
    headline: "Houselights dim in 4.2s. Spot hits center mark.",
    summary:
      "One voice on Comms Channel 01 locks audio, projection, lectern lift, and camera tally simultaneously—turning preparation into calm authority.",
    rigPower: "54.6 kW / Show",
    cueSync: "0.00 s Drift",
    guestFlow: "Room Locked",
    beamAngleLeft: -3,
    beamAngleRight: 4,
    warmthOpacity: 0.92,
  },
];

const MARQUEE_ITEMS = [
  "EXCELSHEET LIVE · NORDIC ARCHITECTURE BIENNALE · 4,200 PAX",
  "GLOBAL FOUNDRY SUMMIT · GENEVA",
  "SOLSTICE PHILHARMONIC GALA · 640 SEATS",
  "MONOLITH DESIGN PAVILION · MILAN",
  "MERIDIAN ENERGY FORUM · SINGAPORE",
  "HARBOURFRONT CULTURAL CONCLAVE · 8,500 PAX",
];

export function HeroStage() {
  const [activeCueIndex, setActiveCueIndex] = useState(3);
  const [autoCycle, setAutoCycle] = useState(true);

  useEffect(() => {
    if (!autoCycle) return;
    const timer = setInterval(() => {
      setActiveCueIndex((prev) => (prev + 1) % CUE_PHASES.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [autoCycle]);

  const activeCue = CUE_PHASES[activeCueIndex];

  const handleSelectCue = (idx: number) => {
    setAutoCycle(false);
    setActiveCueIndex(idx);
  };

  return (
    <section
      id="hero-console"
      className="relative overflow-hidden border-b border-[#0F1D17]/15 drafting-grid"
    >
      {/* Top Architectural Rigging Scale Bar */}
      <div className="border-b border-[#0F1D17]/12 bg-[#F7F9F5]/85">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#52645A]">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="inline-block h-1.5 w-1.5 shrink-0 bg-[#1E6B45]" />
            <span className="truncate">
              ExcelSheet Production House · Est. 2016 · Mumbai / Zurich / London
            </span>
          </div>
          <div className="hidden md:flex shrink-0 items-center gap-5 lg:gap-6">
            <span>Grid Ref: 47.3769° N</span>
            <span>Cue Precision: ±0.3s</span>
            <span className="hidden lg:inline">On-Time Turnover: 99.8%</span>
          </div>
        </div>
      </div>

      {/* Main Hero Grid */}
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-12">
        {/* Left Editorial Column */}
        <div className="lg:col-span-6 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#0F1D17]/12 px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
          <div>
            <div className="mb-6 sm:mb-7 inline-flex max-w-full flex-wrap items-center gap-2.5 sm:gap-3 border border-[#0F1D17]/20 bg-[#F7F9F5] px-3 sm:px-3.5 py-1.5 animate-curtain">
              <span className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1E6B45]">
                {activeCue.code}
              </span>
              <span className="h-3 w-[1px] bg-[#0F1D17]/20" />
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#0F1D17]">
                {activeCue.department}
              </span>
            </div>

            <h1 className="font-display text-[36px] sm:text-5xl md:text-6xl xl:text-[66px] font-medium leading-[1.01] sm:leading-[0.98] tracking-[-0.025em] text-[#0F1D17] animate-curtain">
              We run the room
              <span className="block italic font-normal text-[#1E6B45]">
                down to the second.
              </span>
            </h1>

            <p className="mt-5 sm:mt-7 max-w-xl text-sm sm:text-base lg:text-lg leading-relaxed text-[#36463D]">
              ExcelSheet is a field-tested event management team of show
              callers, structural riggers, spatial architects, and hospitality
              leads. No guesswork, no chaos backstage—just disciplined craft
              that lets your audience feel the moment effortlessly.
            </p>

            {/* Non-Curved Architectural Action Buttons */}
            <div className="mt-7 sm:mt-9 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <StageButton
                variant="ticket"
                tone="dark"
                cueTag="STAGE // 26"
                href="#commission-brief"
              >
                Commission a Production
              </StageButton>

              <StageButton
                variant="bracket"
                tone="light"
                href="#team-callsheet"
              >
                Meet the Show Crew
              </StageButton>
            </div>
          </div>

          {/* Operational Proof Ledger */}
          <div className="mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-[#0F1D17]/12 grid grid-cols-3 gap-2.5 sm:gap-4">
            <div>
              <p className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.12em] sm:tracking-[0.18em] text-[#52645A]">
                Live Shows
              </p>
              <p className="mt-1 font-display text-2xl sm:text-3xl xl:text-4xl font-semibold text-[#0F1D17]">
                340+
              </p>
            </div>
            <div className="border-l border-[#0F1D17]/12 pl-2.5 sm:pl-4">
              <p className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.12em] sm:tracking-[0.18em] text-[#52645A]">
                Cue Sync
              </p>
              <p className="mt-1 font-display text-2xl sm:text-3xl xl:text-4xl font-semibold text-[#1E6B45]">
                ±0.3s
              </p>
            </div>
            <div className="border-l border-[#0F1D17]/12 pl-2.5 sm:pl-4">
              <p className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.12em] sm:tracking-[0.18em] text-[#52645A]">
                Field Crew
              </p>
              <p className="mt-1 font-display text-2xl sm:text-3xl xl:text-4xl font-semibold text-[#0F1D17]">
                48 Leads
              </p>
            </div>
          </div>
        </div>

        {/* Right Interactive Live Stage & Cue Console */}
        <div className="lg:col-span-6 flex flex-col bg-[#0F1D17] text-[#F7F9F5]">
          {/* Visual Stage Frame with Live Animated Lighting Rig (flex column prevents overlap on mobile) */}
          <div className="relative flex min-h-[380px] sm:min-h-[430px] flex-1 flex-col justify-between overflow-hidden border-b border-[#F7F9F5]/12">
            <Image
              src="/images/hero-stage.jpg"
              alt="Architectural summit pavilion prepared for ExcelSheet live event production"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center transition-transform duration-700 ease-out"
              style={{
                transform: `scale(${1 + activeCueIndex * 0.018})`,
              }}
            />

            {/* Deep Forest Vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F1D17] via-[#0F1D17]/40 to-[#0F1D17]/60" />

            {/* Animated Stage Truss & Botanical Emerald Spotlight Cones */}
            <svg
              viewBox="0 0 800 460"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              <defs>
                <linearGradient id="stageGreenBeam" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#9ED4A8" stopOpacity="0.46" />
                  <stop offset="65%" stopColor="#1E6B45" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#0F1D17" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Overhead Rigging Truss Line */}
              <line
                x1="32"
                y1="28"
                x2="768"
                y2="28"
                stroke="#F7F9F5"
                strokeOpacity="0.28"
                strokeWidth="1.5"
                strokeDasharray="6 4"
              />
              <circle cx="190" cy="28" r="4" fill="#9ED4A8" />
              <circle cx="400" cy="28" r="4" fill="#5CB87E" />
              <circle cx="610" cy="28" r="4" fill="#9ED4A8" />

              {/* Left Articulated Spotlight Cone */}
              <g
                className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transformOrigin: "190px 28px",
                  transform: `rotate(${activeCue.beamAngleLeft}deg)`,
                  opacity: activeCue.warmthOpacity,
                }}
              >
                <polygon
                  points="190,28 50,460 330,460"
                  fill="url(#stageGreenBeam)"
                  className="animate-beam-sway"
                />
              </g>

              {/* Right Articulated Spotlight Cone */}
              <g
                className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transformOrigin: "610px 28px",
                  transform: `rotate(${activeCue.beamAngleRight}deg)`,
                  opacity: activeCue.warmthOpacity,
                }}
              >
                <polygon
                  points="610,28 470,460 750,460"
                  fill="url(#stageGreenBeam)"
                  className="animate-beam-sway-counter"
                />
              </g>

              {/* Corner Framing Reticles */}
              <path
                d="M24 44 L24 24 L44 24 M756 24 L776 24 L776 44 M24 416 L24 436 L44 436 M756 436 L776 436 L776 416"
                fill="none"
                stroke="#F7F9F5"
                strokeOpacity="0.4"
                strokeWidth="1.2"
              />
            </svg>

            {/* Top Stage Rig Telemetry Overlay */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 pt-4 sm:pt-5 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#F7F9F5]/85">
              <span className="inline-flex items-center gap-2 bg-[#0F1D17]/85 border border-[#F7F9F5]/20 px-2.5 py-1">
                <span className="h-1.5 w-1.5 bg-[#5CB87E] animate-beacon" />
                ExcelSheet Live Stage · Cue Simulator
              </span>
              <span className="bg-[#0F1D17]/85 border border-[#F7F9F5]/20 px-2.5 py-1 text-[#9ED4A8]">
                {activeCue.timeOffset}
              </span>
            </div>

            {/* Bottom Split-Flap Cue Readout */}
            <div
              key={activeCue.id}
              className="relative z-10 mt-14 sm:mt-20 p-4 sm:p-7 animate-split-flap"
            >
              <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[#9ED4A8]">
                {activeCue.code} — {activeCue.label}
              </p>
              <h2 className="mt-1.5 font-display text-xl sm:text-3xl font-medium leading-tight text-[#F7F9F5]">
                {activeCue.headline}
              </h2>
              <p className="mt-2 max-w-xl text-xs sm:text-sm leading-relaxed text-[#F7F9F5]/80">
                {activeCue.summary}
              </p>

              {/* Live Production Telemetry Row */}
              <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[#F7F9F5]/15 pt-3.5 font-mono text-[10px] sm:text-[11px]">
                <div>
                  <span className="block text-[8px] sm:text-[9px] uppercase tracking-[0.14em] text-[#F7F9F5]/55">
                    Stage Draw
                  </span>
                  <span className="text-[#F7F9F5]">{activeCue.rigPower}</span>
                </div>
                <div>
                  <span className="block text-[8px] sm:text-[9px] uppercase tracking-[0.14em] text-[#F7F9F5]/55">
                    Precision
                  </span>
                  <span className="text-[#5CB87E]">{activeCue.cueSync}</span>
                </div>
                <div>
                  <span className="block text-[8px] sm:text-[9px] uppercase tracking-[0.14em] text-[#F7F9F5]/55">
                    Floor State
                  </span>
                  <span className="text-[#F7F9F5]">{activeCue.guestFlow}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Cue-Selector Console Strip */}
          <div className="bg-[#162920] p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#F7F9F5]/65">
              <span>Interactive Cue-to-Cue Console (Click to Scrub Stage)</span>
              <button
                type="button"
                onClick={() => setAutoCycle((v) => !v)}
                className="cursor-pointer border border-[#F7F9F5]/20 px-2 py-0.5 text-[10px] text-[#9ED4A8] hover:bg-[#F7F9F5]/10"
              >
                {autoCycle ? "AUTO: ON" : "AUTO: PAUSED"}
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {CUE_PHASES.map((cue, idx) => {
                const isActive = idx === activeCueIndex;
                return (
                  <button
                    key={cue.id}
                    type="button"
                    onClick={() => handleSelectCue(idx)}
                    className={`clip-chamfer-sm cursor-pointer text-left px-3 py-2.5 transition-all duration-300 border ${
                      isActive
                        ? "bg-[#1E6B45] border-[#5CB87E] text-[#F7F9F5]"
                        : "bg-[#0F1D17] border-[#F7F9F5]/14 text-[#F7F9F5]/70 hover:border-[#5CB87E]/55 hover:text-[#F7F9F5]"
                    }`}
                  >
                    <span className="block font-mono text-[9px] uppercase tracking-[0.16em] opacity-85">
                      {cue.code}
                    </span>
                    <span className="mt-0.5 block font-sans text-xs font-medium truncate">
                      {cue.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Continuous Show-Log Marquee */}
      <div className="border-t border-[#0F1D17]/15 bg-[#0F1D17] text-[#F7F9F5] overflow-hidden py-3">
        <div className="flex w-max animate-marquee whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.22em]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} className="inline-flex items-center">
              <span className="px-6">{item}</span>
              <span className="h-1.5 w-1.5 bg-[#5CB87E]" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
