"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { SERVICES } from "@/lib/services";
import { StageButton } from "./StageButton";

interface NavItem {
  code: string;
  sectionId: string;
  label: string;
  href: string;
  tag: string;
}

const NAV_LINKS: NavItem[] = [
  {
    code: "01",
    sectionId: "services",
    label: "Services",
    href: "/#services",
    tag: "5 Units",
  },
  {
    code: "02",
    sectionId: "team-callsheet",
    label: "Crew Roster",
    href: "/#team-callsheet",
    tag: "5 Channels",
  },
  {
    code: "03",
    sectionId: "venue-blueprint",
    label: "Floorplans",
    href: "/#venue-blueprint",
    tag: "CAD 1:100",
  },
  {
    code: "04",
    sectionId: "run-of-show",
    label: "Run of Show",
    href: "/#run-of-show",
    tag: "5 Phases",
  },
  {
    code: "05",
    sectionId: "production-dossiers",
    label: "Dossiers",
    href: "/#production-dossiers",
    tag: "3 Cases",
  },
];

type TelemetryMode = "timecode" | "progress" | "comms";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const headerRef = useRef<HTMLElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const [timecode, setTimecode] = useState("00:00:00");
  const [scrolled, setScrolled] = useState(false);
  const [scrollPercent, setScrollPercent] = useState(0);
  const [activeSection, setActiveSection] = useState<string>("hero-console");
  const [hoveredCode, setHoveredCode] = useState<string | null>(null);
  const [servicesTrayOpen, setServicesTrayOpen] = useState(false);
  const [telemetryMode, setTelemetryMode] = useState<TelemetryMode>("timecode");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteQuery, setPaletteQuery] = useState("");
  const [paletteIdx, setPaletteIdx] = useState(0);

  const closeTrayTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Live clock + scroll progress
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

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 28);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct =
        docHeight > 0
          ? Math.min(100, Math.max(0, Math.round((y / docHeight) * 100)))
          : 0;
      setScrollPercent(pct);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearInterval(interval);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Scroll-spy for home page sections
  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = [
      "hero-console",
      "services",
      "team-callsheet",
      "venue-blueprint",
      "run-of-show",
      "production-dossiers",
      "commission-brief",
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.05, 0.2, 0.45] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [pathname]);

  const resolvedActiveSection =
    pathname !== "/"
      ? pathname.startsWith("/services")
        ? "services"
        : ""
      : activeSection;

  const openPalette = () => {
    setPaletteQuery("");
    setPaletteIdx(0);
    setPaletteOpen(true);
  };

  // Global keyboard shortcut: Cmd/Ctrl+K or '/' to open Quick Cue Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => {
          if (!prev) {
            setPaletteQuery("");
            setPaletteIdx(0);
          }
          return !prev;
        });
        return;
      }

      if (!isInput && e.key === "/") {
        e.preventDefault();
        setPaletteQuery("");
        setPaletteIdx(0);
        setPaletteOpen(true);
        return;
      }

      if (e.key === "Escape") {
        setPaletteOpen(false);
        setServicesTrayOpen(false);
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Focus command input when palette opens
  useEffect(() => {
    if (paletteOpen) {
      const t = setTimeout(() => searchInputRef.current?.focus(), 30);
      return () => clearTimeout(t);
    }
  }, [paletteOpen]);

  // Close tray on outside click
  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(e.target as Node)
      ) {
        setServicesTrayOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  const commandTargets = useMemo(() => {
    const sectionItems = [
      ...NAV_LINKS.map((n) => ({
        code: `Section ${n.code}`,
        title: n.label,
        meta: n.tag,
        href: n.href,
      })),
      {
        code: "Section 06",
        title: "Commission Brief & Crew Estimator",
        meta: "Book Show",
        href: "/#commission-brief",
      },
    ];

    const serviceItems = SERVICES.map((s) => ({
      code: s.code,
      title: s.title,
      meta: `${s.channel} · ${s.precisionStat}`,
      href: `/services/${s.slug}`,
    }));

    const all = [...sectionItems, ...serviceItems];
    const q = paletteQuery.trim().toLowerCase();
    if (!q) return all;
    return all.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q) ||
        item.meta.toLowerCase().includes(q)
    );
  }, [paletteQuery]);

  const cycleTelemetry = () => {
    setTelemetryMode((prev) =>
      prev === "timecode"
        ? "progress"
        : prev === "progress"
        ? "comms"
        : "timecode"
    );
  };

  const openServicesTray = () => {
    if (closeTrayTimer.current) clearTimeout(closeTrayTimer.current);
    setServicesTrayOpen(true);
  };

  const scheduleCloseServicesTray = () => {
    if (closeTrayTimer.current) clearTimeout(closeTrayTimer.current);
    closeTrayTimer.current = setTimeout(() => {
      setServicesTrayOpen(false);
    }, 180);
  };

  const handlePaletteKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (commandTargets.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setPaletteIdx((prev) => (prev + 1) % commandTargets.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setPaletteIdx(
        (prev) => (prev - 1 + commandTargets.length) % commandTargets.length
      );
    } else if (e.key === "Enter") {
      e.preventDefault();
      const chosen = commandTargets[paletteIdx] ?? commandTargets[0];
      if (chosen) {
        setPaletteOpen(false);
        router.push(chosen.href);
      }
    }
  };

  return (
    <>
      <header
        ref={headerRef}
        className="sticky top-0 z-50 pointer-events-none px-3 sm:px-6 lg:px-8 pt-3 sm:pt-4"
      >
        {/* Floating Frosted Pill Command Dock */}
        <div
          className={`pointer-events-auto relative mx-auto max-w-[1400px] rounded-full border transition-all duration-300 backdrop-blur-2xl ${
            scrolled
              ? "bg-white/90 border-[#151912]/12 shadow-[0_14px_40px_rgba(21,25,18,0.10)]"
              : "bg-white/80 border-[#151912]/10 shadow-[0_8px_28px_rgba(21,25,18,0.06)]"
          }`}
        >
          <div className="flex items-center justify-between gap-2 px-3 sm:px-4 py-2">
            {/* Brand Block */}
            <Link
              href="/"
              className="group flex items-center gap-3 min-w-0 pl-1 pr-2 sm:pr-4"
            >
              <Image
                src="/ES-LOGO.jpg"
                alt="ExcelSwith logo"
                width={40}
                height={40}
                className="h-10 w-10 shrink-0 object-cover ring-2 ring-[#AFCA07]/40 transition-transform duration-300 group-hover:scale-105"
              />
              <div className="leading-none truncate">
                <span className="block font-display text-lg sm:text-xl font-bold tracking-tight text-[#151912] transition-colors truncate">
                  ExcelSwith
                </span>
                <span className="mt-1 hidden sm:flex items-center gap-1.5 font-mono text-[11px] text-[#707968]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#AFCA07]" />
                  Live Show Architecture
                </span>
              </div>
            </Link>

            {/* Desktop Pill Navigation (lg+) */}
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-1 rounded-full bg-[#F1F3EB] p-1 border border-[#151912]/6"
            >
              {NAV_LINKS.map((item) => {
                const isActive = resolvedActiveSection === item.sectionId;
                const isHovered = hoveredCode === item.code;
                const isServices = item.code === "01";

                return (
                  <div
                    key={item.code}
                    className="relative"
                    onMouseEnter={() => {
                      setHoveredCode(item.code);
                      if (isServices) openServicesTray();
                    }}
                    onMouseLeave={() => {
                      setHoveredCode(null);
                      if (isServices) scheduleCloseServicesTray();
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => {
                        if (isServices) setServicesTrayOpen(false);
                      }}
                      className={`group relative flex items-center gap-2 rounded-full px-3.5 xl:px-4 py-2 text-xs xl:text-sm font-sans font-semibold transition-all duration-200 whitespace-nowrap ${
                        isActive
                          ? "bg-[#AFCA07] text-[#151912] shadow-[0_2px_10px_rgba(175,202,7,0.35)]"
                          : isHovered
                          ? "bg-white text-[#151912] shadow-sm"
                          : "text-[#4A5244] hover:text-[#151912]"
                      }`}
                    >
                      {/* <span
                        className={`font-mono text-xs font-bold ${
                          isActive ? "text-[#151912]" : "text-[#5D6E00]"
                        }`}
                      >
                        {item.code}
                      </span> */}

                      <span className="relative overflow-hidden h-5 leading-5">
                        <span className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
                          {item.label}
                        </span>
                        <span
                          aria-hidden="true"
                          className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
                        >
                          {item.label}
                        </span>
                      </span>

                      {isServices && (
                        <span
                          aria-hidden="true"
                          className={`text-[10px] transition-transform duration-200 ${
                            servicesTrayOpen ? "rotate-180" : ""
                          }`}
                        >
                          ▾
                        </span>
                      )}
                    </Link>
                  </div>
                );
              })}
            </nav>

            {/* Interactive Controls: Live Telemetry + Cue Jump + CTA */}
            <div className="flex items-center gap-2">

              <StageButton
                variant="chamfer"
                tone="emerald"
                href="/#commission-brief"
                className="hidden sm:inline-flex"
              >
                Book Show
              </StageButton>

              {/* Mobile Quick CTA */}
              <Link
                href="/#commission-brief"
                className="sm:hidden rounded-full bg-[#AFCA07] px-4 py-2.5 text-xs font-sans font-bold text-[#151912] shadow-sm whitespace-nowrap"
              >
                Book Show
              </Link>

              {/* Mobile & Tablet Menu Toggle (<lg) */}
              <button
                type="button"
                aria-expanded={mobileOpen}
                aria-label="Toggle navigation menu"
                onClick={() => setMobileOpen((prev) => !prev)}
                className={`lg:hidden cursor-pointer rounded-full border px-4 py-2.5 text-xs font-sans font-semibold transition-colors ${
                  mobileOpen
                    ? "bg-[#151912] border-[#151912] text-white"
                    : "bg-[#F1F3EB] border-[#151912]/12 text-[#151912] hover:border-[#AFCA07]"
                }`}
              >
                {mobileOpen ? "Close" : "Menu"}
              </button>
            </div>
          </div>

          {/* Subtle Bottom Scroll Progress Indicator */}
          <div className="mx-8 h-[2px] rounded-full bg-[#151912]/6 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#AFCA07] transition-all duration-150 ease-out"
              style={{ width: `${Math.max(4, scrollPercent)}%` }}
            />
          </div>
        </div>

        {/* Floating Services Mega-Card (Desktop Hover) */}
        {servicesTrayOpen && (
          <div
            onMouseEnter={openServicesTray}
            onMouseLeave={scheduleCloseServicesTray}
            className="pointer-events-auto hidden lg:block mx-auto mt-2.5 max-w-[1400px] rounded-3xl border border-[#151912]/10 bg-white/95 backdrop-blur-2xl p-6 shadow-[0_24px_60px_rgba(21,25,18,0.12)] animate-split-flap"
          >
            <div className="mb-4 flex items-center justify-between text-xs font-mono text-[#707968]">
              <span className="font-semibold text-[#3F4B00]">
                 Select a Service Page
              </span>
              <span>All 5 Channels Active · ±0.3s Precision</span>
            </div>
            <div className="grid grid-cols-5 gap-3">
              {SERVICES.map((svc) => (
                <Link
                  key={svc.slug}
                  href={`/services/${svc.slug}`}
                  onClick={() => setServicesTrayOpen(false)}
                  className="group rounded-2xl border border-[#151912]/8 bg-[#F9FAF6] p-4 transition-all duration-200 hover:border-[#AFCA07] hover:bg-white hover:shadow-md"
                >
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="rounded-full bg-[#AFCA07]/20 px-2.5 py-0.5 font-bold text-[#3F4B00]">
                      {svc.index}
                    </span>
                    <span className="text-[#707968] group-hover:text-[#151912] transition-transform group-hover:translate-x-0.5">
                      →
                    </span>
                  </div>
                  <p className="mt-3 font-display text-base font-bold text-[#151912] transition-colors">
                    {svc.shortTitle}
                  </p>
                  <p className="mt-1 font-mono text-xs text-[#707968] truncate">
                    {svc.precisionStat}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Responsive Mobile & Tablet Floating Drawer (<lg) */}
        {mobileOpen && (
          <div className="pointer-events-auto lg:hidden mx-auto mt-2.5 max-w-[1400px] rounded-3xl border border-[#151912]/10 bg-white/95 backdrop-blur-2xl p-5 sm:p-6 shadow-[0_24px_60px_rgba(21,25,18,0.14)] animate-split-flap max-h-[80vh] overflow-y-auto">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#151912]/8 pb-4 font-mono text-xs">
                <button
                  type="button"
                  onClick={cycleTelemetry}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#F1F3EB] px-3.5 py-1.5 text-[#151912]"
                >
                  <span className="h-2 w-2 rounded-full bg-[#AFCA07] animate-beacon" />
                  <span>
                    {telemetryMode === "timecode"
                      ? `TC ${timecode}`
                      : telemetryMode === "progress"
                      ? `${scrollPercent}% Read`
                      : "5-Ch Sync OK"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openPalette();
                  }}
                  className="cursor-pointer rounded-full border border-[#AFCA07]/60 bg-[#AFCA07]/15 px-3.5 py-1.5 text-xs font-bold text-[#3F4B00]"
                >
                  Quick Jump ⌘K
                </button>
              </div>

              <nav
                aria-label="Mobile and tablet navigation"
                className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
              >
                {NAV_LINKS.map((item) => {
                  const isActive = resolvedActiveSection === item.sectionId;
                  return (
                    <Link
                      key={item.code}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between rounded-2xl border px-4 py-3.5 text-sm font-semibold transition-colors ${
                        isActive
                          ? "bg-[#AFCA07] border-[#AFCA07] text-[#151912]"
                          : "bg-[#F9FAF6] border-[#151912]/8 text-[#151912] hover:border-[#AFCA07]"
                      }`}
                    >
                      <span>
                        <span
                          className={`mr-2 font-mono text-xs font-bold ${
                            isActive ? "text-[#151912]" : "text-[#5D6E00]"
                          }`}
                        >
                          {item.code}
                        </span>
                        {item.label}
                      </span>
                      <span className="font-mono text-xs opacity-70">
                        {item.tag}
                      </span>
                    </Link>
                  );
                })}
              </nav>

              <div className="pt-3 border-t border-[#151912]/8">
                <p className="font-mono text-xs text-[#707968] mb-3">
                  Service Pages
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {SERVICES.map((svc) => (
                    <Link
                      key={svc.slug}
                      href={`/services/${svc.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between rounded-xl border border-[#151912]/8 bg-[#F9FAF6] px-4 py-2.5 text-sm font-medium text-[#4A5244] hover:border-[#AFCA07] hover:text-[#151912]"
                    >
                      <span className="truncate">{svc.shortTitle}</span>
                      <span className="text-[#5D6E00] font-bold">→</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Light-Mode Spotlight Quick Jump Modal */}
      {paletteOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Quick Cue Jump Palette"
          className="fixed inset-0 z-[70] flex items-start justify-center bg-[#151912]/35 backdrop-blur-sm px-4 pt-20 sm:pt-28"
          onClick={() => setPaletteOpen(false)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-3xl border border-[#151912]/12 bg-white shadow-[0_32px_90px_rgba(21,25,18,0.22)] animate-split-flap"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-[#151912]/8 px-5 py-4">
              <span className="rounded-full bg-[#AFCA07] px-3 py-1 font-mono text-xs font-bold text-[#151912]">
                Jump
              </span>
              <input
                ref={searchInputRef}
                type="text"
                value={paletteQuery}
                onChange={(e) => {
                  setPaletteQuery(e.target.value);
                  setPaletteIdx(0);
                }}
                onKeyDown={handlePaletteKeyDown}
                placeholder="Search sections, floorplans, or service disciplines..."
                className="w-full bg-transparent font-sans text-base sm:text-lg text-[#151912] placeholder:text-[#707968] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setPaletteOpen(false)}
                className="cursor-pointer rounded-full border border-[#151912]/12 px-3 py-1 font-mono text-xs text-[#707968] hover:border-[#151912]/30 hover:text-[#151912]"
              >
                ESC
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2 space-y-1">
              {commandTargets.length === 0 ? (
                <div className="px-5 py-8 text-center text-sm text-[#707968]">
                  No matching section or service found.
                </div>
              ) : (
                commandTargets.map((item, idx) => {
                  const selected = idx === paletteIdx;
                  return (
                    <Link
                      key={item.href + item.code}
                      href={item.href}
                      onMouseEnter={() => setPaletteIdx(idx)}
                      onClick={() => setPaletteOpen(false)}
                      className={`flex items-center justify-between gap-4 rounded-2xl px-4 py-3.5 transition-colors ${
                        selected
                          ? "bg-[#AFCA07]/22 text-[#151912]"
                          : "text-[#151912] hover:bg-[#F9FAF6]"
                      }`}
                    >
                      <div className="min-w-0">
                        <span className="block font-mono text-xs font-semibold text-[#5D6E00]">
                          {item.code}
                        </span>
                        <span className="mt-0.5 block font-display text-lg font-bold truncate">
                          {item.title}
                        </span>
                      </div>
                      <span className="shrink-0 rounded-full bg-white/80 px-3 py-1 font-mono text-xs text-[#4A5244] border border-[#151912]/8">
                        {item.meta} →
                      </span>
                    </Link>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[#151912]/8 bg-[#F9FAF6] px-5 py-3 font-mono text-xs text-[#707968]">
              <span>↑↓ Navigate · Enter to jump</span>
              <span className="font-semibold text-[#3F4B00]">
                ExcelSwith Navigation
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
