"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { StageButton } from "./StageButton";

const NAV_LINKS = [
  { code: "01", label: "Services", href: "/#services" },
  { code: "02", label: "Crew Roster", href: "/#team-callsheet" },
  { code: "03", label: "Floorplans", href: "/#venue-blueprint" },
  { code: "04", label: "Run of Show", href: "/#run-of-show" },
  { code: "05", label: "Dossiers", href: "/#production-dossiers" },
];

export function Navbar() {
  const [timecode, setTimecode] = useState("00:00:00");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, "0");
      const mm = String(now.getMinutes()).padStart(2, "0");
      const ss = String(now.getSeconds()).padStart(2, "0");
      setTimecode(`${hh}:${mm}:${ss}`);
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);

    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearInterval(interval);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? "bg-[#F7F9F5]/95 border-[#0F1D17]/15 backdrop-blur-sm"
          : "bg-[#EEF2EC] border-[#0F1D17]/12"
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-stretch justify-between px-3 sm:px-6 lg:px-8">
        {/* Brand Block */}
        <Link
          href="/"
          className="flex items-center gap-2.5 sm:gap-3.5 py-3 pr-3 sm:pr-6 border-r border-[#0F1D17]/12 group min-w-0"
        >
          <span className="relative flex h-8 w-8 shrink-0 items-center justify-center bg-[#0F1D17] text-[#F7F9F5] clip-chamfer-sm transition-colors duration-300 group-hover:bg-[#1E6B45]">
            <span className="font-mono text-xs font-semibold tracking-tighter">
              ES
            </span>
          </span>
          <div className="leading-none truncate">
            <span className="block font-display text-base sm:text-lg font-semibold tracking-tight text-[#0F1D17] truncate">
              ExcelSheet
            </span>
            <span className="mt-0.5 hidden sm:block font-mono text-[10px] uppercase tracking-[0.2em] text-[#52645A]">
              Live Show Architecture
            </span>
          </div>
        </Link>

        {/* Laptop & Desktop Nav (lg+) */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-stretch"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.code}
              href={item.href}
              className="group relative flex items-center gap-2 border-r border-[#0F1D17]/10 px-4 xl:px-5 text-xs font-mono uppercase tracking-[0.14em] text-[#0F1D17]/75 transition-colors hover:bg-[#0F1D17]/[0.04] hover:text-[#0F1D17] whitespace-nowrap"
            >
              <span className="text-[10px] text-[#1E6B45]">{item.code}</span>
              <span>{item.label}</span>
              <span className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-[#1E6B45] transition-transform duration-300 group-hover:scale-x-100" />
            </Link>
          ))}
        </nav>

        {/* Live Show-Caller Telemetry, CTA & Mobile/Tablet Toggle */}
        <div className="flex items-center gap-2 sm:gap-3 lg:gap-4 py-2 pl-2 sm:pl-4">
          <div className="hidden md:flex items-center gap-2.5 border border-[#0F1D17]/15 bg-[#F7F9F5] px-3 py-1.5">
            <span className="h-2 w-2 bg-[#1E6B45] animate-beacon" />
            <div className="leading-none">
              <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-[#52645A]">
                Show Deck Live
              </span>
              <span className="font-mono text-xs font-medium tabular-nums text-[#0F1D17]">
                TC {timecode}
              </span>
            </div>
          </div>

          <StageButton
            variant="chamfer"
            tone="emerald"
            href="/#commission-brief"
            className="hidden sm:inline-flex"
          >
            Book Call-Sheet
          </StageButton>

          {/* Compact Mobile CTA */}
          <Link
            href="/#commission-brief"
            className="sm:hidden clip-chamfer-sm bg-[#1E6B45] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F7F9F5] whitespace-nowrap"
          >
            Book Show
          </Link>

          {/* Mobile & Tablet Menu Button (<lg) */}
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden cursor-pointer border border-[#0F1D17]/25 bg-[#F7F9F5] px-2.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#0F1D17] hover:border-[#1E6B45]"
          >
            {mobileOpen ? "CLOSE ×" : "MENU ≡"}
          </button>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Drawer (<lg) */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#0F1D17]/15 bg-[#F7F9F5] animate-split-flap">
          <div className="mx-auto max-w-[1440px] px-4 py-4 sm:px-6">
            <div className="mb-3 flex items-center justify-between border-b border-[#0F1D17]/10 pb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#52645A]">
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 bg-[#1E6B45] animate-beacon" />
                Show Deck Live
              </span>
              <span className="tabular-nums text-[#0F1D17] font-semibold">
                TC {timecode}
              </span>
            </div>
            <nav
              aria-label="Mobile and tablet navigation"
              className="grid grid-cols-1 sm:grid-cols-2 gap-2"
            >
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.code}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between border border-[#0F1D17]/12 bg-[#EEF2EC] px-4 py-3 font-mono text-xs uppercase tracking-[0.14em] text-[#0F1D17] hover:border-[#1E6B45]"
                >
                  <span>
                    <span className="mr-2 text-[#1E6B45]">{item.code}</span>
                    {item.label}
                  </span>
                  <span aria-hidden="true">→</span>
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
