"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, Clock, Search, Tag } from "lucide-react";
import type { BlogPost } from "@src/types/blog";
import CustomButton from "@src/components/CustomButton";
import { cn } from "@src/lib/utils";

export default function BlogListWithSidebar({ posts }: { posts: BlogPost[] }) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = useMemo(() => {
    const counts: Record<string, number> = {};
    posts.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return [
      { name: "All", count: posts.length },
      ...Object.entries(counts).map(([name, count]) => ({ name, count })),
    ];
  }, [posts]);

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesCategory =
        selectedCategory === "All" || post.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [posts, query, selectedCategory]);

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
      {/* LEFT SIDEBAR (globefarer.qodeinteractive.com/blog/left-sidebar/) */}
      <aside className="space-y-8 lg:col-span-4">
        {/* Search */}
        <div className="rounded-3xl border border-[#BFD1FF]/70 bg-white p-6 shadow-sm space-y-3">
          <h2 className="font-display text-base font-bold text-[#21252f]">
            Search Journal
          </h2>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-[#484c50]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles, HVAC, generators..."
              aria-label="Search blog articles"
              className="w-full rounded-xl border border-[#BFD1FF] bg-[#FBFCFF] py-2.5 pl-10 pr-4 text-sm text-[#21252f] placeholder:text-[#484c50]/60 focus:border-[#0f57fb] focus:outline-none focus:ring-2 focus:ring-[#0f57fb]/20"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="rounded-3xl border border-[#BFD1FF]/70 bg-white p-6 shadow-sm space-y-4">
          <h2 className="font-display text-base font-bold text-[#21252f]">
            Categories
          </h2>
          <ul className="space-y-1.5">
            {categories.map((cat) => {
              const active = selectedCategory === cat.name;
              return (
                <li key={cat.name}>
                  <button
                    type="button"
                    onClick={() => setSelectedCategory(cat.name)}
                    className={cn(
                      "w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                      active
                        ? "bg-[#0f57fb] text-white font-semibold"
                        : "text-[#484c50] hover:bg-[#f3f7ff] hover:text-[#21252f]"
                    )}
                  >
                    <span>{cat.name}</span>
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 text-xs",
                        active
                          ? "bg-white/20 text-white"
                          : "bg-[#f3f7ff] text-[#0f57fb]"
                      )}
                    >
                      {cat.count}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Recent Posts */}
        <div className="rounded-3xl border border-[#BFD1FF]/70 bg-white p-6 shadow-sm space-y-4">
          <h2 className="font-display text-base font-bold text-[#21252f]">
            Recent Articles
          </h2>
          <ul className="space-y-4">
            {posts.slice(0, 3).map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex items-start gap-3"
                >
                  <div className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-[#f3f7ff]">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-[#0f57fb]">
                      {post.date}
                    </p>
                    <h3 className="text-xs font-bold leading-snug text-[#21252f] group-hover:text-[#0f57fb] transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Tags & CTA */}
        <div className="rounded-3xl border border-[#BFD1FF]/70 bg-[#181c24] p-6 text-white space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#BFD1FF]">
            <Tag className="size-3.5 text-[#0f57fb]" />
            <span>Engineering Topics</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              "Diesel O&M",
              "Chillers",
              "ATS Panels",
              "HVAC Efficiency",
              "Fleet Care",
              "PPM",
            ].map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setQuery(tag.split(" ")[0] ?? tag)}
                className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/80 hover:border-[#0f57fb] hover:text-white transition-colors"
              >
                {tag}
              </button>
            ))}
          </div>
          <div className="pt-2">
            <Link href="/book-service" className="block">
              <CustomButton
                variant="primary"
                size="md"
                rounded="full"
                withArrow
                className="w-full justify-center"
              >
                Book Inspection
              </CustomButton>
            </Link>
          </div>
        </div>
      </aside>

      {/* RIGHT MAIN POST FEED */}
      <div className="space-y-8 lg:col-span-8">
        {filteredPosts.length === 0 ? (
          <div className="rounded-3xl border border-[#BFD1FF]/70 bg-white p-12 text-center space-y-3">
            <p className="font-display text-lg font-bold text-[#21252f]">
              No matching articles found
            </p>
            <p className="text-sm text-[#484c50]">
              Try clearing your search filter or selecting another category.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedCategory("All");
              }}
              className="rounded-full bg-[#0f57fb] px-5 py-2 text-xs font-semibold text-white"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          filteredPosts.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#BFD1FF]/60 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <Link
                href={`/blog/${post.slug}`}
                className="relative aspect-[16/9] w-full overflow-hidden bg-[#f3f7ff]"
              >
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </Link>

              <div className="flex flex-1 flex-col justify-between p-7 space-y-4">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#484c50]">
                    <span className="rounded-full bg-[#f3f7ff] px-3 py-1 font-semibold text-[#0f57fb]">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="size-3.5" />
                      {post.date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="size-3.5" />
                      {post.readTime}
                    </span>
                  </div>

                  <Link href={`/blog/${post.slug}`}>
                    <h2 className="font-display text-2xl font-bold text-[#21252f] transition-colors group-hover:text-[#0f57fb]">
                      {post.title}
                    </h2>
                  </Link>

                  <p className="text-sm leading-relaxed text-[#484c50]">
                    {post.excerpt}
                  </p>
                </div>

                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-[#0f57fb]"
                >
                  <span>Read Full Article</span>
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
