import { MetadataRoute } from "next";
import { posts } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.nextgenbookpublishers.com";

  const routes = [
    "/home",
    "/services",
    "/ghostwriting",
    "/editing-proofreading",
    "/cover-design-typesetting",
    "/publishing-distribution",
    "/book-marketing-pr",
    "/audiobook-production",
    "/booktok-author-marketing",
    "/author-website-design",
    "/amazon-kdp-publishing-services",
    "/process",
    "/Ourbook",
    "/pricing",
    "/Faq",
    "/blog",
    "/questionnaire",
    "/contact",
    "/privacy",
    "/terms",
    "/cookies",
  ];

  const pageEntries: MetadataRoute.Sitemap = routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "/home" ? "weekly" : "monthly",
    priority: route === "/home" ? 1.0 : 0.8,
  }));

  const blogEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...pageEntries, ...blogEntries];
}
