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
      className="border-b border-[#151912]/8 bg-[#FFFFFF] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 sm:pb-14 border-b border-[#151912]/8">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#AFCA07]/45 bg-[#AFCA07]/15 px-3.5 py-1 font-mono text-xs font-semibold text-[#3F4B00]">
              01 · Core Production Services
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-5xl lg:text-[52px] font-bold tracking-[-0.03em] leading-[1.06] text-[#151912]">
              Five disciplines under{" "}
              <span className="text-[#5D6E00]">one unified show deck.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-col justify-end">
            <p className="text-base sm:text-lg leading-relaxed text-[#4A5244]">
              Commission a single specialist department or deploy all five under
              one command sheet. Open any service card to explore its technical
              specifications, workflow, and field deliverables.
            </p>
          </div>
        </div>

        {/* Live Telemetry Preview Pill Bar */}
        <div className="mt-8 rounded-2xl border border-[#151912]/8 bg-[#F9FAF6] px-5 py-4 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-[0_4px_18px_rgba(21,25,18,0.03)]">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs sm:text-sm">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#AFCA07] px-3 py-1 font-bold text-[#151912]">
              <span className="h-2 w-2 rounded-full bg-[#151912] animate-beacon" />
              {activePreview.code}
            </span>
            <span className="font-semibold text-[#4A5244]">
              {activePreview.channel}
            </span>
            <span className="hidden lg:inline text-[#151912]/20">·</span>
            <span className="hidden lg:inline text-[#707968]">
              Lead:{" "}
              <strong className="text-[#151912]">
                {activePreview.leadName}
              </strong>
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-4 font-mono text-xs sm:text-sm">
            <span className="text-[#707968]">
              Window:{" "}
              <strong className="text-[#151912]">
                {activePreview.turnaround}
              </strong>
            </span>
            <span className="rounded-full bg-white border border-[#151912]/10 px-3 py-1 font-bold text-[#3F4B00]">
              {activePreview.precisionStat}
            </span>
          </div>
        </div>

        {/* 5 Smooth Rounded Service Cards */}
        <div className="mt-7 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-5">
          {SERVICES.map((service, idx) => {
            const isTopRow = idx < 2;
            const isHovered = service.slug === hoveredSlug;

            return (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                onMouseEnter={() => setHoveredSlug(service.slug)}
                onFocus={() => setHoveredSlug(service.slug)}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#AFCA07] ${
                  isTopRow
                    ? "md:col-span-1 xl:col-span-6"
                    : idx === 4
                    ? "md:col-span-2 xl:col-span-4"
                    : "md:col-span-1 xl:col-span-4"
                } ${
                  isHovered
                    ? "border-[#AFCA07] bg-white shadow-[0_20px_50px_rgba(21,25,18,0.08)] -translate-y-0.5"
                    : "border-[#151912]/10 bg-[#FAFBF7] hover:border-[#AFCA07] hover:bg-white"
                }`}
              >
                <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 rounded-full bg-[#AFCA07]/18 px-3 py-1 font-mono text-xs font-bold text-[#3F4B00]">
                        <span>{service.index}</span>
                        <span>·</span>
                        <span>{service.code}</span>
                      </span>
                      <span className="font-mono text-xs text-[#707968]">
                        {service.channel}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#151912] group-hover:text-[#3F4B00] transition-colors">
                      {service.title}
                    </h3>

                    <p className="mt-2 font-mono text-xs sm:text-sm font-medium text-[#5D6E00]">
                      {service.tagline}
                    </p>

                    <p className="mt-4 text-base leading-relaxed text-[#4A5244]">
                      {service.summary}
                    </p>
                  </div>

                  {/* Key Deliverables Pills */}
                  <div className="mt-7 pt-6 border-t border-[#151912]/8">
                    <span className="block font-mono text-xs text-[#707968] mb-3">
                      Core Capabilities Included
                    </span>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-[#151912]">
                      {service.deliverables.slice(0, 4).map((del) => (
                        <li
                          key={del.code}
                          className="flex items-center gap-2 rounded-xl bg-[#F1F3EB] px-3 py-2 truncate"
                        >
                          <span className="h-2 w-2 shrink-0 rounded-full bg-[#AFCA07]" />
                          <span className="truncate font-medium">
                            {del.title}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Soft Rounded Footer Bar */}
                <div className="px-7 sm:px-8 py-4 border-t border-[#151912]/8 bg-[#F9FAF6] flex items-center justify-between gap-4 transition-colors group-hover:bg-[#AFCA07]/20">
                  <div className="font-mono text-xs sm:text-sm">
                    <span className="text-[#707968]">Benchmark: </span>
                    <span className="font-bold text-[#151912]">
                      {service.precisionStat}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 font-sans text-xs sm:text-sm font-semibold text-[#151912] border border-[#151912]/10 group-hover:bg-[#151912] group-hover:text-white transition-colors">
                    <span>Explore</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Bottom Direct Action Card */}
        <div className="mt-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 rounded-3xl border border-[#151912]/10 bg-[#F1F3EB] p-6 sm:p-8">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#5D6E00]">
              Integrated Turnkey Mandate
            </p>
            <p className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#151912]">
              Need all five disciplines synced on one production schedule?
            </p>
          </div>
          <StageButton
            variant="ticket"
            tone="dark"
            cueTag="All 05"
            href="#commission-brief"
          >
            Configure Full Mandate
          </StageButton>
        </div>
      </div>
    </section>
  );
}
