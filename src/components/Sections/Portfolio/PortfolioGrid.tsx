"use client";

import React, { useState } from "react";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { PORTFOLIO_PROJECTS } from "@src/constants/portfolio";
import { cn } from "@src/lib/utils";

const CATEGORIES = [
  "All",
  "Diesel Generators",
  "Air Conditioning",
  "Mechanical & Electrical",
  "MP-X Motors",
] as const;

export default function PortfolioGrid() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filtered =
    activeCategory === "All"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div className="space-y-10">
      {/* Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveCategory(category)}
            className={cn(
              "rounded-full px-5 py-2 text-xs font-semibold transition-all sm:text-sm",
              activeCategory === category
                ? "bg-[#0f57fb] text-white shadow-md shadow-[#0f57fb]/20"
                : "border border-[#BFD1FF]/70 bg-white text-[#21252f] hover:bg-[#f3f7ff]"
            )}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <article
            key={project.id}
            className="group overflow-hidden rounded-3xl border border-[#BFD1FF]/60 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#f3f7ff]">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="p-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#f3f7ff] px-3 py-1 text-xs font-semibold text-[#0f57fb]">
                  {project.category}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-[#484c50]">
                  <MapPin className="size-3.5 text-[#0f57fb]" />
                  {project.location}
                </span>
              </div>

              <h3 className="font-display text-lg font-bold text-[#21252f]">
                {project.title}
              </h3>

              <p className="text-xs font-semibold text-[#243673]">
                Client: {project.client}
              </p>

              <p className="text-sm leading-relaxed text-[#484c50]">
                {project.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

