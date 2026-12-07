"use client";

import React, { useState } from "react";
import { ServiceItem } from "@/lib/services";

interface CueStep {
  code: string;
  timecode: string;
  title: string;
  lxCue: string;
  audioCue: string;
  cameraCue: string;
  deckAction: string;
}

const SHOW_CUES: CueStep[] = [
  {
    code: "CUE 01",
    timecode: "08:45:00",
    title: "Auditorium Doors & Ambient Walk-In",
    lxCue: "LX 104 · 3200K Warm House Wash (65%)",
    audioCue: "FOH Ch 1–8 · Ambient String Stems (-18 LUFS)",
    cameraCue: "CAM 1–2 Wide Stage Beauty Shot · Tally Ready",
    deckAction: "Aisle captains open doors; VIP escort holding lounge clear.",
  },
  {
    code: "CUE 02",
    timecode: "09:00:00",
    title: "Keynote Opening Timecode Stinger",
    lxCue: "LX 118 · House to 10% + Sharp Lectern Key Spot",
    audioCue: "FOH Ch 9 · Walk-On Music Stinger + Lav Mic A Active",
    cameraCue: "CAM 3 Steadicam Track Left → Center Lectern",
    deckAction: "Confidence timer resets to 25:00; speaker released from wing.",
  },
  {
    code: "CUE 03",
    timecode: "10:15:00",
    title: "Multi-Speaker Panel Rapid Strike",
    lxCue: "LX 142 · Side IMAG Frame Dim + Center Sofa Key",
    audioCue: "FOH Ch 12–16 · 4x Handset Mics + Hot Spare B",
    cameraCue: "CAM 1/2/4 Iso Switch on Panelists",
    deckAction: "Stagehands roll pre-patched oak panel riser on silent casters (38s).",
  },
  {
    code: "CUE 04",
    timecode: "18:30:00",
    title: "Summit-to-Gala 75-Min Room Flip",
    lxCue: "LX 205 · Warm Pin-Spots + Timber Backdrop Accent",
    audioCue: "Dante Scene 04 · Gala Band + Room Delay Profile",
    cameraCue: "Crane + Jib Re-Balanced for Center Procession Aisle",
    deckAction: "16 crew convert auditorium wagons into 480-guest dining deck.",
  },
];

export function ProductionServicesSection({ service }: { service: ServiceItem }) {
  const [selectedCueIdx, setSelectedCueIdx] = useState(0);
  const [flipProgress, setFlipProgress] = useState(75);
  const cue = SHOW_CUES[selectedCueIdx];

  return (
    <section
      aria-label={`${service.title} Interactive Show Deck`}
      className="border-b border-[#151912]/8 bg-[#FFFFFF] py-16 sm:py-24 font-serif font-bold"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="pb-10 border-b border-[#151912]/8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#AFCA07]/45 bg-[#AFCA07]/15 px-3.5 py-1 text-xs font-bold text-[#3F4B00]">
              01 · Live Show-Calling &amp; Room-Flip Console
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#151912]">
              Inside the <span className="text-[#5D6E00]">Show Bible</span> &amp; scenic deck.
            </h2>
          </div>
          <span className="rounded-full bg-[#151912] px-4 py-2 text-xs font-bold text-[#AFCA07]">
            {service.channel} · {service.precisionStat}
          </span>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Interactive SMPTE Cue Deck */}
          <div className="lg:col-span-7 rounded-3xl border border-[#151912]/10 bg-[#151912] p-6 sm:p-8 text-white">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/12">
              <span className="text-xs tracking-wider uppercase text-[#D7EC4F]">
                SMPTE Cue Stack Simulator
              </span>
              <span className="rounded-full bg-[#AFCA07] px-3 py-1 text-xs font-bold text-[#151912]">
                TC {cue.timecode}
              </span>
            </div>

            <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2">
              {SHOW_CUES.map((item, idx) => {
                const active = idx === selectedCueIdx;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setSelectedCueIdx(idx)}
                    className={`cursor-pointer rounded-xl px-3 py-2.5 text-left text-xs transition-all border ${
                      active
                        ? "bg-[#AFCA07] border-[#AFCA07] text-[#151912]"
                        : "bg-white/5 border-white/15 text-white/80 hover:border-[#AFCA07]/60"
                    }`}
                  >
                    <span className="block text-[10px] opacity-80">{item.code}</span>
                    <span className="mt-0.5 block truncate">{item.timecode}</span>
                  </button>
                );
              })}
            </div>

            <div key={cue.code} className="mt-6 rounded-2xl bg-white/6 border border-white/12 p-5 sm:p-6 animate-split-flap">
              <h3 className="text-xl sm:text-2xl font-bold text-white">{cue.title}</h3>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                <div className="rounded-xl bg-[#1E241A] p-3.5 border border-white/10">
                  <span className="block text-[10px] uppercase tracking-wider text-[#AFCA07]">Lighting Desk</span>
                  <span className="mt-1 block text-white/90">{cue.lxCue}</span>
                </div>
                <div className="rounded-xl bg-[#1E241A] p-3.5 border border-white/10">
                  <span className="block text-[10px] uppercase tracking-wider text-[#AFCA07]">FOH Audio</span>
                  <span className="mt-1 block text-white/90">{cue.audioCue}</span>
                </div>
                <div className="rounded-xl bg-[#1E241A] p-3.5 border border-white/10">
                  <span className="block text-[10px] uppercase tracking-wider text-[#AFCA07]">Camera Director</span>
                  <span className="mt-1 block text-white/90">{cue.cameraCue}</span>
                </div>
                <div className="rounded-xl bg-[#1E241A] p-3.5 border border-white/10">
                  <span className="block text-[10px] uppercase tracking-wider text-[#AFCA07]">Deck &amp; Escort</span>
                  <span className="mt-1 block text-white/90">{cue.deckAction}</span>
                </div>
              </div>
            </div>
          </div>

          {/* 75-Min Room Flip Timing Panel */}
          <div className="lg:col-span-5 rounded-3xl border border-[#151912]/10 bg-[#FAFBF7] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <span className="inline-block rounded-full bg-[#AFCA07]/25 px-3 py-1 text-xs font-bold text-[#3F4B00]">
                Rapid Room Flip Choreography
              </span>
              <h3 className="mt-3 text-2xl font-bold text-[#151912]">
                Daytime Keynote → Gala Turnover
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5244]">
                Drag the turnover timeline below to inspect how pre-patched rolling scenic wagons and acoustic baffles transform a room in {flipProgress} minutes.
              </p>

              <div className="mt-6">
                <div className="flex justify-between text-xs text-[#4A5244] mb-2">
                  <span>Elapsed Turnover</span>
                  <span className="text-[#3F4B00]">{flipProgress} / 75 Min</span>
                </div>
                <input
                  type="range"
                  min={15}
                  max={75}
                  step={15}
                  value={flipProgress}
                  onChange={(e) => setFlipProgress(Number(e.target.value))}
                  className="w-full accent-[#AFCA07] cursor-pointer"
                  aria-label="Room turnover elapsed minutes"
                />
              </div>

              <div className="mt-5 space-y-2.5 text-xs sm:text-sm">
                {[
                  { min: 15, task: "Daytime auditorium chairs cleared onto silent dollies" },
                  { min: 30, task: "Modular oak thrust rolled back; ballroom chandelier drop lowered" },
                  { min: 45, task: "48 pre-dressed dining rounds rolled in & laser-aligned" },
                  { min: 60, task: "Gala audio scene & warm 2700K pin-spots verified" },
                  { min: 75, task: "Doors open early with full hospitality briefing signed" },
                ].map((stage) => {
                  const done = flipProgress >= stage.min;
                  return (
                    <div
                      key={stage.min}
                      className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 transition-all ${
                        done
                          ? "bg-white border-[#AFCA07] text-[#151912]"
                          : "bg-[#F1F3EB]/60 border-[#151912]/8 text-[#707968]"
                      }`}
                    >
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] ${
                          done ? "bg-[#AFCA07] text-[#151912]" : "bg-[#151912]/10 text-[#4A5244]"
                        }`}
                      >
                        T+{stage.min}m
                      </span>
                      <span>{stage.task}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
