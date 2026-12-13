import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Plus } from "lucide-react";
import HeroBanner from "@src/components/Sections/Home/HeroBanner";
import HomeSolutionsTable from "@src/components/Sections/Home/HomeSolutionsTable";
import ClientMarquee from "@src/components/ClientMarquee";
import { SITE_METADATA } from "@src/constants/siteContent";

export const metadata: Metadata = {
  title: SITE_METADATA.title,
  description: SITE_METADATA.description,
};

export default function HomePage() {
  return (
    <div className="bg-[#ECEFF3]">
      {/* 1. Hero Section — Isolated Industrial Generator + Editorial Left */}
      <HeroBanner />

      {/* 2. Two-Column Split Feature Strip (Screenshot 1) */}
      <section className="bg-[#ECEFF3] py-20 border-b border-[#21252f]/15">
        <div className="container mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-0">
            {/* Left Feature: Generator Systems */}
            <div className="grid grid-cols-1 items-center gap-8 sm:grid-cols-12 lg:pr-10">
              <div className="relative aspect-square w-full sm:col-span-5">
                <Image
                  src="/images/upgraded/hero-generator-isolated.jpg"
                  alt="Diesel Generator O&M"
                  fill
                  className="object-contain mix-blend-multiply"
                />
              </div>
              <div className="sm:col-span-7 sm:border-l sm:border-[#21252f]/15 sm:pl-8 space-y-4">
                <h2 className="font-display text-2xl font-bold leading-snug text-[#21252f]">
                  Safe power &amp; generator O&amp;M
                </h2>
                <p className="text-sm leading-relaxed text-[#484c50]">
                  20kVA to 1000kVA diesel generator sales, ATS synchronization,
                  and scheduled preventive contracts across Nigeria.
                </p>
                <div className="border-t border-[#21252f]/15 pt-5">
                  <Link
                    href="/services/generator-services"
                    className="group inline-flex items-center gap-4"
                  >
                    <span className="inline-flex size-10 items-center justify-center rounded-full bg-[#0f57fb] text-white transition-transform group-hover:scale-105">
                      <Plus className="size-4" />
                    </span>
                    <span className="text-xs font-semibold text-[#21252f] leading-tight">
                      View more
                      <br />
                      about our services
                    </span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Feature: HVAC & Chillers */}
            <div className="grid grid-cols-1 items-center gap-8 sm:grid-cols-12 lg:pl-10">
              <div className="relative aspect-square w-full sm:col-span-5">
                <Image
                  src="/images/upgraded/chiller-isolated.jpg"
                  alt="Commercial HVAC & Chiller Services"
                  fill
                  className="object-contain mix-blend-multiply"
                />
              </div>
              <div className="sm:col-span-7 sm:border-l sm:border-[#21252f]/15 sm:pl-8 space-y-4">
                <h2 className="font-display text-2xl font-bold leading-snug text-[#21252f]">
                  Reliable HVAC &amp; chillers
                </h2>
                <p className="text-sm leading-relaxed text-[#484c50]">
                  Central AC plants, industrial chillers, split units, coldrooms,
                  and mortuary refrigeration maintained for peak efficiency.
                </p>
                <div className="border-t border-[#21252f]/15 pt-5">
                  <Link
                    href="/services/air-conditioner-services"
                    className="group inline-flex items-center gap-4"
                  >
                    <span className="inline-flex size-10 items-center justify-center rounded-full bg-[#0f57fb] text-white transition-transform group-hover:scale-105">
                      <Plus className="size-4" />
                    </span>
                    <span className="text-xs font-semibold text-[#21252f] leading-tight">
                      View more
                      <br />
                      about our services
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Expandable "Services / Solutions" Table (Screenshot 2) */}
      <HomeSolutionsTable />

      {/* 4. Asymmetric Split: "Stay on budget with our maintenance" + Wide Visual (Screenshot 3) */}
      <section className="bg-[#ECEFF3] py-20 md:py-28 border-b border-[#21252f]/15">
        <div className="container mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4 lg:border-r lg:border-[#21252f]/15 lg:pr-10 space-y-5">
              <span className="eyebrow">Why Choose Us</span>
              <h2 className="font-display text-3xl font-bold leading-tight text-[#21252f]">
                Stay on budget with honest, flat-rate maintenance
              </h2>
              <p className="text-sm leading-relaxed text-[#484c50]">
                We go above and beyond to ensure a flawless experience — with
                highly qualified technical staff, 100% satisfaction guaranteed,
                and on-demand emergency support across Nigeria.
              </p>
              <div className="border-t border-[#21252f]/15 pt-6">
                <Link
                  href="/process"
                  className="group inline-flex items-center gap-4"
                >
                  <span className="inline-flex size-10 items-center justify-center rounded-full bg-[#0f57fb] text-white transition-transform group-hover:scale-105">
                    <Plus className="size-4" />
                  </span>
                  <span className="text-xs font-semibold text-[#21252f] leading-tight">
                    View more
                    <br />
                    about our process
                  </span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#21252f]/10 shadow-lg">
                <Image
                  src="/images/upgraded/mp-african-engineer-tools.jpg"
                  alt="MP Facilities African Engineer Holding Maintenance Tools"
                  fill
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Split Metrics & Equipment Showcase (Screenshot 6) */}
      <section className="bg-[#ECEFF3] py-20 md:py-28 border-b border-[#21252f]/15">
        <div className="container mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-3 lg:border-r lg:border-[#21252f]/15 lg:pr-8 space-y-4">
              <h2 className="font-display text-3xl font-bold leading-tight text-[#21252f]">
                We provide the fastest technical dispatch
              </h2>
              <p className="text-sm leading-relaxed text-[#484c50]">
                Certified field teams stationed in Lagos, Abuja, and regional
                hubs across Nigeria for 24/7 rapid response.
              </p>
            </div>

            <div className="lg:col-span-9 space-y-12">
              <div className="relative aspect-[16/8] w-full">
                <Image
                  src="/images/upgraded/hero-generator-isolated.jpg"
                  alt="Industrial Power Generation Fleet"
                  fill
                  className="object-contain mix-blend-multiply"
                />
              </div>

              <div className="divide-y divide-[#21252f]/15 border-t border-b border-[#21252f]/15">
                <div className="grid grid-cols-12 items-center gap-4 py-7">
                  <div className="col-span-5 sm:col-span-4 font-display text-4xl font-bold text-[#21252f] sm:text-5xl">
                    12+ Yrs
                  </div>
                  <div className="col-span-5 sm:col-span-7 text-sm text-[#484c50]">
                    Delivering quality commercial &amp; industrial maintenance
                    services since 2012 to numerous clients across Nigeria.
                  </div>
                  <div className="col-span-2 sm:col-span-1 flex justify-end">
                    <Link
                      href="/about"
                      aria-label="Learn more about our history"
                      className="inline-flex size-10 items-center justify-center rounded-full bg-[#0f57fb] text-white hover:bg-[#0b46d4]"
                    >
                      <Plus className="size-4" />
                    </Link>
                  </div>
                </div>

                <div className="grid grid-cols-12 items-center gap-4 py-7">
                  <div className="col-span-5 sm:col-span-4 font-display text-4xl font-bold text-[#21252f] sm:text-5xl">
                    1,000+
                  </div>
                  <div className="col-span-5 sm:col-span-7 text-sm text-[#484c50]">
                    kVA diesel generator capacity supported alongside industrial
                    chillers, MEP systems, and corporate vehicle fleets.
                  </div>
                  <div className="col-span-2 sm:col-span-1 flex justify-end">
                    <Link
                      href="/portfolio"
                      aria-label="View our delivered projects"
                      className="inline-flex size-10 items-center justify-center rounded-full bg-[#0f57fb] text-white hover:bg-[#0b46d4]"
                    >
                      <Plus className="size-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. End-to-End Needs Showcase (Screenshot 5) */}
      <section className="bg-[#ECEFF3] py-20 md:py-28">
        <div className="container mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full max-w-lg mx-auto">
                <Image
                  src="/images/upgraded/chiller-isolated.jpg"
                  alt="End-to-End Facility Engineering"
                  fill
                  className="object-contain mix-blend-multiply"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <span className="eyebrow">Who Are We?</span>
              <h2 className="font-display text-3xl font-bold leading-tight text-[#21252f] sm:text-4xl">
                We have all your needs, from start to the very end.
              </h2>

              <div className="space-y-3 pt-2">
                <h3 className="font-display text-lg font-bold text-[#21252f]">
                  Integrated Programs &amp; 24/7 Work-Order Support
                </h3>
                <p className="max-w-md text-sm leading-relaxed text-[#484c50]">
                  Our preventive, predictive, and corrective maintenance,
                  lifecycle engine management, and indoor air quality programs —
                  paired with our help desk call centers — deliver safe, on-time,
                  and cost-effective engineering support.
                </p>
              </div>

              <div className="border-t border-[#21252f]/15 pt-6 max-w-md">
                <Link
                  href="/book-service"
                  className="group inline-flex items-center gap-4"
                >
                  <span className="inline-flex size-10 items-center justify-center rounded-full bg-[#0f57fb] text-white transition-transform group-hover:scale-105">
                    <Plus className="size-4" />
                  </span>
                  <span className="text-xs font-semibold text-[#21252f] leading-tight">
                    Book a service
                    <br />
                    with our engineers
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Logos Strip */}
      <ClientMarquee />
    </div>
  );
}
