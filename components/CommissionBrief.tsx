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
    const crewCount = Math.round(fmt.baseCrew * scl.multiplier * disciplineFactor);
    const loadInHours = Math.round(fmt.loadHours * (0.85 + scl.multiplier * 0.2));
    const leadWeeks = selectedDisciplines.length >= 4 ? "10–14 Weeks" : "6–8 Weeks";
    return { crewCount, loadInHours, leadWeeks, formatLabel: fmt.label };
  }, [formatId, scaleId, selectedDisciplines]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const prefix = formatId.slice(0, 3).toUpperCase();
    const hash = Math.floor(
      1000 + (orgName.length * 137 + selectedDisciplines.length * 89) % 8999
    );
    setSubmittedTicket(`ES-${prefix}-${hash}`);
  };

  return (
    <section
      id="commission-brief"
      className="bg-[#EEF2EC] py-14 sm:py-20 lg:py-28 drafting-grid"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#0F1D17]/20 bg-[#F7F9F5]">
          {/* Left Interactive Production Scope Builder */}
          <div className="lg:col-span-7 p-5 sm:p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-[#0F1D17]/15">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#1E6B45]">
              06 // Commission a Show
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-medium tracking-tight text-[#0F1D17]">
              Build your ExcelSheet call-sheet.
            </h2>
            <p className="mt-3 max-w-xl text-sm sm:text-base leading-relaxed text-[#36463D]">
              Configure your format, scale, and required working disciplines to
              preview our live crew deployment and send a brief directly to our
              Executive Show Caller.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-7">
              {/* Step 1: Event Format */}
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#52645A] mb-3">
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
                        className={`clip-chamfer-sm cursor-pointer px-3 py-3 text-left font-mono text-[11px] uppercase tracking-[0.1em] border transition-colors ${
                          active
                            ? "bg-[#0F1D17] text-[#F7F9F5] border-[#0F1D17]"
                            : "bg-[#EEF2EC] text-[#0F1D17] border-[#0F1D17]/20 hover:border-[#1E6B45]"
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
                <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#52645A] mb-3">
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
                        className={`cursor-pointer px-3.5 py-2.5 text-left font-mono text-xs border transition-colors ${
                          active
                            ? "bg-[#1E6B45] text-[#F7F9F5] border-[#1E6B45]"
                            : "bg-[#EEF2EC] text-[#0F1D17] border-[#0F1D17]/20 hover:border-[#0F1D17]"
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
                <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#52645A] mb-3">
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
                        className={`clip-chamfer-sm cursor-pointer px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.1em] border transition-colors ${
                          active
                            ? "bg-[#0F1D17] text-[#F7F9F5] border-[#0F1D17]"
                            : "bg-transparent text-[#0F1D17]/75 border-[#0F1D17]/25 hover:border-[#1E6B45]"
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
                    className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#52645A] mb-1.5"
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
                    className="w-full border border-[#0F1D17]/25 bg-[#EEF2EC] px-3.5 py-2.5 text-sm text-[#0F1D17] placeholder:text-[#52645A]/60 focus:border-[#1E6B45] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email-input"
                    className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#52645A] mb-1.5"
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
                    className="w-full border border-[#0F1D17]/25 bg-[#EEF2EC] px-3.5 py-2.5 text-sm text-[#0F1D17] placeholder:text-[#52645A]/60 focus:border-[#1E6B45] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="city-input"
                    className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#52645A] mb-1.5"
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
                    className="w-full border border-[#0F1D17]/25 bg-[#EEF2EC] px-3.5 py-2.5 text-sm text-[#0F1D17] placeholder:text-[#52645A]/60 focus:border-[#1E6B45] focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <StageButton
                  type="submit"
                  variant="ticket"
                  tone="emerald"
                  cueTag="SEND // BRIEF"
                >
                  Lock Production Call-Sheet
                </StageButton>
                <span className="font-mono text-[11px] text-[#52645A]">
                  Response from an ExcelSheet Show Caller within 24h.
                </span>
              </div>
            </form>
          </div>

          {/* Right Live Crew Deployment Estimator & Ticket Receipt */}
          <div className="lg:col-span-5 bg-[#0F1D17] text-[#F7F9F5] p-5 sm:p-8 lg:p-10 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#9ED4A8] pb-4 border-b border-[#F7F9F5]/15">
                <span>LIVE CREW ESTIMATE</span>
                <span>5-CHANNEL DECK</span>
              </div>

              <div className="mt-6">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#F7F9F5]/60">
                  Configured Format
                </p>
                <p className="mt-1 font-display text-2xl sm:text-3xl font-medium">
                  {estimate.formatLabel}
                </p>
              </div>

              <div className="mt-6 sm:mt-8 grid grid-cols-3 gap-2.5 sm:gap-4 border-y border-[#F7F9F5]/15 py-5 sm:py-6">
                <div>
                  <span className="block font-mono text-[9px] uppercase tracking-[0.14em] text-[#F7F9F5]/55">
                    Field Crew
                  </span>
                  <span className="mt-1 block font-display text-2xl sm:text-3xl font-semibold text-[#5CB87E]">
                    {estimate.crewCount}
                  </span>
                  <span className="font-mono text-[10px] text-[#F7F9F5]/60">
                    Specialists
                  </span>
                </div>
                <div className="border-l border-[#F7F9F5]/15 pl-2.5 sm:pl-4">
                  <span className="block font-mono text-[9px] uppercase tracking-[0.14em] text-[#F7F9F5]/55">
                    Load-In
                  </span>
                  <span className="mt-1 block font-display text-2xl sm:text-3xl font-semibold">
                    {estimate.loadInHours}h
                  </span>
                  <span className="font-mono text-[10px] text-[#F7F9F5]/60">
                    Dedicated
                  </span>
                </div>
                <div className="border-l border-[#F7F9F5]/15 pl-2.5 sm:pl-4">
                  <span className="block font-mono text-[9px] uppercase tracking-[0.14em] text-[#F7F9F5]/55">
                    Pre-Pro
                  </span>
                  <span className="mt-1 block font-display text-base sm:text-2xl font-semibold text-[#9ED4A8]">
                    {estimate.leadWeeks}
                  </span>
                  <span className="font-mono text-[10px] text-[#F7F9F5]/60">
                    Runway
                  </span>
                </div>
              </div>

              <div className="mt-6">
                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#F7F9F5]/55 mb-2.5">
                  Active Comms Assignments
                </span>
                <ul className="space-y-2 font-mono text-[11px] sm:text-xs">
                  {selectedDisciplines.map((d, i) => (
                    <li
                      key={d}
                      className="flex items-center justify-between gap-2 border border-[#F7F9F5]/12 bg-[#162920] px-3 py-2"
                    >
                      <span className="truncate">{d}</span>
                      <span className="shrink-0 text-[#9ED4A8]">CH-0{i + 1}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Generated Ticket Confirmation */}
            <div className="mt-8 pt-6 border-t border-[#F7F9F5]/15">
              {submittedTicket ? (
                <div className="border border-[#5CB87E] bg-[#162920] p-4 sm:p-5 animate-split-flap">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#5CB87E]">
                    <span>BACKSTAGE CALL-SHEET LOGGED</span>
                    <span>{submittedTicket}</span>
                  </div>
                  <p className="mt-2 font-display text-lg sm:text-xl text-[#F7F9F5]">
                    Dossier queued for {orgName || "your production"}.
                  </p>
                  <p className="mt-1.5 font-mono text-xs text-[#F7F9F5]/75">
                    Meera Deshmukh (CH-01) will send a preliminary site-check &amp;
                    CAD calendar link to {contactEmail} for {cityDate}.
                  </p>
                </div>
              ) : (
                <div className="font-mono text-[11px] sm:text-xs text-[#F7F9F5]/60 flex flex-wrap items-center justify-between gap-2">
                  <span>DIRECT LINE // +41 44 580 29 10</span>
                  <span className="text-[#9ED4A8]">DECK@EXCELSHEET.CO</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
