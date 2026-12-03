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
    channel: "CH-01 · Caller",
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
    bio: "Has called 180+ multi-stage summits and state cultural galas for ExcelSwith without a single missed cue or dead-air gap.",
  },
  {
    id: "rigging",
    channel: "CH-02 · Rigging",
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
    channel: "CH-03 · Spatial",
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
    channel: "CH-04 · Protocol",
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
    channel: "CH-05 · Logistics",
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
      className="border-b border-[#151912]/8 bg-[#F9FAF6] py-20 sm:py-28 lg:py-32 studio-dots"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 sm:pb-14 border-b border-[#151912]/8">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#AFCA07]/45 bg-[#AFCA07]/15 px-3.5 py-1 font-serif text-xs font-bold text-[#3F4B00]">
              02 · Working Skill &amp; Field Team
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-5xl lg:text-[52px] font-bold tracking-[-0.03em] leading-[1.06] text-[#151912]">
              Great events aren&apos;t luck.{" "}
              <span className="text-[#5D6E00]">
                They are a disciplined crew on live comms.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-col justify-end">
            <p className="text-base sm:text-lg leading-relaxed text-[#4A5244]">
              Every ExcelSwith production deploys a dedicated five-channel
              command team. Select a radio channel below or flip any lead&apos;s
              card to inspect the exact working skills behind our execution.
            </p>
          </div>
        </div>

        {/* Interactive Studio Comms Card */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-3xl border border-[#151912]/10 bg-white shadow-[0_20px_60px_rgba(21,25,18,0.06)]">
          <div className="lg:col-span-5 relative min-h-[300px] sm:min-h-[380px] overflow-hidden bg-[#151912]">
            <Image
              src="/images/backstage-crew.jpg"
              alt="ExcelSwith production director at show-calling console overlooking rehearsal auditorium"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#151912]/90 via-[#151912]/25 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 p-6 sm:p-7 text-white">
              <span className="inline-block rounded-full bg-[#AFCA07] px-3.5 py-1 font-serif text-xs font-bold text-[#151912]">
                {activeLead.channel}
              </span>
              <p className="mt-3 font-serif text-2xl sm:text-3xl font-bold">
                {activeLead.name}
              </p>
              <p className="mt-1 font-serif text-xs sm:text-sm font-bold text-white/80">
                {activeLead.role} · {activeLead.yearsOnDeck} Years on Deck
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-between">
            <div>
              {/* Channel Switcher Pills */}
              <div className="flex flex-wrap gap-2 pb-6 border-b border-[#151912]/8">
                {CREW_ROSTER.map((member) => {
                  const active = member.id === activeLead.id;
                  return (
                    <button
                      key={member.id}
                      type="button"
                      onClick={() => setSelectedId(member.id)}
                      className={`cursor-pointer rounded-full px-4 py-2 font-serif text-xs sm:text-sm font-bold transition-all border ${
                        active
                          ? "bg-[#AFCA07] text-[#151912] border-[#AFCA07] shadow-sm"
                          : "bg-[#F9FAF6] text-[#4A5244] border-[#151912]/10 hover:border-[#AFCA07] hover:text-[#151912]"
                      }`}
                    >
                      {member.channel}
                    </button>
                  );
                })}
              </div>

              {/* Active Department Skill Matrix */}
              <div key={activeLead.id} className="mt-6 animate-split-flap">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#151912]">
                    {activeLead.department} Working Skill
                  </h3>
                  <span className="rounded-full bg-[#AFCA07]/20 px-3 py-1 font-serif text-xs sm:text-sm font-bold text-[#3F4B00]">
                    {activeLead.toleranceStat}
                  </span>
                </div>

                <p className="mt-3 text-base leading-relaxed text-[#4A5244]">
                  {activeLead.bio}
                </p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-2xl bg-[#F1F3EB] p-5">
                  <div>
                    <span className="block font-serif text-xs font-bold text-[#707968]">
                      Signature Field Skill
                    </span>
                    <span className="mt-1 block text-sm sm:text-base font-bold text-[#151912]">
                      {activeLead.signatureSkill}
                    </span>
                  </div>
                  <div className="sm:border-l sm:border-[#151912]/10 sm:pl-5">
                    <span className="block font-serif text-xs font-bold text-[#707968]">
                      Tangible Deliverable
                    </span>
                    <span className="mt-1 block text-sm sm:text-base font-bold text-[#151912]">
                      {activeLead.deliverable}
                    </span>
                  </div>
                </div>

                {/* Smooth Rounded Progress Bars */}
                <div className="mt-6 space-y-4">
                  {activeLead.skillMetrics.map((metric) => (
                    <div key={metric.label}>
                      <div className="flex justify-between text-xs sm:text-sm font-bold text-[#151912]">
                        <span>{metric.label}</span>
                        <span className="font-serif font-bold text-[#4E5C00]">
                          {metric.score}%
                        </span>
                      </div>
                      <div className="mt-2 h-2.5 w-full rounded-full bg-[#E6EADC] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#AFCA07] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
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

        {/* 5-Lead Interactive Cards */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {CREW_ROSTER.map((member) => {
            const isFlipped = !!flippedCards[member.id];
            const isSelected = member.id === activeLead.id;

            return (
              <div
                key={member.id}
                className={`group flex flex-col justify-between rounded-2xl border transition-all duration-300 ${
                  isSelected
                    ? "border-[#AFCA07] bg-white shadow-[0_14px_36px_rgba(175,202,7,0.14)]"
                    : "border-[#151912]/10 bg-white/80 hover:border-[#AFCA07] hover:bg-white"
                }`}
              >
                <div className="p-5">
                  <div className="flex items-center justify-between font-serif text-xs font-bold">
                    <span className="rounded-full bg-[#AFCA07]/18 px-2.5 py-0.5 font-bold text-[#3F4B00]">
                      {member.channel}
                    </span>
                    <span className="text-[#707968]">{member.yearsOnDeck}Y</span>
                  </div>

                  <h4 className="mt-3.5 font-serif text-xl font-bold leading-snug text-[#151912]">
                    {member.name}
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-[#4A5244]">
                    {member.role}
                  </p>

                  <div className="mt-4 pt-4 border-t border-[#151912]/8">
                    {!isFlipped ? (
                      <div key="front" className="animate-split-flap">
                        <span className="block font-serif text-xs font-bold text-[#707968]">
                          Field Tolerance
                        </span>
                        <span className="mt-1 block font-serif text-sm font-bold text-[#151912]">
                          {member.toleranceStat}
                        </span>
                        <p className="mt-2 text-sm leading-relaxed text-[#4A5244]">
                          {member.signatureSkill}
                        </p>
                      </div>
                    ) : (
                      <div key="back" className="animate-split-flap">
                        <span className="block font-serif text-xs font-bold text-[#5D6E00]">
                          Deliverable
                        </span>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#151912]">
                          {member.deliverable}
                        </p>
                        <div className="mt-3 space-y-1.5 font-serif text-xs font-bold">
                          {member.skillMetrics.map((m) => (
                            <div
                              key={m.label}
                              className="flex justify-between text-[#4A5244]"
                            >
                              <span className="truncate pr-2">{m.label}</span>
                              <span className="font-bold text-[#151912]">
                                {m.score}%
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2">
                  <StageButton
                    variant="bracket"
                    tone={isSelected ? "emerald" : "light"}
                    onClick={() => toggleCard(member.id)}
                    className="w-full justify-center"
                  >
                    {isFlipped ? "Role Summary" : "Inspect Sheet"}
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
