'use client';

import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export interface EventWalkthroughHeroProps {
  brandName?: string;
  stageTitle?: string;
  autoWalk?: boolean;
  standalone?: boolean;
}

interface ProjectedPoint {
  sx: number;
  sy: number;
  scale: number;
}

const ZONES = [
  {
    at: 0,
    tag: 'Zone 01 · Red Carpet & Green Seating Mats',
    headline: 'Step Inside the Clear-Span Event Experience',
    subcopy:
      'Begin right inside the dark-gray German Hangar dome along the crimson carpet, flanked by lush green chair mats and banquet seating.',
  },
  {
    at: 0.36,
    tag: 'Zone 02 · Green Mat Seating & Event Banners',
    headline: 'Engineered Pavilions for Flagship Gatherings',
    subcopy:
      'Continuous green floor mats line both banquet seating wings beneath aluminum trusses and suspended showcase photography.',
  },
  {
    at: 0.74,
    tag: 'Zone 03 · Decorated Main Keynote Stage',
    headline: 'Arrive at the Centerpiece Destination Stage',
    subcopy:
      'Ascend the crimson-and-gold carpeted steps onto the multi-tiered keynote stage with dual live LED wings and floral planters.',
  },
] as const;

const BANNER_META = [
  {
    leftKicker: 'HALL A · EXPO',
    leftTitle: 'Grand Exhibition',
    leftImgKey: 'grandExhibition' as const,
    rightKicker: 'VIP LOUNGE',
    rightTitle: 'Delegate Summit',
    rightImgKey: 'delegateSummit' as const,
  },
  {
    leftKicker: 'MAIN ARENA',
    leftTitle: 'Keynote Sessions',
    leftImgKey: 'keynoteSessions' as const,
    rightKicker: 'SHOWCASE',
    rightTitle: 'Live Production',
    rightImgKey: 'liveProduction' as const,
  },
] as const;

export function HeroStage(props: EventWalkthroughHeroProps) {
  return <EventWalkthroughHero {...props} />;
}

export default function EventWalkthroughHero({
  brandName = 'ExcelSwith',
  stageTitle = 'EXCEL SWITCH ARENA',
  autoWalk = false,
  standalone = false,
}: EventWalkthroughHeroProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const trackBarRef = useRef<HTMLDivElement | null>(null);

  const [zoneIndex, setZoneIndex] = useState(0);
  const [progressPct, setProgressPct] = useState(0);

  const camRef = useRef({
    progress: 0,
    lookX: 0,
    lookY: 0,
  });
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const isScrubbingRef = useRef(false);

  useGSAP(
    () => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Load local venue & banner photography from public folder
      const images: Record<
        | 'hero'
        | 'gala'
        | 'crew'
        | 'grandExhibition'
        | 'delegateSummit'
        | 'keynoteSessions'
        | 'liveProduction',
        HTMLImageElement
      > = {
        hero: new window.Image(),
        gala: new window.Image(),
        crew: new window.Image(),
        grandExhibition: new window.Image(),
        delegateSummit: new window.Image(),
        keynoteSessions: new window.Image(),
        liveProduction: new window.Image(),
      };
      images.hero.src = '/images/hero-stage.jpg';
      images.gala.src = '/images/production-gala.jpg';
      images.crew.src = '/images/backstage-crew.jpg';
      images.grandExhibition.src = '/grand_exibhition.webp';
      images.delegateSummit.src = '/delegate_meeting.webp';
      images.keynoteSessions.src = '/keynote_sessions.webp';
      images.liveProduction.src = '/live_production.webp';

      let lastHudSync = 0;

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const rect = canvas.getBoundingClientRect();
        canvas.width = Math.max(1, Math.floor(rect.width * dpr));
        canvas.height = Math.max(1, Math.floor(rect.height * dpr));
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };

      resize();
      window.addEventListener('resize', resize);

      // Perspective projection calibrated so mobile & desktop frame both mats cleanly
      const project = (
        x: number,
        y: number,
        z: number,
        camZ: number,
        w: number,
        vx: number,
        vy: number
      ): ProjectedPoint | null => {
        const relZ = z - camZ;
        if (relZ <= 14) return null;
        const focal = w < 640 ? Math.max(w * 0.66, 230) : Math.min(w * 0.78, 760);
        const scale = focal / relZ;
        return {
          sx: vx + x * scale,
          sy: vy + y * scale,
          scale,
        };
      };

      const fillQuad = (
        p1: ProjectedPoint | null,
        p2: ProjectedPoint | null,
        p3: ProjectedPoint | null,
        p4: ProjectedPoint | null,
        fillStyle: string | CanvasGradient
      ) => {
        if (!p1 || !p2 || !p3 || !p4) return;
        ctx.fillStyle = fillStyle;
        ctx.beginPath();
        ctx.moveTo(p1.sx, p1.sy);
        ctx.lineTo(p2.sx, p2.sy);
        ctx.lineTo(p3.sx, p3.sy);
        ctx.lineTo(p4.sx, p4.sy);
        ctx.closePath();
        ctx.fill();
      };

      const drawFloorBand = (
        x1: number,
        x2: number,
        yLevel: number,
        zNear: number,
        zFar: number,
        camZ: number,
        w: number,
        vx: number,
        vy: number,
        fillStyle: string | CanvasGradient
      ) => {
        const zn = Math.max(camZ + 20, zNear);
        if (zFar <= zn) return;
        fillQuad(
          project(x1, yLevel, zn, camZ, w, vx, vy),
          project(x2, yLevel, zn, camZ, w, vx, vy),
          project(x2, yLevel, zFar, camZ, w, vx, vy),
          project(x1, yLevel, zFar, camZ, w, vx, vy),
          fillStyle
        );
      };

      const drawChair = (
        cx: number,
        floorY: number,
        z: number,
        camZ: number,
        w: number,
        vx: number,
        vy: number,
        isLeftWing: boolean
      ) => {
        const cp = project(cx, floorY, z, camZ, w, vx, vy);
        if (!cp) return;
        const s = cp.scale;
        const cw = 40 * s;
        const ch = 64 * s;
        if (cw < 1.5) return;

        const left = cp.sx - cw * 0.5;
        const top = cp.sy - ch;
        const seatH = ch * 0.22;
        const seatTop = cp.sy - ch * 0.42;
        const backH = ch * 0.58;
        const legH = ch * 0.22;

        // Soft ambient shadow directly on the green carpet mat
        ctx.fillStyle = 'rgba(21, 25, 18, 0.22)';
        ctx.beginPath();
        ctx.ellipse(cp.sx, cp.sy, cw * 0.56, Math.max(1.5, 4.5 * s), 0, 0, Math.PI * 2);
        ctx.fill();

        // Slim metal legs resting on the green mat
        ctx.fillStyle = '#8b9286';
        const legW = Math.max(1, 3 * s);
        ctx.fillRect(left + cw * 0.14, cp.sy - legH, legW, legH);
        ctx.fillRect(left + cw * 0.86 - legW, cp.sy - legH, legW, legH);

        // Molded seat cushion
        const seatGrad = ctx.createLinearGradient(left, seatTop, left, seatTop + seatH);
        seatGrad.addColorStop(0, '#fcfdf9');
        seatGrad.addColorStop(1, '#d9dfd0');
        ctx.fillStyle = seatGrad;
        ctx.fillRect(left - cw * 0.04, seatTop, cw * 1.08, seatH);

        // Perspective backrest with rounded crown
        const backGrad = ctx.createLinearGradient(left, top, left + cw, top);
        if (isLeftWing) {
          backGrad.addColorStop(0, '#e3e8dc');
          backGrad.addColorStop(0.65, '#ffffff');
          backGrad.addColorStop(1, '#eef2e8');
        } else {
          backGrad.addColorStop(0, '#eef2e8');
          backGrad.addColorStop(0.35, '#ffffff');
          backGrad.addColorStop(1, '#e3e8dc');
        }
        ctx.fillStyle = backGrad;
        const radius = Math.min(8 * s, cw * 0.25);
        ctx.beginPath();
        ctx.moveTo(left, seatTop);
        ctx.lineTo(left, top + radius);
        ctx.quadraticCurveTo(left, top, left + radius, top);
        ctx.lineTo(left + cw - radius, top);
        ctx.quadraticCurveTo(left + cw, top, left + cw, top + radius);
        ctx.lineTo(left + cw, seatTop);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = 'rgba(21, 25, 18, 0.14)';
        ctx.lineWidth = Math.max(0.5, 1 * s);
        ctx.stroke();

        // Lime-green banquet sash across backrest + center knot highlight
        const sashY = top + backH * 0.36;
        const sashH = Math.max(1.5, backH * 0.24);
        const sashGrad = ctx.createLinearGradient(left, sashY, left + cw, sashY);
        sashGrad.addColorStop(0, '#8ba800');
        sashGrad.addColorStop(0.5, '#AFCB07');
        sashGrad.addColorStop(1, '#c6e512');
        ctx.fillStyle = sashGrad;
        ctx.fillRect(left, sashY, cw, sashH);

        if (cw > 10) {
          ctx.fillStyle = '#d7ec4f';
          ctx.fillRect(cp.sx - cw * 0.12, sashY - sashH * 0.15, cw * 0.24, sashH * 1.3);
        }
      };

      const renderScene = () => {
        const w = canvas.clientWidth;
        const h = canvas.clientHeight;
        if (!w || !h) return;

        const isMobile = w < 640;
        const p = camRef.current.progress;

        // Start ALREADY INSIDE the dark-gray dome entrance (hangarStartZ = -180)
        // so chairs, green mats, red carpet, and roof trusses surround frame 0
        const hangarStartZ = -180;
        const stageZ = 4200;
        const camZ = p * 3480;

        const stride = camZ * 0.024;
        const bobY = p > 0.002 ? Math.abs(Math.sin(stride)) * 5.5 : 0;
        const swayX = p > 0.002 ? Math.cos(stride * 0.5) * 3.2 : 0;

        const vx = w * 0.5 - camRef.current.lookX * (isMobile ? 16 : 44) + swayX;
        const vy = h * (isMobile ? 0.56 : 0.52) - camRef.current.lookY * 22 + bobY;

        // 1. Soft sunlit atmosphere backdrop visible behind stage skyline
        const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
        bgGrad.addColorStop(0, '#eef2e7');
        bgGrad.addColorStop(0.52, '#f9faf6');
        bgGrad.addColorStop(1, '#dfe5d6');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, w, h);

        const floorY = 232;
        const wallX = 560;
        const eaveY = -175;
        const ridgeY = -368;

        // 2. Continuous Dark Charcoal-Gray German Hangar Dome Canopy & Side Walls
        const z0 = Math.max(camZ + 20, hangarStartZ);
        if (stageZ > z0) {
          const p0L = project(-wallX, floorY, z0, camZ, w, vx, vy);
          const p0R = project(wallX, floorY, z0, camZ, w, vx, vy);
          const p0EL = project(-wallX, eaveY, z0, camZ, w, vx, vy);
          const p0ER = project(wallX, eaveY, z0, camZ, w, vx, vy);
          const p0Apex = project(0, ridgeY, z0, camZ, w, vx, vy);

          const p1L = project(-wallX, floorY, stageZ, camZ, w, vx, vy);
          const p1R = project(wallX, floorY, stageZ, camZ, w, vx, vy);
          const p1EL = project(-wallX, eaveY, stageZ, camZ, w, vx, vy);
          const p1ER = project(wallX, eaveY, stageZ, camZ, w, vx, vy);
          const p1Apex = project(0, ridgeY, stageZ, camZ, w, vx, vy);

          if (p0L && p0R && p0EL && p0ER && p0Apex && p1L && p1R && p1EL && p1ER && p1Apex) {
            // Left Dark-Gray Tensioned PVC Wall
            const wallLGrad = ctx.createLinearGradient(p0EL.sx, p0EL.sy, p0L.sx, p0L.sy);
            wallLGrad.addColorStop(0, '#272b30');
            wallLGrad.addColorStop(0.55, '#353b42');
            wallLGrad.addColorStop(1, '#1e2226');
            fillQuad(p0L, p0EL, p1EL, p1L, wallLGrad);

            // Right Dark-Gray Tensioned PVC Wall
            const wallRGrad = ctx.createLinearGradient(p0ER.sx, p0ER.sy, p0R.sx, p0R.sy);
            wallRGrad.addColorStop(0, '#23272c');
            wallRGrad.addColorStop(0.55, '#30363d');
            wallRGrad.addColorStop(1, '#1a1e22');
            fillQuad(p0R, p0ER, p1ER, p1R, wallRGrad);

            // Left Dark-Gray Pitched Roof Dome Slope
            const roofLGrad = ctx.createLinearGradient(p0EL.sx, p0EL.sy, p0Apex.sx, p0Apex.sy);
            roofLGrad.addColorStop(0, '#292e34');
            roofLGrad.addColorStop(0.5, '#3b424b');
            roofLGrad.addColorStop(1, '#4d5662');
            fillQuad(p0EL, p0Apex, p1Apex, p1EL, roofLGrad);

            // Right Dark-Gray Pitched Roof Dome Slope
            const roofRGrad = ctx.createLinearGradient(p0ER.sx, p0ER.sy, p0Apex.sx, p0Apex.sy);
            roofRGrad.addColorStop(0, '#252a30');
            roofRGrad.addColorStop(0.5, '#373d46');
            roofRGrad.addColorStop(1, '#49515d');
            fillQuad(p0ER, p0Apex, p1Apex, p1ER, roofRGrad);

            // Central Brushed-Gunmetal Apex Ridge Beam
            // ctx.strokeStyle = '#1b1f24';
            // ctx.lineWidth = Math.max(3, 6 * p0Apex.scale);
            // ctx.beginPath();
            // ctx.moveTo(p0Apex.sx, p0Apex.sy);
            // ctx.lineTo(p1Apex.sx, p1Apex.sy);
            // ctx.stroke();

            // ctx.strokeStyle = 'rgba(174, 184, 198, 0.45)';
            // ctx.lineWidth = Math.max(1, 1.8 * p0Apex.scale);
            // ctx.beginPath();
            // ctx.moveTo(p0Apex.sx, p0Apex.sy);
            // ctx.lineTo(p1Apex.sx, p1Apex.sy);
            // ctx.stroke();
          }
        }

        // 3. Textured Floor: Dark Hangar Perimeter + Raised Green Seating Mats + Red Carpet Aisle
        drawFloorBand(-wallX, wallX, floorY, hangarStartZ, stageZ, camZ, w, vx, vy, '#e8ede0');
        drawFloorBand(-wallX, -520, floorY, hangarStartZ, stageZ, camZ, w, vx, vy, '#262a2f');
        drawFloorBand(520, wallX, floorY, hangarStartZ, stageZ, camZ, w, vx, vy, '#262a2f');

        // Green Chair Mats recessed cleanly inside hangar siding (from ±214 to ±512)
        const matLeftGrad = ctx.createLinearGradient(0, vy, 0, h);
        //  main green mat
        matLeftGrad.addColorStop(0, '#6a9202');
        matLeftGrad.addColorStop(0.4, '#8db804');
        matLeftGrad.addColorStop(1, '#afca07');
        drawFloorBand(-512, -214, floorY, hangarStartZ, stageZ, camZ, w, vx, vy, matLeftGrad);
        drawFloorBand(214, 512, floorY, hangarStartZ, stageZ, camZ, w, vx, vy, matLeftGrad);

        // Bright Lime Edging along Green Mats
        drawFloorBand(-516, -510, floorY, hangarStartZ, stageZ, camZ, w, vx, vy, '#d7ec4f');
        drawFloorBand(-216, -210, floorY, hangarStartZ, stageZ, camZ, w, vx, vy, '#d7ec4f');
        drawFloorBand(210, 216, floorY, hangarStartZ, stageZ, camZ, w, vx, vy, '#d7ec4f');
        drawFloorBand(510, 516, floorY, hangarStartZ, stageZ, camZ, w, vx, vy, '#d7ec4f');

        // Plush Crimson Red Carpet down Center Aisle with Gold Trim Borders
        drawFloorBand(-182, 182, floorY, hangarStartZ, stageZ, camZ, w, vx, vy, '#f3f6ee');
        const carpetGrad = ctx.createLinearGradient(vx - 170, 0, vx + 170, 0);
        carpetGrad.addColorStop(0, '#8f1120');
        carpetGrad.addColorStop(0.28, '#bd182b');
        carpetGrad.addColorStop(0.5, '#dc2338');
        carpetGrad.addColorStop(0.72, '#bd182b');
        carpetGrad.addColorStop(1, '#8f1120');
        drawFloorBand(-172, 172, floorY, hangarStartZ, stageZ, camZ, w, vx, vy, carpetGrad);
        drawFloorBand(-176, -169, floorY, hangarStartZ, stageZ, camZ, w, vx, vy, '#ffd43b');
        drawFloorBand(169, 176, floorY, hangarStartZ, stageZ, camZ, w, vx, vy, '#ffd43b');

        // Perspective transverse weave seams inside mats & red carpet only
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
        ctx.lineWidth = 1;
        for (let z = 3960; z >= 40; z -= 140) {
          if (z <= camZ + 24) continue;
          const mLL = project(-510, floorY, z, camZ, w, vx, vy);
          const mLR = project(-214, floorY, z, camZ, w, vx, vy);
          const mRL = project(214, floorY, z, camZ, w, vx, vy);
          const mRR = project(510, floorY, z, camZ, w, vx, vy);
          const cL = project(-170, floorY, z, camZ, w, vx, vy);
          const cR = project(170, floorY, z, camZ, w, vx, vy);
          ctx.beginPath();
          if (mLL && mLR) {
            ctx.moveTo(mLL.sx, mLL.sy);
            ctx.lineTo(mLR.sx, mLR.sy);
          }
          if (mRL && mRR) {
            ctx.moveTo(mRL.sx, mRL.sy);
            ctx.lineTo(mRR.sx, mRR.sy);
          }
          if (cL && cR) {
            ctx.moveTo(cL.sx, cL.sy);
            ctx.lineTo(cR.sx, cR.sy);
          }
          ctx.stroke();
        }

        // 4. Decorated Multi-Tiered Destination Keynote Stage at stageZ
        const stageFrontZ = stageZ - 260;
        const stDeckY = floorY - 56;
        const stBL = project(-520, floorY, stageZ, camZ, w, vx, vy);
        const stBR = project(520, floorY, stageZ, camZ, w, vx, vy);
        const stTL = project(-520, -250, stageZ, camZ, w, vx, vy);
        const stTR = project(520, -250, stageZ, camZ, w, vx, vy);
        const deckFL = project(-520, stDeckY, stageFrontZ, camZ, w, vx, vy);
        const deckFR = project(520, stDeckY, stageFrontZ, camZ, w, vx, vy);
        const deckBL = project(-520, stDeckY, stageZ, camZ, w, vx, vy);
        const deckBR = project(520, stDeckY, stageZ, camZ, w, vx, vy);
        const skirtFL = project(-520, floorY, stageFrontZ, camZ, w, vx, vy);
        const skirtFR = project(520, floorY, stageFrontZ, camZ, w, vx, vy);

        if (stBL && stBR && stTL && stTR && deckFL && deckFR && deckBL && deckBR && skirtFL && skirtFR) {
          const s = stBL.scale;

          // Backstage Backdrop Frame
          fillQuad(stBL, stTL, stTR, stBR, '#1b1f23');

          // Stage Truss Canopy Bar + 5 Glowing Can Lights
          const trussTopL = project(-510, -280, stageZ, camZ, w, vx, vy);
          const trussTopR = project(510, -280, stageZ, camZ, w, vx, vy);
          if (trussTopL && trussTopR) {
            fillQuad(stTL, trussTopL, trussTopR, stTR, '#252a2f');
            for (let i = -2; i <= 2; i++) {
              const lx = i * 190;
              const lp = project(lx, -264, stageZ, camZ, w, vx, vy);
              if (lp) {
                const glowR = Math.max(4, 24 * lp.scale);
                const lightGrad = ctx.createRadialGradient(lp.sx, lp.sy, 1, lp.sx, lp.sy, glowR);
                lightGrad.addColorStop(0, '#ffffff');
                lightGrad.addColorStop(0.35, 'rgba(175, 203, 7, 0.85)');
                lightGrad.addColorStop(1, 'rgba(175, 203, 7, 0)');
                ctx.fillStyle = lightGrad;
                ctx.beginPath();
                ctx.arc(lp.sx, lp.sy, glowR, 0, Math.PI * 2);
                ctx.fill();
              }
            }
          }

          // Center Keynote LED Backdrop + Side Live Expo LED Wings
          const wallW = stTR.sx - stTL.sx;
          const wallH = deckBL.sy - stTL.sy;
          const pad = Math.max(4, 12 * s);
          const sideW = wallW * 0.22;
          const centerX = stTL.sx + sideW + pad * 1.5;
          const centerW = wallW - sideW * 2 - pad * 3;
          const screenY = stTL.sy + pad;
          const screenH = wallH - pad * 2;

          // Left Live Expo Feed LED
          ctx.fillStyle = '#151912';
          ctx.fillRect(stTL.sx + pad * 0.5, screenY, sideW, screenH);
          if (images.gala.complete && images.gala.naturalWidth > 0) {
            ctx.drawImage(images.gala, stTL.sx + pad * 0.5, screenY, sideW, screenH);
          }
          ctx.strokeStyle = '#AFCB07';
          ctx.lineWidth = Math.max(1, 2 * s);
          ctx.strokeRect(stTL.sx + pad * 0.5, screenY, sideW, screenH);

          // Right Live Expo Feed LED
          const rightScreenX = stTR.sx - pad * 0.5 - sideW;
          ctx.fillStyle = '#151912';
          ctx.fillRect(rightScreenX, screenY, sideW, screenH);
          if (images.crew.complete && images.crew.naturalWidth > 0) {
            ctx.drawImage(images.crew, rightScreenX, screenY, sideW, screenH);
          }
          ctx.strokeRect(rightScreenX, screenY, sideW, screenH);

          // Center Keynote Wall Backdrop + Stage Branding
          ctx.fillStyle = '#14181b';
          ctx.fillRect(centerX, screenY, centerW, screenH);
          if (images.hero.complete && images.hero.naturalWidth > 0) {
            ctx.save();
            ctx.globalAlpha = 0.36;
            ctx.drawImage(images.hero, centerX, screenY, centerW, screenH);
            ctx.restore();
          }
          ctx.strokeStyle = 'rgba(175, 203, 7, 0.85)';
          ctx.strokeRect(centerX, screenY, centerW, screenH);

          if (centerW > 40) {
            const badgeFont = Math.max(6, Math.round(11 * s));
            ctx.fillStyle = '#AFCB07';
            ctx.font = `700 ${badgeFont}px Georgia, "Times New Roman", serif`;
            ctx.textAlign = 'center';
            ctx.fillText('GRAND DESTINATION PAVILION', centerX + centerW * 0.5, screenY + screenH * 0.38);

            const titleFont = Math.max(9, Math.round(32 * s));
            ctx.fillStyle = '#ffffff';
            ctx.font = `700 ${titleFont}px Georgia, "Times New Roman", serif`;
            ctx.fillText(stageTitle, centerX + centerW * 0.5, screenY + screenH * 0.58);
          }

          // 3D Stage Top Floor Deck + Red Carpeted Center Runway on Stage
          fillQuad(deckBL, deckBR, deckFR, deckFL, '#2b3036');
          drawFloorBand(-150, 150, stDeckY, stageFrontZ, stageZ, camZ, w, vx, vy, '#bd182b');
          drawFloorBand(-156, -149, stDeckY, stageFrontZ, stageZ, camZ, w, vx, vy, '#ffd43b');
          drawFloorBand(149, 156, stDeckY, stageFrontZ, stageZ, camZ, w, vx, vy, '#ffd43b');

          // Front Stage Fascia Skirt + Lime Rim
          fillQuad(skirtFL, deckFL, deckFR, skirtFR, '#1c2024');
          ctx.strokeStyle = '#AFCB07';
          ctx.lineWidth = Math.max(1.5, 4 * deckFL.scale);
          ctx.beginPath();
          ctx.moveTo(deckFL.sx, deckFL.sy);
          ctx.lineTo(deckFR.sx, deckFR.sy);
          ctx.stroke();

          // 3-Tier Crimson & Gold Entrance Steps
          for (let tier = 0; tier < 3; tier++) {
            const tierZNear = stageFrontZ - 75 + tier * 24;
            const tierZFar = tierZNear + 26;
            const tierHalfW = 148 - tier * 10;
            const tierTopY = floorY - (tier + 1) * 18;
            const tierBotY = floorY - tier * 18;

            const tFrontL = project(-tierHalfW, tierTopY, tierZNear, camZ, w, vx, vy);
            const tFrontR = project(tierHalfW, tierTopY, tierZNear, camZ, w, vx, vy);
            const tBackL = project(-tierHalfW, tierTopY, tierZFar, camZ, w, vx, vy);
            const tBackR = project(tierHalfW, tierTopY, tierZFar, camZ, w, vx, vy);
            const tRiseL = project(-tierHalfW, tierBotY, tierZNear, camZ, w, vx, vy);
            const tRiseR = project(tierHalfW, tierBotY, tierZNear, camZ, w, vx, vy);

            fillQuad(tFrontL, tBackL, tBackR, tFrontR, '#c4192e');
            fillQuad(tRiseL, tFrontL, tFrontR, tRiseR, '#8f1120');
            if (tFrontL && tFrontR) {
              ctx.strokeStyle = '#ffd43b';
              ctx.lineWidth = Math.max(1, 2.5 * tFrontL.scale);
              ctx.beginPath();
              ctx.moveTo(tFrontL.sx, tFrontL.sy);
              ctx.lineTo(tFrontR.sx, tFrontR.sy);
              ctx.stroke();
            }
          }

          // Keynote Podium ("ES") + Left/Right Floral Planters
          const podBase = project(180, stDeckY, stageFrontZ + 55, camZ, w, vx, vy);
          if (podBase) {
            const pw = 54 * podBase.scale;
            const ph = 72 * podBase.scale;
            ctx.fillStyle = '#1b1f24';
            ctx.fillRect(podBase.sx - pw * 0.5, podBase.sy - ph, pw, ph);
            ctx.fillStyle = '#AFCB07';
            ctx.fillRect(podBase.sx - pw * 0.55, podBase.sy - ph, pw * 1.1, Math.max(2, 5 * podBase.scale));
          }

          [-440, 440].forEach((fx) => {
            const fp = project(fx, floorY, stageFrontZ - 14, camZ, w, vx, vy);
            if (!fp) return;
            const fw = 64 * fp.scale;
            const fh = 42 * fp.scale;
            ctx.fillStyle = '#252a30';
            ctx.fillRect(fp.sx - fw * 0.5, fp.sy - fh, fw, fh);
            ctx.strokeStyle = '#AFCB07';
            ctx.lineWidth = Math.max(1, 2 * fp.scale);
            ctx.strokeRect(fp.sx - fw * 0.5, fp.sy - fh, fw, fh);
            ctx.fillStyle = '#4d7c0f';
            ctx.beginPath();
            ctx.ellipse(fp.sx, fp.sy - fh - fh * 0.12, fw * 0.62, fh * 0.36, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(fp.sx - fw * 0.24, fp.sy - fh - fh * 0.2, Math.max(1.5, 6 * fp.scale), 0, Math.PI * 2);
            ctx.arc(fp.sx + fw * 0.22, fp.sy - fh - fh * 0.16, Math.max(1.5, 6 * fp.scale), 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#e4ff3d';
            ctx.beginPath();
            ctx.arc(fp.sx, fp.sy - fh - fh * 0.32, Math.max(2, 7.5 * fp.scale), 0, Math.PI * 2);
            ctx.fill();
          });
        }

        // 5. Back-to-Front Trusses, Suspended Event Photo Banners, Chairs & Gold Stanchions
        let bayIndex = 0;
        for (let z = 3820; z >= -100; z -= 240) {
          bayIndex++;
          if (z <= camZ + 28) continue;

          // Every 2nd slice draws full aluminum German Hangar truss + overhead rigging beam
          if (bayIndex % 2 === 0) {
            const bL = project(-wallX, floorY, z, camZ, w, vx, vy);
            const eL = project(-wallX, eaveY, z, camZ, w, vx, vy);
            const ap = project(0, ridgeY, z, camZ, w, vx, vy);
            const eR = project(wallX, eaveY, z, camZ, w, vx, vy);
            const bR = project(wallX, floorY, z, camZ, w, vx, vy);

            if (bL && eL && ap && eR && bR) {
              // Dark Gunmetal Structural Frame & Specular Highlight
              ctx.strokeStyle = '#1b1f24';
              ctx.lineWidth = Math.max(2, 13 * bL.scale);
              ctx.beginPath();
              ctx.moveTo(bL.sx, bL.sy);
              ctx.lineTo(eL.sx, eL.sy);
              ctx.lineTo(ap.sx, ap.sy);
              ctx.lineTo(eR.sx, eR.sy);
              ctx.lineTo(bR.sx, bR.sy);
              ctx.stroke();

              ctx.strokeStyle = 'rgba(170, 180, 194, 0.35)';
              ctx.lineWidth = Math.max(1, 3 * bL.scale);
              ctx.stroke();

              // Horizontal Rigging Truss & Hanging Photography Banners
              const rigL = project(-wallX + 20, eaveY + 115, z, camZ, w, vx, vy);
              const rigR = project(wallX - 20, eaveY + 115, z, camZ, w, vx, vy);
              if (rigL && rigR) {
                ctx.strokeStyle = '#555d68';
                ctx.lineWidth = Math.max(1, 5 * rigL.scale);
                ctx.beginPath();
                ctx.moveTo(rigL.sx, rigL.sy);
                ctx.lineTo(rigR.sx, rigR.sy);
                ctx.stroke();

                const bannerMeta = BANNER_META[(bayIndex / 2) % BANNER_META.length];
                (
                  [
                    {
                      bx: -345,
                      img: images[bannerMeta.leftImgKey],
                      kicker: bannerMeta.leftKicker,
                      title: bannerMeta.leftTitle,
                    },
                    {
                      bx: 345,
                      img: images[bannerMeta.rightImgKey],
                      kicker: bannerMeta.rightKicker,
                      title: bannerMeta.rightTitle,
                    },
                  ] as const
                ).forEach(({ bx, img, kicker, title }) => {
                  const bp = project(bx, eaveY + 120, z, camZ, w, vx, vy);
                  if (!bp) return;
                  const bw = 112 * bp.scale;
                  const bh = 164 * bp.scale;
                  if (bw < 6) return;

                  const x0 = bp.sx - bw * 0.5;
                  const y0 = bp.sy;

                  ctx.fillStyle = 'rgba(21, 25, 18, 0.14)';
                  ctx.fillRect(x0 + 3 * bp.scale, y0 + 6 * bp.scale, bw, bh);

                  ctx.fillStyle = '#ffffff';
                  ctx.fillRect(x0, y0, bw, bh);

                  // Lime top trim bar
                  ctx.fillStyle = '#AFCB07';
                  ctx.fillRect(x0, y0, bw, Math.max(2, 6 * bp.scale));

                  // Photo area
                  const photoH = bh * 0.6;
                  const photoY = y0 + Math.max(2, 6 * bp.scale);
                  if (img.complete && img.naturalWidth > 0) {
                    ctx.drawImage(img, x0 + 1, photoY, bw - 2, photoH);
                  } else {
                    ctx.fillStyle = '#252a30';
                    ctx.fillRect(x0 + 1, photoY, bw - 2, photoH);
                  }

                  if (bw > 34) {
                    ctx.fillStyle = '#5d6e00';
                    ctx.font = `700 ${Math.max(5, Math.round(7.5 * bp.scale))}px Georgia, "Times New Roman", serif`;
                    ctx.textAlign = 'left';
                    ctx.fillText(kicker, x0 + bw * 0.08, photoY + photoH + bh * 0.14);

                    ctx.fillStyle = '#151912';
                    ctx.font = `700 ${Math.max(6, Math.round(10 * bp.scale))}px Georgia, "Times New Roman", serif`;
                    ctx.fillText(title, x0 + bw * 0.08, photoY + photoH + bh * 0.27);
                  }
                });
              }
            }
          }

          // Chrome & Gold-Finial Stanchion Posts along Aisle Carpet Borders
          [-192, 192].forEach((sx) => {
            const sp = project(sx, floorY, z, camZ, w, vx, vy);
            if (!sp) return;
            const pw = Math.max(1.5, 8 * sp.scale);
            const ph = 72 * sp.scale;
            ctx.fillStyle = '#d3d9cf';
            ctx.fillRect(sp.sx - pw * 0.5, sp.sy - ph, pw, ph);
            ctx.fillStyle = '#e8c448';
            ctx.beginPath();
            ctx.arc(sp.sx, sp.sy - ph, Math.max(2, 7.5 * sp.scale), 0, Math.PI * 2);
            ctx.fill();
          });

          // Banquet Chair Rows Centered Cleanly Atop Green Mats (away from side siding)
          [-470, -400, -330, -260].forEach((cx) =>
            drawChair(cx, floorY, z, camZ, w, vx, vy, true)
          );
          [260, 330, 400, 470].forEach((cx) =>
            drawChair(cx, floorY, z, camZ, w, vx, vy, false)
          );
        }

        // Throttle React HUD sync 
        const now = performance.now();
        if (now - lastHudSync > 65) {
          lastHudSync = now;
          setProgressPct(Math.round(p * 100));
          let idx = 0;
          for (let i = ZONES.length - 1; i >= 0; i--) {
            if (p >= ZONES[i].at) {
              idx = i;
              break;
            }
          }
          setZoneIndex(idx);
        }
      };

      gsap.ticker.add(renderScene);

      // Optional autoWalk only if explicitly passed true; default false = walk only on scroll
      if (autoWalk) {
        gsap.to(camRef.current, {
          progress: 1,
          duration: 10,
          ease: 'power1.inOut',
        });
      }

      if (!standalone && pinRef.current) {
        scrollTriggerRef.current = ScrollTrigger.create({
          trigger: container,
          pin: pinRef.current,
          start: 'top top',
          end: '+=2400',
          scrub: 0.45,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            camRef.current.progress = self.progress;
          },
        });
      }

      // Fine-pointer mouse look-around only (touch screens scroll cleanly without tilt wobble)
      const mm = gsap.matchMedia();
      mm.add('(hover: hover) and (pointer: fine)', () => {
        const quickLookX = gsap.quickTo(camRef.current, 'lookX', {
          duration: 0.45,
          ease: 'power2.out',
        });
        const quickLookY = gsap.quickTo(camRef.current, 'lookY', {
          duration: 0.45,
          ease: 'power2.out',
        });

        const onMouseMove = (e: MouseEvent) => {
          quickLookX((e.clientX / window.innerWidth) * 2 - 1);
          quickLookY((e.clientY / window.innerHeight) * 2 - 1);
        };

        window.addEventListener('mousemove', onMouseMove, { passive: true });
        return () => {
          window.removeEventListener('mousemove', onMouseMove);
        };
      });

      const onWindowResize = () => ScrollTrigger.refresh();
      window.addEventListener('resize', onWindowResize, { passive: true });

      return () => {
        gsap.ticker.remove(renderScene);
        window.removeEventListener('resize', resize);
        window.removeEventListener('resize', onWindowResize);
        mm.revert();
      };
    },
    { scope: containerRef, dependencies: [autoWalk, brandName, stageTitle, standalone] }
  );

  const scrubToClientX = (clientX: number) => {
    if (!trackBarRef.current) return;
    const rect = trackBarRef.current.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));

    if (standalone || !scrollTriggerRef.current) {
      gsap.to(camRef.current, { progress: ratio, duration: 0.35, ease: 'power2.out' });
      return;
    }

    const st = scrollTriggerRef.current;
    const targetY = st.start + ratio * (st.end - st.start);
    window.scrollTo({ top: targetY, behavior: 'auto' });
  };

  const handleTrackPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isScrubbingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    scrubToClientX(e.clientX);
  };

  const handleTrackPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isScrubbingRef.current) return;
    scrubToClientX(e.clientX);
  };

  const handleTrackPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isScrubbingRef.current) return;
    isScrubbingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    scrubToClientX(e.clientX);
  };

  const activeZone = ZONES[zoneIndex];
  const isDockedTop = progressPct > 1;

  return (
    <section
      ref={containerRef}
      style={{
        position: 'relative',
        width: '100%',
        background: '#eef2e7',
        fontFamily: 'Georgia, "Times New Roman", serif',
        fontWeight: 700,
      }}
      aria-label={`${brandName} GSAP Event Walkthrough`}
    >
      <div
        ref={pinRef}
        style={{
          position: 'relative',
          width: '100%',
          height: '100dvh',
          minHeight: '540px',
          overflow: 'hidden',
        }}
      >
        <canvas
          ref={canvasRef}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            display: 'block',
          }}
        />

        {/* Foreground Responsive UI Overlay (kept top-docked when walking so stage stays unobstructed) */}
        <div
          className="flex flex-col justify-between pointer-events-none absolute inset-0"
          style={{
            padding: 'clamp(76px, 9vh, 108px) clamp(14px, 4vw, 48px) 22px',
          }}
        >
          <div
            className={`mx-auto text-center rounded-3xl bg-white/75 backdrop-blur-md border border-white/70 shadow-[0_12px_36px_rgba(17,21,14,0.12)] transition-all duration-500 ease-out ${
              isDockedTop ? 'px-4 py-2.5 sm:px-6 sm:py-3' : 'px-5 py-4 sm:px-8 sm:py-5'
            }`}
            style={{
              maxWidth: isDockedTop ? '820px' : '680px',
              marginTop: isDockedTop ? '10px' : 'min(14vh, 110px)',
            }}
          >
            <div
              className="inline-block mb-2 rounded-full bg-white/90 border border-[#AFCB07]/60 text-[#4f6100] font-extrabold uppercase tracking-[0.14em] shadow-sm"
              style={{
                padding: isDockedTop ? '4px 12px' : '5px 14px',
                fontSize: isDockedTop ? '10px' : '11px',
              }}
            >
              {activeZone.tag}
            </div>

            <h1
              className="font-extrabold tracking-tight text-[#11150e] transition-all duration-500"
              style={{
                margin: '0 0 8px',
                fontSize: isDockedTop
                  ? 'clamp(20px, 2.8vw, 34px)'
                  : 'clamp(26px, 4.6vw, 48px)',
                lineHeight: 1.08,
                textShadow: '0 2px 18px rgba(255,255,255,0.96)',
              }}
            >
              {activeZone.headline}
            </h1>

            <p
              className={`mx-auto font-semibold text-[#1e241a] transition-all duration-500 ${
                isDockedTop ? 'line-clamp-2 sm:line-clamp-none' : ''
              }`}
              style={{
                maxWidth: isDockedTop ? '640px' : '540px',
                fontSize: isDockedTop ? 'clamp(12px, 1.1vw, 14px)' : 'clamp(13px, 1.4vw, 16px)',
                lineHeight: 1.42,
                textShadow: '0 1px 14px rgba(255,255,255,0.96)',
              }}
            >
              {activeZone.subcopy}
            </p>
          </div>

          {/* Walkthrough Progress Scrubber (Laptop & Desktop only — hidden on mobile/tablet) */}
          <div
            ref={trackBarRef}
            onPointerDown={handleTrackPointerDown}
            onPointerMove={handleTrackPointerMove}
            onPointerUp={handleTrackPointerUp}
            onPointerCancel={handleTrackPointerUp}
            className="hidden lg:flex flex-col items-center gap-2 mx-auto pointer-events-auto cursor-pointer select-none"
            style={{
              width: 'min(560px, 90vw)',
              padding: '12px 20px',
              borderRadius: '20px',
              background: 'rgba(255,255,255,0.9)',
              border: '1px solid rgba(17,21,14,0.1)',
              boxShadow: '0 10px 30px rgba(17,21,14,0.08)',
              backdropFilter: 'blur(12px)',
              touchAction: 'none',
            }}
            title="Drag or click anywhere to scrub walkthrough"
          >
            <div className="flex justify-between w-full text-[11px] font-bold uppercase tracking-wider text-[#3f473a]">
              <span className={progressPct >= 0 ? 'text-[#5d6e00]' : ''}>
                01 · Red Carpet Start
              </span>
              <span className={progressPct >= 36 ? 'text-[#5d6e00]' : ''}>
                02 · Green Mat Seating
              </span>
              <span className={progressPct >= 74 ? 'text-[#5d6e00]' : ''}>
                03 · Carpeted Stage ({progressPct}%)
              </span>
            </div>

            <div className="w-full h-2 rounded-full bg-[#11150e]/10 overflow-visible relative">
              <div
                className="h-full rounded-full relative"
                style={{
                  width: `${progressPct}%`,
                  background: 'linear-gradient(90deg, #8aa300, #AFCB07, #c8e615)',
                  transition: 'width 0.06s linear',
                }}
              >
                <span className="absolute -right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-white border-[3px] border-[#AFCB07] shadow" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
