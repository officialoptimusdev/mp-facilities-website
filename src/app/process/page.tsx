import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ShieldCheck, Activity, Wrench } from "lucide-react";
import PageBanner from "@src/components/PageBanner";
import CustomButton from "@src/components/CustomButton";
import { PROCESS_STEPS, MAINTENANCE_PROGRAMS } from "@src/constants/process";

export const metadata: Metadata = {
  title: "Our Process — How We Deliver Zero-Downtime Maintenance",
  description:
    "Discover MP Facilities Ltd's 4-stage engineering process: technical site audits, custom O&M SLAs, certified field execution, and 24/7 lifecycle benchmarking.",
};

export default function ProcessPage() {
  return (
    <div>
      <PageBanner
        eyebrow="What We Do · Our Process"
        title="Structured Engineering Workflow for Peak Asset Uptime"
        subtitle="From initial diagnostic audits to 24/7 emergency dispatch, our four-phase methodology eliminates unplanned shutdowns across generators, HVAC plants, and fleets."
        primaryCta={{ label: "Book a Site Audit", href: "/book-service" }}
        secondaryCta={{ label: "View Our Services", href: "/services" }}
        backgroundImage="/images/hero/ac-repairman.jpeg"
      />

      {/* 4-Step Engineering Workflow */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl space-y-3">
            <span className="eyebrow">4-Stage Execution</span>
            <h2 className="font-display text-3xl font-bold text-[#21252f] sm:text-4xl">
              How We Take Your Facility From Reactive to Reliable
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.stepNumber}
                className="flex flex-col justify-between rounded-3xl border border-[#BFD1FF]/70 bg-white p-8 shadow-sm transition hover:shadow-lg"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-[#0f57fb] font-display text-lg font-bold text-white">
                      {step.stepNumber}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#0f57fb]">
                      {step.subtitle}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#21252f]">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#484c50]">
                    {step.description}
                  </p>
                </div>

                <ul className="mt-6 space-y-2.5 border-t border-[#BFD1FF]/40 pt-5">
                  {step.deliverables.map((item) => (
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
            ))}
          </div>
        </div>
      </section>

      {/* Maintenance Programs */}
      <section className="bg-[#ECEFF3] border-y border-[#21252f]/10 py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">
          <div className="mx-auto max-w-2xl text-center space-y-3">
            <span className="eyebrow">Maintenance Tiers</span>
            <h2 className="font-display text-3xl font-bold text-[#21252f] sm:text-4xl">
              Three Integrated Maintenance Programs
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {MAINTENANCE_PROGRAMS.map((program, idx) => {
              const Icon =
                idx === 0 ? ShieldCheck : idx === 1 ? Activity : Wrench;
              return (
                <div
                  key={program.title}
                  className="rounded-3xl border border-[#BFD1FF]/70 bg-white p-7 shadow-sm space-y-4"
                >
                  <div className="inline-flex size-11 items-center justify-center rounded-xl bg-[#f3f7ff] text-[#0f57fb]">
                    <Icon className="size-5" />
                  </div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#0f57fb]">
                    {program.badge}
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#21252f]">
                    {program.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#484c50]">
                    {program.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quality & Safety Split */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto grid grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#BFD1FF] shadow-xl lg:col-span-6">
            <Image
              src="/images/upgraded/industrial-power-hero.jpg"
              alt="Industrial Power & Switchgear Inspection"
              fill
              className="object-cover"
            />
          </div>
          <div className="space-y-5 lg:col-span-6">
            <span className="eyebrow">HSE &amp; Quality Assurance</span>
            <h2 className="font-display text-3xl font-bold text-[#21252f] sm:text-4xl">
              Built on Safety, OEM Standards &amp; Measurable SLAs
            </h2>
            <p className="text-base leading-relaxed text-[#484c50]">
              Every field technician follows strict Health, Safety &amp; Environment
              (HSE) lockout/tagout protocols, calibrated torque and pressure testing,
              and digital sign-off checklists before any asset is returned to load.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/book-service">
                <CustomButton variant="primary" size="md" rounded="full" withArrow>
                  Schedule an Inspection
                </CustomButton>
              </Link>
              <Link href="/faq">
                <CustomButton variant="outline" size="md" rounded="full">
                  Read Process FAQs
                </CustomButton>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
