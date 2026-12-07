"use client";

import React, { useState } from "react";
import { ServiceItem } from "@/lib/services";

interface AuditDomain {
  id: string;
  label: string;
  metric: string;
  tolerance: string;
  checks: string[];
}

const AUDIT_DOMAINS: AuditDomain[] = [
  {
    id: "lidar",
    label: "3D LiDAR Survey",
    metric: "±2 mm Point Cloud",
    tolerance: "Full obstruction & beam height verification",
    checks: [
      "Measure true clear-span ceiling heights and chandelier drop points",
      "Verify freight elevator dimensions, ramp gradients, and door clearances",
      "Export clean 1:50 CAD underlay before a single vendor bid is issued",
    ],
  },
  {
    id: "rigging",
    label: "Rigging & Power",
    metric: "PE-Stamped Sign-Off",
    tolerance: "Zero overload on historic slabs or roofs",
    checks: [
      "Verify house steel bridles vs free-standing ballast column requirements",
      "Isolate clean 3-phase 400A/200A show power away from catering circuits",
      "Calculate dynamic wind & snow ballast ratings for outdoor hangars",
    ],
  },
  {
    id: "acoustics",
    label: "Sightlines & RT60",
    metric: "100% Unobstructed",
    tolerance: "Speech clarity across hard limestone or glass",
    checks: [
      "Model worst-corner seat sightlines against podium height and IMAG scale",
      "Compute reverberation decay (RT60) and specify concealed acoustic drape",
      "Plan ADA ramps and wheelchair viewing platforms at prime visual angles",
    ],
  },
  {
    id: "egress",
    label: "Fire & Permits",
    metric: "100% Code Clearance",
    tolerance: "Zero day-before fire marshal holds",
    checks: [
      "Map peak egress widths for municipal occupancy certification",
      "Draft weather-pivot and dual emergency generator failover trees",
      "Benchmark vendor RFPs line-by-line keeping variance below 1.8%",
    ],
  },
];

const BUDGET_ALLOCATIONS = [
  { name: "Scenic & Stage Architecture", pct: 32, note: "Modular timber, steel decks & finishes" },
  { name: "Audio, Video & Lighting", pct: 28, note: "Line arrays, LED walls & camera control" },
  { name: "Rigging, Power & Generators", pct: 18, note: "Ballast trusses, distribution & ups" },
  { name: "Freight, Permits & Ops", pct: 12, note: "Dock marshalling, PE stamps & marshals" },
  { name: "Redundancy Contingency", pct: 10, note: "Hot spares & weather pivot reserve" },
] as const;

export function ConsultancyServiceSection({ service }: { service: ServiceItem }) {
  const [activeDomainId, setActiveDomainId] = useState("lidar");
  const domain =
    AUDIT_DOMAINS.find((d) => d.id === activeDomainId) ?? AUDIT_DOMAINS[0];

  return (
    <section
      aria-label={`${service.title} Feasibility & Budget Lab`}
      className="border-b border-[#151912]/8 bg-[#FFFFFF] py-16 sm:py-24 font-serif font-bold"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="pb-10 border-b border-[#151912]/8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#AFCA07]/45 bg-[#AFCA07]/15 px-3.5 py-1 text-xs font-bold text-[#3F4B00]">
              02 · Feasibility Audits &amp; Budget Architecture
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#151912]">
              De-risking the room <span className="text-[#5D6E00]">before contracts lock.</span>
            </h2>
          </div>
          <span className="rounded-full bg-[#151912] px-4 py-2 text-xs font-bold text-[#AFCA07]">
            {service.turnaround} · {service.precisionStat}
          </span>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Interactive Venue Feasibility Matrix */}
          <div className="lg:col-span-7 rounded-3xl border border-[#151912]/10 bg-[#FAFBF7] p-6 sm:p-8">
            <span className="text-xs uppercase tracking-wider text-[#5D6E00]">
              Interactive Engineering Audit
            </span>

            <div className="mt-4 flex flex-wrap gap-2">
              {AUDIT_DOMAINS.map((item) => {
                const active = item.id === domain.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveDomainId(item.id)}
                    className={`cursor-pointer rounded-full px-4 py-2 text-xs sm:text-sm border transition-all ${
                      active
                        ? "bg-[#AFCA07] border-[#AFCA07] text-[#151912] shadow-sm"
                        : "bg-white border-[#151912]/12 text-[#4A5244] hover:border-[#AFCA07] hover:text-[#151912]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div key={domain.id} className="mt-6 rounded-2xl bg-white border border-[#151912]/8 p-6 animate-split-flap">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#151912]/8">
                <h3 className="text-2xl font-bold text-[#151912]">{domain.label}</h3>
                <span className="rounded-full bg-[#151912] px-3 py-1 text-xs text-[#AFCA07]">
                  {domain.metric}
                </span>
              </div>
              <p className="mt-3 text-xs uppercase tracking-wider text-[#5D6E00]">
                Standard: {domain.tolerance}
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#151912]">
                {domain.checks.map((check) => (
                  <li
                    key={check}
                    className="flex items-start gap-3 rounded-xl bg-[#F1F3EB] px-4 py-3"
                  >
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#AFCA07]" />
                    <span>{check}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Zero-Based Budget Model */}
          <div className="lg:col-span-5 rounded-3xl border border-[#151912]/10 bg-[#151912] p-6 sm:p-8 text-white flex flex-col justify-between">
            <div>
              <span className="inline-block rounded-full bg-[#AFCA07] px-3 py-1 text-xs font-bold text-[#151912]">
                Zero-Based Budget Split
              </span>
              <h3 className="mt-3 text-2xl font-bold text-white">
                Transparent Line-Item Benchmarking
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-white/75 leading-relaxed">
                Audited across 210+ venues to prevent surprise change-orders and keep final reconciliation within 1.8% of estimate.
              </p>

              <div className="mt-6 space-y-4">
                {BUDGET_ALLOCATIONS.map((row) => (
                  <div key={row.name}>
                    <div className="flex justify-between text-xs sm:text-sm">
                      <span className="text-white">{row.name}</span>
                      <span className="text-[#AFCA07]">{row.pct}%</span>
                    </div>
                    <div className="mt-1.5 h-2.5 w-full rounded-full bg-white/12 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#AFCA07]"
                        style={{ width: `${row.pct * 2.5}%` }}
                      />
                    </div>
                    <p className="mt-1 text-[11px] text-white/60">{row.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
