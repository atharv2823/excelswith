import React from "react";
import Link from "next/link";
import { ServiceItem, SERVICES } from "@/lib/services";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StageButton } from "@/components/StageButton";

interface ServicePageShellProps {
  service: ServiceItem;
  children: React.ReactNode;
}

export function ServicePageShell({ service, children }: ServicePageShellProps) {
  return (
    <div className="min-h-screen flex flex-col overflow-x-clip bg-[#F9FAF6] text-[#151912] font-serif font-bold">
      <Navbar />

      <main className="flex-1">
        {/* Direct Service Switcher Bar */}
        <div className="border-b border-[#151912]/8 bg-white">
          <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8 text-xs sm:text-sm">
            <Link
              href="/#services"
              className="inline-flex items-center gap-2 font-bold text-[#151912] hover:text-[#4E5C00] transition-colors"
            >
              <span aria-hidden="true">←</span>
              <span>All Services</span>
            </Link>

            <div className="flex flex-wrap items-center gap-1.5">
              {SERVICES.map((item) => {
                const active = item.slug === service.slug;
                return (
                  <Link
                    key={item.slug}
                    href={`/services/${item.slug}`}
                    className={`rounded-full px-3.5 py-1.5 border text-xs font-bold transition-all ${
                      active
                        ? "bg-[#AFCA07] text-[#151912] border-[#AFCA07] shadow-sm"
                        : "bg-[#F9FAF6] text-[#4A5244] border-[#151912]/10 hover:border-[#AFCA07] hover:text-[#151912]"
                    }`}
                  >
                    {item.index} · {item.shortTitle}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* Concise Page Header */}
        <section className="border-b border-[#151912]/8 studio-dots studio-aura">
          <div className="mx-auto max-w-[1400px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#AFCA07]/45 bg-[#AFCA07]/15 px-3.5 py-1 text-xs font-bold text-[#3F4B00]">
                {service.index} · {service.code} · {service.turnaround}
              </span>
              <h1 className="mt-4 text-4xl sm:text-5xl lg:text-[56px] font-bold leading-[1.04] tracking-[-0.03em] text-[#151912]">
                {service.title}
              </h1>
              <p className="mt-3 text-sm sm:text-base text-[#5D6E00]">
                {service.tagline}
              </p>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#4A5244]">
                {service.summary}
              </p>
            </div>

            <div className="shrink-0">
              <StageButton
                variant="ticket"
                tone="emerald"
                cueTag={service.code}
                href="/#commission-brief"
              >
                Book {service.shortTitle}
              </StageButton>
            </div>
          </div>
        </section>

        {/* Dedicated Service Section */}
        {children}
      </main>

      <Footer />
    </div>
  );
}
