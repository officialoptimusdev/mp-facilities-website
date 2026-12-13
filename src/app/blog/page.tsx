import type { Metadata } from "next";
import PageBanner from "@src/components/PageBanner";
import BlogListWithSidebar from "@src/components/BlogListWithSidebar";
import { BLOG_POSTS } from "@src/constants/blog";

export const metadata: Metadata = {
  title: "Blog — Engineering Insights & Maintenance Guides",
  description:
    "Expert insights, technical guides, and engineering tips on air conditioners, chillers, diesel generators, and fleet maintenance from MP Facilities Ltd.",
};

export default function BlogPage() {
  return (
    <div>
      <PageBanner
        eyebrow="Engineering Journal"
        title="Technical Guides & Maintenance Insights"
        subtitle="Expert perspectives on diesel generator O&M, commercial air-conditioning efficiency, and preventive facility engineering in Nigeria."
        backgroundImage="/images/services/ac-servicing.jpeg"
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">
          <BlogListWithSidebar posts={BLOG_POSTS} />
        </div>
      </section>
    </div>
  );
}
