import type { Metadata } from "next";
import Link from "next/link";
import { PhoneCall, Mail } from "lucide-react";
import PageBanner from "@src/components/PageBanner";
import CustomButton from "@src/components/CustomButton";
import { FAQ_CATEGORIES } from "@src/constants/faq";
import { SITE_METADATA } from "@src/constants/siteContent";

export const metadata: Metadata = {
  title: "FAQ — Frequently Asked Questions",
  description:
    "Find answers to common questions about MP Facilities Ltd's generator O&M contracts, HVAC & chiller servicing, MP-X Motor fleet care, and 24/7 dispatch.",
};

export default function FaqPage() {
  return (
    <div>
      <PageBanner
        eyebrow="Frequently Asked Questions"
        title="Answers on SLAs, Dispatch & Maintenance Programs"
        subtitle="Everything facility managers and enterprise clients need to know about working with MP Facilities Ltd across Nigeria."
        primaryCta={{ label: "Book a Service", href: "/book-service" }}
        secondaryCta={{ label: "Contact Support", href: "/contact" }}
        backgroundImage="/images/hero/mp-services-man.webp"
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto grid grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
          {/* Left Accordion Groups */}
          <div className="space-y-12 lg:col-span-8">
            {FAQ_CATEGORIES.map((group, groupIndex) => {
              const headingId = `faq-cat-${groupIndex}`;
              return (
                <section
                  key={group.category}
                  aria-labelledby={headingId}
                  className="space-y-5"
                >
                  <div className="space-y-1.5 border-b border-[#BFD1FF]/60 pb-3">
                    <h2
                      id={headingId}
                      className="font-display text-2xl font-bold text-[#21252f]"
                    >
                      {group.category}
                    </h2>
                    <p className="text-sm text-[#484c50]">{group.description}</p>
                  </div>

                  <div className="space-y-3">
                    {group.items.map((item, idx) => (
                      <details
                        key={item.id}
                        open={groupIndex === 0 && idx === 0}
                        className="mp-faq-details group rounded-2xl border border-[#BFD1FF]/70 bg-white shadow-sm transition-colors open:border-[#0f57fb]"
                      >
                        <summary className="mp-faq-summary flex cursor-pointer items-center gap-3 px-6 py-4 text-base font-semibold text-[#21252f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f57fb] rounded-2xl">
                          <span>{item.question}</span>
                        </summary>
                        <div className="mp-faq-content px-6 pb-5 pt-1 text-sm leading-relaxed text-[#484c50]">
                          <p>{item.answer}</p>
                        </div>
                      </details>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>

          {/* Right Sticky Help Card */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-8 rounded-3xl border border-[#BFD1FF]/80 bg-[#181c24] p-8 text-white space-y-5 shadow-xl">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#BFD1FF]">
                <span className="size-2 rounded-full bg-[#0f57fb]" />
                Direct Engineering Desk
              </span>
              <h3 className="font-display text-2xl font-bold text-white">
                Still Have a Technical Question?
              </h3>
              <p className="text-sm leading-relaxed text-white/75">
                Speak directly with our Lagos or Abuja engineering coordinators
                for custom O&amp;M proposals or urgent troubleshooting.
              </p>

              <div className="space-y-3 pt-2 text-sm">
                <a
                  href="tel:+2347044149091"
                  className="flex items-center gap-2.5 font-semibold text-white hover:text-[#BFD1FF]"
                >
                  <PhoneCall className="size-4 text-[#0f57fb]" />
                  <span>Hotline: +234 704 414 9091</span>
                </a>
                <a
                  href="tel:+2348023912122"
                  className="flex items-center gap-2.5 font-semibold text-white hover:text-[#BFD1FF]"
                >
                  <PhoneCall className="size-4 text-[#0f57fb]" />
                  <span>+234 802 391 2122</span>
                </a>
                <a
                  href={`mailto:${SITE_METADATA.email}`}
                  className="flex items-center gap-2.5 text-white/80 hover:text-white"
                >
                  <Mail className="size-4 text-[#0f57fb]" />
                  <span>{SITE_METADATA.email}</span>
                </a>
              </div>

              <div className="pt-3">
                <Link href="/book-service" className="block">
                  <CustomButton
                    variant="primary"
                    size="md"
                    rounded="full"
                    withArrow
                    className="w-full justify-center"
                  >
                    Book a Service
                  </CustomButton>
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

