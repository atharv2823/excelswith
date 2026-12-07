"use client";

import React, { useState } from "react";
import { ServiceItem } from "@/lib/services";

interface DockBaySlot {
  bay: string;
  window: string;
  manifest: string;
  vehicleClass: string;
  freightUnits: string;
  customsStatus: string;
  marshallLead: string;
  notes: string;
}

const DOCK_BAYS: DockBaySlot[] = [
  {
    bay: "BAY A",
    window: "05:30 - 07:15",
    manifest: "Mainstage Truss & Audio Cases",
    vehicleClass: "4x 40ft Air-Ride Artics",
    freightUnits: "8 Trucks / 42 Flight Cases",
    customsStatus: "ATA Carnet Cleared",
    marshallLead: "Dock Lead 01 (Freight Control)",
    notes: "Direct forklift staging to Main Hall floor grid with zero corridor cross-traffic.",
  },
  {
    bay: "BAY B",
    window: "07:15 - 09:00",
    manifest: "LED Wall Panels & Media Racks",
    vehicleClass: "6x Tail-Lift Rigid Box",
    freightUnits: "10 Trucks / 64 Shock Racks",
    customsStatus: "Bonded Bonded Seal #419",
    marshallLead: "Dock Lead 02 (Video Priority)",
    notes: "Climate-buffered roll-in sequence directly behind stage rear projection wall.",
  },
  {
    bay: "BAY C",
    window: "09:00 - 11:30",
    manifest: "Custom Scenic Millwork & Plinths",
    vehicleClass: "4x Curtain-Sider Trailers",
    freightUnits: "8 Trucks / 28 Crates",
    customsStatus: "Domestic Freight Verified",
    marshallLead: "Scenic Site Master",
    notes: "Numbered floor-grid drop zones mapped to CAD elevation markers.",
  },
  {
    bay: "BAY D",
    window: "11:30 - 13:00",
    manifest: "VIP Hospitality & Back-of-House",
    vehicleClass: "Executive Fleet + Refrigerated",
    freightUnits: "6 Vans + 12 Chauffeur Units",
    customsStatus: "Security Sweep Complete",
    marshallLead: "Protocol Transport Desk",
    notes: "Dedicated covert apron ingress separated from heavy plant and rigging lanes.",
  },
];

const RECOVERY_STREAMS = [
  {
    label: "Modular Scenic & Aluminum Truss",
    share: 54,
    destination: "Zero-waste return to warehouse stock for multi-show reuse",
  },
  {
    label: "Timber, Carpets & Exhibition Vinyl",
    share: 28,
    destination: "Sorted directly at dockside into certified material recycling skips",
  },
  {
    label: "Rigging Consumables & Packaging",
    share: 14,
    destination: "Compacted crate timber and pallet wrap routed to closed-loop recovery",
  },
  {
    label: "Residual Non-Recoverable Waste",
    share: 4,
    destination: "Audited weighbridge manifest logged to post-show sustainability report",
  },
];

export function LogisticsServicesSection({ service }: { service: ServiceItem }) {
  const [selectedBayIndex, setSelectedBayIndex] = useState(0);
  const [fleetFilter, setFleetFilter] = useState<"freight" | "strike">("freight");

  const activeBay = DOCK_BAYS[selectedBayIndex];

  return (
    <section className="border-b border-[#151912]/8 bg-[#F9FAF6] py-20 sm:py-24 font-serif font-bold">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7D9100]">
              {service.channel} {"//"} DOCK &amp; FLEET DISPATCH CONSOLE
            </span>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#151912] sm:text-4xl">
              Live marshalling bays &amp; 4-hour quiet strike matrix.
            </h2>
          </div>

          <div className="inline-flex rounded-xl border border-[#151912]/12 bg-white p-1">
            <button
              type="button"
              onClick={() => setFleetFilter("freight")}
              className={`rounded-lg px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
                fleetFilter === "freight"
                  ? "bg-[#151912] text-[#D7EC4F]"
                  : "text-[#151912]/65 hover:text-[#151912]"
              }`}
            >
              Load-In Schedule (32 Trucks)
            </button>
            <button
              type="button"
              onClick={() => setFleetFilter("strike")}
              className={`rounded-lg px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
                fleetFilter === "strike"
                  ? "bg-[#151912] text-[#D7EC4F]"
                  : "text-[#151912]/65 hover:text-[#151912]"
              }`}
            >
              96% Recovery &amp; Strike
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Panel: Bay Selector or Recovery Breakdown */}
          <div className="rounded-[24px] border border-[#151912]/10 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            {fleetFilter === "freight" ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#151912]/10 pb-5">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#151912]/50">
                      TIMED DOCK ALLOCATION
                    </div>
                    <div className="mt-1 text-xl font-black text-[#151912]">
                      99.8% On-Time Marshalling Yard
                    </div>
                  </div>
                  <span className="rounded-full bg-[#AFCA07]/20 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#151912]">
                    0 MIN ACCESS DELAY
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {DOCK_BAYS.map((slot, index) => {
                    const isSelected = index === selectedBayIndex;
                    return (
                      <button
                        key={slot.bay}
                        type="button"
                        onClick={() => setSelectedBayIndex(index)}
                        className={`rounded-2xl border p-4 text-left transition-all ${
                          isSelected
                            ? "border-[#151912] bg-[#151912] text-white shadow-md"
                            : "border-[#151912]/10 bg-[#F9FAF6] text-[#151912] hover:border-[#AFCA07]"
                        }`}
                      >
                        <div
                          className={`font-mono text-[10px] uppercase tracking-[0.18em] ${
                            isSelected ? "text-[#D7EC4F]" : "text-[#7D9100]"
                          }`}
                        >
                          {slot.bay}
                        </div>
                        <div className="mt-1.5 text-sm font-black">{slot.window}</div>
                        <div
                          className={`mt-1 font-mono text-[10px] ${
                            isSelected ? "text-white/65" : "text-[#151912]/55"
                          }`}
                        >
                          {slot.customsStatus.split(" ")[0]}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-6 rounded-2xl border border-[#151912]/10 bg-[#F9FAF6] p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7D9100]">
                      ACTIVE BAY MANIFEST // {activeBay.bay}
                    </span>
                    <span className="rounded-md bg-[#D7EC4F] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#151912]">
                      {activeBay.customsStatus}
                    </span>
                  </div>

                  <h3 className="mt-3 text-2xl font-black text-[#151912]">
                    {activeBay.manifest}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#151912]/70">
                    {activeBay.notes}
                  </p>

                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div className="rounded-xl border border-[#151912]/8 bg-white p-3.5">
                      <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#151912]/45">
                        VEHICLE SPEC
                      </div>
                      <div className="mt-1 text-xs font-black text-[#151912]">
                        {activeBay.vehicleClass}
                      </div>
                    </div>
                    <div className="rounded-xl border border-[#151912]/8 bg-white p-3.5">
                      <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#151912]/45">
                        CARGO VOLUME
                      </div>
                      <div className="mt-1 text-xs font-black text-[#151912]">
                        {activeBay.freightUnits}
                      </div>
                    </div>
                    <div className="rounded-xl border border-[#151912]/8 bg-white p-3.5">
                      <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#151912]/45">
                        DISPATCH LEAD
                      </div>
                      <div className="mt-1 text-xs font-black text-[#151912]">
                        {activeBay.marshallLead}
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#151912]/10 pb-5">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#151912]/50">
                      ZERO-WASTE DE-RIG LEDGER
                    </div>
                    <div className="mt-1 text-xl font-black text-[#151912]">
                      4h Quiet Strike &amp; 96% Material Recovery
                    </div>
                  </div>
                  <span className="rounded-full bg-[#151912] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#D7EC4F]">
                    ISO 20121 TRACKED
                  </span>
                </div>

                <div className="mt-6 space-y-4">
                  {RECOVERY_STREAMS.map((stream) => (
                    <div
                      key={stream.label}
                      className="rounded-2xl border border-[#151912]/8 bg-[#F9FAF6] p-4"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-sm font-black text-[#151912]">
                          {stream.label}
                        </span>
                        <span className="font-mono text-sm font-black text-[#7D9100]">
                          {stream.share}%
                        </span>
                      </div>
                      <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-[#151912]/10">
                        <div
                          className="h-full rounded-full bg-[#AFCA07]"
                          style={{ width: `${stream.share}%` }}
                        />
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#151912]/65">
                        {stream.destination}
                      </p>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Right Panel: Customs, VIP Fleet & Service Telemetry */}
          <div className="flex flex-col justify-between rounded-[24px] border border-[#151912]/12 bg-[#151912] p-6 text-white shadow-sm sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D7EC4F]">
                  {service.code} {"//"} PROTOCOL &amp; CARNET DESK
                </span>
                <span className="h-2.5 w-2.5 rounded-full bg-[#D7EC4F]" />
              </div>

              <h3 className="mt-5 text-2xl font-black text-white">
                White-Glove Freight &amp; VIP Fleet Synchronization
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-white/70">
                Dedicated bonded transport and airside-style apron security ensure heavy scenic drops never intersect with executive arrivals.
              </p>

              <div className="mt-6 space-y-3">
                {[
                  {
                    step: "01",
                    title: "ATA Carnet & Bonded Customs Pre-Clearance",
                    detail: "Serialized flight-case manifests cleared 72h prior to port arrival.",
                  },
                  {
                    step: "02",
                    title: "GPS-Tracked Holding Yard Buffer",
                    detail: "Off-site staging releases artics strictly within 15-minute dock windows.",
                  },
                  {
                    step: "03",
                    title: "Covert VIP Motorcade Corridors",
                    detail: "Dedicated chauffeur telemetry synced to keynote and delegate arrival manifests.",
                  },
                ].map((row) => (
                  <div
                    key={row.step}
                    className="rounded-xl border border-white/10 bg-white/5 p-4"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D7EC4F]">
                        STEP {row.step}
                      </span>
                      <span className="text-sm font-black text-white">{row.title}</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-white/65">
                      {row.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-5">
              {service.metrics.slice(0, 2).map((metric) => (
                <div key={metric.label} className="rounded-xl bg-white/5 p-3.5">
                  <div className="text-xl font-black text-[#D7EC4F]">{metric.value}</div>
                  <div className="mt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-white/60">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
