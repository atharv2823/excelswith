"use client";

import React, { useState } from "react";
import { ServiceItem } from "@/lib/services";

interface AcousticProfile {
  id: string;
  label: string;
  rt60: string;
  danteChannels: string;
  rfStability: string;
  arrayConfig: string;
  summary: string;
}

const ACOUSTIC_PROFILES: AcousticProfile[] = [
  {
    id: "KEYNOTE",
    label: "Keynote Intelligibility",
    rt60: "0.75s RT60",
    danteChannels: "64 Dante Bus Channels",
    rfStability: "0.0dB RF Dropout",
    arrayConfig: "Dual-Hang Line Array + Cardioid Sub Arc",
    summary:
      "Phase-aligned speech reinforcement tuned specifically for crisp vocal projection across wide conference seating.",
  },
  {
    id: "CONCERT",
    label: "Live Concert & Gala",
    rt60: "0.92s RT60",
    danteChannels: "128 Dante Bus Channels",
    rfStability: "Quad-Antenna Shure Axient",
    arrayConfig: "Full-Range 12-Box Hang + Delay Fill Rings",
    summary:
      "High-headroom musical reproduction with steered low-end arrays keeping stage spill and back-wall reflections minimal.",
  },
  {
    id: "HYBRID",
    label: "Broadcast & Hybrid Feed",
    rt60: "0.68s RT60",
    danteChannels: "128 Dual-Redundant Bus",
    rfStability: "Pri / Sec Seamless Switch",
    arrayConfig: "Isolated Mix-Minus Stem Routing + 24-Bit Sync",
    summary:
      "Frame-accurate SDI audio embedding with < 2-frame latency across LED walls and remote live broadcast encoders.",
  },
];

const LIGHTING_PRESETS = [
  { kelvin: 2700, name: "Gala Amber", dmx: "24 Universes // Warm Key", swatch: "#F5B841" },
  { kelvin: 3200, name: "Stage Tungsten", dmx: "24 Universes // Broadcast Base", swatch: "#FFD57E" },
  { kelvin: 4400, name: "Editorial Neutral", dmx: "24 Universes // Keynote Crisp", swatch: "#F6F3E4" },
  { kelvin: 5600, name: "Camera Daylight", dmx: "24 Universes // 4K Sensor Calibrated", swatch: "#E8F2FF" },
];

export function AvServicesSection({ service }: { service: ServiceItem }) {
  const [selectedProfileId, setSelectedProfileId] = useState("KEYNOTE");
  const [kelvinIndex, setKelvinIndex] = useState(2);
  const [failoverActive, setFailoverActive] = useState<"primary" | "secondary">("primary");

  const activeProfile =
    ACOUSTIC_PROFILES.find((profile) => profile.id === selectedProfileId) ||
    ACOUSTIC_PROFILES[0];
  const activeLighting = LIGHTING_PRESETS[kelvinIndex];

  return (
    <section className="border-b border-[#151912]/8 bg-[#F9FAF6] py-20 sm:py-24 font-serif font-bold">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7D9100]">
              {service.channel} {"//"} AUDIO, DMX LIGHTING &amp; 4K REDUNDANCY LAB
            </span>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#151912] sm:text-4xl">
              Acoustic tuning, Kelvin stage wash &amp; signal failover.
            </h2>
          </div>

          <div className="inline-flex rounded-xl border border-[#151912]/12 bg-white p-1">
            <button
              type="button"
              onClick={() => setFailoverActive("primary")}
              className={`rounded-lg px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
                failoverActive === "primary"
                  ? "bg-[#151912] text-[#D7EC4F]"
                  : "text-[#151912]/65 hover:text-[#151912]"
              }`}
            >
              Signal Path: Primary
            </button>
            <button
              type="button"
              onClick={() => setFailoverActive("secondary")}
              className={`rounded-lg px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
                failoverActive === "secondary"
                  ? "bg-[#151912] text-[#D7EC4F]"
                  : "text-[#151912]/65 hover:text-[#151912]"
              }`}
            >
              Simulate Backup Failover
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Acoustic Mode Console */}
          <div className="rounded-[24px] border border-[#151912]/10 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#151912]/50">
              DANTE &amp; ROOM ACOUSTIC PROFILES
            </div>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {ACOUSTIC_PROFILES.map((profile) => {
                const isActive = profile.id === activeProfile.id;
                return (
                  <button
                    key={profile.id}
                    type="button"
                    onClick={() => setSelectedProfileId(profile.id)}
                    className={`rounded-xl border px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-all ${
                      isActive
                        ? "border-[#151912] bg-[#151912] text-[#D7EC4F]"
                        : "border-[#151912]/12 bg-[#F9FAF6] text-[#151912]/75 hover:border-[#AFCA07]"
                    }`}
                  >
                    {profile.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 rounded-2xl border border-[#151912]/10 bg-[#F9FAF6] p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7D9100]">
                  ACTIVE PRESET // {activeProfile.id}
                </span>
                <span className="rounded-md bg-[#D7EC4F] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#151912]">
                  &lt; 2 FRAMES VIDEO LATENCY
                </span>
              </div>

              <h3 className="mt-3 text-2xl font-black text-[#151912]">
                {activeProfile.arrayConfig}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#151912]/70">
                {activeProfile.summary}
              </p>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-[#151912]/8 bg-white p-3.5">
                  <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#151912]/45">
                    ROOM DECAY
                  </div>
                  <div className="mt-1 text-sm font-black text-[#151912]">
                    {activeProfile.rt60}
                  </div>
                </div>
                <div className="rounded-xl border border-[#151912]/8 bg-white p-3.5">
                  <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#151912]/45">
                    DANTE ROUTING
                  </div>
                  <div className="mt-1 text-sm font-black text-[#151912]">
                    {activeProfile.danteChannels}
                  </div>
                </div>
                <div className="rounded-xl border border-[#151912]/8 bg-white p-3.5">
                  <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#151912]/45">
                    RF TELEMETRY
                  </div>
                  <div className="mt-1 text-sm font-black text-[#7D9100]">
                    {activeProfile.rfStability}
                  </div>
                </div>
              </div>
            </div>

            {/* Primary / Secondary Redundancy Chain */}
            <div className="mt-5 rounded-2xl border border-[#151912]/10 bg-white p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#151912]/55">
                  DUAL-REDUNDANT SIGNAL PATHWAY
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7D9100]">
                  {failoverActive === "primary"
                    ? "PRIMARY ENGINE LOCKED"
                    : "BACKUP ENGINE ENGAGED (0ms GLITCH)"}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-4">
                {[
                  { node: "Disguise / Barco E2", role: "4K Media Server" },
                  { node: "Optical Fiber Spine", role: "Pri + Sec Dark Fiber" },
                  { node: "NovaStar / Brompton", role: "LED Wall Processors" },
                  { node: "Axient + Dante Ring", role: "128ch Audio Bus" },
                ].map((item) => (
                  <div
                    key={item.node}
                    className={`rounded-xl border p-3.5 transition-colors ${
                      failoverActive === "secondary"
                        ? "border-[#AFCA07] bg-[#D7EC4F]/20"
                        : "border-[#151912]/10 bg-[#F9FAF6]"
                    }`}
                  >
                    <div className="text-xs font-black text-[#151912]">{item.node}</div>
                    <div className="mt-1 font-mono text-[9px] uppercase tracking-[0.12em] text-[#151912]/55">
                      {failoverActive === "secondary" ? `HOT BACKUP // ${item.role}` : item.role}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Panel: Kelvin & DMX Wash Preview */}
          <div className="flex flex-col justify-between rounded-[24px] border border-[#151912]/12 bg-[#151912] p-6 text-white shadow-sm sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D7EC4F]">
                  {service.code} {"//"} DMX KELVIN STAGE WASH
                </span>
                <span className="font-mono text-[10px] text-white/60">
                  24 UNIVERSES
                </span>
              </div>

              {/* Stage Light Swatch Preview */}
              <div className="mt-6 rounded-2xl border border-white/15 bg-[#1C2117] p-6 text-center">
                <div
                  className="mx-auto h-24 w-full rounded-xl transition-colors duration-300"
                  style={{
                    background: `radial-gradient(circle at 50% 25%, ${activeLighting.swatch}, #151912 85%)`,
                  }}
                />
                <div className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#D7EC4F]">
                  {activeLighting.kelvin}K COLOR TEMPERATURE
                </div>
                <div className="mt-1 text-2xl font-black text-white">
                  {activeLighting.name}
                </div>
                <div className="mt-1 font-mono text-[10px] text-white/60">
                  {activeLighting.dmx}
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2.5">
                {LIGHTING_PRESETS.map((preset, idx) => {
                  const selected = idx === kelvinIndex;
                  return (
                    <button
                      key={preset.kelvin}
                      type="button"
                      onClick={() => setKelvinIndex(idx)}
                      className={`rounded-xl border p-3 text-left transition-all ${
                        selected
                          ? "border-[#D7EC4F] bg-[#D7EC4F] text-[#151912]"
                          : "border-white/10 bg-white/5 text-white hover:border-white/30"
                      }`}
                    >
                      <div className="font-mono text-[10px] uppercase tracking-[0.14em]">
                        {preset.kelvin}K
                      </div>
                      <div className="mt-0.5 text-xs font-black">{preset.name}</div>
                    </button>
                  );
                })}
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
