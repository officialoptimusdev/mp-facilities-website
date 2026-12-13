"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";

interface PageBannerProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  backgroundImage?: string;
}

export default function PageBanner({
  eyebrow,
  title,
  subtitle,
  primaryCta,
  secondaryCta,
  backgroundImage,
}: PageBannerProps) {
  return (
    <section className="relative overflow-hidden bg-[#ECEFF3] text-[#21252f] border-b border-[#21252f]/10">
      <div className="container mx-auto grid grid-cols-1 items-center gap-10 px-6 py-14 md:py-20 lg:grid-cols-12 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className={
            backgroundImage ? "space-y-5 lg:col-span-7" : "max-w-3xl space-y-5 lg:col-span-12"
          }
        >
          <span className="eyebrow">{eyebrow}</span>

          <h1 className="font-display text-3xl font-bold leading-[1.12] tracking-tight text-[#21252f] sm:text-4xl lg:text-5xl">
            {title}
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-[#484c50] sm:text-lg">
            {subtitle}
          </p>

          {(primaryCta || secondaryCta) && (
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {primaryCta && (
                <Link
                  href={primaryCta.href}
                  className="inline-flex items-center gap-2 bg-[#0f57fb] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0b46d4]"
                >
                  <Plus className="size-4" />
                  <span>{primaryCta.label}</span>
                </Link>
              )}
              {secondaryCta && (
                <Link
                  href={secondaryCta.href}
                  className="inline-flex items-center gap-2 border border-[#21252f]/20 bg-white px-6 py-3 text-sm font-semibold text-[#21252f] transition-colors hover:border-[#0f57fb] hover:text-[#0f57fb]"
                >
                  <span>{secondaryCta.label}</span>
                </Link>
              )}
            </div>
          )}
        </motion.div>

        {backgroundImage && (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5"
          >
            {backgroundImage.includes("-isolated.") ? (
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={backgroundImage}
                  alt={title}
                  fill
                  priority
                  className="object-contain mix-blend-multiply"
                />
              </div>
            ) : (
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#21252f]/10 bg-[#ECEFF3] shadow-lg">
                <Image
                  src={backgroundImage}
                  alt={title}
                  fill
                  priority
                  className="object-cover object-top"
                />
              </div>
            )}
          </motion.div>
        )}
      </div>
    </section>
  );
}
