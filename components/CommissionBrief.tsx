"use client";

import React, { useMemo, useState } from "react";
import { StageButton } from "./StageButton";

const FORMATS = [
  { id: "summit", label: "Executive Summit", baseCrew: 26, loadHours: 16 },
  { id: "gala", label: "Cultural Gala", baseCrew: 20, loadHours: 11 },
  { id: "festival", label: "Open-Air Festival", baseCrew: 52, loadHours: 36 },
  { id: "pavilion", label: "Brand Pavilion", baseCrew: 18, loadHours: 14 },
];

const SCALES = [
  { id: "intimate", label: "150–400 Guests", multiplier: 1.0 },
  { id: "mid", label: "400–1,500 Guests", multiplier: 1.4 },
  { id: "large", label: "1,500–5,000+ Guests", multiplier: 2.1 },
];

const DISCIPLINES = [
  "Show Calling & Run-of-Show",
  "Spatial CAD & Stage Build",
  "AV, Lighting & Rigging",
  "VIP Protocol & Hospitality",
  "Permits & Overnight Strike",
];

export function CommissionBrief() {
  const [formatId, setFormatId] = useState("summit");
  const [scaleId, setScaleId] = useState("mid");
  const [selectedDisciplines, setSelectedDisciplines] = useState<string[]>([
    "Show Calling & Run-of-Show",
    "AV, Lighting & Rigging",
  ]);
  const [orgName, setOrgName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [cityDate, setCityDate] = useState("");
  const [submittedTicket, setSubmittedTicket] = useState<string | null>(null);

  const toggleDiscipline = (item: string) => {
    setSelectedDisciplines((prev) =>
      prev.includes(item)
        ? prev.length > 1
          ? prev.filter((d) => d !== item)
          : prev
        : [...prev, item]
    );
  };

  const estimate = useMemo(() => {
    const fmt = FORMATS.find((f) => f.id === formatId) ?? FORMATS[0];
    const scl = SCALES.find((s) => s.id === scaleId) ?? SCALES[1];
    const disciplineFactor = 0.7 + selectedDisciplines.length * 0.14;
    const crewCount = Math.round(
      fmt.baseCrew * scl.multiplier * disciplineFactor
    );
    const loadInHours = Math.round(
      fmt.loadHours * (0.85 + scl.multiplier * 0.2)
    );
    const leadWeeks =
      selectedDisciplines.length >= 4 ? "10–14 Weeks" : "6–8 Weeks";
    return { crewCount, loadInHours, leadWeeks, formatLabel: fmt.label };
  }, [formatId, scaleId, selectedDisciplines]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const prefix = formatId.slice(0, 3).toUpperCase();
    const hash = Math.floor(
      1000 + ((orgName.length * 137 + selectedDisciplines.length * 89) % 8999)
    );
    setSubmittedTicket(`ES-${prefix}-${hash}`);
  };

  return (
    <section
      id="commission-brief"
      className="bg-[#F9FAF6] py-20 sm:py-28 lg:py-32 studio-dots"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 rounded-3xl border border-[#151912]/10 bg-white p-4 sm:p-6 lg:p-8 shadow-[0_24px_70px_rgba(21,25,18,0.06)]">
          {/* Left Interactive Production Scope Builder */}
          <div className="lg:col-span-7 p-2 sm:p-4 lg:p-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#AFCA07]/45 bg-[#AFCA07]/15 px-3.5 py-1 font-mono text-xs font-semibold text-[#3F4B00]">
              06 · Commission a Show
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.06] text-[#151912]">
              Build your{" "}
              <span className="text-[#5D6E00]">ExcelSwith call-sheet.</span>
            </h2>
            <p className="mt-3 max-w-xl text-base sm:text-lg leading-relaxed text-[#4A5244]">
              Configure your format, scale, and required working disciplines to
              preview live crew deployment and send a brief straight to our
              Executive Show Caller.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-7">
              {/* Step 1: Event Format */}
              <div>
                <span className="block font-mono text-xs text-[#707968] mb-3">
                  01 / Production Format
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {FORMATS.map((f) => {
                    const active = f.id === formatId;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setFormatId(f.id)}
                        className={`cursor-pointer rounded-xl px-3.5 py-3 text-left font-sans text-xs sm:text-sm font-semibold border transition-all ${
                          active
                            ? "bg-[#AFCA07] text-[#151912] border-[#AFCA07] shadow-sm"
                            : "bg-[#F9FAF6] text-[#4A5244] border-[#151912]/10 hover:border-[#AFCA07] hover:text-[#151912]"
                        }`}
                      >
                        {f.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Guest Scale */}
              <div>
                <span className="block font-mono text-xs text-[#707968] mb-3">
                  02 / Guest Capacity
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {SCALES.map((s) => {
                    const active = s.id === scaleId;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setScaleId(s.id)}
                        className={`cursor-pointer rounded-xl px-4 py-3 text-left font-sans text-sm font-semibold border transition-all ${
                          active
                            ? "bg-[#151912] text-white border-[#151912] shadow-sm"
                            : "bg-[#F9FAF6] text-[#4A5244] border-[#151912]/10 hover:border-[#AFCA07] hover:text-[#151912]"
                        }`}
                      >
                        {s.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Disciplines */}
              <div>
                <span className="block font-mono text-xs text-[#707968] mb-3">
                  03 / Crew Disciplines Required
                </span>
                <div className="flex flex-wrap gap-2">
                  {DISCIPLINES.map((disc) => {
                    const active = selectedDisciplines.includes(disc);
                    return (
                      <button
                        key={disc}
                        type="button"
                        onClick={() => toggleDiscipline(disc)}
                        className={`cursor-pointer rounded-full px-4 py-2 text-xs sm:text-sm font-semibold border transition-all ${
                          active
                            ? "bg-[#AFCA07]/22 text-[#151912] border-[#AFCA07]"
                            : "bg-[#F9FAF6] text-[#4A5244] border-[#151912]/10 hover:border-[#AFCA07] hover:text-[#151912]"
                        }`}
                      >
                        {active ? "✓ " : "+ "}
                        {disc}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 4: Contact Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div>
                  <label
                    htmlFor="org-input"
                    className="block font-mono text-xs text-[#4A5244] mb-1.5"
                  >
                    Organization / Host
                  </label>
                  <input
                    id="org-input"
                    type="text"
                    required
                    value={orgName}
                    onChange={(e) => setOrgName(e.target.value)}
                    placeholder="Meridian Foundation"
                    className="w-full rounded-xl border border-[#151912]/15 bg-[#F9FAF6] px-4 py-3 text-sm sm:text-base text-[#151912] placeholder:text-[#707968] focus:border-[#AFCA07] focus:bg-white focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email-input"
                    className="block font-mono text-xs text-[#4A5244] mb-1.5"
                  >
                    Producer Contact Email
                  </label>
                  <input
                    id="email-input"
                    type="email"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="events@company.com"
                    className="w-full rounded-xl border border-[#151912]/15 bg-[#F9FAF6] px-4 py-3 text-sm sm:text-base text-[#151912] placeholder:text-[#707968] focus:border-[#AFCA07] focus:bg-white focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="city-input"
                    className="block font-mono text-xs text-[#4A5244] mb-1.5"
                  >
                    City &amp; Target Month
                  </label>
                  <input
                    id="city-input"
                    type="text"
                    required
                    value={cityDate}
                    onChange={(e) => setCityDate(e.target.value)}
                    placeholder="Zurich · Oct 2026"
                    className="w-full rounded-xl border border-[#151912]/15 bg-[#F9FAF6] px-4 py-3 text-sm sm:text-base text-[#151912] placeholder:text-[#707968] focus:border-[#AFCA07] focus:bg-white focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <StageButton
                  type="submit"
                  variant="ticket"
                  tone="emerald"
                  cueTag="Send Brief"
                >
                  Lock Production Call-Sheet
                </StageButton>
                <span className="font-mono text-xs text-[#707968]">
                  Response from an ExcelSwith Show Caller within 24h.
                </span>
              </div>
            </form>
          </div>

          {/* Right Elevated Crew Estimate Card */}
          <div className="lg:col-span-5 rounded-2xl bg-[#151912] text-white p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs font-semibold text-[#D7EC4F] pb-4 border-b border-white/12">
                <span>Live Crew Estimate</span>
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-white">
                  5-Channel Deck
                </span>
              </div>

              <div className="mt-6">
                <p className="font-mono text-xs text-white/60">
                  Configured Format
                </p>
                <p className="mt-1 font-display text-2xl sm:text-3xl font-bold">
                  {estimate.formatLabel}
                </p>
              </div>

              <div className="mt-7 grid grid-cols-3 gap-3 border-y border-white/12 py-5">
                <div>
                  <span className="block font-mono text-xs text-white/60">
                    Field Crew
                  </span>
                  <span className="mt-1 block font-display text-3xl font-bold text-[#AFCA07]">
                    {estimate.crewCount}
                  </span>
                  <span className="font-mono text-xs text-white/70">
                    Specialists
                  </span>
                </div>
                <div className="border-l border-white/12 pl-3">
                  <span className="block font-mono text-xs text-white/60">
                    Load-In
                  </span>
                  <span className="mt-1 block font-display text-3xl font-bold">
                    {estimate.loadInHours}h
                  </span>
                  <span className="font-mono text-xs text-white/70">
                    Dedicated
                  </span>
                </div>
                <div className="border-l border-white/12 pl-3">
                  <span className="block font-mono text-xs text-white/60">
                    Pre-Pro
                  </span>
                  <span className="mt-1 block font-display text-xl sm:text-2xl font-bold text-[#D7EC4F]">
                    {estimate.leadWeeks}
                  </span>
                  <span className="font-mono text-xs text-white/70">
                    Runway
                  </span>
                </div>
              </div>

              <div className="mt-6">
                <span className="block font-mono text-xs text-white/60 mb-3">
                  Active Comms Assignments
                </span>
                <ul className="space-y-2 font-mono text-xs sm:text-sm">
                  {selectedDisciplines.map((d, i) => (
                    <li
                      key={d}
                      className="flex items-center justify-between gap-3 rounded-xl bg-white/8 px-3.5 py-2.5"
                    >
                      <span className="truncate">{d}</span>
                      <span className="shrink-0 rounded-full bg-[#AFCA07]/20 px-2.5 py-0.5 font-bold text-[#D7EC4F]">
                        CH-0{i + 1}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-white/12">
              {submittedTicket ? (
                <div className="rounded-2xl border border-[#AFCA07]/50 bg-[#AFCA07]/12 p-5 animate-split-flap">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs font-bold text-[#D7EC4F]">
                    <span>Call-Sheet Logged</span>
                    <span>{submittedTicket}</span>
                  </div>
                  <p className="mt-2 font-display text-xl font-bold text-white">
                    Dossier queued for {orgName || "your production"}.
                  </p>
                  <p className="mt-1.5 font-mono text-xs text-white/80">
                    Meera Deshmukh (CH-01) will send a preliminary site-check
                    &amp; CAD calendar link to {contactEmail} for {cityDate}.
                  </p>
                </div>
              ) : (
                <div className="font-mono text-xs text-white/70 flex flex-wrap items-center justify-between gap-2">
                  <span>Direct Line · +41 44 580 29 10</span>
                  <span className="font-bold text-[#AFCA07]">
                    deck@excelswith.co
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
