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
  { base: string; hoverSweep: string; textHover: string; border: string }
> = {
  dark: {
    base: "bg-[#0F1D17] text-[#F7F9F5]",
    hoverSweep: "bg-[#1E6B45]",
    textHover: "group-hover:text-[#F7F9F5]",
    border: "border-[#0F1D17]",
  },
  emerald: {
    base: "bg-[#1E6B45] text-[#F7F9F5]",
    hoverSweep: "bg-[#0F1D17]",
    textHover: "group-hover:text-[#F7F9F5]",
    border: "border-[#1E6B45]",
  },
  light: {
    base: "bg-[#F7F9F5] text-[#0F1D17]",
    hoverSweep: "bg-[#0F1D17]",
    textHover: "group-hover:text-[#F7F9F5]",
    border: "border-[#0F1D17]/25",
  },
  moss: {
    base: "bg-[#8EA64B] text-[#0F1D17]",
    hoverSweep: "bg-[#F7F9F5]",
    textHover: "group-hover:text-[#0F1D17]",
    border: "border-[#8EA64B]",
  },
};

/**
 * Architectural non-curved button system:
 * - "chamfer": 45-degree clipped stage plate with sliding curtain sweep & rolling label
 * - "ticket": Perforated backstage pass with notched stub that detaches slightly on hover
 * - "bracket": 0px hairline frame with expanding corner registration reticles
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

  const innerContent =
    variant === "ticket" ? (
      <span className="inline-flex w-full sm:w-auto items-stretch">
        <span
          className={`clip-ticket-left relative inline-flex flex-1 sm:flex-initial items-center justify-center gap-2.5 sm:gap-3 px-3.5 sm:px-5 py-3 sm:py-3.5 text-[11px] sm:text-xs font-mono uppercase tracking-[0.12em] sm:tracking-[0.16em] transition-colors duration-300 ${palette.base}`}
        >
          <span className="h-1.5 w-1.5 shrink-0 bg-[#5CB87E] transition-transform duration-300 group-hover:scale-125" />
          <span className="relative overflow-hidden h-4 leading-4 whitespace-nowrap">
            <span className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
              {children}
            </span>
            <span
              aria-hidden="true"
              className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
            >
              {children}
            </span>
          </span>
        </span>
        <span className="w-[1px] shrink-0 bg-[#F7F9F5]/30 border-l border-dashed border-[#F7F9F5]/50" />
        <span className="clip-ticket-right inline-flex shrink-0 items-center px-2.5 sm:px-3.5 py-3 sm:py-3.5 text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.14em] sm:tracking-[0.18em] bg-[#162920] text-[#9ED4A8] whitespace-nowrap transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1">
          {cueTag}
        </span>
      </span>
    ) : variant === "bracket" ? (
      <span
        className={`relative inline-flex w-full sm:w-auto items-center justify-center gap-2.5 px-4 sm:px-5 py-3 border ${palette.border} text-[11px] sm:text-xs font-mono uppercase tracking-[0.14em] sm:tracking-[0.16em] transition-colors duration-300 ${
          tone === "light"
            ? "text-[#0F1D17] hover:bg-[#0F1D17] hover:text-[#F7F9F5]"
            : "text-[#F7F9F5] hover:bg-[#F7F9F5] hover:text-[#0F1D17]"
        }`}
      >
        <span className="pointer-events-none absolute -top-[1px] -left-[1px] h-2 w-2 border-t-2 border-l-2 border-[#1E6B45] transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1" />
        <span className="pointer-events-none absolute -top-[1px] -right-[1px] h-2 w-2 border-t-2 border-r-2 border-[#1E6B45] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
        <span className="pointer-events-none absolute -bottom-[1px] -left-[1px] h-2 w-2 border-b-2 border-l-2 border-[#1E6B45] transition-transform duration-300 group-hover:-translate-x-1 group-hover:translate-y-1" />
        <span className="pointer-events-none absolute -bottom-[1px] -right-[1px] h-2 w-2 border-b-2 border-r-2 border-[#1E6B45] transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1" />
        <span className="whitespace-nowrap">{children}</span>
        <span
          aria-hidden="true"
          className="inline-block transition-transform duration-300 group-hover:translate-x-1"
        >
          ↗
        </span>
      </span>
    ) : (
      <span
        className={`clip-chamfer relative inline-flex w-full sm:w-auto items-center justify-center gap-2.5 sm:gap-3 overflow-hidden px-4 sm:px-6 py-3 sm:py-3.5 text-[11px] sm:text-xs font-mono uppercase tracking-[0.14em] sm:tracking-[0.16em] ${palette.base}`}
      >
        <span
          aria-hidden="true"
          className={`absolute inset-0 -translate-x-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 ${palette.hoverSweep}`}
        />
        <span
          className={`relative z-10 inline-flex items-center gap-2.5 overflow-hidden h-4 leading-4 whitespace-nowrap ${palette.textHover}`}
        >
          <span className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
            {children}
          </span>
          <span
            aria-hidden="true"
            className="absolute left-0 top-full block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
          >
            {children}
          </span>
        </span>
        <span
          aria-hidden="true"
          className={`relative z-10 text-sm leading-none transition-transform duration-300 group-hover:translate-x-1 ${palette.textHover}`}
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
          className={`group inline-flex max-w-full cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E6B45] ${className}`}
        >
          {innerContent}
        </Link>
      );
    }

    return (
      <a
        href={href}
        className={`group inline-flex max-w-full cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E6B45] ${className}`}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      className={`group inline-flex max-w-full cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E6B45] disabled:opacity-50 ${className}`}
      {...props}
    >
      {innerContent}
    </button>
  );
}
