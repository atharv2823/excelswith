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
    code: "DOSSIER // 019",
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
      "ExcelSheet engineered free-standing ballast oak towers hidden inside architectural columns and executed a 6-minute synchronized 480-cover service drop.",
    stats: [
      { label: "Rigging Anchors", value: "0 Drilling" },
      { label: "Course Drop", value: "6m 10s" },
      { label: "Guest Rating", value: "99.4%" },
    ],
  },
  {
    id: "summit-2026",
    code: "DOSSIER // 024",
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
    code: "DOSSIER // 016",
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
      "Custom wheeled oak bleachers and pre-patched stage wagons let a 22-person ExcelSheet crew flip the entire floor in 64 minutes flat.",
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
      className="border-b border-[#0F1D17]/15 bg-[#F7F9F5] py-14 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 sm:pb-12 border-b border-[#0F1D17]/12">
          <div>
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#1E6B45]">
              05 // Field Dossiers
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#0F1D17]">
              Proven under house lights.
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#36463D]">
            Selected ExcelSheet productions across Europe and Asia where
            technical constraints became the architecture of the room.
          </p>
        </div>

        {/* Asymmetric Editorial Dossier Grid (responsive across mobile, tablet, small laptop, desktop) */}
        <div className="mt-8 sm:mt-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-6">
          {DOSSIERS.map((dossier, idx) => {
            const isActive = dossier.id === expandedId;
            return (
              <article
                key={dossier.id}
                className={`group flex flex-col justify-between border transition-colors duration-300 ${
                  idx === 0
                    ? "md:col-span-2 xl:col-span-6"
                    : "md:col-span-1 xl:col-span-3"
                } ${
                  isActive
                    ? "border-[#0F1D17] bg-[#EEF2EC]"
                    : "border-[#0F1D17]/15 bg-[#F7F9F5] hover:border-[#0F1D17]/45"
                }`}
              >
                <div>
                  {/* Image with Registration Corners */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#0F1D17]/15 bg-[#0F1D17]">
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
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F1D17]/75 via-transparent to-transparent" />

                    {/* Sharp Corner Reticles */}
                    <span className="pointer-events-none absolute top-3 left-3 h-3 w-3 border-t border-l border-[#F7F9F5]/75" />
                    <span className="pointer-events-none absolute top-3 right-3 h-3 w-3 border-t border-r border-[#F7F9F5]/75" />
                    <span className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l border-[#F7F9F5]/75" />
                    <span className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r border-[#F7F9F5]/75" />

                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#F7F9F5]">
                      <span className="bg-[#0F1D17]/85 px-2 py-1">
                        {dossier.code}
                      </span>
                      <span className="bg-[#1E6B45] px-2 py-1">
                        {dossier.year}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#52645A]">
                      {dossier.city}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-medium leading-snug text-[#0F1D17]">
                      {dossier.title}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] text-[#1E6B45]">
                      {dossier.format}
                    </p>

                    <div className="mt-5 space-y-3 text-sm leading-relaxed text-[#36463D]">
                      <p>
                        <strong className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#0F1D17] mr-2">
                          Constraint:
                        </strong>
                        {dossier.challenge}
                      </p>
                      <p>
                        <strong className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#0F1D17] mr-2">
                          Execution:
                        </strong>
                        {dossier.outcome}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Telemetry Footer */}
                <div className="px-6 pb-6 pt-4 border-t border-[#0F1D17]/12">
                  <div className="grid grid-cols-3 gap-2 mb-5">
                    {dossier.stats.map((stat) => (
                      <div key={stat.label}>
                        <span className="block font-mono text-[9px] uppercase tracking-[0.14em] text-[#52645A]">
                          {stat.label}
                        </span>
                        <span className="mt-0.5 block font-mono text-sm font-semibold text-[#0F1D17]">
                          {stat.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  <StageButton
                    variant="bracket"
                    tone="light"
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
