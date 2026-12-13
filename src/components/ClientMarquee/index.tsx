"use client";

import React from "react";
import Image from "next/image";
import { SITE_METADATA } from "@src/constants/siteContent";

export default function ClientMarquee() {
  const logos = [...SITE_METADATA.clients, ...SITE_METADATA.clients];

  return (
    <section className="border-y border-[#21252f]/10 bg-[#ECEFF3] py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center">
        <span className="eyebrow">Trusted Across Nigeria</span>
        <h2 className="mt-2 font-display text-xl font-bold text-[#21252f] sm:text-2xl">
          Our Clients &amp; Institutional Partners
        </h2>
      </div>

      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#ECEFF3] to-transparent sm:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#ECEFF3] to-transparent sm:w-28" />

        <div className="animate-marquee items-center gap-8 sm:gap-12">
          {logos.map((client, idx) => (
            <div
              key={`${client.name}-${idx}`}
              className="flex h-20 w-44 shrink-0 items-center justify-center rounded-2xl border border-[#BFD1FF]/50 bg-white p-4 shadow-sm transition-transform hover:scale-105"
            >
              <div className="relative h-12 w-full">
                <Image
                  src={client.logo}
                  alt={client.name}
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

