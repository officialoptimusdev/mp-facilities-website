import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Briefcase, Clock, ArrowRight } from "lucide-react";
import PageBanner from "@src/components/PageBanner";
import CustomButton from "@src/components/CustomButton";
import { JOB_POSTINGS } from "@src/constants/careers";

export const metadata: Metadata = {
  title: "Careers & Job Openings — Join MP Facilities Ltd",
  description:
    "Explore engineering, generator technician, HVAC specialist, and operations career opportunities at MP Facilities Ltd in Lagos and Abuja.",
};

export default function CareersPage() {
  return (
    <div>
      <PageBanner
        eyebrow="Careers at MP Facilities"
        title="Build Your Engineering Career With Nigeria's Reliability Leader"
        subtitle="We hire certified field engineers, HVAC specialists, automotive diagnostics technicians, and operations coordinators committed to technical excellence."
        primaryCta={{ label: "View Open Roles", href: "#open-roles" }}
        backgroundImage="/images/hero/mp-services-man.webp"
      />

      <section id="open-roles" className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl space-y-3">
            <span className="eyebrow">Open Positions</span>
            <h2 className="font-display text-3xl font-bold text-[#21252f] sm:text-4xl">
              Current Engineering &amp; Operations Roles
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {JOB_POSTINGS.map((job) => (
              <div
                key={job.slug}
                className="flex flex-col justify-between rounded-3xl border border-[#BFD1FF]/70 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#0f57fb]">
                    <span className="rounded-full bg-[#f3f7ff] px-3 py-1">
                      {job.department}
                    </span>
                    <span className="rounded-full border border-[#BFD1FF]/60 px-3 py-1 text-[#484c50]">
                      {job.type}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-bold text-[#21252f]">
                    {job.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-[#484c50]">
                    {job.summary}
                  </p>

                  <div className="flex flex-wrap gap-4 pt-1 text-xs text-[#484c50]">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="size-3.5 text-[#0f57fb]" />
                      {job.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Briefcase className="size-3.5 text-[#0f57fb]" />
                      {job.experience}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="size-3.5 text-[#0f57fb]" />
                      Posted {job.postedDate}
                    </span>
                  </div>
                </div>

                <div className="mt-6 border-t border-[#BFD1FF]/40 pt-5">
                  <Link href={`/careers/${job.slug}`}>
                    <CustomButton variant="dark" size="md" rounded="full" withArrow>
                      View Role &amp; Apply
                    </CustomButton>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

