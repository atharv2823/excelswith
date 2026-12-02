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
    code: "Cue 01",
    timeOffset: "T-08:00:00",
    label: "Load-In & Truss",
    department: "CH-03 · Rigging & Power",
    headline: "140 rigged ceiling points calibrated before dawn.",
    summary:
      "PE-stamped structural plots, silent chain hoists, and redundant 400A three-phase distribution laid cleanly beneath oak floor channels.",
    rigPower: "18.4 kW / Load",
    cueSync: "±0.2 mm Laser",
    guestFlow: "Crew Only (42)",
    beamAngleLeft: -16,
    beamAngleRight: 18,
    warmthOpacity: 0.42,
  },
  {
    id: "acoustic",
    code: "Cue 02",
    timeOffset: "T-02:30:00",
    label: "Acoustic Check",
    department: "CH-02 · AV & Lighting",
    headline: "Balanced stage wash tuned cleanly to room reverb.",
    summary:
      "Time-aligned line arrays swept across seating rakes while stage focus narrows to crisp architectural edge beams—zero glare, zero hum.",
    rigPower: "32.8 kW / Wash",
    cueSync: "±0.3 s Timecode",
    guestFlow: "Rehearsal Hold",
    beamAngleLeft: -8,
    beamAngleRight: 10,
    warmthOpacity: 0.65,
  },
  {
    id: "ingress",
    code: "Cue 03",
    timeOffset: "T-00:45:00",
    label: "Guest Ingress",
    department: "CH-04 · Hospitality",
    headline: "1,400 guests seated in 19 minutes without a queue.",
    summary:
      "Color-coded usher corridors, credentialed VIP green-room escorts, and ambient foyer soundscapes that pull energy toward the stage.",
    rigPower: "41.0 kW / House",
    cueSync: "74 Pax / Min",
    guestFlow: "1,400 Guests",
    beamAngleLeft: -12,
    beamAngleRight: 14,
    warmthOpacity: 0.78,
  },
  {
    id: "keynote",
    code: "Cue 04",
    timeOffset: "T+00:00:00",
    label: "Keynote Live",
    department: "CH-01 · Show Caller",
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
  "ExcelSwith Live · Nordic Architecture Biennale · 4,200 Pax",
  "Global Foundry Summit · Geneva",
  "Solstice Philharmonic Gala · 640 Seats",
  "Monolith Design Pavilion · Milan",
  "Meridian Energy Forum · Singapore",
  "Harbourfront Cultural Conclave · 8,500 Pax",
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
      className="relative overflow-hidden border-b border-[#151912]/8 bg-[#F9FAF6] studio-dots studio-aura"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24">
        {/* Subtle Studio Location & Precision Pill Bar */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-3 rounded-full border border-[#151912]/8 bg-white/85 px-5 py-2.5 shadow-[0_2px_12px_rgba(21,25,18,0.03)] backdrop-blur-sm">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-[#AFCA07] animate-beacon" />
            <span className="truncate font-mono text-xs text-[#4A5244]">
              ExcelSwith Production House · Est. 2016 · Mumbai · Zurich · London
            </span>
          </div>
          <div className="hidden md:flex shrink-0 items-center gap-5 font-mono text-xs text-[#707968]">
            <span>Cue Precision: ±0.3s</span>
            <span className="rounded-full bg-[#AFCA07]/20 px-2.5 py-0.5 font-semibold text-[#3F4B00]">
              99.8% On-Time Turnover
            </span>
          </div>
        </div>

        {/* Main Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="mb-6 inline-flex max-w-full flex-wrap items-center gap-2.5 rounded-full border border-[#AFCA07]/45 bg-[#AFCA07]/15 px-4 py-1.5 animate-curtain">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#3F4B00]">
                  {activeCue.code}
                </span>
                <span className="h-3.5 w-[1px] bg-[#151912]/15" />
                <span className="font-mono text-xs font-medium text-[#151912]">
                  {activeCue.department}
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-6xl xl:text-[68px] font-bold leading-[1.02] tracking-[-0.03em] text-[#151912] animate-curtain">
                We run the room{" "}
                <span className="relative inline-block">
                  <span className="relative z-10">down to the second.</span>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1 sm:bottom-2 left-0 right-0 h-3 sm:h-4 rounded-full bg-[#AFCA07]/55 -z-0"
                  />
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-lg sm:text-xl leading-relaxed text-[#4A5244]">
                ExcelSwith is a field-tested event production team of show
                callers, structural riggers, spatial architects, and hospitality
                leads. No guesswork backstage—just disciplined craft that lets
                your audience feel every moment effortlessly.
              </p>

              {/* Soft Rounded Pill Action Buttons */}
              <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5">
                <StageButton
                  variant="ticket"
                  tone="emerald"
                  cueTag="Stage 26"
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

            {/* Clean Rounded Operational Proof Cards */}
            <div className="mt-10 sm:mt-12 grid grid-cols-3 gap-3 sm:gap-4">
              <div className="rounded-2xl border border-[#151912]/8 bg-white p-4 sm:p-5 shadow-[0_4px_18px_rgba(21,25,18,0.03)]">
                <p className="font-mono text-xs text-[#707968]">Live Shows</p>
                <p className="mt-1.5 font-display text-2xl sm:text-4xl font-bold text-[#151912]">
                  340+
                </p>
              </div>
              <div className="rounded-2xl border border-[#AFCA07]/45 bg-[#AFCA07]/12 p-4 sm:p-5 shadow-[0_4px_18px_rgba(175,202,7,0.08)]">
                <p className="font-mono text-xs text-[#3F4B00]">Cue Sync</p>
                <p className="mt-1.5 font-display text-2xl sm:text-4xl font-bold text-[#151912]">
                  ±0.3s
                </p>
              </div>
              <div className="rounded-2xl border border-[#151912]/8 bg-white p-4 sm:p-5 shadow-[0_4px_18px_rgba(21,25,18,0.03)]">
                <p className="font-mono text-xs text-[#707968]">Field Crew</p>
                <p className="mt-1.5 font-display text-2xl sm:text-4xl font-bold text-[#151912]">
                  48 Leads
                </p>
              </div>
            </div>
          </div>

          {/* Right Interactive Live Stage & Cue Console Card */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-[#151912]/10 bg-white p-3 sm:p-4 shadow-[0_24px_64px_rgba(21,25,18,0.09)]">
              {/* Visual Stage Frame */}
              <div className="relative flex min-h-[380px] sm:min-h-[430px] flex-col justify-between overflow-hidden rounded-2xl bg-[#151912]">
                <Image
                  src="/images/hero-stage.jpg"
                  alt="Architectural summit pavilion prepared for ExcelSwith live event production"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-700 ease-out"
                  style={{
                    transform: `scale(${1 + activeCueIndex * 0.018})`,
                  }}
                />

                {/* Soft Natural Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#151912]/90 via-[#151912]/30 to-[#151912]/45" />

                {/* Subtle Animated Spotlight Cones */}
                <svg
                  viewBox="0 0 800 460"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                >
                  <defs>
                    <linearGradient
                      id="stageGreenBeam"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="#E1F26B" stopOpacity="0.45" />
                      <stop
                        offset="65%"
                        stopColor="#AFCA07"
                        stopOpacity="0.16"
                      />
                      <stop offset="100%" stopColor="#151912" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  <circle cx="190" cy="24" r="4.5" fill="#E1F26B" />
                  <circle cx="400" cy="24" r="4.5" fill="#AFCA07" />
                  <circle cx="610" cy="24" r="4.5" fill="#E1F26B" />

                  <g
                    className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{
                      transformOrigin: "190px 24px",
                      transform: `rotate(${activeCue.beamAngleLeft}deg)`,
                      opacity: activeCue.warmthOpacity,
                    }}
                  >
                    <polygon
                      points="190,24 50,460 330,460"
                      fill="url(#stageGreenBeam)"
                      className="animate-beam-sway"
                    />
                  </g>

                  <g
                    className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{
                      transformOrigin: "610px 24px",
                      transform: `rotate(${activeCue.beamAngleRight}deg)`,
                      opacity: activeCue.warmthOpacity,
                    }}
                  >
                    <polygon
                      points="610,24 470,460 750,460"
                      fill="url(#stageGreenBeam)"
                      className="animate-beam-sway-counter"
                    />
                  </g>
                </svg>

                {/* Top Stage Pill Overlay */}
                <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 p-4 sm:p-5 font-mono text-xs text-white">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#151912]/70 backdrop-blur-md border border-white/15 px-3.5 py-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#AFCA07] animate-beacon" />
                    Live Cue Simulator
                  </span>
                  <span className="rounded-full bg-[#AFCA07] px-3.5 py-1.5 font-bold text-[#151912]">
                    {activeCue.timeOffset}
                  </span>
                </div>

                {/* Bottom Frosted Glass Readout Card */}
                <div
                  key={activeCue.id}
                  className="relative z-10 m-3 sm:m-4 rounded-2xl bg-[#151912]/75 backdrop-blur-md border border-white/15 p-4 sm:p-6 text-white animate-split-flap"
                >
                  <p className="font-mono text-xs font-semibold text-[#D7EC4F]">
                    {activeCue.code} · {activeCue.label}
                  </p>
                  <h2 className="mt-1.5 font-display text-xl sm:text-2xl font-bold leading-snug">
                    {activeCue.headline}
                  </h2>
                  <p className="mt-2 text-sm sm:text-base leading-relaxed text-white/80">
                    {activeCue.summary}
                  </p>

                  <div className="mt-4 grid grid-cols-3 gap-3 border-t border-white/15 pt-3.5 font-mono text-xs">
                    <div>
                      <span className="block text-white/60">Stage Draw</span>
                      <span className="mt-0.5 block font-semibold">
                        {activeCue.rigPower}
                      </span>
                    </div>
                    <div>
                      <span className="block text-white/60">Precision</span>
                      <span className="mt-0.5 block font-semibold text-[#D7EC4F]">
                        {activeCue.cueSync}
                      </span>
                    </div>
                    <div>
                      <span className="block text-white/60">Floor State</span>
                      <span className="mt-0.5 block font-semibold">
                        {activeCue.guestFlow}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Smooth Rounded Segmented Cue Scrubber */}
              <div className="mt-3 rounded-2xl bg-[#F1F3EB] p-3 sm:p-3.5">
                <div className="mb-2.5 flex items-center justify-between px-1 font-mono text-xs text-[#4A5244]">
                  <span>Interactive Cue Scrubber</span>
                  <button
                    type="button"
                    onClick={() => setAutoCycle((v) => !v)}
                    className="cursor-pointer rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#151912] border border-[#151912]/10 hover:border-[#AFCA07] transition-colors"
                  >
                    {autoCycle ? "Auto: On" : "Auto: Paused"}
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
                        className={`cursor-pointer rounded-xl text-left px-3.5 py-2.5 transition-all duration-200 border ${
                          isActive
                            ? "bg-[#AFCA07] border-[#AFCA07] text-[#151912] shadow-sm"
                            : "bg-white border-[#151912]/8 text-[#4A5244] hover:border-[#AFCA07] hover:text-[#151912]"
                        }`}
                      >
                        <span className="block font-mono text-[11px] font-bold opacity-80">
                          {cue.code}
                        </span>
                        <span className="mt-0.5 block font-sans text-xs sm:text-sm font-semibold truncate">
                          {cue.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tasteful Light Stone Show-Log Marquee */}
      <div className="border-t border-[#151912]/8 bg-[#F1F3EB] text-[#4A5244] overflow-hidden py-3.5">
        <div className="flex w-max animate-marquee whitespace-nowrap font-mono text-xs sm:text-sm font-medium tracking-wide">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} className="inline-flex items-center">
              <span className="px-6">{item}</span>
              <span className="h-2 w-2 rounded-full bg-[#AFCA07]" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
