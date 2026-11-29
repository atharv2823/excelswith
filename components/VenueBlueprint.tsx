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
    code: "CAD-01",
    name: "Keynote & Leadership Summit",
    subtitle: "Wide-rake theatre seating · dual acoustic arrays · VIP green room",
    capacity: "1,400 Seated",
    riggingLoad: "4.8 Tons / 32 Points",
    turnaround: "18 Hours Load-In",
    fohChannels: "96 Dante / Dual RF",
    acousticTarget: "0.75s RT60 Speech",
    notes:
      "Sightlines calculated at 14° vertical dispersion so rear balcony guests see speaker facial expression without visual obstruction.",
  },
  {
    id: "gala",
    code: "CAD-02",
    name: "Vaulted Gala & Cultural Dinner",
    subtitle: "Runway banquet aisles · 2700K pin-spot grid · silent service doors",
    capacity: "480 Banquet",
    riggingLoad: "2.2 Tons / 18 Points",
    turnaround: "11 Hours Load-In",
    fohChannels: "48 Warm Line Array",
    acousticTarget: "68 dBA Dinner Floor",
    notes:
      "Service pantry paths isolated completely behind acoustic timber baffles so 480 plated courses drop simultaneously in 6 minutes.",
  },
  {
    id: "festival",
    code: "CAD-03",
    name: "Open-Air Cultural Grounds",
    subtitle: "360° perimeter crowd flow · dual delay towers · weather-rated truss",
    capacity: "8,500 Standing",
    riggingLoad: "14.5 Tons / Ground Support",
    turnaround: "42 Hours Build",
    fohChannels: "128 Fiber Redundant",
    acousticTarget: "98 dBC Boundary Cap",
    notes:
      "Cardioid sub-arrays and staggered egress gates prevent crowd compression while maintaining crisp municipal boundary decibel limits.",
  },
  {
    id: "pavilion",
    code: "CAD-04",
    name: "Brand Pavilion & Reveal",
    subtitle: "360° architectural island · kinetic ceiling scrim · tactile press pit",
    capacity: "320 Curated",
    riggingLoad: "3.1 Tons / 24 Motorized",
    turnaround: "14 Hours Load-In",
    fohChannels: "64 Spatial Ambisonic",
    acousticTarget: "0.55s Studio Dry",
    notes:
      "Motorized acoustic scrims lift on SMPTE timecode to transform an intimate briefing chamber into a full-scale showcase floor.",
  },
];

export function VenueBlueprint() {
  const [activeId, setActiveId] = useState<string>("summit");
  const preset =
    VENUE_PRESETS.find((p) => p.id === activeId) ?? VENUE_PRESETS[0];

  return (
    <section
      id="venue-blueprint"
      className="border-b border-[#0F1D17]/15 bg-[#EEF2EC] py-14 sm:py-20 lg:py-28 drafting-grid"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 sm:pb-10 border-b border-[#0F1D17]/12">
          <div>
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#1E6B45]">
              03 // Spatial Architecture &amp; CAD Plotting
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#0F1D17]">
              Every room plotted{" "}
              <span className="italic font-normal text-[#52645A]">
                before a single roadcase rolls.
              </span>
            </h2>
          </div>

          {/* Preset Switcher Tabs (non-curved chamfered) */}
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
            {VENUE_PRESETS.map((item) => {
              const isSelected = item.id === preset.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`clip-chamfer-sm cursor-pointer px-3 sm:px-4 py-2.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.15em] border transition-colors duration-200 ${
                    isSelected
                      ? "bg-[#0F1D17] text-[#F7F9F5] border-[#0F1D17]"
                      : "bg-[#F7F9F5] text-[#0F1D17] border-[#0F1D17]/20 hover:border-[#1E6B45]"
                  }`}
                >
                  <span className="mr-1.5 sm:mr-2 text-[#5CB87E]">{item.code}</span>
                  {item.id}
                </button>
              );
            })}
          </div>
        </div>

        {/* Blueprint Canvas + Spec Sheet */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 border border-[#0F1D17]/15 bg-[#F7F9F5]">
          {/* Left Animated CAD Floorplan */}
          <div className="lg:col-span-7 relative bg-[#0F1D17] text-[#F7F9F5] p-4 sm:p-6 lg:p-8 border-b lg:border-b-0 lg:border-r border-[#0F1D17]/15 overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.15em] sm:tracking-[0.18em] text-[#F7F9F5]/65">
              <span>CAD LAYER: STAGE + RIGGING + SIGHTLINES</span>
              <span className="text-[#9ED4A8]">SCALE 1:100 · {preset.code}</span>
            </div>

            <div className="mt-4 sm:mt-6 relative aspect-[4/3] sm:aspect-[16/10] w-full border border-[#F7F9F5]/15 bg-[#12231B] drafting-grid-dark p-2.5 sm:p-4">
              <svg
                key={preset.id}
                viewBox="0 0 640 400"
                className="h-full w-full"
                role="img"
                aria-label={`Architectural floorplan for ${preset.name}`}
              >
                {/* Outer Architectural Perimeter */}
                <rect
                  x="28"
                  y="24"
                  width="584"
                  height="352"
                  fill="none"
                  stroke="#F7F9F5"
                  strokeOpacity="0.25"
                  strokeWidth="1.2"
                />

                {/* Stage & Truss Geometry per Format */}
                {preset.id === "summit" && (
                  <g>
                    <polygon
                      points="180,44 460,44 490,115 150,115"
                      fill="#5CB87E"
                      fillOpacity="0.16"
                      stroke="#5CB87E"
                      strokeWidth="2"
                      className="animate-blueprint-stroke"
                    />
                    <path
                      d="M150 115 L70 330 M490 115 L570 330 M320 95 L320 345"
                      stroke="#9ED4A8"
                      strokeWidth="1.3"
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
                        stroke="#F7F9F5"
                        strokeOpacity="0.55"
                        strokeWidth="1.5"
                        className="animate-blueprint-stroke"
                      />
                    ))}
                    <rect
                      x="265"
                      y="335"
                      width="110"
                      height="24"
                      fill="#0F1D17"
                      stroke="#9ED4A8"
                      strokeWidth="1.5"
                    />
                    <text
                      x="320"
                      y="351"
                      textAnchor="middle"
                      fill="#9ED4A8"
                      fontSize="10"
                      fontFamily="monospace"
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
                      fill="#5CB87E"
                      fillOpacity="0.16"
                      stroke="#5CB87E"
                      strokeWidth="2"
                      className="animate-blueprint-stroke"
                    />
                    {[120, 210, 380, 470].map((x) => (
                      <rect
                        key={x}
                        x={x}
                        y="138"
                        width="48"
                        height="176"
                        fill="#F7F9F5"
                        fillOpacity="0.06"
                        stroke="#F7F9F5"
                        strokeOpacity="0.6"
                        strokeWidth="1.4"
                        className="animate-blueprint-stroke"
                      />
                    ))}
                    <line
                      x1="320"
                      y1="100"
                      x2="320"
                      y2="345"
                      stroke="#9ED4A8"
                      strokeWidth="1.5"
                      strokeDasharray="5 5"
                      className="animate-blueprint-stroke"
                    />
                    <rect
                      x="54"
                      y="334"
                      width="532"
                      height="26"
                      fill="#9ED4A8"
                      fillOpacity="0.14"
                      stroke="#9ED4A8"
                      strokeWidth="1.3"
                    />
                    <text
                      x="320"
                      y="351"
                      textAnchor="middle"
                      fill="#9ED4A8"
                      fontSize="10"
                      fontFamily="monospace"
                    >
                      ISOLATED CULINARY &amp; SERVICE CORRIDOR
                    </text>
                  </g>
                )}

                {preset.id === "festival" && (
                  <g>
                    <polygon
                      points="150,40 490,40 520,108 120,108"
                      fill="#5CB87E"
                      fillOpacity="0.2"
                      stroke="#5CB87E"
                      strokeWidth="2"
                      className="animate-blueprint-stroke"
                    />
                    <rect
                      x="140"
                      y="215"
                      width="24"
                      height="24"
                      fill="#9ED4A8"
                      fillOpacity="0.25"
                      stroke="#9ED4A8"
                      strokeWidth="1.5"
                    />
                    <rect
                      x="476"
                      y="215"
                      width="24"
                      height="24"
                      fill="#9ED4A8"
                      fillOpacity="0.25"
                      stroke="#9ED4A8"
                      strokeWidth="1.5"
                    />
                    {[150, 210, 270, 325].map((r) => (
                      <path
                        key={r}
                        d={`M ${320 - r * 0.75} ${108 + r * 0.3} Q 320 ${
                          108 + r * 0.85
                        } ${320 + r * 0.75} ${108 + r * 0.3}`}
                        fill="none"
                        stroke="#F7F9F5"
                        strokeOpacity="0.48"
                        strokeWidth="1.4"
                        className="animate-blueprint-stroke"
                      />
                    ))}
                    <path
                      d="M52 140 L52 340 M588 140 L588 340"
                      stroke="#8EA64B"
                      strokeWidth="6"
                      strokeOpacity="0.7"
                    />
                    <text
                      x="320"
                      y="356"
                      textAnchor="middle"
                      fill="#F7F9F5"
                      fillOpacity="0.7"
                      fontSize="10"
                      fontFamily="monospace"
                    >
                      DUAL PERIMETER EGRESS + DELAY TOWER GRID
                    </text>
                  </g>
                )}

                {preset.id === "pavilion" && (
                  <g>
                    <polygon
                      points="320,105 425,165 425,245 320,305 215,245 215,165"
                      fill="#5CB87E"
                      fillOpacity="0.18"
                      stroke="#5CB87E"
                      strokeWidth="2"
                      className="animate-blueprint-stroke"
                    />
                    <polygon
                      points="320,72 465,152 465,258 320,338 175,258 175,152"
                      fill="none"
                      stroke="#9ED4A8"
                      strokeWidth="1.5"
                      strokeDasharray="6 4"
                      className="animate-blueprint-stroke"
                    />
                    <line
                      x1="100"
                      y1="205"
                      x2="540"
                      y2="205"
                      stroke="#F7F9F5"
                      strokeOpacity="0.3"
                      strokeWidth="1"
                    />
                    <line
                      x1="320"
                      y1="50"
                      x2="320"
                      y2="360"
                      stroke="#F7F9F5"
                      strokeOpacity="0.3"
                      strokeWidth="1"
                    />
                    <text
                      x="320"
                      y="209"
                      textAnchor="middle"
                      fill="#F7F9F5"
                      fontSize="11"
                      fontFamily="monospace"
                    >
                      360° KINETIC DECK
                    </text>
                  </g>
                )}

                <text
                  x="44"
                  y="46"
                  fill="#F7F9F5"
                  fillOpacity="0.55"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  NORTH // MAIN RIG
                </text>
              </svg>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-6 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F7F9F5]/65">
              <span className="inline-flex items-center gap-2">
                <span className="h-2.5 w-2.5 bg-[#5CB87E]" /> Stage / Truss Deck
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2.5 w-2.5 bg-[#9ED4A8]" /> FOH &amp; Acoustic
                Zones
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2.5 w-2.5 border border-[#F7F9F5]/60" />{" "}
                Guest Sightlines
              </span>
            </div>
          </div>

          {/* Right Technical Spec Ledger */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
            <div key={preset.id} className="animate-split-flap">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#1E6B45]">
                {preset.code} · ARCHITECTURAL SPECIFICATION
              </span>
              <h3 className="mt-2 font-display text-3xl font-medium text-[#0F1D17]">
                {preset.name}
              </h3>
              <p className="mt-1.5 font-mono text-xs text-[#52645A]">
                {preset.subtitle}
              </p>

              <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#36463D]">
                {preset.notes}
              </p>

              <dl className="mt-6 sm:mt-8 divide-y divide-[#0F1D17]/12 border-y border-[#0F1D17]/12 font-mono text-[11px] sm:text-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-3.5">
                  <dt className="uppercase tracking-[0.14em] text-[#52645A]">
                    Room Capacity
                  </dt>
                  <dd className="font-semibold text-[#0F1D17]">
                    {preset.capacity}
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-3.5">
                  <dt className="uppercase tracking-[0.14em] text-[#52645A]">
                    Rigging &amp; Ballast
                  </dt>
                  <dd className="font-semibold text-[#0F1D17]">
                    {preset.riggingLoad}
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-3.5">
                  <dt className="uppercase tracking-[0.14em] text-[#52645A]">
                    Turnaround Window
                  </dt>
                  <dd className="font-semibold text-[#1E6B45]">
                    {preset.turnaround}
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-3.5">
                  <dt className="uppercase tracking-[0.14em] text-[#52645A]">
                    FOH Signal Bus
                  </dt>
                  <dd className="font-semibold text-[#0F1D17]">
                    {preset.fohChannels}
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-3.5">
                  <dt className="uppercase tracking-[0.14em] text-[#52645A]">
                    Acoustic Target
                  </dt>
                  <dd className="font-semibold text-[#0F1D17]">
                    {preset.acousticTarget}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8">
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
