import type { ServiceItem } from "@src/types/services";

export const SERVICES_DATA: ServiceItem[] = [
  {
    slug: "generator-services",
    title: "Generator Cleaning & Repairs",
    shortTitle: "Generator Services",
    eyebrow: "Power Generation · 20kVA – 1000kVA",
    heroTitle: "MP Generator Services",
    heroSubtitle:
      "MP’s approach in handling Diesel Generators is such that distance is not a barrier as we have our men scattered all over Nigeria covering the South-South, South-East, South-West and the Northern region.",
    summary:
      "Ranging from 20kVA to 1000kVA, we sell, repair, and engage in Operation & Maintenance service contracts with scheduled arrangements that suit your comfort — running Routine, Planned Preventive, and Corrective maintenance.",
    image: "/images/upgraded/hero-generator-isolated.jpg",
    gallery: [
      "/images/upgraded/hero-generator-isolated.jpg",
      "/images/05.jpeg",
      "/images/04.jpeg",
      "/images/services/generator-services-2.jpeg",
      "/images/portfolio/ats-generator-3.jpeg",
    ],
    capabilities: [
      "Diesel Generator Sales & Supply (20kVA – 1000kVA)",
      "Operation & Maintenance (O&M) Service Contracts",
      "Routine, Planned Preventive & Corrective Maintenance",
      "ATS Panel & Synchronization Installations",
      "Soundproof Caterpillar & SDMO Overhauls",
      "Generator Leasing (e.g., 200kVA Units)",
    ],
    benefits: [
      {
        title: "Capital Repairs Drastically Reduced",
        description:
          "Proactive servicing catches wear early and prevents costly catastrophic engine failures.",
      },
      {
        title: "Reduced Unscheduled Shutdowns",
        description:
          "Our operations and maintenance approach keeps critical power online when your business needs it.",
      },
      {
        title: "Prolonged Equipment Lifespan",
        description:
          "Structured lifecycle engine management extends the active operational years of your fleet.",
      },
      {
        title: "Power Performance Benchmarking",
        description:
          "Track fuel efficiency, load balancing, and uptime metrics across all sites.",
      },
      {
        title: "Prompt Technical Response",
        description:
          "Dedicated regional engineers across South-South, South-East, South-West, and Northern Nigeria.",
      },
      {
        title: "Enhanced Industrial Competitiveness",
        description:
          "Reliable power infrastructure lowers operating risk and protects production schedules.",
      },
    ],
  },
  {
    slug: "air-conditioner-services",
    title: "Air-Conditioner Services",
    shortTitle: "Air-Conditioner Services",
    eyebrow: "HVAC & Indoor Air Quality",
    heroTitle: "MP Air-Condition Services",
    heroSubtitle:
      "Quality indoor air service of different categories is of paramount importance to MP. We keep your cooling systems energy-efficient, clean, and performing at peak capacity.",
    summary:
      "Having the compressor cleaned, checking coolant levels, tightening connections, and lubricating moving parts are an important part of regular AC maintenance which MP Facilities gives detailed attention to — lowering utility bills and extending system life.",
    image: "/images/1.jpeg",
    gallery: [
      "/images/1.jpeg",
      "/images/10.jpeg",
      "/images/9.jpeg",
      "/images/new_august01.jpeg",
      "/images/new_august.jpeg",
    ],
    capabilities: [
      "Central AC Systems",
      "Industrial Chillers",
      "Split Unit Air Conditioners",
      "Window Unit Air Conditioners",
      "Coldroom Cooling Systems",
      "Mortuary Refrigeration Units",
    ],
    benefits: [
      {
        title: "Lower Utility & Energy Bills",
        description:
          "Clean coils, balanced refrigerant levels, and lubricated components reduce power draw significantly.",
      },
      {
        title: "Cleaner, Healthier Indoor Air",
        description:
          "Deep filter and evaporator cleaning removes dust, allergens, and microbial buildup.",
      },
      {
        title: "All-Capacity Installations",
        description:
          "From residential split units to commercial chillers, coldrooms, and central HVAC plants.",
      },
      {
        title: "Preventive Maintenance Plans",
        description:
          "Scheduled inspections prevent sudden mid-day cooling breakdowns in commercial spaces.",
      },
    ],
  },
  {
    slug: "mp-x-motor-services",
    title: "MP-X Motor Services",
    shortTitle: "MP-X Motor Services",
    eyebrow: "Automotive & Fleet Maintenance",
    heroTitle: "MP-X Motor Services",
    heroSubtitle:
      "MP Motors vehicle repairs and maintenance Services provides a preventive maintenance and repair solution that will decrease operating cost, reduce vehicle downtime, improve safety, and increase vehicle reliability.",
    summary:
      "Our state-of-the-art maintenance facility, experience, and expertise are geared towards providing low-cost, high-quality repairs and preventive maintenance for corporate fleets, retailers, distributors, and individual vehicles.",
    image: "/images/upgraded/fleet-isolated.jpg",
    gallery: [
      "/images/services/motor-servicing.jpeg",
      "/images/services/motor-ignition.jpeg",
      "/images/services/engine-services.jpeg",
    ],
    capabilities: [
      "Oil & Fluid Services",
      "Fuel Injection & Ignition Diagnosis and Repairs",
      "Chassis & Steering Repairs",
      "Tyre Inspection, Alignment & Repairs",
      "Automotive Climate Control & A/C",
      "Collision Repair for Cars, Pickups, Vans & SUVs",
    ],
    benefits: [
      {
        title: "Lower Fleet Operating Costs",
        description:
          "Preventive diagnostics catch mechanical issues before they escalate into major overhauls.",
      },
      {
        title: "Reduced Vehicle Downtime",
        description:
          "Streamlined bay workflows get commercial and executive vehicles back on the road faster.",
      },
      {
        title: "Warranty & After-Sale Follow-Up",
        description:
          "Our call desk monitors post-repair performance to ensure lasting reliability and satisfaction.",
      },
    ],
    processSteps: [
      {
        title: "First Stage — Diagnostic Testing",
        description:
          "Our team checks the vehicle thoroughly to identify the root cause of the issue and recommend exact repairs.",
      },
      {
        title: "Second Stage — Precision Repairs & Maintenance",
        description:
          "We repair damaged parts or perform scheduled preventive maintenance to protect against future wear.",
      },
      {
        title: "Third Stage — Transparent Settlement",
        description:
          "Clear, honest flat-rate payment upon completion of the approved scope of work.",
      },
      {
        title: "Final Stage — Warranty & After-Sale Care",
        description:
          "Flexible warranty packages backed by our call desk team monitoring post-service vehicle performance.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES_DATA.find((s) => s.slug === slug);
}

