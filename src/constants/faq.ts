export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqCategory {
  category: string;
  description: string;
  items: FaqItem[];
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    category: "General & Coverage",
    description: "Service reach, emergency dispatch, and onboarding with MP Facilities Ltd.",
    items: [
      {
        id: "coverage-nigeria",
        question: "Which regions of Nigeria does MP Facilities Ltd cover?",
        answer:
          "We operate primary engineering hubs in Lagos (Lekki HQ) and Abuja (Mabuchi Extension), with certified field engineers deployed across the South-West, South-South, South-East, and Northern regions of Nigeria for nationwide O&M contracts.",
      },
      {
        id: "emergency-response",
        question: "How fast is your 24/7 emergency technical dispatch?",
        answer:
          "For contracted O&M clients in Lagos and Abuja, our rapid-response dispatch teams target under 2–4 hours on-site arrival depending on SLA tier, with 24/7 telephone and remote helpdesk triage available immediately.",
      },
      {
        id: "sla-contracts",
        question: "Do you offer annual Operation & Maintenance (O&M) service contracts?",
        answer:
          "Yes. We structure tailored annual and multi-year O&M contracts combining Routine, Planned Preventive (PPM), and Corrective maintenance with guaranteed uptime benchmarks, spare parts management, and monthly performance reporting.",
      },
    ],
  },
  {
    category: "Generator & Power Services",
    description: "20kVA–1000kVA diesel generators, ATS panels, and leasing.",
    items: [
      {
        id: "gen-capacities",
        question: "What generator capacities and brands do you service and supply?",
        answer:
          "We sell, install, overhaul, and maintain diesel generators ranging from 20kVA to 1000kVA across major industrial brands including Caterpillar, Perkins, Cummins, SDMO, and FG Wilson.",
      },
      {
        id: "ats-sync",
        question: "Can MP Facilities install or upgrade ATS panels and synchronization systems?",
        answer:
          "Yes. Our electrical engineering team designs, installs, and commissions Automatic Transfer Switch (ATS) panels, multi-unit synchronization switchgear, and Deep Sea / ComAp controller upgrades.",
      },
      {
        id: "gen-leasing",
        question: "Do you provide short-term or long-term generator leasing?",
        answer:
          "Yes, we offer soundproof industrial generator leasing (such as 200kVA units and above) backed by full preventive maintenance and standby support.",
      },
    ],
  },
  {
    category: "HVAC & Air-Conditioner Services",
    description: "Central AC, industrial chillers, split units, coldrooms & mortuary cooling.",
    items: [
      {
        id: "hvac-types",
        question: "What types of cooling systems do your HVAC engineers handle?",
        answer:
          "We service and install Central AC plants, Industrial Chillers, VRF/VRV systems, Split and Window units, commercial Coldrooms, and Mortuary refrigeration units.",
      },
      {
        id: "ac-servicing-frequency",
        question: "How often should commercial air conditioners be serviced?",
        answer:
          "In Nigeria's tropical and high-dust operating environments, we recommend quarterly preventive servicing (every 3 months) for commercial offices and monthly filter/coil inspections for high-traffic healthcare, banking, or industrial facilities.",
      },
    ],
  },
  {
    category: "MP-X Motor & Fleet Services",
    description: "Corporate fleet maintenance, diagnostics, and collision repairs.",
    items: [
      {
        id: "fleet-contracts",
        question: "Does MP-X Motor Services handle corporate fleet maintenance?",
        answer:
          "Yes. We partner with corporate organizations to manage scheduled preventive fleet servicing, computerized OBD-II diagnostics, brake & suspension overhauls, ignition repairs, automotive A/C servicing, and collision/bodywork restoration.",
      },
      {
        id: "booking-process",
        question: "How do I book a service inspection or request a quote?",
        answer:
          "You can use our 3-step Book Service wizard (/book-service) to select your equipment type, preferred date, and facility location, or call our Lagos and Abuja dispatch lines directly.",
      },
    ],
  },
];

