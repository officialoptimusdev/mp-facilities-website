"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUp, Phone, Mail, MapPin } from "lucide-react";
import { FOOTER_SECTIONS } from "@src/constants/navigation";
import { SITE_METADATA } from "@src/constants/siteContent";
import { cn } from "@src/lib/utils";

export default function Footer() {
  const [showMobileScrollTop, setShowMobileScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowMobileScrollTop(window.scrollY > 280);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#181c24] text-white">
      <div className="container mx-auto px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block">
              <div className="relative h-12 w-44">
                <Image
                  src="/images/logo/main-logo-hd.png"
                  alt="MP Facilities Ltd"
                  fill
                  className="object-contain object-left"
                />
              </div>
            </Link>

            <p className="max-w-xs text-xs leading-relaxed text-white/60">
              Reliable commercial &amp; industrial facility management, diesel
              generator O&amp;M, HVAC cooling, and MP-X Motor services across
              Nigeria since 2012.
            </p>

            <div className="space-y-2 pt-1 text-xs text-white/65">
              <div className="flex items-start gap-2">
                <MapPin className="size-3.5 shrink-0 text-[#0f57fb] mt-0.5" />
                <span>Lagos (Lekki HQ) · Abuja (Mabuchi)</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="size-3.5 shrink-0 text-[#0f57fb]" />
                <a
                  href="tel:+2347044149091"
                  className="hover:text-white transition-colors"
                >
                  Hotline: +234 704 414 9091
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="size-3.5 shrink-0 text-[#0f57fb]" />
                <a
                  href="tel:+2348023912122"
                  className="hover:text-white transition-colors"
                >
                  +234 802 391 2122
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="size-3.5 shrink-0 text-[#0f57fb]" />
                <a
                  href={`mailto:${SITE_METADATA.email}`}
                  className="hover:text-white transition-colors"
                >
                  {SITE_METADATA.email}
                </a>
              </div>
            </div>
          </div>

          {/* Right 3 Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            {FOOTER_SECTIONS.map((section) => (
              <div key={section.title} className="space-y-4">
                <h4 className="font-display text-sm font-semibold text-white">
                  {section.title}
                </h4>
                <ul className="space-y-2.5 text-xs text-white/60">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="transition-colors hover:text-[#BFD1FF]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Copyright Row — Scroll-to-Top Arrow on Left */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <div className="flex items-center gap-4">
            {/* Desktop Scroll-to-Top Button on the Left */}
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="hidden lg:inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-[#0f57fb] text-white shadow-lg transition hover:bg-[#0b46d4]"
            >
              <ArrowUp className="size-4" />
            </button>

            <p className="text-xs text-white/50 text-center sm:text-left">
              © {new Date().getFullYear()} {SITE_METADATA.legalName}. All Rights Reserved.
            </p>
          </div>
        </div>
      </div>

      {/* Mobile Scroll-to-Top Button: Left side, visible only when user scrolls */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll back to top"
        className={cn(
          "lg:hidden fixed left-4 bottom-20 z-40 inline-flex size-10 items-center justify-center rounded-full bg-[#0f57fb] text-white shadow-lg transition-all duration-300 hover:bg-[#0b46d4]",
          showMobileScrollTop
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-4 pointer-events-none"
        )}
      >
        <ArrowUp className="size-4" />
      </button>
    </footer>
  );
}
