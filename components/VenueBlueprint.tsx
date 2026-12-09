"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { StageButton } from "./StageButton";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

interface ZoneHotspot {
  id: string;
  label: string;
  spec: string;
  // Target 3D coordinates inside the room for focus reticle & camera fly-to
  wx: number;
  wy: number;
  wz: number;
  camFocus: { camZ: number; yaw: number; pitch: number };
}

interface VenuePreset {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  dimensions: string;
  capacity: string;
  riggingLoad: string;
  turnaround: string;
  fohChannels: string;
  acousticTarget: string;
  notes: string;
  accentColor: string;
  hotspots: ZoneHotspot[];
}

interface Pt {
  sx: number;
  sy: number;
  scale: number;
}

const VENUE_PRESETS: VenuePreset[] = [
  {
    id: "summit",
    code: "CAD S-01",
    name: "Global Leadership Summit",
    subtitle: "Raked Auditorium + Dual Translation Booths",
    dimensions: "44.0m × 28.0m CLEAR SPAN",
    capacity: "1,400 Seated",
    riggingLoad: "14.8 Tons / 68 Points",
    turnaround: "16 Hours Load-In",
    fohChannels: "48ch Dante + Dual Fiber",
    acousticTarget: "RT60 ≤ 0.9s · ±1.5dB",
    notes:
      "Angled oak lectern thrust places keynote speakers inside the room's focal sweet spot while FOH and Show Caller desks sit cleanly centered on the rear sightline axis.",
    accentColor: "#2563eb",
    hotspots: [
      {
        id: "overview",
        label: "Full Room View",
        spec: "44m × 28m Auditorium · Oak Stage · Dual IMAG Screens",
        wx: 0,
        wy: 40,
        wz: 1850,
        camFocus: { camZ: 0, yaw: 0, pitch: 0.04 },
      },
      {
        id: "stage",
        label: "Keynote Thrust & IMAG",
        spec: "18m × 7m Timber Deck · Dual 4K LED Wings · Warm Wash Spots",
        wx: 0,
        wy: -40,
        wz: 2800,
        camFocus: { camZ: 1250, yaw: 0, pitch: -0.02 },
      },
      {
        id: "booths",
        label: "Translation Booths A/B",
        spec: "ISO 4043 Sound-Isolated · 8 Simultaneous Language Channels",
        wx: -470,
        wy: 35,
        wz: 1750,
        camFocus: { camZ: 420, yaw: -0.24, pitch: 0.02 },
      },
      {
        id: "foh",
        label: "FOH & Show Caller Desk",
        spec: "Centered Sightline Axis · 48ch Dual-Redundant Dante Console",
        wx: 0,
        wy: 135,
        wz: 920,
        camFocus: { camZ: -120, yaw: 0, pitch: 0.14 },
      },
    ],
  },
  {
    id: "gala",
    code: "CAD G-04",
    name: "Black-Tie Cultural Gala",
    subtitle: "Vaulted Banquet Hall + Acoustic Chamber Stage",
    dimensions: "38.5m × 24.0m HERITAGE HALL",
    capacity: "480 Banquet",
    riggingLoad: "6.2 Tons (Zero Ceiling Drill)",
    turnaround: "10 Hours Load-In",
    fohChannels: "32ch Cardioid Array",
    acousticTarget: "Warm Natural Decay 1.3s",
    notes:
      "Free-standing ballast columns protect heritage masonry while concealed 2.4m rear service corridors let 48 waitstaff execute a synchronized 6-minute plated service drop.",
    accentColor: "#d97706",
    hotspots: [
      {
        id: "overview",
        label: "Banquet Hall View",
        spec: "Vaulted Limestone Hall · Silk Rounds · Warm 2700K Uplights",
        wx: 0,
        wy: 50,
        wz: 1800,
        camFocus: { camZ: 0, yaw: 0, pitch: 0.05 },
      },
      {
        id: "stage",
        label: "Chamber Ensemble Stage",
        spec: "12m Curved Walnut Deck · 4 Zero-Drill Ballast Truss Towers",
        wx: 0,
        wy: -35,
        wz: 2750,
        camFocus: { camZ: 1180, yaw: 0, pitch: -0.02 },
      },
      {
        id: "tables",
        label: '72" Banquet Rounds',
        spec: "48 Ivory-Draped Tables · Gold Seating · Amber Centerpieces",
        wx: -275,
        wy: 155,
        wz: 1520,
        camFocus: { camZ: 340, yaw: -0.18, pitch: 0.14 },
      },
      {
        id: "columns",
        label: "Heritage Uplight Arches",
        spec: "Free-Standing Masonry Protection · Warm 2700K Grazing Wash",
        wx: 460,
        wy: -20,
        wz: 1850,
        camFocus: { camZ: 460, yaw: 0.22, pitch: -0.02 },
      },
    ],
  },
  {
    id: "festival",
    code: "CAD F-09",
    name: "Open-Air Civic Stage",
    subtitle: "Cantilever Roof Truss + Dual Egress Promenade",
    dimensions: "92.0m × 64.0m CIVIC PLAZA",
    capacity: "5,000 Standing",
    riggingLoad: "28.4 Tons Ballast Rated",
    turnaround: "36 Hours Build",
    fohChannels: "64ch Weatherproof Matrix",
    acousticTarget: "Zero Spill Beyond 180m",
    notes:
      "Delay audio towers and wind-rated ballast towers create crystal-clear speech intelligibility across the courtyard without breaching neighborhood dB thresholds.",
    accentColor: "#0ea5e9",
    hotspots: [
      {
        id: "overview",
        label: "Full Plaza View",
        spec: "Sunset Courtyard · Emerald Turf · Cantilever Roof Canopy",
        wx: 0,
        wy: 30,
        wz: 1900,
        camFocus: { camZ: 0, yaw: 0, pitch: 0.02 },
      },
      {
        id: "stage",
        label: "Cantilever Roof & PA",
        spec: "24m Wind-Rated Steel Roof · Multicolor Stage Beams · Live Screen",
        wx: 0,
        wy: -65,
        wz: 2850,
        camFocus: { camZ: 1220, yaw: 0, pitch: -0.05 },
      },
      {
        id: "delay",
        label: "Delay Towers DL-01/02",
        spec: "Time-Aligned Cardioid Relays Eliminating Plaza Echo Blur",
        wx: -310,
        wy: 10,
        wz: 1550,
        camFocus: { camZ: 260, yaw: -0.18, pitch: 0 },
      },
      {
        id: "egress",
        label: "Amber Safety Lanes",
        spec: "6m Unobstructed Perimeter Promenades + MOJO Pit Barrier",
        wx: 470,
        wy: 175,
        wz: 1400,
        camFocus: { camZ: 180, yaw: 0.2, pitch: 0.12 },
      },
    ],
  },
  {
    id: "pavilion",
    code: "CAD P-12",
    name: "360° Brand Pavilion",
    subtitle: "In-the-Round Kinetic Deck + Acoustic Baffles",
    dimensions: "34.0m Ø OCTAGONAL SHELL",
    capacity: "650 Rotating",
    riggingLoad: "11.2 Tons Circular Grid",
    turnaround: "14 Hours Load-In",
    fohChannels: "Spatial 360° Bus",
    acousticTarget: "Isolation -28dB Shell",
    notes:
      "Hexagonal timber stage opens sightlines from every angle; overhead circular truss conceals 36 automated pin-spots and dual wireless camera tracking rails.",
    accentColor: "#14b8a6",
    hotspots: [
      {
        id: "overview",
        label: "Full 360° Arena",
        spec: "Gallery Pavilion · Natural Maple Stage · Overhead Circular Rig",
        wx: 0,
        wy: 20,
        wz: 1950,
        camFocus: { camZ: 0, yaw: 0, pitch: 0.04 },
      },
      {
        id: "deck",
        label: "Kinetic Timber Deck",
        spec: "360° Rotating Center Stage with Cyan & Lime LED Halo Trim",
        wx: 0,
        wy: 145,
        wz: 2150,
        camFocus: { camZ: 740, yaw: 0, pitch: 0.12 },
      },
      {
        id: "camrail",
        label: "Orbital Truss Ring",
        spec: "Suspended Silver Circular Truss · 36 Sweeping Pin-Spots",
        wx: 0,
        wy: -175,
        wz: 2150,
        camFocus: { camZ: 680, yaw: 0.08, pitch: -0.1 },
      },
      {
        id: "bleachers",
        label: "Radial Surround Tiers",
        spec: "4 Symmetrical Tiered Bleachers · Live Photo Display Totems",
        wx: -360,
        wy: 90,
        wz: 2100,
        camFocus: { camZ: 520, yaw: -0.24, pitch: 0.08 },
      },
    ],
  },
];

export function VenueBlueprint() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [activeId, setActiveId] = useState<string>("summit");
  const [selectedHotspotId, setSelectedHotspotId] = useState<string>("overview");
  const [cameraMode, setCameraMode] = useState<"eye" | "aerial">("eye");
  const [autoTour, setAutoTour] = useState<boolean>(true);
  const [layers, setLayers] = useState({
    stage: true,
    seating: true,
    lights: true,
  });

  const camRef = useRef({
    camZ: 0,
    yaw: 0,
    pitch: 0.04,
    camHeight: 0,
    phase: 0,
  });

  const tourTweenRef = useRef<gsap.core.Tween | null>(null);
  const dragRef = useRef<{ active: boolean; lastX: number; lastY: number }>({
    active: false,
    lastX: 0,
    lastY: 0,
  });

  const preset =
    VENUE_PRESETS.find((p) => p.id === activeId) ?? VENUE_PRESETS[0];

  const activeHotspot =
    preset.hotspots.find((h) => h.id === selectedHotspotId) ??
    preset.hotspots[0];

  // Live GSAP-rendered 3D colorful architectural visualizer canvas (mirrors HeroStage approach)
  useGSAP(
    () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      // Load real venue photography for stage walls, side LEDs & exhibition totems
      const photos = {
        hero: new window.Image(),
        gala: new window.Image(),
        exhibition: new window.Image(),
        keynote: new window.Image(),
        live: new window.Image(),
        delegate: new window.Image(),
        crew: new window.Image(),
      };
      photos.hero.src = "/images/hero-stage.jpg";
      photos.gala.src = "/images/production-gala.jpg";
      photos.crew.src = "/images/backstage-crew.jpg";
      photos.exhibition.src = "/grand_exibhition.webp";
      photos.keynote.src = "/keynote_sessions.webp";
      photos.live.src = "/live_production.webp";
      photos.delegate.src = "/delegate_meeting.webp";

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const rect = canvas.getBoundingClientRect();
        canvas.width = Math.max(1, Math.floor(rect.width * dpr));
        canvas.height = Math.max(1, Math.floor(rect.height * dpr));
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };

      resize();
      window.addEventListener("resize", resize);

      const phaseTween = gsap.to(camRef.current, {
        phase: Math.PI * 2,
        duration: 12,
        repeat: -1,
        ease: "none",
      });

      const project = (
        x: number,
        y: number,
        z: number,
        w: number,
        h: number
      ): Pt | null => {
        const { camZ, yaw, pitch, camHeight } = camRef.current;
        const dx = x;
        const dy = y - camHeight;
        const dz = z - camZ;

        // Horizontal camera orbit yaw around focal plane
        const cosY = Math.cos(yaw);
        const sinY = Math.sin(yaw);
        const rx = dx * cosY - (dz - 1400) * sinY;
        const rz = dx * sinY + (dz - 1400) * cosY + 1400;

        if (rz <= 25) return null;
        const focal = w < 640 ? Math.max(w * 0.72, 230) : Math.min(w * 0.85, 740);
        const scale = focal / rz;
        return {
          sx: w * 0.5 + rx * scale,
          sy: h * (0.52 + pitch) + dy * scale,
          scale,
        };
      };

      const fillQuad = (
        a: Pt | null,
        b: Pt | null,
        c: Pt | null,
        d: Pt | null,
        fill: string | CanvasGradient
      ) => {
        if (!a || !b || !c || !d) return;
        ctx.fillStyle = fill;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.lineTo(c.sx, c.sy);
        ctx.lineTo(d.sx, d.sy);
        ctx.closePath();
        ctx.fill();
      };

      const drawFloorQuad = (
        x1: number,
        x2: number,
        y: number,
        z1: number,
        z2: number,
        w: number,
        h: number,
        fill: string | CanvasGradient
      ) => {
        const zn = Math.max(camRef.current.camZ + 30, z1);
        if (z2 <= zn) return;
        fillQuad(
          project(x1, y, zn, w, h),
          project(x2, y, zn, w, h),
          project(x2, y, z2, w, h),
          project(x1, y, z2, w, h),
          fill
        );
      };

      const drawPhotoRect = (
        img: HTMLImageElement,
        x: number,
        y: number,
        width: number,
        height: number,
        fallbackColor: string
      ) => {
        if (img.complete && img.naturalWidth > 0) {
          ctx.drawImage(img, x, y, width, height);
        } else {
          ctx.fillStyle = fallbackColor;
          ctx.fillRect(x, y, width, height);
        }
      };

      const renderFrame = () => {
        const w = canvas.clientWidth;
        const h = canvas.clientHeight;
        if (!w || !h) return;

        const floorY = 215;
        const wallX = 560;
        const eaveY = -175;
        const ridgeY = -320;
        const roomStartZ = 180;
        const roomEndZ = 3100;
        const z0 = Math.max(camRef.current.camZ + 32, roomStartZ);
        const t = camRef.current.phase;

        ctx.clearRect(0, 0, w, h);

        // ============================================================
        // 1. ARCHITECTURAL ROOM SHELL & REALISTIC ATMOSPHERE BY PRESET
        // ============================================================
        if (preset.id === "festival") {
          // Golden-hour sunlit plaza sky & stone ground
          const sky = ctx.createLinearGradient(0, 0, 0, h * 0.56);
          sky.addColorStop(0, "#2f6db2");
          sky.addColorStop(0.6, "#7ab4d8");
          sky.addColorStop(1, "#f7cfa0");
          ctx.fillStyle = sky;
          ctx.fillRect(0, 0, w, h);

          const turf = ctx.createLinearGradient(0, h * 0.48, 0, h);
          turf.addColorStop(0, "#75a65c");
          turf.addColorStop(1, "#376d35");
          ctx.fillStyle = turf;
          ctx.fillRect(0, h * 0.48, w, h * 0.52);

          // Courtyard Emerald Lawn + Sandstone Safety Egress Walkways
          drawFloorQuad(-wallX, wallX, floorY, roomStartZ, roomEndZ, w, h, "#458b3d");
          drawFloorQuad(-wallX, -430, floorY, roomStartZ, roomEndZ, w, h, "#d89c62");
          drawFloorQuad(430, wallX, floorY, roomStartZ, roomEndZ, w, h, "#d89c62");
          drawFloorQuad(-436, -424, floorY, roomStartZ, roomEndZ, w, h, "#f59e0b");
          drawFloorQuad(424, 436, floorY, roomStartZ, roomEndZ, w, h, "#f59e0b");
        } else if (preset.id === "gala") {
          // Warm Heritage Sandstone Vaulted Banquet Hall
          const bg = ctx.createLinearGradient(0, 0, 0, h);
          bg.addColorStop(0, "#3d2f24");
          bg.addColorStop(0.5, "#6b5340");
          bg.addColorStop(1, "#3b281c");
          ctx.fillStyle = bg;
          ctx.fillRect(0, 0, w, h);

          const w0L = project(-wallX, floorY, z0, w, h);
          const w0R = project(wallX, floorY, z0, w, h);
          const w0EL = project(-wallX, eaveY, z0, w, h);
          const w0ER = project(wallX, eaveY, z0, w, h);
          const w0Ap = project(0, ridgeY, z0, w, h);
          const w1L = project(-wallX, floorY, roomEndZ, w, h);
          const w1R = project(wallX, floorY, roomEndZ, w, h);
          const w1EL = project(-wallX, eaveY, roomEndZ, w, h);
          const w1ER = project(wallX, eaveY, roomEndZ, w, h);
          const w1Ap = project(0, ridgeY, roomEndZ, w, h);

          // Warm Limestone Side Walls & Coffered Ceiling
          fillQuad(w0L, w0EL, w1EL, w1L, "#d8cbb8");
          fillQuad(w0R, w0ER, w1ER, w1R, "#cbbca6");
          fillQuad(w0EL, w0Ap, w1Ap, w1EL, "#c5b59d");
          fillQuad(w0ER, w0Ap, w1Ap, w1ER, "#b7a68d");
          fillQuad(w1L, w1EL, w1Ap, w1R, "#5c4838");
          fillQuad(w1Ap, w1ER, w1R, w1L, "#5c4838");

          // Warm Architectural Parquet Hardwood Floor + Crimson/Gold Runner
          drawFloorQuad(-wallX, wallX, floorY, roomStartZ, roomEndZ, w, h, "#704526");
          drawFloorQuad(-420, 420, floorY, roomStartZ, roomEndZ, w, h, "#835230");
          drawFloorQuad(-70, 70, floorY, roomStartZ, roomEndZ, w, h, "#b91c2e");
          drawFloorQuad(-74, -67, floorY, roomStartZ, roomEndZ, w, h, "#f5c542");
          drawFloorQuad(67, 74, floorY, roomStartZ, roomEndZ, w, h, "#f5c542");

          // Concealed 2.4m Rear Culinary Runway Marker
          drawFloorQuad(-wallX, wallX, floorY, 340, 460, w, h, "rgba(217, 119, 6, 0.25)");
        } else if (preset.id === "pavilion") {
          // Bright Gallery Museum Hall + Warm Maple Decking
          const bg = ctx.createLinearGradient(0, 0, 0, h);
          bg.addColorStop(0, "#cfdbe6");
          bg.addColorStop(0.5, "#eef3f7");
          bg.addColorStop(1, "#c8d2dc");
          ctx.fillStyle = bg;
          ctx.fillRect(0, 0, w, h);

          const w0L = project(-wallX, floorY, z0, w, h);
          const w0R = project(wallX, floorY, z0, w, h);
          const w0EL = project(-wallX, eaveY, z0, w, h);
          const w0ER = project(wallX, eaveY, z0, w, h);
          const w0Ap = project(0, ridgeY, z0, w, h);
          const w1L = project(-wallX, floorY, roomEndZ, w, h);
          const w1R = project(wallX, floorY, roomEndZ, w, h);
          const w1EL = project(-wallX, eaveY, roomEndZ, w, h);
          const w1ER = project(wallX, eaveY, roomEndZ, w, h);
          const w1Ap = project(0, ridgeY, roomEndZ, w, h);

          fillQuad(w0L, w0EL, w1EL, w1L, "#dfe6ed");
          fillQuad(w0R, w0ER, w1ER, w1R, "#d3dce5");
          fillQuad(w0EL, w0Ap, w1Ap, w1EL, "#eaf0f5");
          fillQuad(w0ER, w0Ap, w1Ap, w1ER, "#e1e8ef");
          fillQuad(w1L, w1EL, w1Ap, w1R, "#b9c5d1");
          fillQuad(w1Ap, w1ER, w1R, w1L, "#b9c5d1");

          // Natural Maple Gallery Floor + Turquoise & Lime Wayfinding Ring
          drawFloorQuad(-wallX, wallX, floorY, roomStartZ, roomEndZ, w, h, "#d9cfc1");
          drawFloorQuad(-360, 360, floorY, 1200, 2750, w, h, "#cbb89d");
        } else {
          // SUMMIT: Warm Architectural Auditorium + Acoustic Timber Slatted Walls
          const bg = ctx.createLinearGradient(0, 0, 0, h);
          bg.addColorStop(0, "#1f2630");
          bg.addColorStop(0.55, "#2d3746");
          bg.addColorStop(1, "#181d24");
          ctx.fillStyle = bg;
          ctx.fillRect(0, 0, w, h);

          const w0L = project(-wallX, floorY, z0, w, h);
          const w0R = project(wallX, floorY, z0, w, h);
          const w0EL = project(-wallX, eaveY, z0, w, h);
          const w0ER = project(wallX, eaveY, z0, w, h);
          const w0Ap = project(0, ridgeY, z0, w, h);
          const w1L = project(-wallX, floorY, roomEndZ, w, h);
          const w1R = project(wallX, floorY, roomEndZ, w, h);
          const w1EL = project(-wallX, eaveY, roomEndZ, w, h);
          const w1ER = project(wallX, eaveY, roomEndZ, w, h);
          const w1Ap = project(0, ridgeY, roomEndZ, w, h);

          fillQuad(w0L, w0EL, w1EL, w1L, "#7d5333");
          fillQuad(w0R, w0ER, w1ER, w1R, "#6e472b");
          fillQuad(w0EL, w0Ap, w1Ap, w1EL, "#2b323d");
          fillQuad(w0ER, w0Ap, w1Ap, w1ER, "#242a34");
          fillQuad(w1L, w1EL, w1Ap, w1R, "#1b222c");
          fillQuad(w1Ap, w1ER, w1R, w1L, "#1b222c");

          // Slate Auditorium Floor + Teal/Cobalt Acoustic Carpet Wings + Crimson Runner
          drawFloorQuad(-wallX, wallX, floorY, roomStartZ, roomEndZ, w, h, "#2d3542");
          drawFloorQuad(-500, -110, floorY, roomStartZ, roomEndZ, w, h, "#1e3a5f");
          drawFloorQuad(110, 500, floorY, roomStartZ, roomEndZ, w, h, "#1e3a5f");
          drawFloorQuad(-95, 95, floorY, roomStartZ, roomEndZ, w, h, "#c4192e");
          drawFloorQuad(-99, -92, floorY, roomStartZ, roomEndZ, w, h, "#ffd43b");
          drawFloorQuad(92, 99, floorY, roomStartZ, roomEndZ, w, h, "#ffd43b");

          // Dual Cyan-Glass Simultaneous Translation Booths
          [-555, 445].forEach((bx, idx) => {
            const bFL = project(bx, floorY, 1650, w, h);
            const bFR = project(bx + 110, floorY, 1650, w, h);
            const bTL = project(bx, 10, 1650, w, h);
            const bTR = project(bx + 110, 10, 1650, w, h);
            fillQuad(bFL, bTL, bTR, bFR, "rgba(56, 189, 248, 0.35)");
            if (bTL && bTR && bFL) {
              ctx.strokeStyle = "#38bdf8";
              ctx.lineWidth = Math.max(1, 2 * bTL.scale);
              ctx.strokeRect(bTL.sx, bTL.sy, bTR.sx - bTL.sx, bFL.sy - bTL.sy);
              ctx.fillStyle = "#e0f2fe";
              ctx.font = `700 ${Math.max(7, Math.round(11 * bTL.scale))}px Georgia, "Times New Roman", serif`;
              ctx.textAlign = "center";
              ctx.fillText(
                idx === 0 ? "BOOTH A · 4CH" : "BOOTH B · 4CH",
                (bTL.sx + bTR.sx) * 0.5,
                (bTL.sy + bFL.sy) * 0.55
              );
            }
          });
        }

        // ============================================================
        // 2. STAGE, IMAG PHOTO SCREENS & ARCHITECTURAL TRUSSES
        // ============================================================
        if (layers.stage) {
          if (preset.id === "pavilion") {
            // Centered 360° Hexagonal Maple Timber Turntable Stage
            const deckZ = 2150;
            const ringOuter = 210;
            const hexPts: Pt[] = [];
            for (let i = 0; i < 6; i++) {
              const ang = (i * Math.PI) / 3 + t * 0.15;
              const p = project(
                Math.cos(ang) * ringOuter,
                floorY - 38,
                deckZ + Math.sin(ang) * ringOuter,
                w,
                h
              );
              if (p) hexPts.push(p);
            }
            if (hexPts.length === 6) {
              ctx.fillStyle = "#d9a261";
              ctx.beginPath();
              ctx.moveTo(hexPts[0].sx, hexPts[0].sy);
              hexPts.slice(1).forEach((pt) => ctx.lineTo(pt.sx, pt.sy));
              ctx.closePath();
              ctx.fill();
              ctx.strokeStyle = "#0ea5e9";
              ctx.lineWidth = 3;
              ctx.stroke();
            }

            // Overhead Circular Silver Truss Ring + Exhibition Photo Totems
            const trussPts: Pt[] = [];
            for (let i = 0; i <= 24; i++) {
              const ang = (i / 24) * Math.PI * 2;
              const tp = project(
                Math.cos(ang) * 260,
                -150,
                deckZ + Math.sin(ang) * 260,
                w,
                h
              );
              if (tp) trussPts.push(tp);
            }
            if (trussPts.length > 4) {
              ctx.strokeStyle = "#64748b";
              ctx.lineWidth = 6;
              ctx.beginPath();
              ctx.moveTo(trussPts[0].sx, trussPts[0].sy);
              trussPts.slice(1).forEach((pt) => ctx.lineTo(pt.sx, pt.sy));
              ctx.stroke();
            }

            // Back Photo Totem Wings inside 360 Pavilion
            [
              { x: -380, img: photos.delegate, label: "DELEGATE LOUNGE" },
              { x: 380, img: photos.exhibition, label: "EXPO PAVILION" },
            ].forEach(({ x, img, label }) => {
              const tp = project(x, floorY, 2750, w, h);
              if (!tp) return;
              const tw = 160 * tp.scale;
              const th = 220 * tp.scale;
              ctx.fillStyle = "#0f172a";
              ctx.fillRect(tp.sx - tw * 0.5, tp.sy - th, tw, th);
              drawPhotoRect(img, tp.sx - tw * 0.45, tp.sy - th * 0.92, tw * 0.9, th * 0.65, "#1e293b");
              ctx.fillStyle = "#14b8a6";
              ctx.fillRect(tp.sx - tw * 0.5, tp.sy - th, tw, Math.max(2, 6 * tp.scale));
              if (tw > 36) {
                ctx.fillStyle = "#ffffff";
                ctx.font = `700 ${Math.max(7, Math.round(11 * tp.scale))}px Georgia, "Times New Roman", serif`;
                ctx.textAlign = "center";
                ctx.fillText(label, tp.sx, tp.sy - th * 0.14);
              }
            });
          } else {
            // Front-Facing Multi-Tiered Stage Backdrop + Dual Live LED Screens (Summit, Gala, Festival)
            const stageZ = 2920;
            const stageFrontZ = 2660;
            const stY = floorY - 48;
            const stBL = project(-460, floorY, stageZ, w, h);
            const stBR = project(460, floorY, stageZ, w, h);
            const stTL = project(-460, -210, stageZ, w, h);
            const stTR = project(460, -210, stageZ, w, h);
            const dkFL = project(-460, stY, stageFrontZ, w, h);
            const dkFR = project(460, stY, stageFrontZ, w, h);
            const dkBL = project(-460, stY, stageZ, w, h);
            const dkBR = project(460, stY, stageZ, w, h);
            const skFL = project(-460, floorY, stageFrontZ, w, h);
            const skFR = project(460, floorY, stageFrontZ, w, h);

            if (stBL && stBR && stTL && stTR && dkFL && dkFR && dkBL && dkBR && skFL && skFR) {
              const s = stBL.scale;
              const backdropBg =
                preset.id === "gala"
                  ? "#2c1810"
                  : preset.id === "festival"
                  ? "#0f172a"
                  : "#162032";
              fillQuad(stBL, stTL, stTR, stBR, backdropBg);

              const wallW = stTR.sx - stTL.sx;
              const wallH = dkBL.sy - stTL.sy;
              const pad = Math.max(4, 10 * s);
              const sideW = wallW * 0.24;
              const centerW = wallW - sideW * 2 - pad * 3;
              const centerX = stTL.sx + sideW + pad * 1.5;
              const screenY = stTL.sy + pad;
              const screenH = wallH - pad * 2;

              // Left & Right Live Photo IMAG Screens
              const leftImg =
                preset.id === "gala"
                  ? photos.gala
                  : preset.id === "festival"
                  ? photos.live
                  : photos.exhibition;
              const rightImg =
                preset.id === "gala"
                  ? photos.crew
                  : preset.id === "festival"
                  ? photos.keynote
                  : photos.delegate;
              const centerImg =
                preset.id === "gala"
                  ? photos.gala
                  : preset.id === "festival"
                  ? photos.live
                  : photos.hero;

              drawPhotoRect(leftImg, stTL.sx + pad * 0.5, screenY, sideW, screenH, "#1e293b");
              drawPhotoRect(
                rightImg,
                stTR.sx - pad * 0.5 - sideW,
                screenY,
                sideW,
                screenH,
                "#1e293b"
              );

              ctx.strokeStyle = preset.accentColor;
              ctx.lineWidth = Math.max(1.2, 2.5 * s);
              ctx.strokeRect(stTL.sx + pad * 0.5, screenY, sideW, screenH);
              ctx.strokeRect(stTR.sx - pad * 0.5 - sideW, screenY, sideW, screenH);

              // Center Stage Screen with Real Photo + Rich Color Overlay
              drawPhotoRect(centerImg, centerX, screenY, centerW, screenH, "#0f172a");
              ctx.fillStyle =
                preset.id === "gala"
                  ? "rgba(44, 24, 16, 0.52)"
                  : preset.id === "festival"
                  ? "rgba(15, 23, 42, 0.48)"
                  : "rgba(15, 23, 42, 0.52)";
              ctx.fillRect(centerX, screenY, centerW, screenH);
              ctx.strokeStyle = "#AFCA07";
              ctx.strokeRect(centerX, screenY, centerW, screenH);

              if (centerW > 40) {
                ctx.fillStyle = "#ffffff";
                ctx.font = `700 ${Math.max(8, Math.round(22 * s))}px Georgia, "Times New Roman", serif`;
                ctx.textAlign = "center";
                ctx.fillText(
                  preset.name.toUpperCase(),
                  centerX + centerW * 0.5,
                  screenY + screenH * 0.52
                );
                ctx.fillStyle = "#D7EC4F";
                ctx.font = `700 ${Math.max(6, Math.round(10 * s))}px Georgia, "Times New Roman", serif`;
                ctx.fillText(
                  `${preset.code} · ${preset.capacity.toUpperCase()}`,
                  centerX + centerW * 0.5,
                  screenY + screenH * 0.72
                );
              }

              // Warm Timber / Steel Stage Floor Deck + Front Fascia
              const deckColor =
                preset.id === "gala"
                  ? "#8f5b34"
                  : preset.id === "festival"
                  ? "#1e293b"
                  : "#a87042";
              fillQuad(dkBL, dkBR, dkFR, dkFL, deckColor);
              fillQuad(skFL, dkFL, dkFR, skFR, "#151912");

              ctx.strokeStyle = preset.accentColor;
              ctx.lineWidth = Math.max(1.5, 3.5 * s);
              ctx.beginPath();
              ctx.moveTo(dkFL.sx, dkFL.sy);
              ctx.lineTo(dkFR.sx, dkFR.sy);
              ctx.stroke();

              // Center Entrance Steps
              drawFloorQuad(-110, 110, floorY, stageFrontZ - 65, stageFrontZ, w, h, "#c4192e");
              drawFloorQuad(-114, 114, floorY, stageFrontZ - 68, stageFrontZ - 62, w, h, "#ffd43b");
            }
          }
        }

        // ============================================================
        // 3. REALISTIC SEATING, TABLES, DELAY TOWERS & LIGHTING CONES
        // ============================================================
        if (layers.seating) {
          if (preset.id === "gala") {
            // 12 Ivory Banquet Tables with Gold Chairs & Candle Centerpieces (back-to-front)
            for (let z = 2320; z >= 960; z -= 380) {
              if (z <= camRef.current.camZ + 40) continue;
              [-360, -185, 185, 360].forEach((tx) => {
                const tp = project(tx, floorY, z, w, h);
                if (!tp) return;
                const r = 46 * tp.scale;
                // Gold chairs around table
                for (let c = 0; c < 6; c++) {
                  const ang = (c / 6) * Math.PI * 2;
                  const chx = tp.sx + Math.cos(ang) * (r * 1.15);
                  const chy = tp.sy + Math.sin(ang) * (r * 0.42);
                  ctx.fillStyle = "#d4af37";
                  ctx.beginPath();
                  ctx.arc(chx, chy, Math.max(2, 6 * tp.scale), 0, Math.PI * 2);
                  ctx.fill();
                }
                // Ivory silk linen tablecloth
                ctx.fillStyle = "#fbf8f1";
                ctx.beginPath();
                ctx.ellipse(tp.sx, tp.sy, r, r * 0.36, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.strokeStyle = "#e2d5bd";
                ctx.lineWidth = Math.max(1, 1.5 * tp.scale);
                ctx.stroke();

                // Warm candle / floral centerpiece
                ctx.fillStyle = "#f59e0b";
                ctx.beginPath();
                ctx.arc(tp.sx, tp.sy - 4 * tp.scale, Math.max(2, 7 * tp.scale), 0, Math.PI * 2);
                ctx.fill();
              });
            }
          } else if (preset.id === "festival") {
            // MOJO Security Pit Barricade + Steel Delay Towers DL-01 / DL-02
            const barL = project(-410, floorY, 2480, w, h);
            const barR = project(410, floorY, 2480, w, h);
            if (barL && barR) {
              ctx.strokeStyle = "#f59e0b";
              ctx.lineWidth = Math.max(2, 5 * barL.scale);
              ctx.beginPath();
              ctx.moveTo(barL.sx, barL.sy);
              ctx.lineTo(barR.sx, barR.sy);
              ctx.stroke();
            }

            [-320, 320].forEach((dx, i) => {
              const db = project(dx, floorY, 1550, w, h);
              const dt = project(dx, -90, 1550, w, h);
              if (!db || !dt) return;
              ctx.strokeStyle = "#94a3b8";
              ctx.lineWidth = Math.max(2, 10 * db.scale);
              ctx.beginPath();
              ctx.moveTo(db.sx, db.sy);
              ctx.lineTo(dt.sx, dt.sy);
              ctx.stroke();
              ctx.fillStyle = "#0ea5e9";
              ctx.fillRect(
                dt.sx - 18 * dt.scale,
                dt.sy,
                36 * dt.scale,
                26 * dt.scale
              );
              if (db.scale > 0.25) {
                ctx.fillStyle = "#ffffff";
                ctx.font = `700 ${Math.max(7, Math.round(10 * dt.scale))}px Georgia, "Times New Roman", serif`;
                ctx.textAlign = "center";
                ctx.fillText(`DL-0${i + 1}`, dt.sx, dt.sy - 8 * dt.scale);
              }
            });
          } else if (preset.id === "pavilion") {
            // Surround Tiered Bleacher Banks left & right of 360° deck
            for (let z = 2500; z >= 1500; z -= 250) {
              if (z <= camRef.current.camZ + 40) continue;
              [-420, -340, 340, 420].forEach((sx) => {
                const sp = project(sx, floorY, z, w, h);
                if (!sp) return;
                const sw = 44 * sp.scale;
                const sh = 38 * sp.scale;
                ctx.fillStyle = "#1e293b";
                ctx.fillRect(sp.sx - sw * 0.5, sp.sy - sh, sw, sh);
                ctx.fillStyle = "#14b8a6";
                ctx.fillRect(sp.sx - sw * 0.5, sp.sy - sh, sw, Math.max(2, 6 * sp.scale));
              });
            }
          } else {
            // SUMMIT: Cobalt-Blue Tiered Auditorium Rows + Centered FOH Mixing Console
            for (let z = 2420; z >= 1060; z -= 240) {
              if (z <= camRef.current.camZ + 40) continue;
              [-440, -370, -300, -230, -160, 160, 230, 300, 370, 440].forEach((cx) => {
                const cp = project(cx, floorY, z, w, h);
                if (!cp) return;
                const cw = 36 * cp.scale;
                const ch = 48 * cp.scale;
                ctx.fillStyle = "#2563eb";
                ctx.fillRect(cp.sx - cw * 0.5, cp.sy - ch, cw, ch);
                ctx.fillStyle = "#93c5fd";
                ctx.fillRect(cp.sx - cw * 0.45, cp.sy - ch, cw * 0.9, Math.max(1.5, 5 * cp.scale));
              });
            }

            // FOH Mixing Desk at rear center
            const fohP = project(0, floorY, 920, w, h);
            if (fohP) {
              const fw = 150 * fohP.scale;
              const fh = 42 * fohP.scale;
              ctx.fillStyle = "#0f172a";
              ctx.fillRect(fohP.sx - fw * 0.5, fohP.sy - fh, fw, fh);
              ctx.fillStyle = "#AFCA07";
              ctx.fillRect(fohP.sx - fw * 0.44, fohP.sy - fh * 0.85, fw * 0.25, Math.max(2, 5 * fohP.scale));
              ctx.fillStyle = "#38bdf8";
              ctx.fillRect(fohP.sx - fw * 0.1, fohP.sy - fh * 0.85, fw * 0.25, Math.max(2, 5 * fohP.scale));
              ctx.fillStyle = "#f59e0b";
              ctx.fillRect(fohP.sx + fw * 0.22, fohP.sy - fh * 0.85, fw * 0.2, Math.max(2, 5 * fohP.scale));
            }
          }
        }

        // ============================================================
        // 4. VOLUMETRIC GSAP STAGE & UPLIGHT LIGHTING BEAMS
        // ============================================================
        if (layers.lights) {
          const beamColor =
            preset.id === "gala"
              ? "rgba(251, 191, 36, 0.22)"
              : preset.id === "festival"
              ? "rgba(56, 189, 248, 0.24)"
              : preset.id === "pavilion"
              ? "rgba(20, 184, 166, 0.24)"
              : "rgba(175, 202, 7, 0.2)";

          [-260, 0, 260].forEach((lx, i) => {
            const topP = project(lx, -220, 2550, w, h);
            const sway = Math.sin(t + i * 1.1) * 140;
            const botL = project(lx + sway - 140, floorY, 2750, w, h);
            const botR = project(lx + sway + 140, floorY, 2750, w, h);
            if (!topP || !botL || !botR) return;
            const grad = ctx.createLinearGradient(topP.sx, topP.sy, topP.sx, botL.sy);
            grad.addColorStop(0, beamColor);
            grad.addColorStop(1, "rgba(0,0,0,0)");
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.moveTo(topP.sx - 6, topP.sy);
            ctx.lineTo(topP.sx + 6, topP.sy);
            ctx.lineTo(botR.sx, botR.sy);
            ctx.lineTo(botL.sx, botL.sy);
            ctx.closePath();
            ctx.fill();
          });
        }

        // ============================================================
        // 5. PROJECTED INTERACTIVE 3D ZONE HOTSPOT MARKERS
        // ============================================================
        const pulse = 0.5 + 0.5 * Math.sin(t * 4);
        preset.hotspots.forEach((spot) => {
          const sp = project(spot.wx, spot.wy, spot.wz, w, h);
          if (!sp) return;
          const isSel = spot.id === activeHotspot.id;
          if (isSel) {
            ctx.strokeStyle = "#AFCA07";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(sp.sx, sp.sy, 11 + pulse * 9, 0, Math.PI * 2);
            ctx.stroke();
          }
          ctx.fillStyle = isSel ? "#AFCA07" : "rgba(21, 25, 18, 0.85)";
          ctx.beginPath();
          ctx.arc(sp.sx, sp.sy, isSel ? 7 : 5, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = 1.6;
          ctx.stroke();
        });
      };

      gsap.ticker.add(renderFrame);

      // Gentle automatic camera tour (pauses on user interaction)
      if (autoTour) {
        tourTweenRef.current = gsap.to(camRef.current, {
          camZ: 980,
          yaw: 0.08,
          duration: 8,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
        });
      }

      return () => {
        phaseTween.kill();
        tourTweenRef.current?.kill();
        gsap.ticker.remove(renderFrame);
        window.removeEventListener("resize", resize);
      };
    },
    { scope: sectionRef, dependencies: [activeId, autoTour, layers, activeHotspot.id] }
  );

  // Smooth GSAP fly-to when preset, hotspot, or Aerial/Eye view changes
  const flyCameraTo = (target: { camZ?: number; yaw?: number; pitch?: number; camHeight?: number }) => {
    tourTweenRef.current?.pause();
    setAutoTour(false);
    gsap.to(camRef.current, {
      ...target,
      duration: 0.85,
      ease: "power3.out",
    });
  };

  const handleSelectPreset = (id: string) => {
    setActiveId(id);
    setSelectedHotspotId("overview");
    setCameraMode("eye");
    gsap.to(camRef.current, {
      camZ: 0,
      yaw: 0,
      pitch: 0.04,
      camHeight: 0,
      duration: 0.75,
      ease: "power2.out",
    });
  };

  const handleSelectHotspot = (spot: ZoneHotspot) => {
    setSelectedHotspotId(spot.id);
    flyCameraTo({
      camZ: spot.camFocus.camZ,
      yaw: spot.camFocus.yaw,
      pitch: spot.camFocus.pitch,
      camHeight: cameraMode === "aerial" ? -260 : 0,
    });
  };

  const handleToggleCameraMode = (mode: "eye" | "aerial") => {
    setCameraMode(mode);
    flyCameraTo(
      mode === "aerial"
        ? { camZ: 180, yaw: 0, pitch: 0.24, camHeight: -280 }
        : { camZ: 0, yaw: 0, pitch: 0.04, camHeight: 0 }
    );
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    tourTweenRef.current?.pause();
    setAutoTour(false);
    dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    camRef.current.yaw = Math.max(-0.42, Math.min(0.42, camRef.current.yaw + dx * 0.0025));
    camRef.current.pitch = Math.max(-0.18, Math.min(0.32, camRef.current.pitch + dy * 0.0018));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    dragRef.current.active = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <section
      id="venue-blueprint"
      ref={sectionRef}
      className="border-b border-[#151912]/8 bg-[#FFFFFF] py-20 sm:py-28 lg:py-32 font-serif font-bold"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* Section Title & Preset Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 sm:pb-14 border-b border-[#151912]/8">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#AFCA07]/45 bg-[#AFCA07]/15 px-3.5 py-1 font-serif text-xs font-bold text-[#3F4B00]">
              03 · Interactive 3D Venue Environments
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-5xl lg:text-[52px] font-bold tracking-[-0.03em] leading-[1.06] text-[#151912]">
              Every room plotted{" "}
              <span className="text-[#5D6E00]">
                in vivid 3D before load-in.
              </span>
            </h2>
          </div>

          {/* Preset Switcher Pills */}
          <div className="flex flex-wrap gap-1.5 rounded-2xl sm:rounded-full bg-[#F1F3EB] p-1.5 border border-[#151912]/8">
            {VENUE_PRESETS.map((item) => {
              const isSelected = item.id === preset.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectPreset(item.id)}
                  className={`cursor-pointer rounded-full px-4 py-2 font-serif text-xs sm:text-sm font-bold capitalize transition-all duration-200 ${
                    isSelected
                      ? "bg-[#AFCA07] text-[#151912] shadow-sm border border-[#151912]/20"
                      : "text-[#4A5244] hover:text-[#151912]"
                  }`}
                >
                  {item.id}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive 3D Canvas Viewport + Specification Dossier */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 rounded-3xl border border-[#151912]/10 bg-[#FAFBF7] p-4 sm:p-6 shadow-[0_20px_50px_rgba(21,25,18,0.05)]">
          {/* Left Interactive Color 3D GSAP Viewport */}
          <div className="lg:col-span-7 rounded-2xl bg-[#161B15] text-white p-4 sm:p-6 flex flex-col justify-between">
            {/* Toolbar: Layer Toggles + View Mode + Orbit Tour */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    { key: "stage", label: "Stage & LEDs" },
                    { key: "seating", label: "Seating & Crew" },
                    { key: "lights", label: "Lighting" },
                  ] as const
                ).map(({ key, label }) => {
                  const active = layers[key];
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() =>
                        setLayers((prev) => ({ ...prev, [key]: !prev[key] }))
                      }
                      className={`cursor-pointer rounded-full px-3 py-1 font-serif text-[11px] font-bold transition-all border ${
                        active
                          ? "bg-[#AFCA07]/20 border-[#AFCA07] text-[#D7EC4F]"
                          : "bg-white/5 border-white/15 text-white/45 hover:text-white/80"
                      }`}
                    >
                      {active ? "● " : "○ "}
                      {label}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setAutoTour((v) => !v)}
                  className={`cursor-pointer rounded-full px-3 py-1 font-serif text-[11px] font-bold transition-all border ${
                    autoTour
                      ? "bg-[#AFCA07] border-[#AFCA07] text-[#151912]"
                      : "bg-white/10 border-white/15 text-white/80 hover:text-white"
                  }`}
                >
                  {autoTour ? "❚❚ Tour" : "▶ Tour"}
                </button>
                <div className="inline-flex rounded-full bg-white/10 p-0.5 border border-white/15">
                  <button
                    type="button"
                    onClick={() => handleToggleCameraMode("eye")}
                    className={`cursor-pointer rounded-full px-2.5 py-1 font-serif text-[11px] font-bold transition-all ${
                      cameraMode === "eye"
                        ? "bg-[#AFCA07] text-[#151912]"
                        : "text-white/75 hover:text-white"
                    }`}
                  >
                    3D Room
                  </button>
                  <button
                    type="button"
                    onClick={() => handleToggleCameraMode("aerial")}
                    className={`cursor-pointer rounded-full px-2.5 py-1 font-serif text-[11px] font-bold transition-all ${
                      cameraMode === "aerial"
                        ? "bg-[#AFCA07] text-[#151912]"
                        : "text-white/75 hover:text-white"
                    }`}
                  >
                    Aerial
                  </button>
                </div>
              </div>
            </div>

            {/* Live GSAP 3D Canvas (Drag to Look Around) */}
            <div className="mt-4 relative aspect-[4/3] sm:aspect-[16/10] w-full rounded-xl border border-white/15 overflow-hidden bg-[#10140F]">
              <canvas
                ref={canvasRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className="h-full w-full block cursor-grab active:cursor-grabbing"
                style={{ touchAction: "none" }}
                aria-label={`Interactive 3D render of ${preset.name}`}
              />
              <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-[#151912]/80 backdrop-blur-sm border border-white/15 px-3 py-1 font-serif text-[10px] font-bold text-white/85 uppercase tracking-wider">
                {preset.dimensions} · Drag View to Orbit
              </span>
            </div>

            {/* Active Hotspot Live Telemetry Bar */}
            <div className="mt-4 rounded-xl bg-[#0F130E] border border-[#AFCA07]/35 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#AFCA07] animate-beacon" />
                <span className="font-serif text-xs sm:text-sm font-bold text-[#D7EC4F]">
                  {activeHotspot.label}
                </span>
              </div>
              <span className="font-serif text-xs text-white/85">
                {activeHotspot.spec}
              </span>
            </div>

            {/* Fly-To Camera Hotspot Pills */}
            <div className="mt-3 flex flex-wrap gap-1.5">
              {preset.hotspots.map((spot) => {
                const isSel = spot.id === activeHotspot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => handleSelectHotspot(spot)}
                    className={`cursor-pointer rounded-full px-3 py-1.5 font-serif text-[11px] font-bold transition-all ${
                      isSel
                        ? "bg-[#AFCA07] text-[#151912]"
                        : "bg-white/10 text-white/80 hover:bg-white/20"
                    }`}
                  >
                    {spot.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Technical Spec Card */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl bg-white p-6 sm:p-8 border border-[#151912]/8">
            <div key={preset.id} className="animate-split-flap">
              <span className="inline-block rounded-full bg-[#AFCA07]/20 px-3 py-1 font-serif text-xs font-bold text-[#3F4B00]">
                {preset.code} · Specification
              </span>
              <h3 className="mt-3 font-serif text-2xl sm:text-3xl font-bold text-[#151912]">
                {preset.name}
              </h3>
              <p className="mt-1.5 font-serif text-xs sm:text-sm text-[#707968]">
                {preset.subtitle}
              </p>

              <p className="mt-4 text-base leading-relaxed text-[#4A5244]">
                {preset.notes}
              </p>

              <dl className="mt-6 divide-y divide-[#151912]/8 border-y border-[#151912]/8 font-serif text-xs sm:text-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-3.5">
                  <dt className="text-[#707968]">Room Capacity</dt>
                  <dd className="font-bold text-[#151912]">{preset.capacity}</dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-3.5">
                  <dt className="text-[#707968]">Rigging &amp; Ballast</dt>
                  <dd className="font-bold text-[#151912]">
                    {preset.riggingLoad}
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-3.5">
                  <dt className="text-[#707968]">Turnaround Window</dt>
                  <dd className="font-bold text-[#4E5C00]">
                    {preset.turnaround}
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-3.5">
                  <dt className="text-[#707968]">FOH Signal Bus</dt>
                  <dd className="font-bold text-[#151912]">
                    {preset.fohChannels}
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-3.5">
                  <dt className="text-[#707968]">Acoustic Target</dt>
                  <dd className="font-bold text-[#151912]">
                    {preset.acousticTarget}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-7">
              <StageButton
                variant="chamfer"
                tone="dark"
                href="#commission-brief"
                className="w-full sm:w-auto"
              >
                Request Custom CAD Plot
              </StageButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
