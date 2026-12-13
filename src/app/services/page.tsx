import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Zap, Wind, Car, Wrench } from "lucide-react";
import PageBanner from "@src/components/PageBanner";
import CustomButton from "@src/components/CustomButton";
import { SERVICES_DATA } from "@src/constants/services";

export const metadata: Metadata = {
  title: "Our Services — Generator, HVAC & MP-X Motor Engineering",
  description:
    "Explore MP Facilities Ltd's core engineering divisions: 20kVA–1000kVA Diesel Generator O&M, Commercial Air-Conditioning & Chillers, and MP-X Motor fleet care.",
};

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  "generator-services": <Zap className="size-5 text-[#0f57fb]" />,
  "air-conditioner-services": <Wind className="size-5 text-[#0f57fb]" />,
  "mp-x-motor-services": <Car className="size-5 text-[#0f57fb]" />,
};

export default function ServicesOverviewPage() {
  return (
    <div>
      <PageBanner
        eyebrow="Our Services"
        title="Integrated Engineering & Facility Maintenance Divisions"
        subtitle="Specialized preventive, predictive, and corrective maintenance programs engineered for commercial, industrial, and institutional reliability across Nigeria."
        primaryCta={{ label: "Book a Service", href: "/book-service" }}
        secondaryCta={{ label: "Our Process", href: "/process" }}
        backgroundImage="/images/upgraded/industrial-power-hero.jpg"
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto space-y-16 px-4 sm:px-6 lg:px-10">
          {SERVICES_DATA.map((service, index) => {
            const isReversed = index % 2 === 1;
            return (
              <div
                key={service.slug}
                className="grid grid-cols-1 items-center gap-10 rounded-3xl border border-[#BFD1FF]/60 bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-12"
              >
                <div
                  className={`relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#f3f7ff] lg:col-span-6 ${
                    isReversed ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover"
                  />
                </div>

                <div
                  className={`space-y-5 lg:col-span-6 ${
                    isReversed ? "lg:order-1" : ""
                  }`}
                >
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#f3f7ff] px-3.5 py-1.5 text-xs font-semibold text-[#0f57fb]">
                    {SERVICE_ICONS[service.slug] ?? <Wrench className="size-4" />}
                    <span>{service.eyebrow}</span>
                  </div>

                  <h2 className="font-display text-2xl font-bold text-[#21252f] sm:text-3xl">
                    {service.title}
                  </h2>

                  <p className="text-sm leading-relaxed text-[#484c50] sm:text-base">
                    {service.summary}
                  </p>

                  <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {service.capabilities.slice(0, 6).map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2 text-xs font-medium text-[#21252f] sm:text-sm"
                      >
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#0f57fb]" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <Link href={`/services/${service.slug}`}>
                      <CustomButton variant="dark" size="md" rounded="full" withArrow>
                        Explore {service.shortTitle}
                      </CustomButton>
                    </Link>
                    <Link
                      href={`/book-service?service=${encodeURIComponent(service.shortTitle)}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0f57fb] hover:underline px-2 py-2"
                    >
                      <span>Book Now</span>
                      <ArrowRight className="size-4" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

