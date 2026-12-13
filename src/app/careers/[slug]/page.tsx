import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Briefcase,
  CheckCircle2,
  MapPin,
  Clock,
  Award,
} from "lucide-react";
import PageBanner from "@src/components/PageBanner";
import CareerApplicationForm from "@src/components/CareerApplicationForm";
import { JOB_POSTINGS, getJobBySlug } from "@src/constants/careers";

export function generateStaticParams() {
  return JOB_POSTINGS.map((job) => ({ slug: job.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const job = getJobBySlug(params.slug);
  if (!job) return { title: "Role Not Found" };
  return {
    title: `${job.title} — Careers`,
    description: job.summary,
  };
}

export default function JobDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const job = getJobBySlug(params.slug);
  if (!job) notFound();

  return (
    <div>
      <PageBanner
        eyebrow={job.department}
        title={job.title}
        subtitle={job.summary}
        backgroundImage="/images/hero/mp-services-man.webp"
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">
          <Link
            href="/careers"
            className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#0f57fb] hover:underline"
          >
            <ArrowLeft className="size-4" />
            <span>Back to All Open Positions</span>
          </Link>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Job Specification */}
            <div className="space-y-10 lg:col-span-7">
              <div className="grid grid-cols-2 gap-4 rounded-3xl border border-[#BFD1FF]/70 bg-[#f3f7ff] p-6 sm:grid-cols-4">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#484c50]">
                    Location
                  </span>
                  <p className="mt-1 flex items-center gap-1.5 text-sm font-bold text-[#21252f]">
                    <MapPin className="size-4 shrink-0 text-[#0f57fb]" />
                    <span>{(job.location.split("(")[0] ?? job.location).trim()}</span>
                  </p>
                </div>
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#484c50]">
                    Type
                  </span>
                  <p className="mt-1 flex items-center gap-1.5 text-sm font-bold text-[#21252f]">
                    <Clock className="size-4 shrink-0 text-[#0f57fb]" />
                    <span>{job.type}</span>
                  </p>
                </div>
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#484c50]">
                    Experience
                  </span>
                  <p className="mt-1 flex items-center gap-1.5 text-sm font-bold text-[#21252f]">
                    <Briefcase className="size-4 shrink-0 text-[#0f57fb]" />
                    <span>{job.experience}</span>
                  </p>
                </div>
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#484c50]">
                    Compensation
                  </span>
                  <p className="mt-1 flex items-center gap-1.5 text-sm font-bold text-[#21252f]">
                    <Award className="size-4 shrink-0 text-[#0f57fb]" />
                    <span>Competitive</span>
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="font-display text-2xl font-bold text-[#21252f]">
                  Key Responsibilities
                </h2>
                <ul className="space-y-3">
                  {job.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#484c50]"
                    >
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#0f57fb]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <h2 className="font-display text-2xl font-bold text-[#21252f]">
                  Qualifications &amp; Requirements
                </h2>
                <ul className="space-y-3">
                  {job.requirements.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#484c50]"
                    >
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#0f57fb]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <h2 className="font-display text-2xl font-bold text-[#21252f]">
                  Benefits &amp; Support
                </h2>
                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {job.benefits.map((item) => (
                    <li
                      key={item}
                      className="rounded-2xl border border-[#BFD1FF]/60 bg-white p-4 text-sm font-medium text-[#21252f]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Application Form */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-8">
                <CareerApplicationForm
                  jobTitle={job.title}
                  location={job.location}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
