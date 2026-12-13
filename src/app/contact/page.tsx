import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import PageBanner from "@src/components/PageBanner";
import BookingForm from "@src/components/BookingForm";
import { SITE_METADATA } from "@src/constants/siteContent";

export const metadata: Metadata = {
  title: "Contact & Book a Service",
  description:
    "Need to book an appointment or emergency facility maintenance help? Contact MP Facilities Ltd in Lagos or Abuja today.",
};

export default function ContactPage() {
  return (
    <div>
      <PageBanner
        eyebrow="Contact & Dispatch"
        title="Book an Appointment or Emergency Help"
        subtitle="Need to schedule generator O&M, air-conditioner servicing, or MP-X Motor diagnostics? Get in touch with us now and our representative will reach out to you soon."
        backgroundImage="/images/upgraded/mp-african-engineer-tools.jpg"
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto grid grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Office Details */}
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-2">
              <span className="eyebrow">Our Offices</span>
              <h2 className="font-display text-3xl font-bold text-[#21252f]">
                Reach Our Lagos &amp; Abuja Teams
              </h2>
              <p className="text-sm leading-relaxed text-[#484c50]">
                Looking for the most reliable facility maintenance company in
                Nigeria? Call any of our regional lines or submit the booking
                form.
              </p>
            </div>

            <div className="space-y-4">
              {SITE_METADATA.offices.map((office) => (
                <div
                  key={office.city}
                  className="rounded-2xl border border-[#BFD1FF]/70 bg-white p-6 shadow-sm space-y-3"
                >
                  <h3 className="font-display text-lg font-bold text-[#21252f]">
                    {office.city}
                  </h3>
                  <div className="flex items-start gap-3 text-sm text-[#484c50]">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-[#0f57fb]" />
                    <span>{office.address}</span>
                  </div>
                  <div className="flex items-start gap-3 text-sm text-[#484c50]">
                    <Phone className="mt-0.5 size-4 shrink-0 text-[#0f57fb]" />
                    <div className="flex flex-wrap gap-x-3 gap-y-1">
                      {office.phones.map((phone) => (
                        <a
                          key={phone}
                          href={`tel:${phone.replace(/[^0-9+]/g, "")}`}
                          className="font-medium text-[#21252f] hover:text-[#0f57fb]"
                        >
                          {phone}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              ))}

              <div className="rounded-2xl border border-[#BFD1FF]/70 bg-[#f3f7ff] p-6 space-y-3">
                <div className="flex items-center gap-3 text-sm text-[#21252f]">
                  <Phone className="size-4 shrink-0 text-[#0f57fb]" />
                  <a
                    href="tel:+2347044149091"
                    className="font-semibold hover:text-[#0f57fb]"
                  >
                    Hotline: +234 704 414 9091
                  </a>
                </div>
                <div className="flex items-center gap-3 text-sm text-[#21252f]">
                  <Mail className="size-4 shrink-0 text-[#0f57fb]" />
                  <a
                    href={`mailto:${SITE_METADATA.email}`}
                    className="font-semibold hover:text-[#0f57fb]"
                  >
                    {SITE_METADATA.email}
                  </a>
                </div>
                <div className="flex items-center gap-3 text-sm text-[#484c50]">
                  <Clock className="size-4 shrink-0 text-[#0f57fb]" />
                  <span>24/7 On-Demand Emergency Dispatch Available</span>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Form */}
          <div className="lg:col-span-7">
            <BookingForm formTitle="Contact & Service Booking" />
          </div>
        </div>
      </section>
    </div>
  );
}

