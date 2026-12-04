"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { StageButton } from "./StageButton";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

interface CompanyPillar {
  id: string;
  tabLabel: string;
  badge: string;
  heading: string;
  description: string;
  image: string;
  imageAlt: string;
  captionTitle: string;
  captionSub: string;
  highlights: { label: string; value: string }[];
  bullets: string[];
}

const COMPANY_PILLARS: CompanyPillar[] = [
  {
    id: "overview",
    tabLabel: "01 · Who We Are",
    badge: "EST. 2016 · EXCELSWITH ARCHITECTURE",
    heading: "Precision engineering behind unforgettable live environments.",
    description:
      "ExcelSwith is an architectural event production and live show-calling house. We bridge structural engineering, clear-span German Hangar design, technical AV, and hospitality logistics so summits, exhibitions, and flagship galas run without a single missed cue.",
    image: "/images/hero-stage.jpg",
    imageAlt: "ExcelSwith main auditorium stage and clear-span event production setup",
    captionTitle: "ExcelSwith Studio House",
    captionSub: "Architecture · Show Calling · Turnkey Builds",
    highlights: [
      { label: "Live Shows Delivered", value: "340+" },
      { label: "Venues Laser-Audited", value: "210+" },
    ],
    bullets: [
      "Single command sheet integrating scenic build, AV rigging, and hospitality",
      "German Hangar clear-span arenas tailored for 500 to 12,000+ delegates",
      "Dedicated department leads on live 5-channel intercom from load-in to strike",
    ],
  },
  {
    id: "methodology",
    tabLabel: "02 · Methodology",
    badge: "4-STAGE DEPLOYMENT CADENCE",
    heading: "Engineered on CAD first, calm on the live show floor.",
    description:
      "Rather than bolting AV onto rented tents at the last minute, every ExcelSwith mandate begins with 3D LiDAR site scanning, millimeter sightline CAD, and dual-redundant technical patching long before the first freight truck hits the dock.",
    image: "/images/production-gala.jpg",
    imageAlt: "Heritage hall event staging and architectural lighting by ExcelSwith",
    captionTitle: "Zero-Improvisation Protocol",
    captionSub: "LiDAR Survey → Pre-Patch → Cue-to-Cue → Quiet Strike",
    highlights: [
      { label: "Sightline & CAD Model", value: "±2 mm" },
      { label: "Cue Sync Tolerance", value: "±0.2s" },
    ],
    bullets: [
      "T-60 to T-14 days: 3D LiDAR scan, power balancing, and 94-page Show Bible",
      "T-24 hours: Pre-patched scenic wagons, safety sign-off, and full rehearsal",
      "T+04 hours: Silent reverse-sequence strike and zero-waste material sorting",
    ],
  },
  {
    id: "bureaus",
    tabLabel: "03 · Field Bureaus",
    badge: "GLOBAL STUDIO NETWORK",
    heading: "Three fabrication & command studios across Europe and Asia.",
    description:
      "Our producers, structural riggers, and CAD architects operate out of dedicated permanent yards and design offices in Mumbai, Zurich, and London—coordinating cross-border ATA carnets, customs clearance, and local union crews seamlessly.",
    image: "/images/backstage-crew.jpg",
    imageAlt: "ExcelSwith technical operations desk and show-calling crew",
    captionTitle: "Mumbai · Zurich · London",
    captionSub: "Unified Fleet, Carnets & Fabrication Yards",
    highlights: [
      { label: "Mumbai HQ", value: "Ballard Estate" },
      { label: "European Hubs", value: "Zurich · London" },
    ],
    bullets: [
      "Mumbai (Ballard Estate Dock 4): Custom timber/steel scenic yard & APAC ops",
      "Zurich (Hardturmstrasse 161): Spatial CAD studio & alpine exhibition logistics",
      "London (Bankside Wharf): Broadcast AV, RF coordination & EMEA show desk",
    ],
  },
  {
    id: "standards",
    tabLabel: "04 · Standards",
    badge: "VERIFIED COMPLIANCE & SUSTAINABILITY",
    heading: "Broadcast-grade redundancy paired with measurable recovery.",
    description:
      "Safety, signal uptime, and material reuse are built into every specification. From PE-stamped truss ballast calculations to primary/secondary Dante fiber rings and catalogued modular decking, nothing relies on single points of failure.",
    image: "/images/hero-stage.jpg",
    imageAlt: "High-precision lighting rig and modular stage deck engineered by ExcelSwith",
    captionTitle: "Built-In Redundancy",
    captionSub: "100% Permit Sign-Off · 96% Material Recovery",
    highlights: [
      { label: "Network Uptime", value: "99.99%" },
      { label: "Material Recovery", value: "96%" },
    ],
    bullets: [
      "PE-stamped structural rigging, fire egress modeling, and municipal clearance",
      "Dual mirrored playback/mixing consoles with Starlink + fiber failover",
      "Modular aluminum trusses and reusable timber decks cutting single-use waste",
    ],
  },
];

const COMPANY_METRICS = [
  { label: "Productions Delivered", value: "340+", detail: "Summits, expos & galas" },
  { label: "On-Time Turnover", value: "99.8%", detail: "Zero missed curtain cues" },
  { label: "Queue Throughput", value: "74/min", detail: "Contactless NFC ingress" },
  { label: "Modular Reuse Rate", value: "96%", detail: "Timber, steel & hangars" },
] as const;

export function AboutCompany() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [activeId, setActiveId] = useState<string>("overview");

  const activePillar =
    COMPANY_PILLARS.find((p) => p.id === activeId) ?? COMPANY_PILLARS[0];

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      const metricCards = cardsRef.current.filter(
        (el): el is HTMLDivElement => el !== null
      );

      if (metricCards.length > 0) {
        gsap.from(metricCards, {
          y: 28,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        });
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="about-company"
      ref={sectionRef}
      className="border-b border-[#151912]/8 bg-[#F9FAF6] py-20 sm:py-28 lg:py-32 studio-dots font-serif font-bold"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 sm:pb-14 border-b border-[#151912]/8">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#AFCA07]/45 bg-[#AFCA07]/15 px-3.5 py-1 font-serif text-xs font-bold text-[#3F4B00]">
              02 · About ExcelSwith
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-5xl lg:text-[52px] font-bold tracking-[-0.03em] leading-[1.06] text-[#151912]">
              Built like an architecture firm.{" "}
              <span className="text-[#5D6E00]">
                Run like a live show deck.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-col justify-end">
            <p className="text-base sm:text-lg leading-relaxed text-[#4A5244]">
              ExcelSwith partners with enterprises, cultural institutions, and
              global summit organizers to design, fabricate, wire, and call
              high-stakes live environments from first survey to quiet strike.
            </p>
          </div>
        </div>

        {/* Main Interactive Company Dossier Card */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-3xl border border-[#151912]/10 bg-white shadow-[0_20px_60px_rgba(21,25,18,0.06)]">
          {/* Left Visual Showcase */}
          <div className="lg:col-span-5 relative min-h-[300px] sm:min-h-[420px] overflow-hidden bg-[#151912]">
            <Image
              key={activePillar.image + activePillar.id}
              src={activePillar.image}
              alt={activePillar.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover object-center transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#151912]/92 via-[#151912]/35 to-[#151912]/25" />

            <div className="absolute top-5 left-5 right-5 flex items-center justify-between gap-2">
              <span className="inline-block rounded-full bg-[#AFCA07] px-3.5 py-1 font-serif text-[11px] font-bold text-[#151912] tracking-wider uppercase">
                {activePillar.badge}
              </span>
            </div>

            <div className="absolute bottom-0 inset-x-0 p-6 sm:p-7 text-white">
              <p className="font-serif text-2xl sm:text-3xl font-bold leading-tight">
                {activePillar.captionTitle}
              </p>
              <p className="mt-1.5 font-serif text-xs sm:text-sm font-bold text-[#D7EC4F]">
                {activePillar.captionSub}
              </p>
            </div>
          </div>

          {/* Right Company Story & Tabs */}
          <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-between">
            <div>
              {/* Pillar Switcher Pills */}
              <div className="flex flex-wrap gap-2 pb-6 border-b border-[#151912]/8">
                {COMPANY_PILLARS.map((pillar) => {
                  const active = pillar.id === activePillar.id;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => setActiveId(pillar.id)}
                      className={`cursor-pointer rounded-full px-4 py-2 font-serif text-xs sm:text-sm font-bold transition-all border ${
                        active
                          ? "bg-[#AFCA07] text-[#151912] border-[#AFCA07] shadow-sm"
                          : "bg-[#F9FAF6] text-[#4A5244] border-[#151912]/10 hover:border-[#AFCA07] hover:text-[#151912]"
                      }`}
                    >
                      {pillar.tabLabel}
                    </button>
                  );
                })}
              </div>

              {/* Active Pillar Content */}
              <div key={activePillar.id} className="mt-6 animate-split-flap">
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#151912] leading-snug">
                  {activePillar.heading}
                </h3>

                <p className="mt-3 text-base leading-relaxed text-[#4A5244]">
                  {activePillar.description}
                </p>

                {/* Highlight Spec Strip */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-2xl bg-[#F1F3EB] p-5">
                  {activePillar.highlights.map((item, idx) => (
                    <div
                      key={item.label}
                      className={
                        idx === 1
                          ? "sm:border-l sm:border-[#151912]/10 sm:pl-5"
                          : ""
                      }
                    >
                      <span className="block font-serif text-xs font-bold text-[#707968]">
                        {item.label}
                      </span>
                      <span className="mt-1 block font-serif text-xl sm:text-2xl font-bold text-[#151912]">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Key Capabilities */}
                <ul className="mt-6 space-y-2.5 text-sm sm:text-base text-[#151912]">
                  {activePillar.bullets.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 rounded-xl bg-[#FAFBF7] border border-[#151912]/8 px-4 py-3"
                    >
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#AFCA07]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Direct CTA Row */}
            <div className="mt-8 pt-6 border-t border-[#151912]/8 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5">
              <StageButton
                variant="ticket"
                tone="dark"
                cueTag="5 Units"
                href="/#services"
              >
                Explore Core Services
              </StageButton>
              <StageButton
                variant="bracket"
                tone="light"
                href="/#commission-brief"
              >
                Start a Project Brief
              </StageButton>
            </div>
          </div>
        </div>

        {/* 4 Company Performance Strip Cards */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {COMPANY_METRICS.map((metric, idx) => (
            <div
              key={metric.label}
              ref={(el) => {
                cardsRef.current[idx] = el;
              }}
              className="rounded-2xl border border-[#151912]/10 bg-white p-6 shadow-[0_4px_20px_rgba(21,25,18,0.03)] hover:border-[#AFCA07] transition-all"
            >
              <span className="inline-block rounded-full bg-[#AFCA07]/20 px-3 py-1 font-serif text-[11px] font-bold text-[#3F4B00]">
                {metric.label}
              </span>
              <p className="mt-3 font-serif text-3xl sm:text-4xl font-bold text-[#151912]">
                {metric.value}
              </p>
              <p className="mt-1.5 text-sm text-[#4A5244]">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
