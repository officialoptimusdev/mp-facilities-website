import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Building2, Factory, HeartPulse, Landmark, CheckCircle2 } from "lucide-react";
import PageBanner from "@src/components/PageBanner";
import CustomButton from "@src/components/CustomButton";
import { SITE_METADATA } from "@src/constants/siteContent";

export const metadata: Metadata = {
  title: "Our Clients — Enterprise & Institutional Partners",
  description:
    "Discover the leading manufacturing, healthcare, corporate, and public-sector organizations across Nigeria that trust MP Facilities Ltd.",
};

const CLIENT_DETAILS: Record<string, { sector: string; scope: string }> = {
  "7Up Bottling Company": {
    sector: "FMCG & Industrial Manufacturing",
    scope: "Commercial HVAC, Chiller & Preventive Cooling Maintenance",
  },
  NIMC: {
    sector: "Public Sector & National Identity",
    scope: "Critical Power Generator O&M & Facility Support",
  },
  "Avon Medical": {
    sector: "Healthcare & Clinical Facilities",
    scope: "24/7 Power Continuity, HVAC & Coldroom Reliability",
  },
  "Heirs Holdings": {
    sector: "Corporate & Financial Conglomerate",
    scope: "Integrated Facility Management & MEP Maintenance",
  },
  AICL: {
    sector: "Real Estate & Infrastructure",
    scope: "Diesel Power Plant & Central Cooling Operations",
  },
  APDC: {
    sector: "Property & Commercial Development",
    scope: "Planned Preventive Maintenance & Technical Audits",
  },
  "SAA West Africa": {
    sector: "Aviation & Regional Operations",
    scope: "Precision HVAC, Power & Fleet Maintenance Support",
  },
};

const SECTORS = [
  {
    icon: Factory,
    title: "Industrial & Manufacturing",
    description:
      "High-capacity diesel generator O&M, ATS synchronization, and process cooling for bottling plants and factories.",
  },
  {
    icon: HeartPulse,
    title: "Healthcare & Laboratories",
    description:
      "Zero-downtime power backup, clean indoor air quality, mortuary refrigeration, and medical coldrooms.",
  },
  {
    icon: Building2,
    title: "Commercial Real Estate",
    description:
      "End-to-end MEP maintenance, central AC servicing, and multi-tenant facility management.",
  },
  {
    icon: Landmark,
    title: "Public & Institutional",
    description:
      "Nationwide multi-site maintenance contracts across Lagos, Abuja, and all 36 states.",
  },
];

export default function ClientsPage() {
  return (
    <div>
      <PageBanner
        eyebrow="Our Clients"
        title="Trusted by Leading Enterprises Across Nigeria"
        subtitle="Since 2012, organizations in manufacturing, healthcare, finance, and the public sector have relied on MP Facilities Ltd for mission-critical uptime."
        primaryCta={{ label: "Become a Partner", href: "/book-service" }}
        secondaryCta={{ label: "View Our Portfolio", href: "/portfolio" }}
        backgroundImage="/images/portfolio/mp-facilities-team.jpeg"
      />

      {/* Client Cards Grid */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl space-y-3">
            <span className="eyebrow">Client Roster</span>
            <h2 className="font-display text-3xl font-bold text-[#21252f] sm:text-4xl">
              Organizations Powering Nigeria With MP Facilities
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SITE_METADATA.clients.map((client) => {
              const info = CLIENT_DETAILS[client.name] ?? {
                sector: "Enterprise Partner",
                scope: "Facility Management & Maintenance",
              };
              return (
                <div
                  key={client.name}
                  className="flex flex-col justify-between rounded-3xl border border-[#BFD1FF]/70 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="space-y-4">
                    <div className="relative h-16 w-40 rounded-xl bg-[#FBFCFF] p-2 border border-[#BFD1FF]/40">
                      <Image
                        src={client.logo}
                        alt={client.name}
                        fill
                        className="object-contain p-1.5"
                      />
                    </div>
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0f57fb]">
                        {info.sector}
                      </span>
                      <h3 className="mt-1 font-display text-xl font-bold text-[#21252f]">
                        {client.name}
                      </h3>
                      <p className="mt-2 text-sm text-[#484c50]">
                        {info.scope}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center gap-2 border-t border-[#BFD1FF]/40 pt-4 text-xs font-medium text-[#21252f]">
                    <CheckCircle2 className="size-4 text-[#0f57fb]" />
                    <span>Verified Enterprise Engagement</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Industry Sectors */}
      <section className="bg-[#ECEFF3] border-y border-[#21252f]/10 py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">
          <div className="mx-auto max-w-2xl text-center space-y-3">
            <span className="eyebrow">Industries We Serve</span>
            <h2 className="font-display text-3xl font-bold text-[#21252f] sm:text-4xl">
              Tailored SLAs for Every Operating Environment
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {SECTORS.map((sector) => {
              const Icon = sector.icon;
              return (
                <div
                  key={sector.title}
                  className="rounded-3xl border border-[#BFD1FF]/70 bg-white p-6 shadow-sm space-y-3"
                >
                  <div className="inline-flex size-11 items-center justify-center rounded-xl bg-[#f3f7ff] text-[#0f57fb]">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#21252f]">
                    {sector.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#484c50]">
                    {sector.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#181c24] py-16 text-white">
        <div className="container mx-auto flex flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 md:flex-row md:text-left lg:px-10">
          <div className="space-y-2">
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
              Ready to Upgrade Your Facility Reliability?
            </h2>
            <p className="text-sm text-white/75">
              Request a custom O&amp;M contract or book an engineering inspection today.
            </p>
          </div>
          <Link href="/book-service">
            <CustomButton variant="primary" size="lg" rounded="full" withArrow>
              Book a Service
            </CustomButton>
          </Link>
        </div>
      </section>
    </div>
  );
}

