import type { Metadata } from "next";
import PageBanner from "@src/components/PageBanner";
import PortfolioGrid from "@src/components/Sections/Portfolio/PortfolioGrid";
import ClientMarquee from "@src/components/ClientMarquee";

export const metadata: Metadata = {
  title: "Our Portfolio — Engineering & Maintenance Projects",
  description:
    "Explore completed diesel generator, industrial AC, chiller, MEP, and fleet maintenance projects delivered by MP Facilities Ltd across Nigeria.",
};

export default function PortfolioPage() {
  return (
    <div>
      <PageBanner
        eyebrow="Proven Track Record"
        title="Our Portfolio & Delivered Projects"
        subtitle="From nationwide 135kVA SDMO & 800kVA generator O&M for NIMC to commercial HVAC maintenance for 7Up Bottling Company Plc."
        primaryCta={{ label: "Start a Project With Us", href: "/contact" }}
        backgroundImage="/images/portfolio/ats-generator-3.jpeg"
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <PortfolioGrid />
        </div>
      </section>

      <ClientMarquee />
    </div>
  );
}

