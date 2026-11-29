export interface ServiceMetric {
  label: string;
  value: string;
}

export interface ServiceDeliverable {
  code: string;
  title: string;
  detail: string;
}

export interface ServicePhase {
  step: string;
  window: string;
  action: string;
}

export interface ServiceItem {
  slug: string;
  index: string;
  code: string;
  title: string;
  shortTitle: string;
  channel: string;
  tagline: string;
  summary: string;
  heroImage: string;
  heroAlt: string;
  leadName: string;
  leadRole: string;
  turnaround: string;
  precisionStat: string;
  metrics: ServiceMetric[];
  deliverables: ServiceDeliverable[];
  workflow: ServicePhase[];
  equipmentOrStandards: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "production-services",
    index: "01",
    code: "SVC-01",
    title: "Production Services",
    shortTitle: "Production Services",
    channel: "CH-01 // SHOW CALLER",
    tagline: "End-to-end live show execution, scenic build, and SMPTE cue calling.",
    summary:
      "We take full ownership of the live floor—from custom architectural scenic fabrication and stage decks to writing the minute-by-minute Show Bible and calling every lighting, audio, and speaker cue down to the second.",
    heroImage: "/images/hero-stage.jpg",
    heroAlt: "Architectural summit stage prepared for ExcelSheet live production",
    leadName: "Meera Deshmukh",
    leadRole: "Executive Show Caller & Producer",
    turnaround: "14–18h Load-In",
    precisionStat: "±0.2s Cue Sync",
    metrics: [
      { label: "Shows Called", value: "340+" },
      { label: "Cue Sync Tolerance", value: "±0.2s" },
      { label: "On-Time Turnover", value: "99.8%" },
      { label: "Core Stage Crew", value: "16–48" },
    ],
    deliverables: [
      {
        code: "PROD-01",
        title: "Show Bible & Cue-to-Cue Scripting",
        detail:
          "Color-coded master run-of-show documents synchronizing stage managers, camera directors, audio FOH, and speaker escorts.",
      },
      {
        code: "PROD-02",
        title: "Architectural Scenic & Stage Fabrication",
        detail:
          "Custom milled oak, brushed steel, and acoustic-baffle stage builds engineered for fast modular assembly and zero visible cable clutter.",
      },
      {
        code: "PROD-03",
        title: "Speaker Coaching & Rehearsal Direction",
        detail:
          "Structured technical walkthroughs, confidence-monitor pacing, and backstage green-room cueing so executives walk on calm.",
      },
      {
        code: "PROD-04",
        title: "Multi-Room Flips & Parallel Tracks",
        detail:
          "Rapid daytime-to-gala room turnovers executed in under 75 minutes using pre-patched stage wagons and silent rolling risers.",
      },
    ],
    workflow: [
      {
        step: "01",
        window: "T-60 Days",
        action: "Creative brief translation into 1:50 scenic CAD and show flow.",
      },
      {
        step: "02",
        window: "T-14 Days",
        action: "Master Show Bible lock, redundancy mapping, and vendor patch lists.",
      },
      {
        step: "03",
        window: "T-24 Hours",
        action: "Scenic deck load-in, safety sign-off, and full cue-to-cue rehearsal.",
      },
      {
        step: "04",
        window: "T+00:00",
        action: "Live 5-channel show calling from doors open through quiet strike.",
      },
    ],
    equipmentOrStandards: [
      "SMPTE Timecode Synced Calling",
      "Modular Timber & Steel Scenic Decks",
      "5-Channel Clear-Com Intercom Matrix",
      "Dual-Redundant Playback Show Deck",
    ],
  },
  {
    slug: "consultancy-service",
    index: "02",
    code: "SVC-02",
    title: "Consultancy Service",
    shortTitle: "Consultancy Service",
    channel: "CH-03 // SPATIAL & STRATEGY",
    tagline: "Feasibility audits, CAD site surveys, budget architecture, and risk planning.",
    summary:
      "Before contracts are signed or venues are locked, ExcelSheet consultants audit technical feasibility, laser-scan venues, model guest sightlines and crowd density, and build transparent line-item production budgets.",
    heroImage: "/images/production-gala.jpg",
    heroAlt: "Heritage limestone hall surveyed and planned for architectural event staging",
    leadName: "Nadia Al-Mansoor",
    leadRole: "Lead Spatial & Stage Architect",
    turnaround: "5-Day Audit",
    precisionStat: "100% Sightline CAD",
    metrics: [
      { label: "Venues Audited", value: "210+" },
      { label: "Budget Variance", value: "< 1.8%" },
      { label: "Permit Approval", value: "100%" },
      { label: "CAD Accuracy", value: "±2 mm" },
    ],
    deliverables: [
      {
        code: "CONS-01",
        title: "Venue Technical Feasibility & Laser Scan",
        detail:
          "3D LiDAR room capture verifying ceiling rigging capacity, freight lift limits, acoustic decay (RT60), and 3-phase power availability.",
      },
      {
        code: "CONS-02",
        title: "Zero-Based Production Budgeting & RFPs",
        detail:
          "Line-item vendor cost auditing and technical RFP authoring so your procurement team compares apples-to-apples bids.",
      },
      {
        code: "CONS-03",
        title: "Crowd Flow & Egress Simulation",
        detail:
          "Ingress bottleneck modeling, ADA accessibility mapping, and emergency evacuation routing certified for municipal fire marshals.",
      },
      {
        code: "CONS-04",
        title: "Executive Advisory & Contingency Trees",
        detail:
          "Weather-pivot plans, broadcast failover protocols, and union labor schedules structured into clear decision matrices.",
      },
    ],
    workflow: [
      {
        step: "01",
        window: "Week 01",
        action: "On-site architectural survey, power audit, and stakeholder workshops.",
      },
      {
        step: "02",
        window: "Week 02",
        action: "Sightline CAD, acoustic simulation, and crowd-flow density modeling.",
      },
      {
        step: "03",
        window: "Week 03",
        action: "Vendor RFP scoring, budget optimization, and compliance dossier.",
      },
      {
        step: "04",
        window: "Handover",
        action: "Production-ready blueprint package ready for internal or ExcelSheet build.",
      },
    ],
    equipmentOrStandards: [
      "3D LiDAR Architectural Scanning",
      "PE-Stamped Load & Ballast Audits",
      "Municipal Fire & Acoustic Compliance",
      "Line-Item Vendor Bid Benchmarking",
    ],
  },
  {
    slug: "logistics-services",
    index: "03",
    code: "SVC-03",
    title: "Logistics Services",
    shortTitle: "Logistics Services",
    channel: "CH-05 // DOCK & STRIKE",
    tagline: "Freight marshalling, customs carnets, dock choreography, and zero-waste strike.",
    summary:
      "Great creative fails without disciplined back-of-house logistics. Our operations team schedules every freight dock slot, clears international ATA carnets, manages VIP ground transport, and executes silent overnight strikes.",
    heroImage: "/images/backstage-crew.jpg",
    heroAlt: "ExcelSheet production logistics and backstage technical operations desk",
    leadName: "Claire Vance",
    leadRole: "Operations, Permitting & Strike Chief",
    turnaround: "4h Quiet Strike",
    precisionStat: "99.8% Dock On-Time",
    metrics: [
      { label: "Freight Trucks / Show", value: "Up to 32" },
      { label: "Dock Window Delay", value: "0 Min" },
      { label: "Material Recovery", value: "96%" },
      { label: "Clearance Rate", value: "100%" },
    ],
    deliverables: [
      {
        code: "LOG-01",
        title: "Loading Dock & Freight Marshalling",
        detail:
          "Timed yard-to-dock vehicle sequencing with live radio dispatch so roadcases land directly in their assembly zone.",
      },
      {
        code: "LOG-02",
        title: "Cross-Border Freight & ATA Carnets",
        detail:
          "Customs documentation, bonded air-freight tracking, and climate-controlled staging for high-value scenic and AV hardware.",
      },
      {
        code: "LOG-03",
        title: "VIP Fleet & Credentialed Escort Routing",
        detail:
          "Staggered tarmac-to-green-room transport, security perimeter coordination, and discreet holding lounges for keynote guests.",
      },
      {
        code: "LOG-04",
        title: "Zero-Waste Strike & Asset Manifest",
        detail:
          "Catalogued modular timber reuse, verified floral composting, and spotless pre-dawn venue handover sign-offs.",
      },
    ],
    workflow: [
      {
        step: "01",
        window: "T-45 Days",
        action: "Master freight manifest, customs carnet filing, and municipal permits.",
      },
      {
        step: "02",
        window: "T-07 Days",
        action: "Dock slot reservations, union crew calls, and VIP fleet routing locked.",
      },
      {
        step: "03",
        window: "Load-In",
        action: "Staged bay marshalling, forklift safety zone control, and case storage.",
      },
      {
        step: "04",
        window: "T+04 Hours",
        action: "Reverse-sequence load-out, waste sorting, and facility handover.",
      },
    ],
    equipmentOrStandards: [
      "Timed Yard-to-Dock Dispatch Grid",
      "ATA Carnet & Bonded Freight Tracking",
      "ISO-Aligned Safety & Rigging Permits",
      "Zero-Waste Strike Recovery Protocol",
    ],
  },
  {
    slug: "event-technology",
    index: "04",
    code: "SVC-04",
    title: "Event Technology",
    shortTitle: "Event Technology",
    channel: "CH-04 // DIGITAL & INGRESS",
    tagline: "Smart RFID/NFC ingress, live translation, audience telemetry, and hybrid streaming.",
    summary:
      "We deploy invisible, reliable event technology that removes friction rather than adding screens. From 74-guest-per-minute NFC check-in corridors to multi-language AI/human interpretation and redundant live broadcast pipelines.",
    heroImage: "/images/hero-stage.jpg",
    heroAlt: "Connected event technology and high-throughput digital stage environment",
    leadName: "Rohan Kulkarni",
    leadRole: "Director of Guest Flow & Event Systems",
    turnaround: "74 Pax / Min",
    precisionStat: "99.99% Uptime",
    metrics: [
      { label: "Check-In Speed", value: "74 Pax/Min" },
      { label: "Network Uptime", value: "99.99%" },
      { label: "Translation Tracks", value: "Up to 8" },
      { label: "Avg Queue Wait", value: "< 45s" },
    ],
    deliverables: [
      {
        code: "TECH-01",
        title: "Contactless RFID / NFC Credentialing",
        detail:
          "Sub-second badge printing, QR/NFC turnstile gating, and automated VIP arrival alerts routed straight to floor captains.",
      },
      {
        code: "TECH-02",
        title: "High-Density Wi-Fi 6E & Fiber Backbone",
        detail:
          "Isolated VLANs separating show-control Dante/NDI traffic, broadcast uplinks, press desks, and 5,000+ attendee devices.",
      },
      {
        code: "TECH-03",
        title: "Live Captioning & Multi-Language Audio",
        detail:
          "Low-latency headset and smartphone audio distribution across up to 8 simultaneous interpretation channels.",
      },
      {
        code: "TECH-04",
        title: "Real-Time Room Telemetry & Hybrid Broadcast",
        detail:
          "Live occupancy counters, Q&A moderation consoles, and multi-CDN 4K streaming with hardware failover encoders.",
      },
    ],
    workflow: [
      {
        step: "01",
        window: "T-30 Days",
        action: "Registration API integration, badge architecture, and RF spectrum plan.",
      },
      {
        step: "02",
        window: "T-05 Days",
        action: "Pre-staged network switches, kiosk provisioning, and offline fallback.",
      },
      {
        step: "03",
        window: "T-24 Hours",
        action: "Load stress-test across fiber rings, check-in scanners, and stream keys.",
      },
      {
        step: "04",
        window: "Live Show",
        action: "On-site NOC monitoring with real-time throughput and attendance dashboards.",
      },
    ],
    equipmentOrStandards: [
      "Dual-ISP + Starlink Failover Uplinks",
      "Offline-First Local Check-In Sync",
      "Dedicated Dante / NDI Show VLANs",
      "Encrypted Attendee Data Compliance",
    ],
  },
  {
    slug: "av-services",
    index: "05",
    code: "SVC-05",
    title: "AV (Audio Video) Services",
    shortTitle: "AV (Audio Video)",
    channel: "CH-02 // AV & RIGGING",
    tagline: "Line-array acoustics, theatrical lighting plots, 4K projection, and camera switching.",
    summary:
      "Room-tuned sound and architectural light define how an audience feels a keynote or gala. Our AV engineers design time-aligned line arrays, glare-free 2700K–5600K lighting washes, fine-pitch visual canvases, and broadcast camera packages.",
    heroImage: "/images/backstage-crew.jpg",
    heroAlt: "Front of house audio video mixing console and stage lighting control",
    leadName: "Tomasz Kowalski",
    leadRole: "Technical Director & Master Rigger",
    turnaround: "0.0dB RF Drop",
    precisionStat: "0.75s RT60 Tuned",
    metrics: [
      { label: "Dante Bus Channels", value: "128+" },
      { label: "RF Dropouts", value: "0.0%" },
      { label: "Lighting Universes", value: "24 DMX" },
      { label: "Video Latency", value: "< 2 Frames" },
    ],
    deliverables: [
      {
        code: "AV-01",
        title: "Acoustic Prediction & Line-Array Tuning",
        detail:
          "3D acoustic room modeling, cardioid subwoofer arrays, and delay-tower alignment for crystal-clear speech intelligibility in hard rooms.",
      },
      {
        code: "AV-02",
        title: "Dual-Redundant RF & Mixing Consoles",
        detail:
          "Coordinated wireless mic spectrum management, dual mirrored digital consoles, and hot-backup capsules for every keynote mic.",
      },
      {
        code: "AV-03",
        title: "Architectural & Theatrical Lighting Design",
        detail:
          "High-CRI tungsten and tunable-white LED plots sculpted for both in-room atmosphere and flicker-free broadcast cameras.",
      },
      {
        code: "AV-04",
        title: "Fine-Pitch LED, Projection & Multi-Cam Switching",
        detail:
          "Pixel-accurate media servers, redundant 4K switchers, confidence timers, and manned cinema-lens PTZ & jib camera teams.",
      },
    ],
    workflow: [
      {
        step: "01",
        window: "T-30 Days",
        action: "Acoustic EASE modeling, DMX lighting plot, and signal flow schematic.",
      },
      {
        step: "02",
        window: "T-48 Hours",
        action: "Truss rigging, PA fly-in, and fine-pitch LED wall calibration.",
      },
      {
        step: "03",
        window: "T-06 Hours",
        action: "Pink-noise room sweep, RF frequency scan, and camera color-match.",
      },
      {
        step: "04",
        window: "Show Run",
        action: "Live FOH audio mixing, lighting cues, and multi-cam ISO recording.",
      },
    ],
    equipmentOrStandards: [
      "Primary + Secondary Dante Fiber Audio",
      "High-CRI Broadcast-Safe Lighting",
      "EASE 3D Acoustic Coverage Modeling",
      "Dual-Engine 4K Media Servers",
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
