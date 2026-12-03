"use client";

import React, { useState } from "react";
import Image from "next/image";
import { StageButton } from "./StageButton";

interface Dossier {
  id: string;
  code: string;
  city: string;
  year: string;
  title: string;
  format: string;
  image: string;
  imageAlt: string;
  challenge: string;
  outcome: string;
  stats: { label: string; value: string }[];
}

const DOSSIERS: Dossier[] = [
  {
    id: "gala-2025",
    code: "Dossier 019",
    city: "Zurich · Kunsthalle Vaults",
    year: "2025",
    title: "Solstice Philharmonic & Patron Gala",
    format: "480-Seat Limestone Banquet & Acoustic Concert",
    image: "/images/production-gala.jpg",
    imageAlt:
      "Vaulted limestone hall prepared for a black-tie cultural gala dinner",
    challenge:
      "Heritage limestone restrictions prohibited ceiling anchors, and a 60-piece chamber orchestra needed crisp acoustics inside a dining room.",
    outcome:
      "ExcelSwith engineered free-standing ballast oak towers hidden inside architectural columns and executed a 6-minute synchronized 480-cover service drop.",
    stats: [
      { label: "Rigging Anchors", value: "0 Drilling" },
      { label: "Course Drop", value: "6m 10s" },
      { label: "Guest Rating", value: "99.4%" },
    ],
  },
  {
    id: "summit-2026",
    code: "Dossier 024",
    city: "Mumbai · Jio Concrete Pavilion",
    year: "2026",
    title: "Foundry Global Leadership Conclave",
    format: "1,400-Guest Multi-Track Executive Summit",
    image: "/images/hero-stage.jpg",
    imageAlt:
      "Concrete and warm oak pavilion staged for a flagship leadership summit",
    challenge:
      "34 international speakers arriving across staggered flights, live simultaneous translation in 5 languages, and a 12-hour overnight room flip.",
    outcome:
      "Our 5-channel comms deck cut VIP ingress to 19 minutes and ran 42 consecutive keynote and panel transitions with ±0.2s cue accuracy.",
    stats: [
      { label: "Cue Transitions", value: "42 Live" },
      { label: "Ingress Speed", value: "19 Min" },
      { label: "Broadcast Drift", value: "0.00s" },
    ],
  },
  {
    id: "rehearsal-2025",
    code: "Dossier 016",
    city: "London · Southbank Hall",
    year: "2025",
    title: "Meridian Civic & Architecture Forum",
    format: "3-Day Public Exhibition & Evening Keynote Series",
    image: "/images/backstage-crew.jpg",
    imageAlt:
      "Show director at technical FOH console overseeing auditorium cue-to-cue rehearsal",
    challenge:
      "Converting an active daytime public gallery into a broadcast-ready 900-seat evening auditorium in under 90 minutes each afternoon.",
    outcome:
      "Custom wheeled oak bleachers and pre-patched stage wagons let a 22-person ExcelSwith crew flip the entire floor in 64 minutes flat.",
    stats: [
      { label: "Room Flip", value: "64 Min" },
      { label: "Daily Turnovers", value: "3x" },
      { label: "Material Reuse", value: "96%" },
    ],
  },
];

export function ProductionDossiers() {
  const [expandedId, setExpandedId] = useState<string>("gala-2025");

  return (
    <section
      id="production-dossiers"
      className="border-b border-[#151912]/8 bg-[#FFFFFF] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 sm:pb-14 border-b border-[#151912]/8">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#AFCA07]/45 bg-[#AFCA07]/15 px-3.5 py-1 font-serif text-xs font-bold text-[#3F4B00]">
              05 · Field Dossiers
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-5xl lg:text-[52px] font-bold tracking-[-0.03em] leading-[1.06] text-[#151912]">
              Proven under <span className="text-[#5D6E00]">house lights.</span>
            </h2>
          </div>
          <p className="max-w-lg text-base sm:text-lg leading-relaxed text-[#4A5244]">
            Selected ExcelSwith productions across Europe and Asia where
            technical constraints became the architecture of the room.
          </p>
        </div>

        {/* Smooth Rounded Editorial Case Study Grid */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-6">
          {DOSSIERS.map((dossier, idx) => {
            const isActive = dossier.id === expandedId;
            return (
              <article
                key={dossier.id}
                className={`group flex flex-col justify-between overflow-hidden rounded-3xl border transition-all duration-300 ${
                  idx === 0
                    ? "md:col-span-2 xl:col-span-6"
                    : "md:col-span-1 xl:col-span-3"
                } ${
                  isActive
                    ? "border-[#AFCA07] bg-white shadow-[0_20px_50px_rgba(21,25,18,0.08)]"
                    : "border-[#151912]/10 bg-[#FAFBF7] hover:border-[#AFCA07] hover:bg-white"
                }`}
              >
                <div>
                  {/* Rounded Image Container */}
                  <div className="p-3 pb-0">
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#151912]">
                      <Image
                        src={dossier.image}
                        alt={dossier.imageAlt}
                        fill
                        sizes={
                          idx === 0
                            ? "(max-width: 1279px) 100vw, 50vw"
                            : "(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 25vw"
                        }
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#151912]/75 via-transparent to-transparent" />

                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-serif text-xs font-bold">
                        <span className="rounded-full bg-[#151912]/80 backdrop-blur-md px-3 py-1 text-white">
                          {dossier.code}
                        </span>
                        <span className="rounded-full bg-[#AFCA07] px-3 py-1 font-bold text-[#151912]">
                          {dossier.year}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <p className="font-serif text-xs font-bold text-[#707968]">
                      {dossier.city}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl font-bold leading-snug text-[#151912]">
                      {dossier.title}
                    </h3>
                    <p className="mt-1 font-serif text-xs sm:text-sm font-bold text-[#5D6E00]">
                      {dossier.format}
                    </p>

                    <div className="mt-4 space-y-3 text-sm sm:text-base leading-relaxed text-[#4A5244]">
                      <p>
                        <strong className="text-[#151912] mr-1.5">
                          Constraint:
                        </strong>
                        {dossier.challenge}
                      </p>
                      <p>
                        <strong className="text-[#4E5C00] mr-1.5">
                          Execution:
                        </strong>
                        {dossier.outcome}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Metrics & Action */}
                <div className="px-6 pb-6 pt-4 border-t border-[#151912]/8">
                  <div className="grid grid-cols-3 gap-2 mb-5">
                    {dossier.stats.map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-xl bg-[#F1F3EB] px-2.5 py-2"
                      >
                        <span className="block font-serif text-[11px] font-bold text-[#707968] truncate">
                          {stat.label}
                        </span>
                        <span className="mt-0.5 block font-serif text-sm font-bold text-[#151912]">
                          {stat.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  <StageButton
                    variant="bracket"
                    tone={isActive ? "emerald" : "light"}
                    onClick={() => setExpandedId(dossier.id)}
                    className="w-full justify-center"
                  >
                    {isActive ? "Dossier Selected" : "Inspect Show Spec"}
                  </StageButton>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
