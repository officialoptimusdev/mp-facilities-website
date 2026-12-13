export interface JobPosting {
  slug: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  salaryRange: string;
  postedDate: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
}

export const JOB_POSTINGS: JobPosting[] = [
  {
    slug: "diesel-generator-field-engineer",
    title: "Diesel Generator Field Engineer",
    department: "Power Generation & O&M",
    location: "Lagos (Lekki / Victoria Island)",
    type: "Full-Time",
    experience: "3–5 Years",
    salaryRange: "Competitive + Field Allowance",
    postedDate: "December 2026",
    summary:
      "Lead routine, planned preventive, and corrective maintenance on 20kVA–1000kVA commercial diesel generators, ATS panels, and synchronization systems across enterprise client sites.",
    responsibilities: [
      "Execute scheduled preventive maintenance (PPM) and top-level engine overhauls on Caterpillar, Perkins, Cummins, and SDMO diesel generators.",
      "Diagnose electrical control faults, ATS changeover panels, AVR modules, and load-sharing synchronization units.",
      "Maintain accurate digital service logs, fuel consumption benchmarks, and work-order closure reports.",
      "Respond to 24/7 emergency dispatch callouts within agreed enterprise SLA response windows.",
      "Ensure strict adherence to HSE protocols, lockout/tagout procedures, and site safety standards.",
    ],
    requirements: [
      "HND or B.Eng. in Mechanical or Electrical Engineering (or equivalent City & Guilds / NABTEB certification).",
      "Minimum 3 years hands-on experience servicing 100kVA–1000kVA industrial diesel generators.",
      "Proficiency with Deep Sea, ComAp, or PowerWizard controller diagnostics.",
      "Valid Nigerian driver's license and willingness to travel across regional sites when required.",
    ],
    benefits: [
      "Comprehensive HMO medical coverage for staff and immediate family",
      "OEM-certified technical training and career progression tracks",
      "Performance bonuses and emergency callout allowances",
      "Company field service vehicle and diagnostic toolkit provided",
    ],
  },
  {
    slug: "hvac-chiller-specialist",
    title: "HVAC & Industrial Chiller Specialist",
    department: "HVAC & Cooling Systems",
    location: "Abuja (Mabuchi / Central District)",
    type: "Full-Time",
    experience: "3+ Years",
    salaryRange: "Competitive + Allowances",
    postedDate: "December 2026",
    summary:
      "Install, commission, and maintain central AC plants, industrial chillers, VRF systems, coldrooms, and healthcare refrigeration units for corporate and institutional facilities.",
    responsibilities: [
      "Perform precision coil cleaning, refrigerant pressure balancing, leak detection, and compressor diagnostics.",
      "Commission and maintain central air-conditioning plants, water-cooled chillers, and coldroom installations.",
      "Conduct indoor air quality (IAQ) audits and preventive filter replacement schedules.",
      "Collaborate with facility managers to reduce HVAC energy draw and optimize cooling performance.",
    ],
    requirements: [
      "Trade Test / Technical Diploma or B.Eng. in Mechanical / Refrigeration Engineering.",
      "Proven experience with commercial chillers, VRF/VRV systems, and split/package units.",
      "Strong understanding of electrical schematics, contactors, and inverter boards.",
      "Excellent client communication and safety compliance.",
    ],
    benefits: [
      "Health insurance (HMO) & pension contributions",
      "Structured annual leave and paid technical certifications",
      "Dedicated Abuja operations hub support",
    ],
  },
  {
    slug: "facility-operations-coordinator",
    title: "Facility Operations & Helpdesk Coordinator",
    department: "Facility Management",
    location: "Lagos (Lekki HQ)",
    type: "Full-Time",
    experience: "2–4 Years",
    salaryRange: "Competitive",
    postedDate: "December 2026",
    summary:
      "Coordinate work-order dispatch, SLA tracking, preventive maintenance calendars, and multi-site client reporting from our Lekki operations center.",
    responsibilities: [
      "Manage incoming client service tickets and dispatch field engineers across Lagos, Abuja, and regional hubs.",
      "Track SLA response times, spare-parts inventory, and work-order completion quality.",
      "Prepare monthly asset performance and uptime reports for enterprise O&M clients.",
      "Coordinate vendor procurement and equipment leasing schedules.",
    ],
    requirements: [
      "B.Sc. / HND in Engineering, Facilities Management, Operations, or related field.",
      "Experience with CMMS / work-order management tools and Microsoft Excel reporting.",
      "Strong organizational skills and calm, decisive communication under pressure.",
    ],
    benefits: [
      "HMO medical plan and annual performance incentives",
      "Modern Lekki HQ workspace with collaborative engineering team",
      "Clear growth path into Senior Facility Operations Manager",
    ],
  },
  {
    slug: "mpx-automotive-diagnostics-technician",
    title: "MP-X Automotive Diagnostics Technician",
    department: "MP-X Motor Services",
    location: "Lagos (Lekki Workshop)",
    type: "Full-Time",
    experience: "3+ Years",
    salaryRange: "Competitive + Workshop Bonus",
    postedDate: "December 2026",
    summary:
      "Deliver computerized OBD-II diagnostics, engine tuning, ignition repair, suspension/chassis work, and fleet preventive maintenance for corporate and private vehicles.",
    responsibilities: [
      "Run computerized fault-code diagnostics and electrical troubleshooting on modern passenger and commercial fleet vehicles.",
      "Execute scheduled oil, filter, brake, transmission, and automotive A/C servicing.",
      "Perform suspension, steering, and ignition system overhauls to OEM standards.",
      "Document inspection findings and quality-check vehicles prior to client handover.",
    ],
    requirements: [
      "Minimum 3 years in a modern automotive service center or fleet workshop.",
      "Hands-on proficiency with OBD-II diagnostic scanners and electrical multimeters.",
      "Detail-oriented work ethic with pride in clean, transparent repairs.",
    ],
    benefits: [
      "Modern diagnostic bays and OEM tooling",
      "HMO healthcare coverage and technical upskilling",
      "Productivity and quality-assurance bonuses",
    ],
  },
];

export function getJobBySlug(slug: string): JobPosting | undefined {
  return JOB_POSTINGS.find((j) => j.slug === slug);
}

