"use client";

import React, { useState } from "react";
import Link from "next/link";
import { SERVICES } from "@/lib/services";
import { StageButton } from "./StageButton";

export function ServicesSection() {
  const [hoveredSlug, setHoveredSlug] = useState<string>(SERVICES[0].slug);
  const activePreview =
    SERVICES.find((s) => s.slug === hoveredSlug) ?? SERVICES[0];

  return (
    <section
      id="services"
      className="border-b border-[#0F1D17]/15 bg-[#EEF2EC] py-14 sm:py-20 lg:py-28 drafting-grid"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 pb-8 sm:pb-12 border-b border-[#0F1D17]/12">
          <div className="lg:col-span-7">
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#1E6B45]">
              01 // Core Production Services
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#0F1D17]">
              Five disciplines under{" "}
              <span className="italic font-normal text-[#1E6B45]">
                one unified show deck.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-col justify-end">
            <p className="text-sm sm:text-base leading-relaxed text-[#36463D]">
              Commission a single specialist department or deploy all five under
              one command sheet. Click any service below to open its full
              technical specification, workflow, and deliverables page.
            </p>
          </div>
        </div>

        {/* Live Telemetry Preview Bar */}
        <div className="mt-8 border border-[#0F1D17]/15 bg-[#0F1D17] text-[#F7F9F5] px-4 py-3.5 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] sm:text-xs uppercase tracking-[0.16em]">
            <span className="inline-flex items-center gap-2 text-[#5CB87E]">
              <span className="h-2 w-2 bg-[#5CB87E] animate-beacon" />
              {activePreview.code}
            </span>
            <span className="text-[#F7F9F5]/40">|</span>
            <span className="text-[#9ED4A8]">{activePreview.channel}</span>
            <span className="hidden md:inline text-[#F7F9F5]/40">|</span>
            <span className="hidden md:inline text-[#F7F9F5]/85">
              Lead: {activePreview.leadName}
            </span>
          </div>
          <div className="flex items-center gap-4 font-mono text-[10px] sm:text-xs uppercase tracking-[0.14em]">
            <span className="text-[#F7F9F5]/70">
              Window: <strong className="text-[#F7F9F5]">{activePreview.turnaround}</strong>
            </span>
            <span className="text-[#5CB87E]">{activePreview.precisionStat}</span>
          </div>
        </div>

        {/* 5 Architectural Service Cards (clickable to individual pages) */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-5">
          {SERVICES.map((service, idx) => {
            const isTopRow = idx < 2;
            const isHovered = service.slug === hoveredSlug;

            return (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                onMouseEnter={() => setHoveredSlug(service.slug)}
                onFocus={() => setHoveredSlug(service.slug)}
                className={`group relative flex flex-col justify-between border transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E6B45] ${
                  isTopRow
                    ? "md:col-span-1 xl:col-span-6"
                    : idx === 4
                    ? "md:col-span-2 xl:col-span-4"
                    : "md:col-span-1 xl:col-span-4"
                } ${
                  isHovered
                    ? "border-[#1E6B45] bg-[#F7F9F5]"
                    : "border-[#0F1D17]/15 bg-[#F7F9F5]/85 hover:border-[#1E6B45]"
                }`}
              >
                {/* Top animated cue beam bar */}
                <span
                  aria-hidden="true"
                  className="h-[3px] w-full origin-left scale-x-0 bg-[#1E6B45] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                />

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em]">
                      <span className="inline-flex items-center gap-2 text-[#1E6B45] font-semibold">
                        <span>{service.index}.</span>
                        <span>{service.code}</span>
                      </span>
                      <span className="text-[#52645A]">{service.channel}</span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl sm:text-3xl font-medium tracking-tight text-[#0F1D17] group-hover:text-[#1E6B45] transition-colors">
                      {service.title}
                    </h3>

                    <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#52645A]">
                      {service.tagline}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-[#36463D]">
                      {service.summary}
                    </p>
                  </div>

                  {/* Key Deliverables Preview */}
                  <div className="mt-6 pt-5 border-t border-[#0F1D17]/12">
                    <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-[#52645A] mb-2.5">
                      Core Capabilities Included
                    </span>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 font-mono text-[11px] text-[#0F1D17]/85">
                      {service.deliverables.slice(0, 4).map((del) => (
                        <li
                          key={del.code}
                          className="flex items-center gap-2 truncate"
                        >
                          <span className="h-1.5 w-1.5 shrink-0 bg-[#1E6B45]" />
                          <span className="truncate">{del.title}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Footer Bar */}
                <div className="px-6 sm:px-7 py-4 border-t border-[#0F1D17]/12 bg-[#EEF2EC]/65 flex items-center justify-between gap-4 transition-colors group-hover:bg-[#0F1D17] group-hover:text-[#F7F9F5]">
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em]">
                    <span className="opacity-70">Benchmark: </span>
                    <span className="font-semibold text-[#1E6B45] group-hover:text-[#9ED4A8]">
                      {service.precisionStat}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] font-semibold">
                    <span>Open Service Page</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1.5"
                    >
                      →
                    </span>
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Bottom Direct Action Bar */}
        <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border border-[#0F1D17]/15 bg-[#F7F9F5] p-5 sm:p-6">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#1E6B45]">
              Integrated Turnkey Mandate
            </p>
            <p className="mt-1 font-display text-xl sm:text-2xl text-[#0F1D17]">
              Need all five disciplines synced on one production schedule?
            </p>
          </div>
          <StageButton
            variant="ticket"
            tone="dark"
            cueTag="ALL // 05"
            href="#commission-brief"
          >
            Configure Full Mandate
          </StageButton>
        </div>
      </div>
    </section>
  );
}
