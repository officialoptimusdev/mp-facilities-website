export interface ProcessStep {
  stepNumber: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: "01",
    title: "Technical Site Audit & Diagnostics",
    subtitle: "Baseline Asset Assessment",
    description:
      "Every engagement begins with a comprehensive on-site engineering audit. Our specialists inspect your generators, HVAC chillers, MEP distribution boards, or fleet assets to establish baseline health, load profiles, and risk points.",
    deliverables: [
      "Full asset register & nameplate verification",
      "Thermal, load-bank & refrigerant pressure baseline",
      "Criticality & spare-parts gap report",
    ],
  },
  {
    stepNumber: "02",
    title: "Custom SLA & Maintenance Architecture",
    subtitle: "Routine, Preventive & Predictive",
    description:
      "We design a tailored Operation & Maintenance (O&M) schedule aligned with your operating hours — balancing Routine checks, Planned Preventive Maintenance (PPM), and Predictive diagnostics to eliminate unplanned downtime.",
    deliverables: [
      "Customized quarterly/monthly PPM calendar",
      "Defined SLA response & resolution times",
      "Transparent flat-rate or contract pricing",
    ],
  },
  {
    stepNumber: "03",
    title: "Certified Field Execution",
    subtitle: "Nationwide Engineering Dispatch",
    description:
      "Our Lagos, Abuja, and regional engineering teams execute work orders using OEM-grade parts, calibrated diagnostic tools, and strict HSE lockout/tagout safety compliance.",
    deliverables: [
      "OEM-compliant servicing & calibration",
      "Digital work-order sign-off & checklist",
      "Zero-disruption scheduling around peak hours",
    ],
  },
  {
    stepNumber: "04",
    title: "Benchmarking, Reporting & 24/7 Support",
    subtitle: "Continuous Lifecycle Optimization",
    description:
      "After every service cycle, our helpdesk compiles uptime metrics, fuel/energy efficiency trends, and lifecycle recommendations — backed by 24/7 emergency dispatch whenever you need us.",
    deliverables: [
      "Monthly uptime & energy efficiency scorecards",
      "Lifecycle overhaul & replacement forecasting",
      "24/7 emergency technical hotline access",
    ],
  },
];

export const MAINTENANCE_PROGRAMS = [
  {
    badge: "Program 01",
    title: "Routine Maintenance",
    description:
      "Scheduled daily/weekly operational checks, fluid & filter inspections, belt tensioning, and cleanliness protocols that keep critical assets running smoothly.",
  },
  {
    badge: "Program 02",
    title: "Planned Preventive Maintenance (PPM)",
    description:
      "Time- and run-hour-based servicing including oil/coolant changes, coil descaling, electrical torque checks, and calibration before wear causes failure.",
  },
  {
    badge: "Program 03",
    title: "Corrective & Emergency Overhaul",
    description:
      "Rapid root-cause fault isolation, component replacement, top-end engine rebuilds, and emergency dispatch to restore operations with minimal downtime.",
  },
];

