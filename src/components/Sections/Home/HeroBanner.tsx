"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Plus, ArrowRight } from "lucide-react";
import { cn } from "@src/lib/utils";

const HERO_SLIDES = [
  {
    src: "/images/hero/ac-repairman.jpeg",
    alt: "MP Facilities African HVAC Engineer Servicing Split Unit AC",
    label: "Split Unit AC Engineering",
    blendMultiply: false,
  },
  {
    src: "/images/upgraded/hero-generator-isolated.jpg",
    alt: "Industrial Soundproof Diesel Generator Unit — MP Facilities Ltd",
    label: "20kVA – 1000kVA Diesel Generators",
    blendMultiply: true,
  },
  {
    src: "/images/upgraded/chiller-isolated.jpg",
    alt: "Commercial Industrial HVAC Rooftop Chiller — MP Facilities Ltd",
    label: "Commercial HVAC & Chillers",
    blendMultiply: true,
  },
];

export default function HeroBanner() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[activeIndex] ?? HERO_SLIDES[0]!;

  return (
    <section className="relative overflow-hidden bg-[#ECEFF3] text-[#21252f] border-b border-[#21252f]/10">
      <div className="container mx-auto grid grid-cols-1 items-center gap-8 px-6 pb-16 pt-6 lg:pb-24 lg:pt-14 lg:grid-cols-12 lg:px-10">
        {/* Left Editorial Typography — Matching GlobeFarer Rail Freight */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="space-y-5 lg:col-span-5"
        >
          <span className="eyebrow">12+ Years Experience · Since 2012</span>

          <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#21252f] sm:text-5xl xl:text-[3.5rem]">
            Reliable commercial &amp; industrial maintenance
          </h1>

          <p className="max-w-md text-base leading-relaxed text-[#484c50]">
            Delivering safe, on-time, and cost-effective Generator, HVAC, MEP
            &amp; MP-X Motor services across Nigeria since 2012 — backed by
            integrated help-desk support and flat-rate pricing.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/services"
              className="inline-flex items-center gap-2.5 bg-[#0f57fb] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0b46d4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f57fb] focus-visible:ring-offset-2"
            >
              <Plus className="size-4" />
              <span>View more</span>
            </Link>

            <Link
              href="/book-service"
              className="inline-flex items-center gap-2 border border-[#21252f]/20 bg-white/70 px-6 py-3.5 text-sm font-semibold text-[#21252f] transition-colors hover:border-[#0f57fb] hover:text-[#0f57fb]"
            >
              <span>Book a Service</span>
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </motion.div>

        {/* Right Smooth Slide-to-Left Equipment Carousel */}
        <div className="lg:col-span-7 lg:pt-12">
          <div className="relative mx-auto aspect-[16/10] w-full max-w-3xl overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={currentSlide.src}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: 90 }
                }
                animate={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 1, x: 0 }
                }
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: -90 }
                }
                transition={{
                  duration: 0.65,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={cn(
                  "relative h-full w-full",
                  currentSlide.blendMultiply
                    ? "mix-blend-multiply"
                    : "overflow-hidden rounded-2xl border border-[#21252f]/10 shadow-lg"
                )}
              >
                <Image
                  src={currentSlide.src}
                  alt={currentSlide.alt}
                  fill
                  priority
                  className={
                    currentSlide.blendMultiply ? "object-contain" : "object-cover"
                  }
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Minimalist Equipment Indicator Strip */}
          <div className="mt-3 flex items-center justify-center gap-2.5">
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show ${slide.label}`}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300",
                    isActive
                      ? "w-8 bg-[#0f57fb]"
                      : "w-2 bg-[#21252f]/20 hover:bg-[#21252f]/40"
                  )}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
