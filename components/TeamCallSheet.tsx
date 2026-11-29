"use client";

import React, { useState } from "react";
import Image from "next/image";
import { StageButton } from "./StageButton";

interface CrewMember {
  id: string;
  channel: string;
  department: string;
  name: string;
  role: string;
  yearsOnDeck: number;
  signatureSkill: string;
  deliverable: string;
  toleranceStat: string;
  skillMetrics: { label: string; score: number }[];
  bio: string;
}

const CREW_ROSTER: CrewMember[] = [
  {
    id: "caller",
    channel: "CH-01 // CALLER",
    department: "Show Calling",
    name: "Meera Deshmukh",
    role: "Executive Show Caller & Producer",
    yearsOnDeck: 14,
    signatureSkill: "Multi-track SMPTE cue calling under live broadcast pressure",
    deliverable: "94-page color-coded Show Bible & contingency tree",
    toleranceStat: "±0.2s Cue Sync",
    skillMetrics: [
      { label: "Live Cue Synchronization", score: 99 },
      { label: "Executive Speaker Wrangling", score: 97 },
      { label: "Zero-Panic Pivot Protocol", score: 100 },
    ],
    bio: "Has called 180+ multi-stage summits and state cultural galas for ExcelSheet without a single missed cue or dead-air gap.",
  },
  {
    id: "rigging",
    channel: "CH-02 // RIGGING",
    department: "Technical & AV",
    name: "Tomasz Kowalski",
    role: "Technical Director & Master Rigger",
    yearsOnDeck: 16,
    signatureSkill: "Load-bearing truss engineering & dual-redundant RF audio",
    deliverable: "PE-stamped rigging plots & 3-phase power balancing",
    toleranceStat: "0.0dB RF Drop",
    skillMetrics: [
      { label: "Structural Truss & Load Math", score: 98 },
      { label: "RF Spectrum & Line-Array Tuning", score: 96 },
      { label: "Overnight Load-In Speed", score: 95 },
    ],
    bio: "Former touring arena technical lead who treats heritage stone halls and convention floors with equal structural respect.",
  },
  {
    id: "spatial",
    channel: "CH-03 // SPATIAL",
    department: "Architecture",
    name: "Nadia Al-Mansoor",
    role: "Lead Spatial & Stage Architect",
    yearsOnDeck: 11,
    signatureSkill: "Sightline geometry, acoustic baffling & modular timber stages",
    deliverable: "1:50 CAD sightline models & bespoke scenic fabrication",
    toleranceStat: "100% Sightline",
    skillMetrics: [
      { label: "Architectural Stage Design", score: 99 },
      { label: "Crowd Sightline & Flow CAD", score: 97 },
      { label: "Material & Lighting Integration", score: 95 },
    ],
    bio: "Designs environments that feel built into the venue rather than bolted on—zero plastic truss covers or generic LED walls.",
  },
  {
    id: "protocol",
    channel: "CH-04 // PROTOCOL",
    department: "Hospitality",
    name: "Rohan Kulkarni",
    role: "Director of Guest Flow & VIP Protocol",
    yearsOnDeck: 12,
    signatureSkill: "High-density arrival choreography & diplomatic green-rooms",
    deliverable: "Minute-by-minute ingress map & 38-sec table-turn matrix",
    toleranceStat: "74 Pax / Min",
    skillMetrics: [
      { label: "High-Volume Queue Elimination", score: 98 },
      { label: "VIP & Diplomatic Security", score: 96 },
      { label: "Culinary & Service Pacing", score: 97 },
    ],
    bio: "Turns 1,500-person arrivals into calm, unhurried theatre through silent hand signals, smart zoning, and briefed floor captains.",
  },
  {
    id: "logistics",
    channel: "CH-05 // LOGISTICS",
    department: "Permits & Strike",
    name: "Claire Vance",
    role: "Operations, Permitting & Strike Chief",
    yearsOnDeck: 13,
    signatureSkill: "Municipal fire/sound clearance & 4-hour silent overnight strike",
    deliverable: "Full compliance dossier, dock schedule & zero-waste manifest",
    toleranceStat: "99.8% On-Time",
    skillMetrics: [
      { label: "Dock & Freight Marshalling", score: 99 },
      { label: "Municipal & Safety Compliance", score: 100 },
      { label: "Zero-Waste Material Recovery", score: 94 },
    ],
    bio: "Keeps 28 freight trucks, fire marshals, and union dock crews moving like clockwork so the show starts ahead of schedule.",
  },
];

export function TeamCallSheet() {
  const [selectedId, setSelectedId] = useState<string>("caller");
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});

  const activeLead =
    CREW_ROSTER.find((m) => m.id === selectedId) ?? CREW_ROSTER[0];

  const toggleCard = (id: string) => {
    setFlippedCards((prev) => ({ ...prev, [id]: !prev[id] }));
    setSelectedId(id);
  };

  return (
    <section
      id="team-callsheet"
      className="border-b border-[#0F1D17]/15 bg-[#F7F9F5] py-14 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 pb-8 sm:pb-12 border-b border-[#0F1D17]/12">
          <div className="lg:col-span-7">
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#1E6B45]">
              02 // Working Skill &amp; Field Team
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#0F1D17]">
              Great events aren&apos;t luck.{" "}
              <span className="italic font-normal text-[#52645A]">
                They are a disciplined crew on live comms.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-col justify-end">
            <p className="text-sm sm:text-base leading-relaxed text-[#36463D]">
              Every ExcelSheet production deploys a dedicated five-channel
              command team. Select a radio channel below or flip any lead&apos;s
              call-sheet to inspect the exact working skills and field
              deliverables behind our execution.
            </p>
          </div>
        </div>

        {/* Interactive Backstage Comms Console + Documentary Photo */}
        <div className="mt-8 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 border border-[#0F1D17]/15 bg-[#EEF2EC]">
          <div className="lg:col-span-5 relative min-h-[260px] sm:min-h-[340px] lg:min-h-[360px] border-b lg:border-b-0 lg:border-r border-[#0F1D17]/15 overflow-hidden">
            <Image
              src="/images/backstage-crew.jpg"
              alt="ExcelSheet production director at show-calling console overlooking rehearsal auditorium"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F1D17]/92 via-[#0F1D17]/25 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 p-6 text-[#F7F9F5]">
              <span className="inline-block bg-[#1E6B45] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em]">
                {activeLead.channel}
              </span>
              <p className="mt-2.5 font-display text-2xl font-medium">
                {activeLead.name}
              </p>
              <p className="font-mono text-xs text-[#F7F9F5]/80">
                {activeLead.role} · {activeLead.yearsOnDeck} Years on Deck
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              {/* Channel Switcher */}
              <div className="flex flex-wrap gap-2 pb-6 border-b border-[#0F1D17]/12">
                {CREW_ROSTER.map((member) => {
                  const active = member.id === activeLead.id;
                  return (
                    <button
                      key={member.id}
                      type="button"
                      onClick={() => setSelectedId(member.id)}
                      className={`clip-chamfer-sm cursor-pointer px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors border ${
                        active
                          ? "bg-[#0F1D17] text-[#F7F9F5] border-[#0F1D17]"
                          : "bg-[#F7F9F5] text-[#0F1D17]/75 border-[#0F1D17]/20 hover:border-[#1E6B45] hover:text-[#0F1D17]"
                      }`}
                    >
                      {member.channel}
                    </button>
                  );
                })}
              </div>

              {/* Active Department Skill Matrix */}
              <div key={activeLead.id} className="mt-6 animate-split-flap">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#0F1D17]">
                    {activeLead.department} Working Skill
                  </h3>
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#1E6B45]">
                    {activeLead.toleranceStat}
                  </span>
                </div>

                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#36463D]">
                  {activeLead.bio}
                </p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#F7F9F5] border border-[#0F1D17]/12 p-4">
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#52645A]">
                      Signature Field Skill
                    </span>
                    <span className="mt-1 block text-sm font-medium text-[#0F1D17]">
                      {activeLead.signatureSkill}
                    </span>
                  </div>
                  <div className="sm:border-l sm:border-[#0F1D17]/12 sm:pl-4">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#52645A]">
                      Tangible Deliverable
                    </span>
                    <span className="mt-1 block text-sm font-medium text-[#0F1D17]">
                      {activeLead.deliverable}
                    </span>
                  </div>
                </div>

                {/* Animated Precision Telemetry Bars */}
                <div className="mt-6 space-y-3.5">
                  {activeLead.skillMetrics.map((metric) => (
                    <div key={metric.label}>
                      <div className="flex justify-between font-mono text-[11px] uppercase tracking-[0.12em] text-[#0F1D17]">
                        <span>{metric.label}</span>
                        <span className="text-[#1E6B45]">{metric.score}%</span>
                      </div>
                      <div className="mt-1.5 h-2 w-full bg-[#0F1D17]/10 overflow-hidden">
                        <div
                          className="h-full bg-[#1E6B45] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                          style={{ width: `${metric.score}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 5-Lead Interactive Call-Sheet Cards */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {CREW_ROSTER.map((member) => {
            const isFlipped = !!flippedCards[member.id];
            const isSelected = member.id === activeLead.id;

            return (
              <div
                key={member.id}
                className={`group flex flex-col justify-between border transition-colors duration-300 ${
                  isSelected
                    ? "border-[#1E6B45] bg-[#0F1D17] text-[#F7F9F5]"
                    : "border-[#0F1D17]/15 bg-[#EEF2EC] text-[#0F1D17] hover:border-[#0F1D17]/45"
                }`}
              >
                <div className="p-5">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em]">
                    <span
                      className={
                        isSelected ? "text-[#9ED4A8]" : "text-[#1E6B45]"
                      }
                    >
                      {member.channel}
                    </span>
                    <span className="opacity-65">{member.yearsOnDeck}Y</span>
                  </div>

                  <h4 className="mt-3 font-display text-xl font-medium leading-snug">
                    {member.name}
                  </h4>
                  <p
                    className={`mt-1 text-xs leading-relaxed ${
                      isSelected ? "text-[#F7F9F5]/75" : "text-[#52645A]"
                    }`}
                  >
                    {member.role}
                  </p>

                  <div
                    className={`mt-4 pt-4 border-t ${
                      isSelected ? "border-[#F7F9F5]/15" : "border-[#0F1D17]/12"
                    }`}
                  >
                    {!isFlipped ? (
                      <div key="front" className="animate-split-flap">
                        <span className="block font-mono text-[9px] uppercase tracking-[0.16em] opacity-60">
                          Field Tolerance
                        </span>
                        <span className="mt-1 block font-mono text-sm font-semibold">
                          {member.toleranceStat}
                        </span>
                        <p
                          className={`mt-2 text-xs leading-relaxed ${
                            isSelected ? "text-[#F7F9F5]/80" : "text-[#36463D]"
                          }`}
                        >
                          {member.signatureSkill}
                        </p>
                      </div>
                    ) : (
                      <div key="back" className="animate-split-flap">
                        <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-[#9ED4A8]">
                          Call-Sheet Deliverable
                        </span>
                        <p className="mt-1.5 text-xs leading-relaxed">
                          {member.deliverable}
                        </p>
                        <div className="mt-3 space-y-1.5 font-mono text-[10px]">
                          {member.skillMetrics.map((m) => (
                            <div
                              key={m.label}
                              className="flex justify-between opacity-85"
                            >
                              <span className="truncate pr-2">{m.label}</span>
                              <span>{m.score}%</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div
                  className={`px-5 py-3 border-t ${
                    isSelected ? "border-[#F7F9F5]/15" : "border-[#0F1D17]/12"
                  }`}
                >
                  <StageButton
                    variant="bracket"
                    tone={isSelected ? "dark" : "light"}
                    onClick={() => toggleCard(member.id)}
                    className="w-full justify-center"
                  >
                    {isFlipped ? "View Role Summary" : "Inspect Call-Sheet"}
                  </StageButton>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
