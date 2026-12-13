import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Shield, Users, Award, MapPin } from "lucide-react";
import PageBanner from "@src/components/PageBanner";
import ClientMarquee from "@src/components/ClientMarquee";
import CustomButton from "@src/components/CustomButton";
import { SITE_METADATA } from "@src/constants/siteContent";

export const metadata: Metadata = {
  title: "About Us — 12+ Years of Reliable Maintenance Since 2012",
  description:
    "MP Facilities Ltd has been delivering quality commercial and industrial facility management, generator, HVAC, MEP, and motor services across Nigeria since 2012.",
};

export default function AboutPage() {
  return (
    <div>
      <PageBanner
        eyebrow="About Us · 12+ Years Since 2012"
        title="Reliable Maintenance Professionals for Commercial & Industrial Needs"
        subtitle="MP Facilities Ltd has been delivering quality services since 2012 to numerous customers and clients all over Nigeria — backed by an experienced workforce committed to technical excellence."
        primaryCta={{ label: "Book a Service", href: "/book-service" }}
        secondaryCta={{ label: "Our Process", href: "/process" }}
        backgroundImage="/images/portfolio/mp-facilities-team.jpeg"
      />

      {/* Who Are We & What We Do */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto grid grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
          <div className="space-y-5 lg:col-span-6">
            <span className="eyebrow">Who Are We? · What We Do</span>
            <h2 className="font-display text-3xl font-bold text-[#21252f] sm:text-4xl">
              Delivering Quality Services Across Nigeria Since 2012
            </h2>
            <p className="text-base leading-relaxed text-[#484c50]">
              Our workforce is very experienced with a deep wealth of technical
              knowledge, as MP has created an atmosphere that fosters continuous
              knowledge transfer — yielding strong employee commitment and
              lasting brand loyalty from our customers.
            </p>
            <p className="text-base leading-relaxed text-[#484c50]">
              Our core services are rooted in Generators, Air Conditioners,
              Mechanical and Electrical Repairs, Building and Construction
              (Mechanical and Electrical Installation and Repairs), Facility
              Management, and Automobiles.
            </p>
            <p className="text-base leading-relaxed text-[#484c50]">
              MP&apos;s integrated programs — preventive, predictive and
              corrective maintenance, lifecycle engine management, and indoor
              air quality — work in conjunction with help desk call centers and
              work-order processing to deliver high-quality services that are
              safe, on time, and cost-effective.
            </p>

            {/* Why Choose Us? */}
            <div className="pt-3 space-y-3">
              <h3 className="font-display text-lg font-bold text-[#21252f]">
                Why Choose Us?
              </h3>
              <p className="text-sm text-[#484c50]">
                We show you our appreciation by going above and beyond, ensuring a
                flawless experience.
              </p>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  "Highly qualified staff",
                  "Honest and flat-rate pricing",
                  "100% satisfaction guaranteed",
                  "Expertise and professionalism",
                  "On-demand emergency services",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm font-medium text-[#21252f]"
                  >
                    <CheckCircle2 className="size-4 shrink-0 text-[#0f57fb]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#BFD1FF] shadow-xl lg:col-span-6">
            <Image
              src="/images/ceo-mp-facilities.jpeg"
              alt="MP Facilities Ltd Leadership & Engineering Excellence"
              fill
              className="object-cover object-top"
            />
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-[#ECEFF3] border-y border-[#21252f]/10 py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">
          <div className="mx-auto max-w-2xl text-center space-y-3">
            <span className="eyebrow">Our Core Values</span>
            <h2 className="font-display text-3xl font-bold text-[#21252f] sm:text-4xl">
              Built on Technical Depth &amp; Knowledge Transfer
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-[#BFD1FF]/60 bg-white p-7 shadow-sm space-y-3">
              <div className="inline-flex size-11 items-center justify-center rounded-xl bg-[#ECEFF3] text-[#0f57fb]">
                <Shield className="size-5" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#21252f]">
                Safe, Timely &amp; Cost-Effective
              </h3>
              <p className="text-sm leading-relaxed text-[#484c50]">
                Delivering high-quality services that are safe, timely, and
                cost-effective through integrated maintenance programs and
                critical support functions.
              </p>
            </div>

            <div className="rounded-3xl border border-[#BFD1FF]/60 bg-white p-7 shadow-sm space-y-3">
              <div className="inline-flex size-11 items-center justify-center rounded-xl bg-[#ECEFF3] text-[#0f57fb]">
                <Award className="size-5" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#21252f]">
                Experienced Technical Workforce
              </h3>
              <p className="text-sm leading-relaxed text-[#484c50]">
                Leveraging a highly experienced workforce with extensive
                technical knowledge to provide exceptional mechanical,
                electrical, and facility management services.
              </p>
            </div>

            <div className="rounded-3xl border border-[#BFD1FF]/60 bg-white p-7 shadow-sm space-y-3">
              <div className="inline-flex size-11 items-center justify-center rounded-xl bg-[#ECEFF3] text-[#0f57fb]">
                <Users className="size-5" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#21252f]">
                Knowledge Transfer &amp; High Standards
              </h3>
              <p className="text-sm leading-relaxed text-[#484c50]">
                Creating an environment that promotes knowledge transfer,
                resulting in a committed and skilled workforce dedicated to
                maintaining high standards and continuous improvement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Regional Footprint */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {SITE_METADATA.offices.map((office) => (
              <div
                key={office.city}
                className="rounded-3xl border border-[#BFD1FF]/70 bg-white p-8 shadow-sm space-y-3"
              >
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0f57fb]">
                  <MapPin className="size-4" />
                  <span>Regional Hub</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-[#21252f]">
                  {office.city}
                </h3>
                <p className="text-sm text-[#484c50]">{office.address}</p>
                <p className="text-sm font-semibold text-[#21252f]">
                  {office.phones.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClientMarquee />

      <section className="bg-[#181c24] py-16 text-white">
        <div className="container mx-auto flex flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 md:flex-row md:text-left lg:px-10">
          <div className="space-y-2">
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
              Partner With Nigeria&apos;s Trusted Maintenance Team
            </h2>
            <p className="text-sm text-white/75">
              Schedule a site audit, explore open engineering roles, or request an O&amp;M proposal.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/book-service">
              <CustomButton variant="primary" size="lg" rounded="full" withArrow>
                Book a Service
              </CustomButton>
            </Link>
            <Link href="/careers">
              <CustomButton variant="outline-light" size="lg" rounded="full">
                Explore Careers
              </CustomButton>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
