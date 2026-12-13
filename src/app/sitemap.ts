import type { MetadataRoute } from "next";
import { SERVICES_DATA } from "@src/constants/services";
import { BLOG_POSTS } from "@src/constants/blog";
import { JOB_POSTINGS } from "@src/constants/careers";
import { SITE_METADATA } from "@src/constants/siteContent";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_METADATA.url;

  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/process",
    "/clients",
    "/portfolio",
    "/careers",
    "/faq",
    "/book-service",
    "/blog",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const serviceRoutes = SERVICES_DATA.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const blogRoutes = BLOG_POSTS.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const careerRoutes = JOB_POSTINGS.map((job) => ({
    url: `${baseUrl}/careers/${job.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...serviceRoutes, ...blogRoutes, ...careerRoutes];
}
