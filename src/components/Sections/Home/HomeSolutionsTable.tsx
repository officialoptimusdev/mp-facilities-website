"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, Minus } from "lucide-react";

const SOLUTIONS = [
  {
    id: "pricing",
    title: "Transparent Flat-Rate Pricing",
    summary: "Clear, predictable O&M retainers and upfront diagnostic quotes.",
    detail:
      "Every generator, chiller, or fleet service begins with a transparent scope and flat-rate pricing structure. No hidden markups — just reliable engineering execution backed by measurable SLAs.",
    href: "/book-service",
  },
  {
    id: "generators",
    title: "20kVA–1000kVA Generator O&M",
    summary: "Routine, Planned Preventive & Corrective power generation contracts.",
    detail:
      "Our nationwide engineers maintain Caterpillar, Perkins, Cummins, and SDMO diesel generators, ATS panels, and synchronization switchgear to eliminate unscheduled shutdowns.",
    href: "/services/generator-services",
  },
  {
    id: "hvac",
    title: "Commercial HVAC & Chiller Care",
    summary: "Precision cooling for offices, factories, coldrooms & healthcare.",
    detail:
      "We service Central AC plants, industrial chillers, VRF systems, split units, and mortuary refrigeration — lowering utility bills while protecting indoor air quality.",
    href: "/services/air-conditioner-services",
  },
  {
    id: "mpx",
    title: "MP-X Motor & Fleet Diagnostics",
    summary: "Computerized diagnostics, ignition, chassis & preventive fleet care.",
    detail:
      "Keep corporate and commercial fleets road-ready with scheduled preventive maintenance, OBD-II diagnostics, brake & suspension overhauls, and collision restoration.",
    href: "/services/mp-x-motor-services",
  },
];

export default function HomeSolutionsTable() {
  const [openId, setOpenId] = useState<string>("pricing");

  return (
    <section className="bg-[#ECEFF3] py-20 md:py-28 border-b border-[#21252f]/15">
      <div className="container mx-auto px-6 lg:px-10">
        <div className="max-w-xl mb-14">
          <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-[#21252f] sm:text-4xl">
            We give you complete control of your facilities.
          </h2>
        </div>

        {/* Column Header */}
        <div className="grid grid-cols-12 border-b border-[#21252f]/15 pb-4 text-xs font-medium text-[#484c50]">
          <div className="col-span-5 md:col-span-4">Services</div>
          <div className="col-span-7 md:col-span-8">Solutions</div>
        </div>

        {/* Expandable Rows */}
        <div className="divide-y divide-[#21252f]/15 border-b border-[#21252f]/15">
          {SOLUTIONS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="py-7">
                <div className="grid grid-cols-12 items-start gap-4">
                  <div className="col-span-12 md:col-span-4">
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? "" : item.id)}
                      className="text-left font-display text-lg font-bold text-[#21252f] hover:text-[#0f57fb] transition-colors"
                    >
                      {item.title}
                    </button>
                  </div>

                  <div className="col-span-10 md:col-span-7 space-y-4">
                    <p className="text-sm text-[#484c50]">{item.summary}</p>
                    {isOpen && (
                      <div className="space-y-3 pt-1">
                        <p className="text-sm leading-relaxed text-[#484c50]">
                          {item.detail}
                        </p>
                        <Link
                          href={item.href}
                          className="inline-block text-xs font-semibold uppercase tracking-wider text-[#0f57fb] hover:underline"
                        >
                          Explore Division →
                        </Link>
                      </div>
                    )}
                  </div>

                  <div className="col-span-2 md:col-span-1 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? "" : item.id)}
                      aria-expanded={isOpen}
                      aria-label={`Toggle details for ${item.title}`}
                      className="inline-flex size-10 items-center justify-center rounded-full bg-[#0f57fb] text-white transition-transform hover:bg-[#0b46d4]"
                    >
                      {isOpen ? (
                        <Minus className="size-4" />
                      ) : (
                        <Plus className="size-4" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

