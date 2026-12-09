"use client";

import React, { useEffect, useState } from "react";

export function BackToTop() {
  const [scrollState, setScrollState] = useState({
    visible: false,
    progress: 0,
  });

  useEffect(() => {
    let frameId = 0;

    const updateScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

      setScrollState({
        visible: scrollTop > 360,
        progress: ratio,
      });
    };

    const onScroll = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(updateScroll);
    };

    frameId = requestAnimationFrame(updateScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const handleScrollTop = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - scrollState.progress);

  return (
    <button
      type="button"
      onClick={handleScrollTop}
      aria-label="Scroll back to top"
      title="Back to top"
      className={`group fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#151912]/15 bg-[#151912] p-1.5 pr-4 text-white shadow-[0_14px_34px_rgba(21,25,18,0.22)] transition-all duration-300 hover:border-[#AFCA07] hover:bg-[#1E2419] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#AFCA07] font-serif font-bold ${
        scrollState.visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      {/* Circular Progress Ring + Up Arrow */}
      <span className="relative inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#242B1E] text-[#D7EC4F] transition-colors group-hover:bg-[#AFCA07] group-hover:text-[#151912]">
        <svg
          className="absolute inset-0 h-full w-full -rotate-90"
          viewBox="0 0 48 48"
          aria-hidden="true"
        >
          <circle
            cx="24"
            cy="24"
            r={radius}
            fill="none"
            stroke="rgba(255, 255, 255, 0.14)"
            strokeWidth="2.5"
          />
          <circle
            cx="24"
            cy="24"
            r={radius}
            fill="none"
            stroke="#AFCA07"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
          />
        </svg>
        <svg
          className="relative h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 19V5" />
          <path d="m5 12 7-7 7 7" />
        </svg>
      </span>

      <span className="text-xs uppercase tracking-[0.16em] text-[#D7EC4F] group-hover:text-white transition-colors">
        Top
      </span>
    </button>
  );
}
