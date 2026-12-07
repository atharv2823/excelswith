"use client";

import React, { useState } from "react";
import { ServiceItem } from "@/lib/services";

interface NetworkNode {
  id: string;
  vlan: string;
  purpose: string;
  bandwidth: string;
  redundancy: string;
  isolation: string;
}

const NETWORK_TOPOLOGY: NetworkNode[] = [
  {
    id: "VLAN-10",
    vlan: "Broadcast & Dante Primary",
    purpose: "Dedicated 10GbE fiber spine carrying uncompressed audio and NDI/SDI control.",
    bandwidth: "20 Gbps Bonded",
    redundancy: "Dual Ring + UPS",
    isolation: "Air-Gapped Physical Port",
  },
  {
    id: "VLAN-20",
    vlan: "Accreditation & Turnstiles",
    purpose: "RFID/NFC badge printers, facial kiosks, and handheld scanner telemetry.",
    bandwidth: "4 Gbps Dedicated",
    redundancy: "Starlink + 5G Failover",
    isolation: "TLS 1.3 + MAC Lock",
  },
  {
    id: "VLAN-30",
    vlan: "High-Density Delegate Wi-Fi 6E",
    purpose: "5,000+ concurrent devices supported via directional overhead AP arrays.",
    bandwidth: "10 Gbps Burst",
    redundancy: "Dual Carrier BGP",
    isolation: "Client-to-Client Blocked",
  },
  {
    id: "VLAN-40",
    vlan: "AI Interpretation & Press",
    purpose: "8-language low-latency live audio stream distribution & encrypted press feed.",
    bandwidth: "6 Gbps Guaranteed",
    redundancy: "Hot-Standby Encoder",
    isolation: "Tokenized Endpoint",
  },
];

const INTERPRETATION_CHANNELS = [
  { code: "EN-01", language: "English (Floor)", latency: "18 ms" },
  { code: "AR-02", language: "Arabic", latency: "22 ms" },
  { code: "FR-03", language: "French", latency: "21 ms" },
  { code: "ES-04", language: "Spanish", latency: "23 ms" },
  { code: "DE-05", language: "German", latency: "22 ms" },
  { code: "ZH-06", language: "Mandarin", latency: "24 ms" },
  { code: "JA-07", language: "Japanese", latency: "24 ms" },
  { code: "PT-08", language: "Portuguese", latency: "21 ms" },
];

export function EventTechnologySection({ service }: { service: ServiceItem }) {
  const [lanes, setLanes] = useState(4);
  const [selectedVlanIndex, setSelectedVlanIndex] = useState(0);
  const [selectedLangCode, setSelectedLangCode] = useState("EN-01");

  const throughputPerMin = lanes * 74;
  const hourlyCapacity = throughputPerMin * 60;
  const estimatedQueueSeconds = Math.max(12, Math.round(180 / lanes));
  const activeVlan = NETWORK_TOPOLOGY[selectedVlanIndex];

  return (
    <section className="border-b border-[#151912]/8 bg-[#F9FAF6] py-20 sm:py-24 font-serif font-bold">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="max-w-3xl">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7D9100]">
            {service.channel} {"//"} DIGITAL INGRESS &amp; NETWORK ARCHITECTURE
          </span>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-[#151912] sm:text-4xl">
            NFC turnstile throughput calculator &amp; VLAN core.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#151912]/70">
            Configure accreditation lane density and inspect the segmented Wi-Fi 6E and 8-channel interpretation infrastructure engineered for 99.99% uptime.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive Turnstile Calculator */}
          <div className="rounded-[24px] border border-[#151912]/10 bg-white p-6 shadow-sm sm:p-8 lg:col-span-6">
            <div className="flex items-center justify-between border-b border-[#151912]/10 pb-4">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#151912]/50">
                  INGRESS LANE SIMULATOR
                </div>
                <div className="mt-1 text-xl font-black text-[#151912]">
                  RFID / NFC Check-In Bank
                </div>
              </div>
              <span className="rounded-full bg-[#AFCA07]/20 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#151912]">
                74 PAX / MIN / LANE
              </span>
            </div>

            <div className="mt-6">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="turnstile-lanes"
                  className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#151912]/70"
                >
                  Active Accreditation Lanes
                </label>
                <span className="rounded-lg bg-[#151912] px-3 py-1 font-mono text-xs text-[#D7EC4F]">
                  {lanes} LANES
                </span>
              </div>
              <input
                id="turnstile-lanes"
                type="range"
                min={2}
                max={8}
                step={1}
                value={lanes}
                onChange={(e) => setLanes(Number(e.target.value))}
                className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#F1F3EB] accent-[#151912]"
              />
              <div className="mt-2 flex justify-between font-mono text-[10px] text-[#151912]/45">
                <span>2 Lanes (VIP Suite)</span>
                <span>5 Lanes (Summit)</span>
                <span>8 Lanes (Expo Peak)</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3">
              <div className="rounded-2xl border border-[#151912]/8 bg-[#F9FAF6] p-4">
                <div className="text-2xl font-black text-[#151912]">
                  {throughputPerMin}
                </div>
                <div className="mt-1 font-mono text-[9px] uppercase tracking-[0.15em] text-[#151912]/55">
                  Pax / Minute
                </div>
              </div>
              <div className="rounded-2xl border border-[#151912]/8 bg-[#F9FAF6] p-4">
                <div className="text-2xl font-black text-[#7D9100]">
                  {hourlyCapacity.toLocaleString()}
                </div>
                <div className="mt-1 font-mono text-[9px] uppercase tracking-[0.15em] text-[#151912]/55">
                  Pax / Hour
                </div>
              </div>
              <div className="rounded-2xl border border-[#151912]/8 bg-[#F9FAF6] p-4">
                <div className="text-2xl font-black text-[#151912]">
                  {estimatedQueueSeconds}s
                </div>
                <div className="mt-1 font-mono text-[9px] uppercase tracking-[0.15em] text-[#151912]/55">
                  Avg Queue Wait
                </div>
              </div>
            </div>

            {/* 8-Language AI Translation Selector */}
            <div className="mt-6 rounded-2xl border border-[#151912]/10 bg-[#F9FAF6] p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7D9100]">
                  8-LANGUAGE SIMULTANEOUS STREAM
                </span>
                <span className="font-mono text-[10px] text-[#151912]/55">
                  {INTERPRETATION_CHANNELS.find((c) => c.code === selectedLangCode)?.latency} LATENCY
                </span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {INTERPRETATION_CHANNELS.map((channel) => {
                  const active = channel.code === selectedLangCode;
                  return (
                    <button
                      key={channel.code}
                      type="button"
                      onClick={() => setSelectedLangCode(channel.code)}
                      className={`rounded-lg border px-2.5 py-2 text-left font-mono text-[10px] transition-colors ${
                        active
                          ? "border-[#151912] bg-[#151912] text-[#D7EC4F]"
                          : "border-[#151912]/10 bg-white text-[#151912]/75 hover:border-[#AFCA07]"
                      }`}
                    >
                      <div>{channel.code}</div>
                      <div className="mt-0.5 truncate text-[9px] opacity-80">
                        {channel.language}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Segmented VLAN Topology Inspector */}
          <div className="flex flex-col justify-between rounded-[24px] border border-[#151912]/12 bg-[#151912] p-6 text-white shadow-sm sm:p-8 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D7EC4F]">
                  {service.code} {"//"} SEGMENTED VLAN SPINE
                </span>
                <span className="rounded-full border border-[#D7EC4F]/40 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#D7EC4F]">
                  99.99% UPTIME SLA
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {NETWORK_TOPOLOGY.map((node, index) => {
                  const selected = index === selectedVlanIndex;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedVlanIndex(index)}
                      className={`rounded-xl border px-3 py-3 text-left transition-all ${
                        selected
                          ? "border-[#D7EC4F] bg-[#D7EC4F] text-[#151912]"
                          : "border-white/10 bg-white/5 text-white hover:border-white/30"
                      }`}
                    >
                      <div className="font-mono text-[10px] uppercase tracking-[0.14em]">
                        {node.id}
                      </div>
                      <div className="mt-1 text-xs font-black leading-tight">
                        {node.vlan.split(" ")[0]}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-6">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#D7EC4F]">
                  ACTIVE SEGMENT // {activeVlan.id}
                </div>
                <h3 className="mt-2 text-2xl font-black text-white">
                  {activeVlan.vlan}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                  {activeVlan.purpose}
                </p>

                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="rounded-xl border border-white/10 bg-[#151912]/70 p-3.5">
                    <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/45">
                      CAPACITY
                    </div>
                    <div className="mt-1 text-xs font-black text-[#D7EC4F]">
                      {activeVlan.bandwidth}
                    </div>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#151912]/70 p-3.5">
                    <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/45">
                      FAILOVER
                    </div>
                    <div className="mt-1 text-xs font-black text-white">
                      {activeVlan.redundancy}
                    </div>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#151912]/70 p-3.5">
                    <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/45">
                      SECURITY
                    </div>
                    <div className="mt-1 text-xs font-black text-white">
                      {activeVlan.isolation}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-4 font-mono text-[11px] text-white/75">
              DUAL-FIBER + STARLINK FAILOVER // ZERO PACKET LOSS ACROSS 5,000+ ENDPOINTS
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
