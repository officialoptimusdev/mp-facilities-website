import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import PageBanner from "@src/components/PageBanner";
import BookingForm from "@src/components/BookingForm";
import { SERVICES_DATA, getServiceBySlug } from "@src/constants/services";

export function generateStaticParams() {
  return SERVICES_DATA.map((service) => ({ slug: service.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const service = getServiceBySlug(params.slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.title,
    description: service.heroSubtitle,
  };
}

export default function ServiceDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const service = getServiceBySlug(params.slug);
  if (!service) notFound();

  return (
    <div>
      <PageBanner
        eyebrow={service.eyebrow}
        title={service.heroTitle}
        subtitle={service.heroSubtitle}
        primaryCta={{ label: "Book This Service", href: "#book-service" }}
        secondaryCta={{ label: "View Portfolio", href: "/portfolio" }}
        backgroundImage={service.image}
      />

      {/* Overview & Capabilities */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto grid grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-6">
            <span className="eyebrow">Service Scope</span>
            <h2 className="font-display text-3xl font-bold text-[#21252f]">
              {service.title}
            </h2>
            <p className="text-base leading-relaxed text-[#484c50]">
              {service.summary}
            </p>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {service.capabilities.map((cap) => (
                <div
                  key={cap}
                  className="flex items-start gap-2.5 rounded-xl border border-[#BFD1FF]/50 bg-[#FBFCFF] p-3.5 text-sm font-medium text-[#21252f]"
                >
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#0f57fb]" />
                  <span>{cap}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            {service.gallery.slice(0, 4).map((img, i) => (
              <div
                key={img + i}
                className="relative aspect-square overflow-hidden rounded-2xl border border-[#BFD1FF]/60 bg-[#f3f7ff] shadow-sm"
              >
                <Image
                  src={img}
                  alt={`${service.title} ${i + 1}`}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-[#f3f7ff] py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2">
            <span className="eyebrow">Key Advantages</span>
            <h2 className="font-display text-3xl font-bold text-[#21252f]">
              Benefits of Choosing MP Facilities
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {service.benefits.map((b) => (
              <div
                key={b.title}
                className="rounded-2xl border border-[#BFD1FF]/60 bg-white p-6 shadow-sm space-y-2"
              >
                <h3 className="font-display text-lg font-bold text-[#21252f]">
                  {b.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#484c50]">
                  {b.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Steps (e.g. MP-X Motors 4-Stage Approach) */}
      {service.processSteps && (
        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl space-y-2">
              <span className="eyebrow">Our Approach</span>
              <h2 className="font-display text-3xl font-bold text-[#21252f]">
                4-Stage Diagnostic &amp; Warranty Workflow
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {service.processSteps.map((step, idx) => (
                <div
                  key={step.title}
                  className="rounded-2xl border border-[#BFD1FF]/60 bg-white p-6 shadow-sm space-y-3"
                >
                  <span className="inline-flex size-9 items-center justify-center rounded-full bg-[#0f57fb] font-display text-sm font-bold text-white">
                    {idx + 1}
                  </span>
                  <h3 className="font-display text-base font-bold text-[#21252f]">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#484c50]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Direct Booking Section */}
      <section id="book-service" className="py-16 md:py-24">
        <div className="container mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center space-y-2">
            <span className="eyebrow">Schedule Inspection</span>
            <h2 className="font-display text-3xl font-bold text-[#21252f]">
              Book {service.shortTitle}
            </h2>
            <p className="text-sm text-[#484c50]">
              Need urgent support or a scheduled maintenance contract? Send us
              your details below or visit our{" "}
              <Link href="/contact" className="font-semibold text-[#0f57fb] underline">
                Contact Page
              </Link>
              .
            </p>
          </div>
          <BookingForm
            defaultService={service.shortTitle}
            formTitle={`${service.shortTitle} Booking`}
          />
        </div>
      </section>
    </div>
  );
}

