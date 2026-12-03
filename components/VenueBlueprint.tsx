"use client";

import React, { useState } from "react";
import { StageButton } from "./StageButton";

interface VenuePreset {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  capacity: string;
  riggingLoad: string;
  turnaround: string;
  fohChannels: string;
  acousticTarget: string;
  notes: string;
}

const VENUE_PRESETS: VenuePreset[] = [
  {
    id: "summit",
    code: "CAD S-01",
    name: "Global Leadership Summit",
    subtitle: "Raked Auditorium + Dual Translation Booths",
    capacity: "1,400 Seated",
    riggingLoad: "14.8 Tons / 68 Points",
    turnaround: "16 Hours Load-In",
    fohChannels: "48ch Dante + Dual Fiber",
    acousticTarget: "RT60 ≤ 0.9s · ±1.5dB",
    notes:
      "Angled oak lectern thrust places keynote speakers inside the room's focal sweet spot while FOH and Show Caller desks sit cleanly centered on the rear sightline axis.",
  },
  {
    id: "gala",
    code: "CAD G-04",
    name: "Black-Tie Cultural Gala",
    subtitle: "Vaulted Banquet Hall + Acoustic Chamber Stage",
    capacity: "480 Banquet",
    riggingLoad: "6.2 Tons (Zero Ceiling Drill)",
    turnaround: "10 Hours Load-In",
    fohChannels: "32ch Cardioid Array",
    acousticTarget: "Warm Natural Decay 1.3s",
    notes:
      "Free-standing ballast columns protect heritage masonry while concealed 2.4m rear service corridors let 48 waitstaff execute a synchronized 6-minute plated service drop.",
  },
  {
    id: "festival",
    code: "CAD F-09",
    name: "Open-Air Civic Stage",
    subtitle: "Cantilever Roof Truss + Dual Egress Promenade",
    capacity: "5,000 Standing",
    riggingLoad: "28.4 Tons Ballast Rated",
    turnaround: "36 Hours Build",
    fohChannels: "64ch Weatherproof Matrix",
    acousticTarget: "Zero Spill Beyond 180m",
    notes:
      "Delay audio towers and wind-rated ballast towers create crystal-clear speech intelligibility across the courtyard without breaching neighborhood dB thresholds.",
  },
  {
    id: "pavilion",
    code: "CAD P-12",
    name: "360° Brand Pavilion",
    subtitle: "In-the-Round Kinetic Deck + Acoustic Baffles",
    capacity: "650 Rotating",
    riggingLoad: "11.2 Tons Circular Grid",
    turnaround: "14 Hours Load-In",
    fohChannels: "Spatial 360° Bus",
    acousticTarget: "Isolation -28dB Shell",
    notes:
      "Hexagonal timber stage opens sightlines from every angle; overhead circular truss conceals 36 automated pin-spots and dual wireless camera tracking rails.",
  },
];

export function VenueBlueprint() {
  const [activeId, setActiveId] = useState<string>("summit");
  const preset =
    VENUE_PRESETS.find((p) => p.id === activeId) ?? VENUE_PRESETS[0];

  return (
    <section
      id="venue-blueprint"
      className="border-b border-[#151912]/8 bg-[#FFFFFF] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 sm:pb-14 border-b border-[#151912]/8">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#AFCA07]/45 bg-[#AFCA07]/15 px-3.5 py-1 font-mono text-xs font-semibold text-[#3F4B00]">
             Spatial Architecture &amp; CAD Plotting
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-5xl lg:text-[52px] font-bold tracking-[-0.03em] leading-[1.06] text-[#151912]">
              Every room plotted{" "}
              <span className="text-[#5D6E00]">
                before a single roadcase rolls.
              </span>
            </h2>
          </div>

          {/* Preset Switcher Pills */}
          <div className="flex  gap-1 rounded-2xl sm:rounded-full bg-[#F1F3EB] p-1.5 border border-[#151912]/8">
            {VENUE_PRESETS.map((item) => {
              const isSelected = item.id === preset.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`cursor-pointer rounded-full px-4 py-2 font-mono text-xs sm:text-sm font-semibold capitalize transition-all duration-200 ${
                    isSelected
                      ? "bg-[#AFCA07] text-[#151912] shadow-sm border-2 border-gray-500"
                      : "text-[#4A5244] hover:text-[#151912]"
                  }`}
                >
                  {item.id}
                </button>
              );
            })}
          </div>
        </div>

        {/* Blueprint Canvas + Spec Card */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 rounded-3xl border border-[#151912]/10 bg-[#FAFBF7] p-4 sm:p-6 shadow-[0_20px_50px_rgba(21,25,18,0.05)]">
          {/* Left Animated CAD Floorplan (dark drafting viewport inside light frame) */}
          <div className="lg:col-span-7 rounded-2xl bg-[#161B15] text-white p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-white/70">
              <span>CAD Layer: Stage · Rigging · Sightlines</span>
              <span className="rounded-full bg-[#AFCA07]/20 px-3 py-1 font-semibold text-[#D7EC4F]">
                Scale 1:100 · {preset.code}
              </span>
            </div>

            <div className="mt-4 relative aspect-[4/3] sm:aspect-[16/10] w-full rounded-xl border border-white/10 bg-[#10140F] blueprint-grid p-3 sm:p-4">
              <svg
                key={preset.id}
                viewBox="0 0 640 400"
                className="h-full w-full"
                role="img"
                aria-label={`Architectural floorplan for ${preset.name}`}
              >
                <rect
                  x="28"
                  y="24"
                  width="584"
                  height="352"
                  rx="14"
                  fill="none"
                  stroke="#F4F6F0"
                  strokeOpacity="0.25"
                  strokeWidth="1.4"
                />

                {preset.id === "summit" && (
                  <g>
                    <polygon
                      points="180,44 460,44 490,115 150,115"
                      fill="#AFCA07"
                      fillOpacity="0.2"
                      stroke="#AFCA07"
                      strokeWidth="2.4"
                      className="animate-blueprint-stroke"
                    />
                    <path
                      d="M150 115 L70 330 M490 115 L570 330 M320 95 L320 345"
                      stroke="#D7EC4F"
                      strokeWidth="1.5"
                      strokeDasharray="6 4"
                      className="animate-blueprint-stroke"
                    />
                    {[155, 195, 235, 275, 315].map((y, idx) => (
                      <path
                        key={y}
                        d={`M ${145 - idx * 14} ${y} Q 320 ${y + 22} ${
                          495 + idx * 14
                        } ${y}`}
                        fill="none"
                        stroke="#F4F6F0"
                        strokeOpacity="0.6"
                        strokeWidth="1.6"
                        className="animate-blueprint-stroke"
                      />
                    ))}
                    <rect
                      x="255"
                      y="333"
                      width="130"
                      height="26"
                      rx="13"
                      fill="#161B15"
                      stroke="#D7EC4F"
                      strokeWidth="1.5"
                    />
                    <text
                      x="320"
                      y="350"
                      textAnchor="middle"
                      fill="#D7EC4F"
                      fontSize="11"
                      fontFamily='Georgia, "Times New Roman", serif'
                      fontWeight={700}
                    >
                      FOH / SHOW CALLER
                    </text>
                  </g>
                )}

                {preset.id === "gala" && (
                  <g>
                    <rect
                      x="230"
                      y="44"
                      width="180"
                      height="56"
                      rx="10"
                      fill="#AFCA07"
                      fillOpacity="0.2"
                      stroke="#AFCA07"
                      strokeWidth="2.4"
                      className="animate-blueprint-stroke"
                    />
                    {[120, 210, 380, 470].map((x) => (
                      <rect
                        key={x}
                        x={x}
                        y="138"
                        width="48"
                        height="176"
                        rx="8"
                        fill="#F4F6F0"
                        fillOpacity="0.07"
                        stroke="#F4F6F0"
                        strokeOpacity="0.65"
                        strokeWidth="1.5"
                        className="animate-blueprint-stroke"
                      />
                    ))}
                    <line
                      x1="320"
                      y1="100"
                      x2="320"
                      y2="345"
                      stroke="#D7EC4F"
                      strokeWidth="1.6"
                      strokeDasharray="5 5"
                      className="animate-blueprint-stroke"
                    />
                    <rect
                      x="54"
                      y="334"
                      width="532"
                      height="26"
                      rx="13"
                      fill="#D7EC4F"
                      fillOpacity="0.14"
                      stroke="#D7EC4F"
                      strokeWidth="1.5"
                    />
                    <text
                      x="320"
                      y="351"
                      textAnchor="middle"
                      fill="#D7EC4F"
                      fontSize="11"
                      fontFamily='Georgia, "Times New Roman", serif'
                      fontWeight={700}
                    >
                      ISOLATED CULINARY &amp; SERVICE CORRIDOR
                    </text>
                  </g>
                )}

                {preset.id === "festival" && (
                  <g>
                    <polygon
                      points="150,40 490,40 520,108 120,108"
                      fill="#AFCA07"
                      fillOpacity="0.22"
                      stroke="#AFCA07"
                      strokeWidth="2.4"
                      className="animate-blueprint-stroke"
                    />
                    <rect
                      x="140"
                      y="215"
                      width="24"
                      height="24"
                      rx="6"
                      fill="#D7EC4F"
                      fillOpacity="0.25"
                      stroke="#D7EC4F"
                      strokeWidth="1.6"
                    />
                    <rect
                      x="476"
                      y="215"
                      width="24"
                      height="24"
                      rx="6"
                      fill="#D7EC4F"
                      fillOpacity="0.25"
                      stroke="#D7EC4F"
                      strokeWidth="1.6"
                    />
                    {[150, 210, 270, 325].map((r) => (
                      <path
                        key={r}
                        d={`M ${320 - r * 0.75} ${108 + r * 0.3} Q 320 ${
                          108 + r * 0.85
                        } ${320 + r * 0.75} ${108 + r * 0.3}`}
                        fill="none"
                        stroke="#F4F6F0"
                        strokeOpacity="0.52"
                        strokeWidth="1.5"
                        className="animate-blueprint-stroke"
                      />
                    ))}
                    <path
                      d="M52 140 L52 340 M588 140 L588 340"
                      stroke="#AFCA07"
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeOpacity="0.78"
                    />
                    <text
                      x="320"
                      y="356"
                      textAnchor="middle"
                      fill="#F4F6F0"
                      fillOpacity="0.8"
                      fontSize="11"
                      fontFamily='Georgia, "Times New Roman", serif'
                      fontWeight={700}
                    >
                      DUAL PERIMETER EGRESS + DELAY TOWER GRID
                    </text>
                  </g>
                )}

                {preset.id === "pavilion" && (
                  <g>
                    <polygon
                      points="320,105 425,165 425,245 320,305 215,245 215,165"
                      fill="#AFCA07"
                      fillOpacity="0.2"
                      stroke="#AFCA07"
                      strokeWidth="2.4"
                      className="animate-blueprint-stroke"
                    />
                    <polygon
                      points="320,72 465,152 465,258 320,338 175,258 175,152"
                      fill="none"
                      stroke="#D7EC4F"
                      strokeWidth="1.6"
                      strokeDasharray="6 4"
                      className="animate-blueprint-stroke"
                    />
                    <line
                      x1="100"
                      y1="205"
                      x2="540"
                      y2="205"
                      stroke="#F4F6F0"
                      strokeOpacity="0.32"
                      strokeWidth="1.2"
                    />
                    <line
                      x1="320"
                      y1="50"
                      x2="320"
                      y2="360"
                      stroke="#F4F6F0"
                      strokeOpacity="0.32"
                      strokeWidth="1.2"
                    />
                    <text
                      x="320"
                      y="209"
                      textAnchor="middle"
                      fill="#F4F6F0"
                      fontSize="12"
                      fontFamily='Georgia, "Times New Roman", serif'
                      fontWeight={700}
                    >
                      360° KINETIC DECK
                    </text>
                  </g>
                )}

                <text
                  x="44"
                  y="48"
                  fill="#F4F6F0"
                  fillOpacity="0.65"
                  fontSize="11"
                  fontFamily='Georgia, "Times New Roman", serif'
                  fontWeight={700}
                >
                  NORTH // MAIN RIG
                </text>
              </svg>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-5 font-mono text-xs text-white/75">
              <span className="inline-flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#AFCA07]" /> Stage
                / Truss Deck
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#D7EC4F]" /> FOH
                &amp; Acoustic Zones
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full border border-white/70" />{" "}
                Guest Sightlines
              </span>
            </div>
          </div>

          {/* Right Technical Spec Card */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl bg-white p-6 sm:p-8 border border-[#151912]/8">
            <div key={preset.id} className="animate-split-flap">
              <span className="inline-block rounded-full bg-[#AFCA07]/20 px-3 py-1 font-mono text-xs font-bold text-[#3F4B00]">
                {preset.code} · Specification
              </span>
              <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[#151912]">
                {preset.name}
              </h3>
              <p className="mt-1.5 font-mono text-xs sm:text-sm text-[#707968]">
                {preset.subtitle}
              </p>

              <p className="mt-4 text-base leading-relaxed text-[#4A5244]">
                {preset.notes}
              </p>

              <dl className="mt-6 divide-y divide-[#151912]/8 border-y border-[#151912]/8 font-mono text-xs sm:text-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-3.5">
                  <dt className="text-[#707968]">Room Capacity</dt>
                  <dd className="font-bold text-[#151912]">{preset.capacity}</dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-3.5">
                  <dt className="text-[#707968]">Rigging &amp; Ballast</dt>
                  <dd className="font-bold text-[#151912]">
                    {preset.riggingLoad}
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-3.5">
                  <dt className="text-[#707968]">Turnaround Window</dt>
                  <dd className="font-bold text-[#4E5C00]">
                    {preset.turnaround}
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-3.5">
                  <dt className="text-[#707968]">FOH Signal Bus</dt>
                  <dd className="font-bold text-[#151912]">
                    {preset.fohChannels}
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-3.5">
                  <dt className="text-[#707968]">Acoustic Target</dt>
                  <dd className="font-bold text-[#151912]">
                    {preset.acousticTarget}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-7">
              <StageButton
                variant="chamfer"
                tone="dark"
                href="#commission-brief"
                className="w-full sm:w-auto"
              >
                Request Custom CAD Plot
              </StageButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
