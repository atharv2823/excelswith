"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ServiceItem, SERVICES } from "@/lib/services";
import { StageButton } from "./StageButton";

interface ServiceDetailViewProps {
  service: ServiceItem;
}

export function ServiceDetailView({ service }: ServiceDetailViewProps) {
  const [activePhaseIdx, setActivePhaseIdx] = useState(0);

  const currentIdx = SERVICES.findIndex((s) => s.slug === service.slug);
  const prevService =
    SERVICES[(currentIdx - 1 + SERVICES.length) % SERVICES.length];
  const nextService = SERVICES[(currentIdx + 1) % SERVICES.length];

  return (
    <div className="bg-[#F9FAF6] text-[#151912]">
      {/* Breadcrumb & Service Switcher Pill Bar */}
      <div className="border-b border-[#151912]/8 bg-white">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8 font-mono text-xs sm:text-sm">
          <Link
            href="/#services"
            className="inline-flex items-center gap-2 font-semibold text-[#151912] hover:text-[#4E5C00] transition-colors"
          >
            <span aria-hidden="true">←</span>
            <span>All ExcelSwith Services</span>
          </Link>

          <div className="flex flex-wrap items-center gap-1.5">
            {SERVICES.map((item) => {
              const active = item.slug === service.slug;
              return (
                <Link
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  className={`rounded-full px-3.5 py-1.5 border text-xs font-semibold transition-all ${
                    active
                      ? "bg-[#AFCA07] text-[#151912] border-[#AFCA07] shadow-sm"
                      : "bg-[#F9FAF6] text-[#4A5244] border-[#151912]/10 hover:border-[#AFCA07] hover:text-[#151912]"
                  }`}
                >
                  {item.index} · {item.code}
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Service Architectural Hero */}
      <section className="border-b border-[#151912]/8 studio-dots studio-aura">
        <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Copy Column */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[#AFCA07]/45 bg-[#AFCA07]/15 px-4 py-1.5 animate-curtain">
                  <span className="font-mono text-xs font-bold text-[#3F4B00]">
                    {service.index} · {service.code}
                  </span>
                  <span className="h-3.5 w-[1px] bg-[#151912]/15" />
                  <span className="font-mono text-xs font-medium text-[#151912]">
                    {service.channel}
                  </span>
                </div>

                <h1 className="mt-6 font-display text-4xl sm:text-5xl xl:text-[62px] font-bold leading-[1.03] tracking-[-0.03em] text-[#151912] animate-curtain">
                  {service.title}
                </h1>

                <p className="mt-3 font-mono text-sm sm:text-base font-semibold text-[#5D6E00]">
                  {service.tagline}
                </p>

                <p className="mt-5 max-w-2xl text-lg sm:text-xl leading-relaxed text-[#4A5244]">
                  {service.summary}
                </p>

                <div className="mt-8 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5">
                  <StageButton
                    variant="ticket"
                    tone="emerald"
                    cueTag={service.code}
                    href="/#commission-brief"
                  >
                    Book {service.shortTitle}
                  </StageButton>
                  <StageButton
                    variant="bracket"
                    tone="light"
                    href="/#team-callsheet"
                  >
                    Lead: {service.leadName}
                  </StageButton>
                </div>
              </div>

              {/* 4-Metric Spec Cards */}
              <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                {service.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-[#151912]/8 bg-white p-4 shadow-[0_4px_16px_rgba(21,25,18,0.03)]"
                  >
                    <span className="block font-mono text-xs text-[#707968]">
                      {metric.label}
                    </span>
                    <span className="mt-1.5 block font-display text-2xl sm:text-3xl font-bold text-[#151912]">
                      {metric.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Visual + Standards Card */}
            <div className="lg:col-span-5 rounded-3xl border border-[#151912]/10 bg-white p-3.5 shadow-[0_20px_50px_rgba(21,25,18,0.08)]">
              <div className="relative min-h-[280px] sm:min-h-[340px] overflow-hidden rounded-2xl bg-[#151912]">
                <Image
                  src={service.heroImage}
                  alt={service.heroAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#151912]/90 via-[#151912]/30 to-[#151912]/40" />
                <div className="relative z-10 p-5 flex items-center justify-between font-mono text-xs">
                  <span className="rounded-full bg-[#151912]/75 backdrop-blur-md border border-white/15 px-3 py-1 text-white">
                    Department Lead
                  </span>
                  <span className="rounded-full bg-[#AFCA07] px-3 py-1 font-bold text-[#151912]">
                    {service.turnaround}
                  </span>
                </div>
                <div className="absolute bottom-0 inset-x-0 z-10 p-5 text-white">
                  <p className="font-display text-2xl sm:text-3xl font-bold">
                    {service.leadName}
                  </p>
                  <p className="mt-0.5 font-mono text-xs sm:text-sm text-[#D7EC4F]">
                    {service.leadRole}
                  </p>
                </div>
              </div>

              <div className="mt-3 rounded-2xl bg-[#F1F3EB] p-5">
                <span className="block font-mono text-xs font-bold text-[#3F4B00] mb-3">
                  Verified Hardware &amp; Field Standards
                </span>
                <ul className="space-y-2 text-xs sm:text-sm text-[#151912]">
                  {service.equipmentOrStandards.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 rounded-xl bg-white px-3.5 py-2.5 border border-[#151912]/6"
                    >
                      <span className="h-2 w-2 shrink-0 rounded-full bg-[#AFCA07]" />
                      <span className="font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables Grid */}
      <section className="border-b border-[#151912]/8 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="pb-10 border-b border-[#151912]/8">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#AFCA07]/45 bg-[#AFCA07]/15 px-3.5 py-1 font-mono text-xs font-semibold text-[#3F4B00]">
              Scope &amp; Deliverables
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#151912]">
              What our {service.shortTitle.toLowerCase()} unit delivers on site.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {service.deliverables.map((del) => (
              <div
                key={del.code}
                className="rounded-3xl border border-[#151912]/10 bg-[#FAFBF7] p-7 sm:p-8 flex flex-col justify-between hover:border-[#AFCA07] hover:bg-white hover:shadow-md transition-all"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#AFCA07] px-3 py-1 font-mono text-xs font-bold text-[#151912]">
                    {del.code}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-bold text-[#151912]">
                    {del.title}
                  </h3>
                  <p className="mt-2.5 text-base leading-relaxed text-[#4A5244]">
                    {del.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Execution Protocol */}
      <section className="border-b border-[#151912]/8 bg-[#F9FAF6] py-20 sm:py-24 studio-grid">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="pb-10 border-b border-[#151912]/8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#AFCA07]/45 bg-[#AFCA07]/15 px-3.5 py-1 font-mono text-xs font-semibold text-[#3F4B00]">
                Execution Protocol
              </span>
              <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#151912]">
                Step-by-step deployment timeline.
              </h2>
            </div>
            <span className="rounded-full bg-white border border-[#151912]/10 px-4 py-1.5 font-mono text-xs sm:text-sm font-bold text-[#3F4B00]">
              {service.precisionStat}
            </span>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {service.workflow.map((phase, idx) => {
              const active = idx === activePhaseIdx;
              return (
                <button
                  key={phase.step}
                  type="button"
                  onClick={() => setActivePhaseIdx(idx)}
                  className={`cursor-pointer text-left rounded-2xl border p-6 transition-all ${
                    active
                      ? "border-[#AFCA07] bg-white shadow-[0_14px_36px_rgba(175,202,7,0.14)]"
                      : "border-[#151912]/10 bg-white/75 hover:border-[#AFCA07] hover:bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-xs font-bold">
                    <span className="rounded-full bg-[#F1F3EB] px-2.5 py-1 text-[#3F4B00]">
                      Phase {phase.step}
                    </span>
                    <span className="text-[#5D6E00]">{phase.window}</span>
                  </div>
                  <p className="mt-4 text-base leading-relaxed text-[#151912]">
                    {phase.action}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Previous / Next Service Navigation */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Link
              href={`/services/${prevService.slug}`}
              className="group rounded-3xl border border-[#151912]/10 bg-[#FAFBF7] p-7 hover:border-[#AFCA07] hover:bg-white transition-all flex items-center justify-between gap-4"
            >
              <div>
                <span className="block font-mono text-xs text-[#707968]">
                  ← Previous Service ({prevService.code})
                </span>
                <span className="mt-1.5 block font-display text-2xl font-bold text-[#151912] group-hover:text-[#3F4B00]">
                  {prevService.title}
                </span>
              </div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white border border-[#151912]/10 font-mono text-lg text-[#151912] transition-transform group-hover:-translate-x-1">
                ←
              </span>
            </Link>

            <Link
              href={`/services/${nextService.slug}`}
              className="group rounded-3xl border border-[#151912]/10 bg-[#FAFBF7] p-7 hover:border-[#AFCA07] hover:bg-white transition-all flex items-center justify-between gap-4 md:text-right"
            >
              <span className="hidden md:inline-flex h-10 w-10 items-center justify-center rounded-full bg-white border border-[#151912]/10 font-mono text-lg text-[#151912] transition-transform group-hover:translate-x-1">
                →
              </span>
              <div className="md:ml-auto">
                <span className="block font-mono text-xs text-[#707968]">
                  Next Service ({nextService.code}) →
                </span>
                <span className="mt-1.5 block font-display text-2xl font-bold text-[#151912] group-hover:text-[#3F4B00]">
                  {nextService.title}
                </span>
              </div>
              <span className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full bg-white border border-[#151912]/10 font-mono text-lg text-[#151912]">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
