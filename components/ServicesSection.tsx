"use client";

import React, { useState } from "react";
import { SERVICES } from "@/lib/services";
import { StageButton } from "./StageButton";

export function ServicesSection() {
  const [hoveredSlug, setHoveredSlug] = useState<string>(SERVICES[0].slug);

  return (
    <section
      id="services"
      className="border-b border-[#151912]/8 bg-[#FFFFFF] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 sm:pb-14 border-b border-[#151912]/8">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#AFCA07]/45 bg-[#AFCA07]/15 px-3.5 py-1 font-serif text-xs font-bold text-[#3F4B00]">
              Core Production Services
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-5xl lg:text-[52px] font-bold tracking-[-0.03em] leading-[1.06] text-[#151912]">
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

        {/* 5 Smooth Rounded Service Cards */}
        <div className="mt-7 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-5">
          {SERVICES.map((service, idx) => {
            const isTopRow = idx < 2;
            const isHovered = service.slug === hoveredSlug;

            return (
              <article
                key={service.slug}
                onMouseEnter={() => setHoveredSlug(service.slug)}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border transition-all duration-300 ${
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
                    <h3 className="mt-5 font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#151912] group-hover:text-[#3F4B00] transition-colors">
                      {service.title}
                    </h3>

                    <p className="mt-2 font-serif text-xs sm:text-sm font-bold text-[#5D6E00]">
                      {service.tagline}
                    </p>

                    <p className="mt-4 text-base leading-relaxed text-[#4A5244]">
                      {service.summary}
                    </p>
                  </div>

                  {/* Key Deliverables Pills */}
                  <div className="mt-5 pt-4 border-t border-[#151912]/8">
                    <span className="block font-serif text-xs font-bold text-[#707968] mb-3">
                      Core Capabilities Included
                    </span>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-[#151912]">
                      {service.deliverables.slice(0, 4).map((del) => (
                        <li
                          key={del.code}
                          className="flex items-center gap-2 rounded-xl bg-[#F1F3EB] px-3 py-2 truncate"
                        >
                          <span className="h-2 w-2 shrink-0 rounded-full bg-[#AFCA07]" />
                          <span className="truncate font-bold">
                            {del.title}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Explore Direct Service Page Button */}
                  <div className="mt-6 pt-4 border-t border-[#151912]/8 flex flex-wrap items-center justify-between gap-3">
                    {/* <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#5D6E00]">
                      {service.turnaround}
                    </span> */}
                    <StageButton
                      variant="chamfer"
                      tone="dark"
                      href={`/services/${service.slug}`}
                    >
                      Explore
                    </StageButton>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Direct Action Card */}
        <div className="mt-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 rounded-3xl border border-[#151912]/10 bg-[#F1F3EB] p-6 sm:p-8">
          <div>
            <p className="font-serif text-xs font-bold uppercase tracking-wider text-[#5D6E00]">
              Integrated Turnkey Mandate
            </p>
            <p className="mt-1.5 font-serif text-2xl sm:text-3xl font-bold text-[#151912]">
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
