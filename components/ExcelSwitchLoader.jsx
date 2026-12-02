"use client";

import React, { useEffect, useId, useState, useSyncExternalStore } from "react";
import "./ExcelSwitchLoader.css";

const LOGO_PATHS = {
  viewBox: "0 0 1000.0 1203.3",
  cutoutTopLeft:
    "M 295.0,149.1 L 287.0,154.9 L 280.4,164.9 L 274.8,194.1 L 274.8,507.3 L 276.6,525.6 L 281.0,540.2 L 286.8,548.4 L 295.0,554.3 L 318.7,560.1 L 353.5,562.3 L 483.5,562.3 L 495.9,560.7 L 497.4,554.2 L 488.3,531.1 L 482.6,509.2 L 476.7,465.2 L 474.4,412.1 L 474.5,300.4 L 476.9,252.7 L 482.6,212.5 L 492.1,183.2 L 509.7,150.9 L 510.6,145.1 L 498.1,142.9 L 326.0,142.9 L 309.5,144.5 Z",
  cutoutTopRight:
    "M 599.2,185.8 L 584.5,203.3 L 574.6,221.6 L 567.7,247.3 L 566.0,271.1 L 568.5,296.7 L 574.6,318.7 L 585.4,340.7 L 601.0,360.8 L 619.0,377.3 L 642.9,394.0 L 937.7,571.8 L 986.7,604.4 L 994.1,606.2 L 996.1,600.3 L 996.3,490.9 L 994.1,479.0 L 988.3,477.2 L 961.5,482.6 L 928.6,485.3 L 897.4,483.0 L 877.3,479.1 L 859.0,472.7 L 842.5,463.3 L 826.8,448.7 L 816.7,434.1 L 807.0,410.3 L 801.3,381.0 L 800.1,304.0 L 794.1,245.4 L 783.0,210.6 L 765.2,185.1 L 749.1,171.6 L 730.8,163.0 L 707.0,157.3 L 681.3,155.7 L 659.3,157.5 L 635.5,163.5 L 615.4,173.4 Z",
  cutoutBottom:
    "M 281.5,672.4 L 276.5,688.6 L 274.8,708.8 L 274.7,930.4 L 276.9,957.9 L 284.1,990.8 L 295.0,1014.7 L 311.4,1034.0 L 331.5,1047.0 L 353.5,1055.0 L 382.8,1060.1 L 417.6,1062.2 L 490.8,1062.3 L 511.7,1060.0 L 511.9,1052.7 L 497.4,1022.0 L 488.6,996.3 L 478.7,946.9 L 474.4,875.5 L 476.9,837.0 L 481.2,811.4 L 486.8,793.0 L 493.9,778.4 L 504.6,764.0 L 516.5,753.3 L 531.1,744.5 L 547.6,738.3 L 589.7,731.4 L 633.7,733.3 L 666.7,741.1 L 693.9,756.5 L 703.7,765.9 L 712.8,778.4 L 723.2,802.2 L 729.4,831.5 L 732.4,877.3 L 733.0,934.1 L 738.9,970.7 L 745.0,990.8 L 752.8,1007.3 L 763.3,1021.7 L 776.6,1033.7 L 798.5,1045.4 L 824.2,1052.1 L 860.8,1052.9 L 882.8,1049.9 L 904.8,1042.3 L 924.8,1030.3 L 941.2,1014.5 L 955.1,992.7 L 961.5,974.4 L 964.8,954.2 L 964.9,930.4 L 961.9,908.4 L 955.7,888.3 L 947.9,871.8 L 938.0,857.1 L 923.0,841.0 L 906.6,827.1 L 884.6,812.5 L 568.1,623.5 L 559.7,622.5 L 542.0,642.0 L 520.1,650.0 L 498.2,652.0 L 324.2,652.5 L 295.1,659.0 L 287.2,664.6 Z",
};

const STORAGE_KEY = "excelswith_first_visit_loader_seen";

function subscribeNoop() {
  return () => {};
}

function getSeenSnapshot() {
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function getSeenServerSnapshot() {
  return false;
}

/**
 * @param {{
 *   children?: import("react").ReactNode,
 *   size?: number,
 *   speed?: number,
 *   showText?: boolean,
 *   light?: boolean,
 *   inline?: boolean,
 *   durationMs?: number,
 * }} props
 */
export function ExcelSwitchLoader({
  children,
  size = 148,
  speed = 0.85,
  showText = true,
  light = true,
  inline = false,
  durationMs = 3400,
}) {
  const uid = useId().replace(/:/g, "");
  const gooFilterId = `es-orbital-goo-${uid}`;
  const plateClipId = `es-plate-clip-${uid}`;
  const gradId = `es-lime-grad-${uid}`;
  const sheenId = `es-sheen-${uid}`;

  const alreadySeenOnEntry = useSyncExternalStore(
    subscribeNoop,
    getSeenSnapshot,
    getSeenServerSnapshot
  );

  const [exiting, setExiting] = useState(false);
  const [finished, setFinished] = useState(false);

  const dismissLoader = () => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage access restrictions
    }
    setExiting(true);
  };

  useEffect(() => {
    if (inline || alreadySeenOnEntry || finished) return;

    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const scaledDuration = Math.round(durationMs * speed);
    const exitTimer = setTimeout(() => {
      dismissLoader();
    }, scaledDuration);

    return () => {
      clearTimeout(exitTimer);
      document.documentElement.style.overflow = previousOverflow;
    };
  }, [alreadySeenOnEntry, durationMs, finished, inline, speed]);

  useEffect(() => {
    if (!exiting || inline) return;

    const removeTimer = setTimeout(() => {
      document.documentElement.style.overflow = "";
      setFinished(true);
      window.dispatchEvent(new Event("resize"));
    }, 680);

    return () => clearTimeout(removeTimer);
  }, [exiting, inline]);

  const showLoader = inline || (!alreadySeenOnEntry && !finished);
  const hideSite = !inline && showLoader;

  const overlayClass = [
    "es-loader-overlay",
    light ? "es-loader--light" : "",
    inline ? "es-loader--inline" : "",
    exiting ? "es-loader--exit" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      {showLoader && (
        <div
          className={overlayClass}
          style={{
            "--es-size": `${size}px`,
            "--es-speed": `${speed}`,
          }}
          role="status"
          aria-live="polite"
          aria-label="Excel Switch Loading"
        >
          {/* Architectural status HUD & Skip Intro button */}
          {!inline && (
            <>
              {/* <div className="pointer-events-none fixed top-5 left-5 sm:top-7 sm:left-7 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-[#B4BEB3]">
                <span className="h-2.5 w-2.5 bg-[#AFCA07] animate-beacon" />
                <span>EXCELSWITCH {"//"} STAGE INIT</span>
              </div> */}

              {/* <button
                type="button"
                onClick={dismissLoader}
                className={`fixed bottom-6 right-6 z-10 cursor-pointer rounded-full border px-4 py-2 font-mono text-xs font-semibold transition-all ${
                  light
                    ? "border-[#151912]/12 bg-white/90 text-[#4A5244] shadow-sm hover:border-[#AFCA07] hover:text-[#151912]"
                    : "border-[#F4F6F0]/20 bg-[#0E120F]/90 text-[#B4BEB3] hover:border-[#AFCA07] hover:text-[#AFCA07]"
                }`}
              >
                Skip Intro →
              </button> */}
            </>
          )}

          <div className="es-stage">
            <div className="es-emblem-arena">
              {/* Soft Ambient Lime Aura */}
              <div className="es-aura" />

              {/* Orbital Spiral Guide Wake */}
              <div className="es-orbital-wake" />

              {/* Expanding Circular Water Ripples upon Coalescence */}
              <div className="es-round-ripple" />
              <div className="es-round-ripple es-round-ripple--secondary" />

              {/* SVG Liquid Metaball Canvas: Crisp 'E' + 'S' in Circular Orbital Spiral */}
              <svg
                className="es-liquid-svg"
                viewBox="0 0 560 440"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <defs>
                  <filter
                    id={gooFilterId}
                    x="-35%"
                    y="-35%"
                    width="170%"
                    height="170%"
                    colorInterpolationFilters="sRGB"
                  >
                    <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur" />
                    <feColorMatrix
                      in="blur"
                      mode="matrix"
                      values="1 0 0 0 0
                              0 1 0 0 0
                              0 0 1 0 0
                              0 0 0 26 -10"
                      result="goo"
                    />
                    <feComposite in="SourceGraphic" in2="goo" operator="atop" />
                  </filter>
                </defs>

                <g filter={`url(#${gooFilterId})`}>
                  {/* Central Liquid Droplet that swells as E & S spiral together */}
                  <circle
                    className="es-center-droplet"
                    cx="280"
                    cy="220"
                    r="66"
                    fill="#AFCA07"
                  />

                  {/* Orbiting Satellite Water Droplets bridging the circular spiral arc */}
                  <circle
                    className="es-satellite-drop-1"
                    cx="280"
                    cy="220"
                    r="18"
                    fill="#AFCA07"
                  />
                  <circle
                    className="es-satellite-drop-2"
                    cx="280"
                    cy="220"
                    r="18"
                    fill="#AFCA07"
                  />

                  {/* Rotating Orbital Vortex Rig */}
                  <g className="es-orbital-vortex">
                    {/* Crisp Geometric Letter 'E' */}
                    <g className="es-letter-e-group">
                      <g className="es-upright-hold">
                        {/* <path
                          d="M 244,174 L 316,174 C 321,174 325,178 325,183 C 325,188 321,192 316,192 L 262,192 L 262,211 L 308,211 C 313,211 317,215 317,220 C 317,225 313,229 308,229 L 262,229 L 262,248 L 316,248 C 321,248 325,252 325,257 C 325,262 321,266 316,266 L 244,266 C 239,266 235,262 235,257 L 235,183 C 235,178 239,174 244,174 Z"
                          fill="#AFCA07"
                        /> */}
                      </g>
                    </g>

                    {/* Crisp Geometric Letter 'S' */}
                    <g className="es-letter-s-group">
                      <g className="es-upright-hold">
                        {/* <path
                          d="M 316,192 C 316,180 303,172 280,172 C 256,172 241,183 241,199 C 241,215 255,222 278,227 C 296,231 302,235 302,243 C 302,251 293,257 279,257 C 265,257 257,251 253,244 C 251,239 245,237 240,240 C 235,242 233,248 236,253 C 242,267 258,275 280,275 C 306,275 322,263 322,244 C 322,226 307,219 283,214 C 266,210 261,206 261,199 C 261,191 268,187 281,187 C 293,187 300,191 303,198 C 305,202 310,204 315,201 C 318,199 318,196 316,192 Z"
                          fill="#AFCA07"
                        /> */}
                      </g>
                    </g>
                  </g>
                </g>
              </svg>

              {/* Circular Reveal of the Official Excel Switch Logo */}
              <div className="es-round-logo-shell">
                <div className="es-emblem-wrap">
                  <svg
                    className="es-emblem-svg"
                    viewBox={LOGO_PATHS.viewBox}
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <defs>
                      <clipPath id={plateClipId}>
                        <rect x="0" y="0" width="1000" height="1203.3" rx="28" />
                      </clipPath>
                      <linearGradient
                        id={gradId}
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="100%"
                      >
                        <stop offset="0%" stopColor="#D7EC4F" />
                        <stop offset="52%" stopColor="#AFCA07" />
                        <stop offset="100%" stopColor="#94AD03" />
                      </linearGradient>
                      <linearGradient id={sheenId} x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
                        <stop offset="50%" stopColor="#ffffff" stopOpacity="0.42" />
                        <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                      </linearGradient>
                    </defs>

                    <g clipPath={`url(#${plateClipId})`}>
                      <rect
                        x="0"
                        y="0"
                        width="1000"
                        height="1203.3"
                        fill={`url(#${gradId})`}
                      />

                      <rect
                        className="es-shimmer-rect"
                        x="0"
                        y="0"
                        width="420"
                        height="1203.3"
                        fill={`url(#${sheenId})`}
                      />

                      {/* Negative-space cutouts matched to Obsidian Stage (#070908) */}
                      <path d={LOGO_PATHS.cutoutTopLeft} fill="#070908" />
                      <path d={LOGO_PATHS.cutoutTopRight} fill="#070908" />
                      <path d={LOGO_PATHS.cutoutBottom} fill="#070908" />
                    </g>
                  </svg>
                </div>
              </div>
            </div>

            {/* Post-Logo "Excel Switch" Wordmark Rising Cleanly Beneath the Logo */}
            {showText && (
              <div className="es-wordmark-wrap">
                <span className="es-word-excel">Excel</span>
                <span className="es-word-switch">Switch</span>
              </div>
            )}
          </div>
        </div>
      )}

      {children ? (
        <div
          aria-hidden={hideSite || undefined}
          className={
            hideSite
              ? "opacity-0 pointer-events-none select-none"
              : finished
                ? "es-site-reveal"
                : undefined
          }
        >
          {children}
        </div>
      ) : null}
    </>
  );
}
