import type { MetadataRoute } from "next";
import { SEO_PAGES } from "@/lib/seo/data";
import { getPublishedPosts } from "@/lib/blog/data";

const SITE_URL = "https://www.fovestta.com";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: MetadataRoute.Sitemap = SEO_PAGES.filter((page) => !page.path.startsWith("/blog/")).map((page) => ({
    url: `${SITE_URL}${page.path}`,
    lastModified: new Date(),
    changeFrequency: page.path === "/" ? "weekly" : "monthly",
    priority: page.path === "/" ? 1 : 0.6,
  }));

  const posts: MetadataRoute.Sitemap = (await getPublishedPosts()).map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt ?? post.publishedAt),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...pages, ...posts];
}
