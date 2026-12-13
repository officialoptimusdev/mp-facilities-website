import type { Metadata } from "next";
import { Phone, ShieldCheck, Clock, MapPin } from "lucide-react";
import PageBanner from "@src/components/PageBanner";
import BookingWizard from "@src/components/BookingWizard";
import { SITE_METADATA } from "@src/constants/siteContent";

export const metadata: Metadata = {
  title: "Book a Service — 3-Step Engineering Dispatch",
  description:
    "Schedule generator O&M, air-conditioner servicing, or MP-X Motor diagnostics in 3 simple steps across Lagos, Abuja, and nationwide Nigeria.",
};

export default function BookServicePage({
  searchParams,
}: {
  searchParams?: { service?: string };
}) {
  return (
    <div>
      <PageBanner
        eyebrow="Book a Service"
        title="Schedule Engineering Dispatch in 3 Simple Steps"
        subtitle="Select your equipment division, choose your facility location and preferred date, and confirm your request with our Lagos & Abuja dispatch center."
        backgroundImage="/images/upgraded/industrial-power-hero.jpg"
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto grid grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-8">
            <BookingWizard initialService={searchParams?.service} />
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-3xl border border-[#BFD1FF]/70 bg-[#f3f7ff] p-7 space-y-5">
              <span className="eyebrow">Direct Dispatch</span>
              <h2 className="font-display text-xl font-bold text-[#21252f]">
                Need Immediate Emergency Help?
              </h2>
              <p className="text-sm leading-relaxed text-[#484c50]">
                For urgent generator shutdowns or critical chiller failures, call
                our 24/7 engineering desk directly.
              </p>

              <div className="space-y-4 pt-2">
                <div className="rounded-2xl bg-[#181c24] p-4 text-white space-y-1">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#BFD1FF]">
                    24/7 Emergency Hotline
                  </p>
                  <a
                    href="tel:+2347044149091"
                    className="inline-flex items-center gap-2 text-sm font-bold text-white hover:text-[#BFD1FF]"
                  >
                    <Phone className="size-4 text-[#0f57fb]" />
                    <span>+234 704 414 9091</span>
                  </a>
                </div>

                {SITE_METADATA.offices.map((office) => (
                  <div
                    key={office.city}
                    className="rounded-2xl bg-white p-4 border border-[#BFD1FF]/60 space-y-1.5"
                  >
                    <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0f57fb]">
                      <MapPin className="size-3.5" />
                      {office.city}
                    </p>
                    <p className="text-xs text-[#484c50]">{office.address}</p>
                    <div className="flex flex-wrap gap-x-3 gap-y-1 pt-1">
                      {office.phones.map((p) => (
                        <a
                          key={p}
                          href={`tel:${p.replace(/[^0-9+]/g, "")}`}
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#21252f] hover:text-[#0f57fb]"
                        >
                          <Phone className="size-3 text-[#0f57fb]" />
                          {p}
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-2 border-t border-[#BFD1FF]/60 pt-4 text-xs text-[#21252f]">
                <div className="flex items-center gap-2 font-medium">
                  <ShieldCheck className="size-4 text-[#0f57fb]" />
                  <span>OEM-grade parts &amp; certified technicians</span>
                </div>
                <div className="flex items-center gap-2 font-medium">
                  <Clock className="size-4 text-[#0f57fb]" />
                  <span>Same-day emergency triage in Lagos &amp; Abuja</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

