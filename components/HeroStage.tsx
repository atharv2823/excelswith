"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import "./HeroStage.css";

interface WalkZone {
  at: number;
  tag: string;
  headlinePrefix: string;
  headlineAccent: string;
  headlineSuffix: string;
  subcopy: string;
}

interface Waypoint {
  label: string;
  shortLabel: string;
  progress: number;
}

interface BannerSet {
  leftImg: string;
  leftFallback: string;
  leftKicker: string;
  leftTitle: string;
  rightImg: string;
  rightFallback: string;
  rightKicker: string;
  rightTitle: string;
}

interface HangarBay {
  z: number;
  set: BannerSet;
  showBanners: boolean;
}

export interface HeroStageProps {
  brandName?: string;
  primaryCtaText?: string;
  secondaryCtaText?: string;
  stageTitleLead?: string;
  stageTitleAccent?: string;
  stageTitleEnd?: string;
  standalone?: boolean;
}

const EVENT_PHOTOS = {
  keynoteCrowd:
    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80",
  expoHall:
    "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1000&q=80",
  galaStage:
    "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1000&q=80",
  networkingLounge:
    "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=900&q=80",
} as const;

const WALK_ZONES: WalkZone[] = [
  {
    at: 0,
    tag: "Zone 01 · Red Carpet & Green Seating Mats",
    headlinePrefix: "Step Inside the ",
    headlineAccent: "Clear-Span",
    headlineSuffix: " Event Experience",
    subcopy:
      "Walk down the continuous red carpet aisle from the very entrance—flanked by lush green mats under every row of banquet chairs and a single dark-gray German Hangar dome.",
  },
  {
    at: 0.35,
    tag: "Zone 02 · Full-Length Green Mats & Banners",
    headlinePrefix: "Engineered Pavilions for ",
    headlineAccent: "Flagship",
    headlineSuffix: " Gatherings",
    subcopy:
      "Unbroken green floor mats run beneath both seating wings from start to stage, framed by overhead event photography banners and gunmetal trusses.",
  },
  {
    at: 0.72,
    tag: "Zone 03 · 3D Carpeted Main Keynote Stage",
    headlinePrefix: "Arrive at the ",
    headlineAccent: "Centerpiece",
    headlineSuffix: " Destination Stage",
    subcopy:
      "Step up the crimson-and-gold stage stairs onto a full 3D carpeted stage deck framed by live LED screens, floral planters, and keynote podium.",
  },
];

const WAYPOINTS: Waypoint[] = [
  { label: "01 · Red Carpet Start", shortLabel: "01 · Carpet", progress: 0 },
  { label: "02 · Green Mat Seating", shortLabel: "02 · Seating", progress: 0.42 },
  { label: "03 · 3D Carpeted Stage", shortLabel: "03 · Stage", progress: 0.88 },
];

const BANNER_SETS: BannerSet[] = [
  {
    leftImg: EVENT_PHOTOS.expoHall,
    leftFallback: "/images/production-gala.jpg",
    leftKicker: "Hall A · Expo",
    leftTitle: "Grand Exhibition",
    rightImg: EVENT_PHOTOS.networkingLounge,
    rightFallback: "/images/backstage-crew.jpg",
    rightKicker: "VIP Lounge",
    rightTitle: "Delegate Summit",
  },
  {
    leftImg: EVENT_PHOTOS.keynoteCrowd,
    leftFallback: "/images/hero-stage.jpg",
    leftKicker: "Main Arena",
    leftTitle: "Keynote Sessions",
    rightImg: EVENT_PHOTOS.galaStage,
    rightFallback: "/images/production-gala.jpg",
    rightKicker: "Showcase",
    rightTitle: "Live Stage Production",
  },
];

const CHAIR_INDICES = [0, 1, 2, 3, 4] as const;

export function HeroStage({
  brandName = "ExcelSwith",
  primaryCtaText = "Explore Event Spaces",
  secondaryCtaText = "Book Walkthrough",
  stageTitleLead = "EXCEL ",
  stageTitleAccent = "SWITCH",
  stageTitleEnd = " ARENA",
  standalone = false,
}: HeroStageProps = {}) {
  const wrapperRef = useRef<HTMLElement | null>(null);
  const worldRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const fillRef = useRef<HTMLDivElement | null>(null);
  const trackBarRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<number>(0);
  const autoWalkRef = useRef<boolean>(false);
  const activeZoneRef = useRef<number>(0);
  const walkedPastStartRef = useRef<boolean>(false);
  const isScrubbingRef = useRef<boolean>(false);
  const pointerTiltRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [isAutoWalking, setIsAutoWalking] = useState<boolean>(false);
  const [hasWalked, setHasWalked] = useState<boolean>(false);
  const [activeZoneIdx, setActiveZoneIdx] = useState<number>(0);
  const [toastMessage, setToastMessage] = useState<string>("");
  const [toastVisible, setToastVisible] = useState<boolean>(false);

  const chairSlices = useMemo<number[]>(() => {
    const rows: number[] = [];
    for (let z = 620; z >= -4200; z -= 220) {
      rows.push(z);
    }
    return rows;
  }, []);

  const hangarBays = useMemo<HangarBay[]>(() => {
    const bays: HangarBay[] = [];
    const bayCount = 19;
    const baySpacing = 260;
    for (let i = 0; i < bayCount; i++) {
      const z = 520 - i * baySpacing;
      const set = BANNER_SETS[Math.floor(i / 2) % BANNER_SETS.length];
      const showBanners = i > 0 && i < bayCount - 1 && i % 2 === 1;
      bays.push({ z, set, showBanners });
    }
    return bays;
  }, []);

  const showToast = (message: string) => {
    setToastMessage(message);
    setToastVisible(true);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastVisible(false);
    }, 3200);
  };

  useEffect(() => {
    const maxTravelZ = 3780;
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let smoothPointerX = 0;
    let smoothPointerY = 0;
    let rafId: number | null = null;

    const updateZoneForProgress = (p: number) => {
      let idx = 0;
      for (let i = WALK_ZONES.length - 1; i >= 0; i--) {
        if (p >= WALK_ZONES[i].at) {
          idx = i;
          break;
        }
      }
      if (idx !== activeZoneRef.current) {
        activeZoneRef.current = idx;
        setActiveZoneIdx(idx);
      }
    };

    const renderFrame = () => {
      if (prefersReducedMotion && autoWalkRef.current) {
        autoWalkRef.current = false;
        setIsAutoWalking(false);
      }

      smoothPointerX += (pointerTiltRef.current.x - smoothPointerX) * 0.08;
      smoothPointerY += (pointerTiltRef.current.y - smoothPointerY) * 0.08;

      const isVisible =
        wrapperRef.current !== null && wrapperRef.current.offsetParent !== null;

      if (autoWalkRef.current && isVisible) {
        progressRef.current += 0.0018;
        if (progressRef.current >= 1) {
          progressRef.current = 1;
          autoWalkRef.current = false;
          setIsAutoWalking(false);
        }
      }

      const p = progressRef.current;
      const pastStart = p > 0.01;
      if (pastStart !== walkedPastStartRef.current) {
        walkedPastStartRef.current = pastStart;
        setHasWalked(pastStart);
      }

      const zPos = p * maxTravelZ;
      const stridePhase = zPos * 0.022;
      const bobY = Math.abs(Math.sin(stridePhase)) * -7;
      const swayX = Math.cos(stridePhase * 0.5) * 4.5;
      const rollDeg = Math.cos(stridePhase * 0.5) * 0.4;

      const rotY = smoothPointerX * 5.0;
      const rotX = -smoothPointerY * 3.0;

      if (worldRef.current) {
        worldRef.current.style.transform = `translate3d(${swayX.toFixed(
          2
        )}px, ${bobY.toFixed(2)}px, 0px) rotateX(${rotX.toFixed(
          2
        )}deg) rotateY(${rotY.toFixed(2)}deg) rotateZ(${rollDeg.toFixed(
          2
        )}deg)`;
      }
      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(0px, 0px, ${zPos.toFixed(
          1
        )}px)`;
      }
      if (fillRef.current) {
        fillRef.current.style.width = `${(p * 100).toFixed(1)}%`;
      }

      updateZoneForProgress(p);
      rafId = requestAnimationFrame(renderFrame);
    };

    const onScroll = () => {
      const wrapper = wrapperRef.current;
      if (!wrapper || standalone || wrapper.offsetParent === null) return;
      const rect = wrapper.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      if (scrollable <= 0) return;
      const scrolled = Math.min(scrollable, Math.max(0, -rect.top));
      const ratio = scrolled / scrollable;

      if (scrolled > 16 && autoWalkRef.current) {
        autoWalkRef.current = false;
        setIsAutoWalking(false);
      }
      if (!autoWalkRef.current) {
        progressRef.current = ratio;
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      pointerTiltRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerTiltRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const onTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      pointerTiltRef.current.x = (touch.clientX / window.innerWidth) * 2 - 1;
      pointerTiltRef.current.y = (touch.clientY / window.innerHeight) * 2 - 1;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    onScroll();
    rafId = requestAnimationFrame(renderFrame);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, [standalone]);

  const jumpToProgress = (targetP: number) => {
    const clamped = Math.min(1, Math.max(0, targetP));
    autoWalkRef.current = false;
    setIsAutoWalking(false);
    progressRef.current = clamped;

    const wrapper = wrapperRef.current;
    if (wrapper && !standalone) {
      const scrollable = wrapper.offsetHeight - window.innerHeight;
      if (scrollable > 0) {
        window.scrollTo({
          top: wrapper.offsetTop + clamped * scrollable,
          behavior: "smooth",
        });
      }
    }
  };

  const handleResetEntrance = () => {
    autoWalkRef.current = false;
    setIsAutoWalking(false);
    progressRef.current = 0;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrubToClientX = (clientX: number, smoothScroll = false) => {
    if (!trackBarRef.current) return;
    const rect = trackBarRef.current.getBoundingClientRect();
    const ratio = Math.min(
      1,
      Math.max(0, (clientX - rect.left) / rect.width)
    );
    autoWalkRef.current = false;
    setIsAutoWalking(false);
    progressRef.current = ratio;

    const wrapper = wrapperRef.current;
    if (wrapper && !standalone && smoothScroll) {
      const scrollable = wrapper.offsetHeight - window.innerHeight;
      if (scrollable > 0) {
        window.scrollTo({
          top: wrapper.offsetTop + ratio * scrollable,
          behavior: "smooth",
        });
      }
    }
  };

  const handleTrackPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isScrubbingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    scrubToClientX(e.clientX, false);
  };

  const handleTrackPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isScrubbingRef.current) return;
    scrubToClientX(e.clientX, false);
  };

  const handleTrackPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isScrubbingRef.current) return;
    isScrubbingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    scrubToClientX(e.clientX, true);
  };

  const handlePrimaryCta = () => {
    const specs = document.getElementById("architectural-specs");
    if (specs) specs.scrollIntoView({ behavior: "smooth" });
  };

  const handleSecondaryCta = () => {
    if (progressRef.current >= 0.98) {
      progressRef.current = 0;
    }
    autoWalkRef.current = true;
    setIsAutoWalking(true);
    showToast(
      "Walking down the red carpet aisle between the green-matted banquet chairs toward the stage..."
    );
  };

  const activeZone = WALK_ZONES[activeZoneIdx] ?? WALK_ZONES[0];
  const isDockedTop = isAutoWalking || hasWalked;

  return (
    <div id="hero-console">
      {/* 1. Continuous Dark-Gray German Hangar 3D Walkthrough Hero */}
      <section
        ref={wrapperRef}
        className={`es-walk-wrapper ${standalone ? "es-walk--standalone" : ""}`}
        aria-label={`${brandName} 3D Event Walkthrough`}
      >
        <div className="es-walk-sticky">
          <div className="es-hangar-atmosphere" />

          <div ref={worldRef} className="es-world-3d">
            <div className="es-scene-scaler">
              <div ref={trackRef} className="es-corridor-track">
              {/* Single Continuous Dark-Gray German Hangar Dome Shade & Enclosure */}
              <div className="es-continuous-dome-shell">
                <div className="es-dome-slope-left" />
                <div className="es-dome-slope-right" />
                <div className="es-dome-apex-ridge" />
                <div className="es-dome-wall-left" />
                <div className="es-dome-wall-right" />
              </div>

              {/* Continuous Floor: Green Mats under Chairs + Red Carpet Aisle */}
              <div className="es-carpet-floor">
                <div className="es-carpet-weave" />
              </div>

              {/* Dedicated Raised 3D Green Mats directly below Left & Right Chair Rows */}
              <div className="es-side-mat-left" aria-hidden="true" />
              <div className="es-side-mat-right" aria-hidden="true" />

              {/* Continuous Rows of White & Lime Banquet Chairs atop Green Mats */}
              {chairSlices.map((z) => (
                <div
                  key={z}
                  className="es-chair-slice"
                  style={{ transform: `translateZ(${z}px)` }}
                >
                  <div className="es-chair-bank-left">
                    <div className="es-chair-row-carpet" aria-hidden="true" />
                    {CHAIR_INDICES.map((c) => (
                      <div key={c} className="es-chair">
                        <div className="es-chair-back" />
                        <div className="es-chair-seat" />
                      </div>
                    ))}
                  </div>
                  <div className="es-chair-bank-right">
                    <div className="es-chair-row-carpet" aria-hidden="true" />
                    {CHAIR_INDICES.map((c) => (
                      <div key={c} className="es-chair">
                        <div className="es-chair-back" />
                        <div className="es-chair-seat" />
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              {/* Structural Ribs & Suspended Event Banners */}
              {hangarBays.map(({ z, set, showBanners }) => (
                <div
                  key={z}
                  className="es-hangar-bay"
                  style={{ transform: `translateZ(${z}px)` }}
                >
                  <div className="es-rafter-left" />
                  <div className="es-rafter-right" />
                  <div className="es-truss-left" />
                  <div className="es-truss-right" />
                  <div className="es-rig-beam" />

                  {showBanners && (
                    <>
                      <div className="es-hanging-banner-left">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          className="es-banner-photo"
                          src={set.leftImg}
                          onError={(e) => {
                            e.currentTarget.src = set.leftFallback;
                          }}
                          alt={set.leftTitle}
                          loading="lazy"
                        />
                        <div className="es-banner-caption">
                          <span className="es-banner-kicker">
                            {set.leftKicker}
                          </span>
                          <span className="es-banner-title">
                            {set.leftTitle}
                          </span>
                        </div>
                      </div>

                      <div className="es-hanging-banner-right">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          className="es-banner-photo"
                          src={set.rightImg}
                          onError={(e) => {
                            e.currentTarget.src = set.rightFallback;
                          }}
                          alt={set.rightTitle}
                          loading="lazy"
                        />
                        <div className="es-banner-caption">
                          <span className="es-banner-kicker">
                            {set.rightKicker}
                          </span>
                          <span className="es-banner-title">
                            {set.rightTitle}
                          </span>
                        </div>
                      </div>
                    </>
                  )}

                  <div className="es-stanchion-left" />
                  <div className="es-stanchion-right" />
                </div>
              ))}

              {/* Decorated Destination Main Stage with 3D Carpeted Floor & Steps */}
              <div className="es-destination-stage">
                <div className="es-stage-top-floor" />

                <div className="es-stage-truss-header">
                  <span className="es-stage-can-light" />
                  <span className="es-stage-can-light" />
                  <span className="es-stage-can-light" />
                  <span className="es-stage-can-light" />
                  <span className="es-stage-can-light" />
                </div>

                <div className="es-stage-triptych">
                  <div className="es-stage-side-led">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={EVENT_PHOTOS.expoHall}
                      onError={(e) => {
                        e.currentTarget.src = "/images/production-gala.jpg";
                      }}
                      alt="Live Expo Feed Left"
                    />
                  </div>

                  <div className="es-stage-center-wall">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      className="es-stage-center-bg"
                      src={EVENT_PHOTOS.keynoteCrowd}
                      onError={(e) => {
                        e.currentTarget.src = "/images/hero-stage.jpg";
                      }}
                      alt="Main Keynote Stage Backdrop"
                    />
                    <div className="es-stage-center-content">
                      <div className="es-stage-badge">
                        Grand Destination Pavilion
                      </div>
                      <div className="es-stage-title">
                        {stageTitleLead}
                        <span>{stageTitleAccent}</span>
                        {stageTitleEnd}
                      </div>
                    </div>
                  </div>

                  <div className="es-stage-side-led">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={EVENT_PHOTOS.galaStage}
                      onError={(e) => {
                        e.currentTarget.src = "/images/backstage-crew.jpg";
                      }}
                      alt="Live Expo Feed Right"
                    />
                  </div>
                </div>

                <div className="es-stage-deck-row">
                  <div className="es-floral-planter" />
                  <div className="es-stage-steps">
                    <div className="es-step-tier" />
                    <div className="es-step-tier es-step-tier--mid" />
                    <div className="es-step-tier es-step-tier--bottom" />
                  </div>
                  <div className="es-stage-podium" />
                  <div className="es-floral-planter" />
                </div>
              </div>
              </div>
            </div>
          </div>

          {/* Transparent Foreground Hero UI & Walkthrough HUD */}
          <div className="es-hero-ui">
            {/* <div className="es-hero-top-bar">
              <div className="es-brand-pill">
                <span className="es-brand-dot" />
                <span className="truncate">
                  {brandName}
                  <span className="hidden sm:inline">
                    {" "}
                    · German Hangar &amp; Event Pavilions
                  </span>
                </span>
              </div>
            </div> */}

            <div
              className={`es-hero-center-copy ${
                isDockedTop ? "es-hero-center-copy--top" : ""
              }`}
            >
              <div className="es-zone-tag">{activeZone.tag}</div>
              <h1 className="es-hero-headline">
                {activeZone.headlinePrefix}
                <em>{activeZone.headlineAccent}</em>
                {activeZone.headlineSuffix}
              </h1>
              <p className="es-hero-subcopy">{activeZone.subcopy}</p>
              {/* <div className="es-hero-cta-row">
                <button
                  type="button"
                  onClick={handlePrimaryCta}
                  className="es-cta-primary"
                >
                  {primaryCtaText}
                </button>
                <button
                  type="button"
                  onClick={handleSecondaryCta}
                  className="es-cta-secondary"
                >
                  {secondaryCtaText}
                </button>
              </div> */}
            </div>

            <div className="es-hero-bottom-hud hidden lg:flex">
              <div className="es-waypoints">
                {WAYPOINTS.map((wp, i) => (
                  <button
                    key={wp.label}
                    type="button"
                    onClick={() => jumpToProgress(wp.progress)}
                    className={`es-waypoint bg-transparent border-0 p-0 ${
                      activeZoneIdx >= i ? "is-reached" : ""
                    }`}
                  >
                    <span className="sm:hidden">{wp.shortLabel}</span>
                    <span className="hidden sm:inline">{wp.label}</span>
                  </button>
                ))}
              </div>
              <div
                ref={trackBarRef}
                onPointerDown={handleTrackPointerDown}
                onPointerMove={handleTrackPointerMove}
                onPointerUp={handleTrackPointerUp}
                onPointerCancel={handleTrackPointerUp}
                className="es-walk-track-bar"
                title="Drag or tap anywhere to jump in walkthrough"
              >
                <div className="es-walk-track-rail">
                  <div ref={fillRef} className="es-walk-track-fill" />
                </div>
              </div>
              <div className="es-scroll-hint">
                <span>Scroll or drag bar to control walkthrough</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Below-the-Fold Architectural Showcase */}
      <section
        id="architectural-specs"
        className="relative z-20 bg-white border-t border-[#AFCA07]/40 px-4 sm:px-6 lg:px-8 py-16 sm:py-24"
      >
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
            <div>
              <span className="inline-block px-3.5 py-1.5 rounded-full text-xs font-extrabold tracking-widest uppercase bg-[#AFCA07]/20 text-[#4E5C00] border border-[#AFCA07]/50 mb-4">
                Turnkey Spatial Engineering
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#151912]">
                Continuous German Hangar Domes &amp;{" "}
                <span className="text-[#6E8000]">Bespoke</span> Event Arenas
              </h2>
            </div>
            <p className="text-base sm:text-lg text-[#4A5244] max-w-lg leading-relaxed">
              Engineered with a single continuous dark-gray pitched dome canopy,
              full-length green seating mats beneath every chair row, a plush
              red carpet aisle from start to stage, and suspended event banners.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="rounded-3xl bg-[#F9FAF6] border border-[#151912]/10 overflow-hidden hover:border-[#AFCA07] transition-all shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={EVENT_PHOTOS.keynoteCrowd}
                onError={(e) => {
                  e.currentTarget.src = "/images/hero-stage.jpg";
                }}
                alt="Single Continuous Dark-Gray German Hangar Dome"
                className="w-full h-44 object-cover"
              />
              <div className="p-6">
                <span className="text-xs font-extrabold tracking-widest uppercase text-[#5D6E00]">
                  01 · Unified Dome Shade
                </span>
                <h3 className="text-lg font-bold text-[#151912] mt-1 mb-2">
                  Single Continuous Dark-Gray Canopy
                </h3>
                <p className="text-sm text-[#4A5244] leading-relaxed">
                  Seamless pitched dark-gray roof slopes joined at a continuous
                  central apex ridge beam with suspended overhead event
                  photography banners.
                </p>
              </div>
            </div>

            <div className="rounded-3xl bg-[#F9FAF6] border border-[#151912]/10 overflow-hidden hover:border-[#AFCA07] transition-all shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={EVENT_PHOTOS.expoHall}
                onError={(e) => {
                  e.currentTarget.src = "/images/production-gala.jpg";
                }}
                alt="Green Chair Mats and Red Carpet Aisle"
                className="w-full h-44 object-cover"
              />
              <div className="p-6">
                <span className="text-xs font-extrabold tracking-widest uppercase text-[#5D6E00]">
                  02 · Green Mats &amp; Red Carpet
                </span>
                <h3 className="text-lg font-bold text-[#151912] mt-1 mb-2">
                  Full-Length Matted Banquet Rows
                </h3>
                <p className="text-sm text-[#4A5244] leading-relaxed">
                  Unbroken lush green mats (
                  <span className="font-bold text-[#5D6E00]">#7ea100</span> to{" "}
                  <span className="font-bold text-[#5D6E00]">#9ec206</span>)
                  support both banquet chair rows from entrance to stage,
                  flanking the central crimson carpet aisle.
                </p>
              </div>
            </div>

            <div className="rounded-3xl bg-[#F9FAF6] border border-[#151912]/10 overflow-hidden hover:border-[#AFCA07] transition-all shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={EVENT_PHOTOS.galaStage}
                onError={(e) => {
                  e.currentTarget.src = "/images/backstage-crew.jpg";
                }}
                alt="3D Carpeted Main Keynote Stage"
                className="w-full h-44 object-cover"
              />
              <div className="p-6">
                <span className="text-xs font-extrabold tracking-widest uppercase text-[#5D6E00]">
                  03 · Centerpiece Stage
                </span>
                <h3 className="text-lg font-bold text-[#151912] mt-1 mb-2">
                  3D Carpeted Stage Floor &amp; Steps
                </h3>
                <p className="text-sm text-[#4A5244] leading-relaxed">
                  Full 3D stage top deck with crimson-and-gold runway carpeting,
                  3-tier center entrance steps, dual live LED screens, and
                  floral planters.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 pt-8 border-t border-[#151912]/10 text-xs text-[#707968]">
            <span>
              ExcelSwith · Event Infrastructure &amp; Spatial Production
            </span>
            <button
              type="button"
              onClick={handleResetEntrance}
              className="px-5 py-2.5 rounded-full bg-[#AFCA07] text-[#151912] font-extrabold hover:brightness-105 transition cursor-pointer shadow-sm"
            >
              ↑ Return to Hangar Entrance
            </button>
          </div>
        </div>
      </section>

      {/* Non-blocking Toast Notification */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed top-24 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-full bg-white/95 border border-[#AFCA07] text-[#151912] text-xs sm:text-sm font-bold shadow-xl backdrop-blur-xl transition-all duration-300 pointer-events-none ${
          toastVisible
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-2"
        }`}
      >
        {toastMessage}
      </div>
    </div>
  );
}
