"use client";

import React from "react";
import Link from "next/link";

type StageButtonVariant = "chamfer" | "ticket" | "bracket";
type StageButtonTone = "dark" | "emerald" | "light" | "moss";

interface StageButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: StageButtonVariant;
  tone?: StageButtonTone;
  href?: string;
  cueTag?: string;
  children: React.ReactNode;
  className?: string;
}

const TONE_MAP: Record<
  StageButtonTone,
  {
    base: string;
    hoverSweep: string;
    textHover: string;
    border: string;
    pillTag: string;
  }
> = {
  dark: {
    base: "bg-[#151912] text-[#FFFFFF]",
    hoverSweep: "bg-[#AFCA07]",
    textHover: "group-hover:text-[#151912]",
    border: "border-[#151912]/15",
    pillTag: "bg-[#262D21] text-[#D7EC4F]",
  },
  emerald: {
    base: "bg-[#AFCA07] text-[#151912]",
    hoverSweep: "bg-[#151912]",
    textHover: "group-hover:text-[#FFFFFF]",
    border: "border-[#AFCA07]",
    pillTag: "bg-[#151912] text-[#AFCA07]",
  },
  light: {
    base: "bg-[#FFFFFF] text-[#151912]",
    hoverSweep: "bg-[#F1F3EB]",
    textHover: "group-hover:text-[#151912]",
    border: "border-[#151912]/15",
    pillTag: "bg-[#F1F3EB] text-[#3F4B00]",
  },
  moss: {
    base: "bg-[#AFCA07] text-[#151912]",
    hoverSweep: "bg-[#151912]",
    textHover: "group-hover:text-[#FFFFFF]",
    border: "border-[#AFCA07]",
    pillTag: "bg-[#151912] text-[#AFCA07]",
  },
};

/**
 * Refined Soft-Rounded Interactive Button System:
 * - "chamfer": Smooth pill button with sweeping color reveal and sliding arrow
 * - "ticket": Dual-pill backstage pass with integrated cue tag badge
 * - "bracket": Soft-bordered architectural pill with subtle lime glow on hover
 */
export function StageButton({
  variant = "chamfer",
  tone = "dark",
  href,
  cueTag = "CUE // GO",
  children,
  className = "",
  ...props
}: StageButtonProps) {
  const palette = TONE_MAP[tone];
  const isLimeFill = tone === "emerald" || tone === "moss";

  const innerContent =
    variant === "ticket" ? (
      <span
        className={`inline-flex w-full sm:w-auto items-center justify-between gap-2.5 rounded-full p-1.5 pr-2 shadow-[0_10px_28px_rgba(21,25,18,0.08)] border transition-all duration-300 group-hover:shadow-[0_14px_34px_rgba(175,202,7,0.22)] ${palette.base} ${palette.border}`}
      >
        <span className="inline-flex items-center gap-2.5 pl-4 sm:pl-5 py-2 text-xs sm:text-sm font-sans font-semibold tracking-tight whitespace-nowrap">
          <span
            className={`h-2 w-2 shrink-0 rounded-full transition-transform duration-300 group-hover:scale-125 ${
              isLimeFill ? "bg-[#151912]" : "bg-[#AFCA07]"
            }`}
          />
          <span>{children}</span>
        </span>
        <span
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 font-mono text-xs font-semibold tracking-wide transition-transform duration-300 group-hover:translate-x-0.5 ${palette.pillTag}`}
        >
          <span>{cueTag}</span>
          <span aria-hidden="true">→</span>
        </span>
      </span>
    ) : variant === "bracket" ? (
      <span
        className={`relative inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full px-6 py-3.5 border text-sm font-sans font-semibold transition-all duration-300 shadow-[0_2px_10px_rgba(21,25,18,0.04)] ${
          tone === "dark"
            ? "border-[#151912]/15 bg-[#FFFFFF] text-[#151912] hover:border-[#AFCA07] hover:bg-[#F1F3EB]"
            : "border-[#151912]/15 bg-[#FFFFFF] text-[#151912] hover:border-[#AFCA07] hover:bg-[#AFCA07]/15"
        }`}
      >
        <span className="whitespace-nowrap">{children}</span>
        <span
          aria-hidden="true"
          className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#AFCA07]/20 text-xs text-[#3F4B00] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-[#AFCA07] group-hover:text-[#151912]"
        >
          ↗
        </span>
      </span>
    ) : (
      <span
        className={`relative inline-flex w-full sm:w-auto items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3 text-sm font-sans font-semibold shadow-[0_6px_20px_rgba(21,25,18,0.08)] transition-shadow duration-300 group-hover:shadow-[0_10px_26px_rgba(175,202,7,0.22)] ${palette.base}`}
      >
        <span
          aria-hidden="true"
          className={`absolute inset-0 -translate-x-full rounded-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 ${palette.hoverSweep}`}
        />
        <span
          className={`relative z-10 inline-flex items-center gap-2 whitespace-nowrap transition-colors duration-300 ${palette.textHover}`}
        >
          <span>{children}</span>
        </span>
        <span
          aria-hidden="true"
          className={`relative z-10 text-base leading-none transition-all duration-300 group-hover:translate-x-1 ${palette.textHover}`}
        >
          →
        </span>
      </span>
    );

  if (href) {
    if (href.startsWith("/")) {
      return (
        <Link
          href={href}
          className={`group inline-flex max-w-full cursor-pointer select-none rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#AFCA07] ${className}`}
        >
          {innerContent}
        </Link>
      );
    }

    return (
      <a
        href={href}
        className={`group inline-flex max-w-full cursor-pointer select-none rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#AFCA07] ${className}`}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      className={`group inline-flex max-w-full cursor-pointer select-none rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#AFCA07] disabled:opacity-50 ${className}`}
      {...props}
    >
      {innerContent}
    </button>
  );
}
