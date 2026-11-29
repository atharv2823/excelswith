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
    <div className="bg-[#EEF2EC] text-[#0F1D17]">
      {/* Breadcrumb & Service Switcher Bar */}
      <div className="border-b border-[#0F1D17]/15 bg-[#F7F9F5]">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em]">
          <Link
            href="/#services"
            className="inline-flex items-center gap-2 text-[#0F1D17] hover:text-[#1E6B45] transition-colors"
          >
            <span aria-hidden="true">←</span>
            <span>All ExcelSheet Services</span>
          </Link>

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {SERVICES.map((item) => {
              const active = item.slug === service.slug;
              return (
                <Link
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  className={`clip-chamfer-sm px-2.5 py-1 border transition-colors ${
                    active
                      ? "bg-[#0F1D17] text-[#F7F9F5] border-[#0F1D17]"
                      : "bg-[#EEF2EC] text-[#0F1D17]/75 border-[#0F1D17]/15 hover:border-[#1E6B45]"
                  }`}
                >
                  {item.index}. {item.code}
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Service Architectural Hero */}
      <section className="border-b border-[#0F1D17]/15 drafting-grid">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-12">
          {/* Left Copy Column */}
          <div className="lg:col-span-7 px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-20 border-b lg:border-b-0 lg:border-r border-[#0F1D17]/15 flex flex-col justify-between">
            <div>
              <div className="inline-flex flex-wrap items-center gap-3 border border-[#0F1D17]/20 bg-[#F7F9F5] px-3.5 py-1.5 animate-curtain">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1E6B45]">
                  {service.index} {"//"} {service.code}
                </span>
                <span className="h-3 w-[1px] bg-[#0F1D17]/20" />
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0F1D17]">
                  {service.channel}
                </span>
              </div>

              <h1 className="mt-6 font-display text-4xl sm:text-5xl xl:text-6xl font-medium leading-[1.02] tracking-tight text-[#0F1D17] animate-curtain">
                {service.title}
              </h1>

              <p className="mt-3 font-mono text-xs sm:text-sm uppercase tracking-[0.12em] text-[#1E6B45]">
                {service.tagline}
              </p>

              <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#36463D]">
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

            {/* 4-Metric Spec Strip */}
            <div className="mt-10 pt-8 border-t border-[#0F1D17]/12 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {service.metrics.map((metric) => (
                <div key={metric.label} className="border-l-2 border-[#1E6B45] pl-3">
                  <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-[#52645A]">
                    {metric.label}
                  </span>
                  <span className="mt-1 block font-display text-2xl sm:text-3xl font-semibold text-[#0F1D17]">
                    {metric.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Documentary Visual + Field Standards */}
          <div className="lg:col-span-5 bg-[#0F1D17] text-[#F7F9F5] flex flex-col justify-between">
            <div className="relative min-h-[260px] sm:min-h-[340px] flex-1 overflow-hidden border-b border-[#F7F9F5]/15">
              <Image
                src={service.heroImage}
                alt={service.heroAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F1D17] via-[#0F1D17]/35 to-[#0F1D17]/50" />
              <div className="relative z-10 p-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em]">
                <span className="bg-[#0F1D17]/85 border border-[#F7F9F5]/20 px-2.5 py-1 text-[#9ED4A8]">
                  DEPARTMENT LEAD
                </span>
                <span className="bg-[#1E6B45] px-2.5 py-1 text-[#F7F9F5]">
                  {service.turnaround}
                </span>
              </div>
              <div className="absolute bottom-0 inset-x-0 z-10 p-5 sm:p-6">
                <p className="font-display text-2xl font-medium">
                  {service.leadName}
                </p>
                <p className="font-mono text-xs text-[#9ED4A8]">
                  {service.leadRole}
                </p>
              </div>
            </div>

            <div className="p-6 bg-[#162920]">
              <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#9ED4A8] mb-3">
                Verified Hardware &amp; Field Standards
              </span>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 font-mono text-xs">
                {service.equipmentOrStandards.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 border border-[#F7F9F5]/12 bg-[#0F1D17] px-3 py-2.5"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 bg-[#5CB87E]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables Grid */}
      <section className="border-b border-[#0F1D17]/15 bg-[#F7F9F5] py-14 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="pb-8 border-b border-[#0F1D17]/12">
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#1E6B45]">
              Scope &amp; Deliverables
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-medium text-[#0F1D17]">
              What our {service.shortTitle.toLowerCase()} unit delivers on site.
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
            {service.deliverables.map((del) => (
              <div
                key={del.code}
                className="border border-[#0F1D17]/15 bg-[#EEF2EC] p-6 sm:p-7 flex flex-col justify-between hover:border-[#1E6B45] transition-colors"
              >
                <div>
                  <span className="inline-block bg-[#0F1D17] text-[#9ED4A8] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em]">
                    {del.code}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-medium text-[#0F1D17]">
                    {del.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#36463D]">
                    {del.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Execution Protocol */}
      <section className="border-b border-[#0F1D17]/15 bg-[#0F1D17] text-[#F7F9F5] py-14 sm:py-20 drafting-grid-dark">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="pb-8 border-b border-[#F7F9F5]/15 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#9ED4A8]">
                Execution Protocol
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-medium">
                Step-by-step deployment timeline.
              </h2>
            </div>
            <span className="font-mono text-xs text-[#5CB87E]">
              {service.precisionStat}
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {service.workflow.map((phase, idx) => {
              const active = idx === activePhaseIdx;
              return (
                <button
                  key={phase.step}
                  type="button"
                  onClick={() => setActivePhaseIdx(idx)}
                  className={`cursor-pointer text-left border p-5 sm:p-6 transition-colors ${
                    active
                      ? "border-[#5CB87E] bg-[#162920]"
                      : "border-[#F7F9F5]/15 bg-[#0F1D17] hover:border-[#F7F9F5]/40"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em]">
                    <span className="text-[#9ED4A8]">PHASE {phase.step}</span>
                    <span className="text-[#5CB87E]">{phase.window}</span>
                  </div>
                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#F7F9F5]/90">
                    {phase.action}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Previous / Next Service Navigation */}
      <section className="bg-[#EEF2EC] py-10 sm:py-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              href={`/services/${prevService.slug}`}
              className="group border border-[#0F1D17]/15 bg-[#F7F9F5] p-6 hover:border-[#1E6B45] transition-colors flex items-center justify-between gap-4"
            >
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#52645A]">
                  ← Previous Service ({prevService.code})
                </span>
                <span className="mt-1 block font-display text-xl sm:text-2xl text-[#0F1D17] group-hover:text-[#1E6B45]">
                  {prevService.title}
                </span>
              </div>
              <span className="font-mono text-lg text-[#1E6B45] transition-transform group-hover:-translate-x-1">
                ←
              </span>
            </Link>

            <Link
              href={`/services/${nextService.slug}`}
              className="group border border-[#0F1D17]/15 bg-[#F7F9F5] p-6 hover:border-[#1E6B45] transition-colors flex items-center justify-between gap-4 md:text-right"
            >
              <span className="hidden md:inline font-mono text-lg text-[#1E6B45] transition-transform group-hover:translate-x-1">
                →
              </span>
              <div className="md:ml-auto">
                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#52645A]">
                  Next Service ({nextService.code}) →
                </span>
                <span className="mt-1 block font-display text-xl sm:text-2xl text-[#0F1D17] group-hover:text-[#1E6B45]">
                  {nextService.title}
                </span>
              </div>
              <span className="md:hidden font-mono text-lg text-[#1E6B45]">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
