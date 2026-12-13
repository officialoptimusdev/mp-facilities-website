import Link from "next/link";
import { ArrowRight, Home, Wrench, CalendarCheck, PhoneCall } from "lucide-react";
import CustomButton from "@src/components/CustomButton";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-[#181c24] text-white min-h-[78vh] flex items-center py-20">
      <div className="pointer-events-none absolute -top-24 right-0 size-[420px] rounded-full bg-[#0f57fb]/20 blur-[140px]" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#BFD1FF]/25 bg-[#0f57fb]/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#BFD1FF]">
            <span className="size-2 rounded-full bg-[#0f57fb]" />
            Error 404 · Route Not Found
          </span>

          <h1 className="font-display text-7xl font-bold tracking-tight text-white sm:text-8xl">
            4<span className="text-[#0f57fb]">0</span>4
          </h1>

          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
            This Page Is Offline or Has Been Relocated
          </h2>

          <p className="text-base leading-relaxed text-white/75">
            The resource you requested could not be found. Use the quick links
            below or the left navigation rail to return to active MP Facilities
            pages.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link href="/">
              <CustomButton variant="primary" size="lg" rounded="full" withArrow>
                Back to Home
              </CustomButton>
            </Link>
            <Link href="/book-service">
              <CustomButton variant="outline-light" size="lg" rounded="full">
                Book a Service
              </CustomButton>
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-8 sm:grid-cols-4 text-left">
            {[
              { href: "/", label: "Home", icon: Home },
              { href: "/services", label: "Our Services", icon: Wrench },
              { href: "/book-service", label: "Book Service", icon: CalendarCheck },
              { href: "/contact", label: "Contact", icon: PhoneCall },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-[#0f57fb]/60 hover:bg-white/[0.08]"
                >
                  <Icon className="size-5 text-[#0f57fb]" />
                  <p className="mt-2 flex items-center justify-between text-xs font-semibold text-white">
                    <span>{item.label}</span>
                    <ArrowRight className="size-3.5 opacity-60 transition-transform group-hover:translate-x-0.5" />
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
