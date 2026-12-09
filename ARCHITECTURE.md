# ExcelSwith — Project Architecture & Theme Guide

> **Living Agent & Developer Reference**  
> Whenever you add, move, rename, or remove files/routes or change theme colors, fonts, or global CSS classes, **update this file in the same task** so project understanding stays current.

---

## 1. Tech Stack & Commands

- **Framework**: Next.js `16.4.6` (App Router, Turbopack, `cacheComponents` & `experimental.agentFeedback` enabled)
- **UI**: React `19.3.0` + Tailwind CSS v4 (`@tailwindcss/turbopack` `4.3.3`)
- **Motion**: `gsap` `^3.15.1` + `@gsap/react` `^2.1.2`
- **Language & Quality**: TypeScript `^5`, ESLint `^9` (`eslint-config-next`)
- **Common Commands** (Windows PowerShell — run separately or with `;`, not `&&`):
  - `npm run dev` — start local dev server
  - `npm run build` — compile production build and pre-render static routes
  - `npm run lint` — run ESLint across the repository
  - `npx tsc --noEmit` — run TypeScript type check (if routes change, run `npx --no-install next typegen` first)

---

## 2. Folder & File Structure

```text
excelswith/
├── AGENTS.md                         # Next.js agent rules + repo maintenance pointer
├── ARCHITECTURE.md                   # This living folder-structure, routing, and theme doc
├── eslint.config.mjs                 # ESLint configuration
├── next.config.ts                    # Next.js config
├── package.json                      # Dependencies and npm scripts
├── tsconfig.json                     # TypeScript config (@/* -> repo root)
│
├── app/                              # Next.js App Router pages & global setup
│   ├── favicon.ico
│   ├── globals.css                   # Theme variables, font overrides, grid patterns, animations
│   ├── layout.tsx                    # Root layout wrapping children in <ExcelSwitchLoader light> + global <BackToTop />
│   ├── page.tsx                      # Landing page (Hero -> Services -> About -> Blueprint -> Timeline -> Dossiers -> Brief)
│   └── services/                     # Five direct static service routes (no [slug] wrapper)
│       ├── production-services/page.tsx
│       ├── consultancy-service/page.tsx
│       ├── logistics-services/page.tsx
│       ├── event-technology/page.tsx
│       └── av-services/page.tsx
│
├── components/                       # Shared landing & UI components
│   ├── Navbar.tsx                    # Top floating bar, home scroll-spy, Services mega-tray, Cmd/Ctrl+K logic
│   ├── HeroStage.tsx                 # Hero stage banner + GSAP animations & stage visual cards
│   ├── HeroStage.css                 # Hero-specific visual/card CSS
│   ├── ServicesSection.tsx           # Landing page `#services` 5-card grid with Explore links
│   ├── AboutCompany.tsx              # `#about-company` company overview + performance strip
│   ├── VenueBlueprint.tsx            # `#venue-blueprint` interactive floorplan / GSAP spatial showcase
│   ├── RunOfShowTimeline.tsx         # `#run-of-show` live event timeline section
│   ├── ProductionDossiers.tsx        # `#production-dossiers` showcase cards
│   ├── CommissionBrief.tsx           # `#commission-brief` interactive project brief / inquiry form
│   ├── Footer.tsx                    # Site footer with watermark styling
│   ├── StageButton.tsx               # Reusable pill CTA (`chamfer`, `ticket`, `bracket`) supporting <Link> for `/` hrefs
│   ├── BackToTop.tsx                 # Global floating bottom-right scroll-to-top button with circular scroll progress ring
│   ├── ExcelSwitchLoader.jsx         # Initial studio page loader wrapper
│   ├── ExcelSwitchLoader.css         # Loader transition styles
│   └── services/                     # Service-page shell & dedicated interactive per-service sections
│       ├── ServicePageShell.tsx      # Shared Navbar, `← All Services` + 5-service switcher pills, concise header, Footer
│       ├── ProductionServicesSection.tsx   # SMPTE Cue Stack Simulator + 75-min Room Flip slider
│       ├── ConsultancyServiceSection.tsx   # Engineering Audit Matrix + Zero-Based Budget Allocation
│       ├── LogisticsServicesSection.tsx    # Dock Bay Dispatch (`BAY A`–`BAY D`) + 96% Recovery & Strike matrix
│       ├── EventTechnologySection.tsx      # NFC/RFID Turnstile Throughput Calculator + VLAN Spine & 8-lang switcher
│       └── AvServicesSection.tsx           # Acoustic Profiles + Dual-Redundant Failover + DMX Kelvin Wash preview
│
├── lib/
│   └── services.ts                   # `ServiceItem`, `SERVICES` catalog (5 services), `getServiceBySlug()`
│
└── public/                           # Static images & brand assets
    ├── ES-LOGO.jpg
    ├── delegate_meeting.webp
    ├── grand_exibhition.webp
    ├── keynote_sessions.webp
    ├── live_production.webp
    ├── *.svg                         # Utility icons (`file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`)
    └── images/                       # Staging photography (`backstage-crew.jpg`, `hero-stage.jpg`, `production-gala.jpg`)
```

---

## 3. Routing & Navigation Map

### Pages (All Static App Router Routes)
| Route | Page Component | Dedicated Content Section |
| --- | --- | --- |
| `/` | `app/page.tsx` | Full landing flow (`HeroStage` → `ServicesSection` → `AboutCompany` → `VenueBlueprint` → `RunOfShowTimeline` → `ProductionDossiers` → `CommissionBrief`) |
| `/services/production-services` | `app/services/production-services/page.tsx` | `ServicePageShell` + `ProductionServicesSection` |
| `/services/consultancy-service` | `app/services/consultancy-service/page.tsx` | `ServicePageShell` + `ConsultancyServiceSection` |
| `/services/logistics-services` | `app/services/logistics-services/page.tsx` | `ServicePageShell` + `LogisticsServicesSection` |
| `/services/event-technology` | `app/services/event-technology/page.tsx` | `ServicePageShell` + `EventTechnologySection` |
| `/services/av-services` | `app/services/av-services/page.tsx` | `ServicePageShell` + `AvServicesSection` |

### Landing Page Section Anchors (`Navbar.tsx` scroll-spy IDs)
1. `#hero-console` (`HeroStage`)
2. `#services` (`ServicesSection` — each card's `Explore` button routes to `/services/<slug>`)
3. `#about-company` (`AboutCompany`)
4. `#venue-blueprint` (`VenueBlueprint`)
5. `#run-of-show` (`RunOfShowTimeline`)
6. `#production-dossiers` (`ProductionDossiers`)
7. `#commission-brief` (`CommissionBrief`)

> **Important architectural convention**: There is intentionally **no** `ServiceDetailView.tsx` or `app/services/[slug]/page.tsx`. Every service route renders `ServicePageShell` directly wrapping its dedicated section component.

---

## 4. Theme & Design System (`app/globals.css`)

### Color Palette
- **Light Studio Surfaces (Primary Canvas)**:
  - Canvas background (`--bg-canvas`): `#F9FAF6`
  - Card / pure white surface (`--bg-surface`): `#FFFFFF`
  - Subtle surface (`--bg-subtle`): `#F1F3EB`
  - Soft off-white card surface: `#FAFBF7`
  - Muted tint (`--bg-muted`): `#E6EADC`
- **Ink & Neutrals**:
  - Primary dark ink (`--ink-primary`): `#151912`
  - Secondary body ink (`--ink-secondary`): `#4A5244`
  - Muted label ink (`--ink-muted`): `#707968`
  - Subtle / strong hairlines (`--rule-subtle` / `--rule-strong`): `rgba(21, 25, 18, 0.08)` / `rgba(21, 25, 18, 0.16)`
- **Brand Lime / Olive Accents**:
  - Primary lime accent (`--accent-lime`): `#AFCA07` (used for active nav pills, focus rings, highlight borders, dot indicators, button fills)
  - Bright telemetry lime (used on dark surfaces): `#D7EC4F`
  - High-contrast lime-on-light text: `#3F4B00`, `#4E5C00`, `#5D6E00`, `#7D9100`
- **Dark Telemetry Panels**:
  - Console card backgrounds: `#151912` (accented by `#D7EC4F` badges/metrics and `white/5` or `white/10` borders)

### Typography
- Configured globally in `app/globals.css` (`@theme` and `@layer base`) and `app/layout.tsx`:
  - All font stacks (`--font-display`, `--font-sans`, `--font-mono`, `--font-serif`) resolve to `Georgia, "Times New Roman", serif`.
  - All Tailwind font-weight tokens (`--font-weight-thin` through `--font-weight-black`) are normalized to `700` (Bold), giving a unified editorial serif-bold appearance across headings, body, and telemetry labels.
  - Base font size on `html` is `16px`; selection highlight uses `bg-[#AFCA07] text-[#151912]`.

### Visual Textures & Utility Animations (`app/globals.css`)
- **Background patterns**: `.studio-dots`, `.studio-grid`, `.studio-aura`, `.blueprint-grid`
- **Motion utilities** (with `prefers-reduced-motion: reduce` fallbacks):
  - `.animate-curtain` (`stageCurtainWipe`)
  - `.animate-split-flap` (`splitFlapReveal`)
  - `.animate-beam-sway`, `.animate-beam-sway-counter`
  - `.animate-marquee`
  - `.animate-blueprint-stroke`
  - `.animate-beacon`

---

## 5. Change Log Guidelines for Future Edits

Whenever modifying this repository:
1. **Folder / File Changes**: Update the tree in Section 2 and the route table in Section 3 whenever adding, deleting, or renaming pages or components.
2. **Theme / Style Changes**: Update Section 4 whenever modifying CSS variables, colors, font stacks/weights, or utility animations in `app/globals.css`, `app/layout.tsx`, or core UI primitives (`StageButton.tsx`, `ServicePageShell.tsx`).
3. **Verification**: Run `npx tsc --noEmit`, `npm run lint` (or targeted `eslint`), and `npm run build` after structural or theme updates.
