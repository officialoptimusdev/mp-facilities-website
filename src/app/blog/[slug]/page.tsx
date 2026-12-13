import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Calendar, Clock, User, CheckCircle2 } from "lucide-react";
import PageBanner from "@src/components/PageBanner";
import CustomButton from "@src/components/CustomButton";
import { BLOG_POSTS, getBlogPostBySlug } from "@src/constants/blog";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const post = getBlogPostBySlug(params.slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = getBlogPostBySlug(params.slug);
  if (!post) notFound();

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <div>
      <PageBanner
        eyebrow={post.category}
        title={post.title}
        subtitle={post.excerpt}
        backgroundImage={post.image}
      />

      <article className="py-14 md:py-20">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-10 space-y-10">
          {/* Meta Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#BFD1FF]/60 pb-5 text-xs text-[#484c50]">
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#21252f]">
                <User className="size-4 text-[#0f57fb]" />
                {post.author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="size-4 text-[#0f57fb]" />
                {post.date}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="size-4 text-[#0f57fb]" />
                {post.readTime}
              </span>
            </div>

            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 font-semibold text-[#0f57fb] hover:underline"
            >
              <ArrowLeft className="size-3.5" />
              <span>All Articles</span>
            </Link>
          </div>

          {/* Featured Visual */}
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-[#BFD1FF]/60 bg-[#f3f7ff] shadow-md">
            <Image
              src={post.image}
              alt={post.title}
              fill
              priority
              className="object-cover"
            />
          </div>

          {/* Article Body */}
          <div className="space-y-6 text-base leading-relaxed text-[#484c50]">
            {post.content.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          {/* Engineering Takeaways Callout */}
          <div className="rounded-3xl border border-[#BFD1FF] bg-[#f3f7ff] p-7 space-y-3">
            <span className="eyebrow">Key Engineering Takeaways</span>
            <ul className="space-y-2 text-sm font-medium text-[#21252f]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#0f57fb]" />
                <span>
                  Scheduled preventive maintenance prevents costly unscheduled downtime and extends equipment life.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#0f57fb]" />
                <span>
                  MP Facilities provides nationwide O&amp;M coverage across Lagos, Abuja, and all 36 states.
                </span>
              </li>
            </ul>
          </div>

          {/* Author Box */}
          <div className="flex flex-col gap-4 rounded-3xl border border-[#BFD1FF]/70 bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0f57fb]">
                Published By
              </span>
              <h3 className="font-display text-lg font-bold text-[#21252f]">
                {post.author}
              </h3>
              <p className="text-xs text-[#484c50]">
                Certified power generation, HVAC, and fleet maintenance specialists serving Nigeria since 2012.
              </p>
            </div>
            <Link href="/book-service" className="shrink-0">
              <CustomButton variant="primary" size="md" rounded="full" withArrow>
                Book a Service
              </CustomButton>
            </Link>
          </div>

          {/* Related Articles */}
          {relatedPosts.length > 0 && (
            <div className="space-y-6 pt-6 border-t border-[#BFD1FF]/50">
              <h2 className="font-display text-2xl font-bold text-[#21252f]">
                Related Engineering Guides
              </h2>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {relatedPosts.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/blog/${rel.slug}`}
                    className="group rounded-2xl border border-[#BFD1FF]/60 bg-white p-5 shadow-sm transition hover:shadow-md space-y-2"
                  >
                    <span className="text-xs font-semibold text-[#0f57fb]">
                      {rel.category} · {rel.date}
                    </span>
                    <h3 className="font-display text-base font-bold text-[#21252f] group-hover:text-[#0f57fb] transition-colors">
                      {rel.title}
                    </h3>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0f57fb]">
                      Read Article <ArrowRight className="size-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    </div>
  );
}
