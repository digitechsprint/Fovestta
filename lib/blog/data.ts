import "server-only";
import { unstable_cache } from "next/cache";
import { getSupabaseAdmin } from "@/lib/supabase/server";
import { articlesData, articleCards } from "@/lib/blog-data";

/** Cache tag for admin-managed blog posts. Namespaced: the Supabase project is shared with other sites. */
export const BLOG_CACHE_TAG = "fovestta-blog-posts";
export const BLOG_TABLE = "fovestta_blog_posts";

export type BlogStatus = "draft" | "published";

/** A database row from fovestta_blog_posts. */
export type BlogPostRow = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  category: string | null;
  author: string | null;
  author_role: string | null;
  read_time: string | null;
  cover_image_url: string | null;
  content: string;
  status: BlogStatus;
  published_at: string | null;
  seo_title: string | null;
  seo_description: string | null;
  created_at: string;
  updated_at: string;
};

/** A post as the public site renders it, whether built-in (lib/blog-data.ts) or from the admin panel. */
export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  author: string;
  role: string;
  readTime: string;
  image: string;
  cardImage: string;
  content: string;
  seoTitle: string | null;
  seoDescription: string | null;
  publishedAt: string;
  updatedAt: string | null;
  source: "static" | "db";
};

/** The subset of BlogPost the listing page needs (keeps the client payload small). */
export type BlogCard = Pick<
  BlogPost,
  "slug" | "title" | "excerpt" | "category" | "date" | "author" | "readTime" | "cardImage"
>;

export function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
}

export function formatDisplayDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "Asia/Kolkata" });
}

export const STATIC_POSTS: BlogPost[] = Object.entries(articlesData).map(([slug, a]) => {
  const parsed = new Date(a.date);
  return {
    slug,
    title: a.title,
    excerpt: articleCards[slug]?.excerpt ?? stripHtml(a.content).slice(0, 160),
    category: a.category,
    date: a.date,
    author: a.author,
    role: a.role,
    readTime: a.readTime,
    image: a.image,
    cardImage: articleCards[slug]?.cardImage ?? a.image,
    content: a.content,
    seoTitle: null,
    seoDescription: null,
    publishedAt: Number.isNaN(parsed.getTime()) ? new Date(0).toISOString() : parsed.toISOString(),
    updatedAt: null,
    source: "static" as const,
  };
});

export function isStaticSlug(slug: string): boolean {
  return slug in articlesData;
}

export function rowToPost(row: BlogPostRow): BlogPost {
  const publishedAt = row.published_at ?? row.created_at;
  const image = row.cover_image_url ?? "";
  return {
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt || stripHtml(row.content).slice(0, 160),
    category: row.category || "Insights",
    date: formatDisplayDate(publishedAt),
    author: row.author || "Fovestta Team",
    role: row.author_role || "",
    readTime: row.read_time || "",
    image,
    cardImage: image || "/logo.png",
    content: row.content,
    seoTitle: row.seo_title,
    seoDescription: row.seo_description,
    publishedAt,
    updatedAt: row.updated_at,
    source: "db",
  };
}

/** All rows (any status), cached for the public site and invalidated whenever the admin saves. */
const getCachedDbRows = unstable_cache(
  async (): Promise<BlogPostRow[]> => {
    try {
      const { data, error } = await getSupabaseAdmin().from(BLOG_TABLE).select("*");
      if (error) {
        console.error("Failed to load blog posts:", error.message);
        return [];
      }
      return (data ?? []) as BlogPostRow[];
    } catch (err) {
      console.error("Failed to load blog posts:", err);
      return [];
    }
  },
  ["fovestta-blog-posts"],
  { tags: [BLOG_CACHE_TAG], revalidate: 3600 }
);

/**
 * Published posts, newest first. A database row with the same slug as a
 * built-in post replaces it (published) or hides it (draft).
 */
export async function getPublishedPosts(): Promise<BlogPost[]> {
  const rows = await getCachedDbRows();
  const now = Date.now();
  const dbSlugs = new Set(rows.map((r) => r.slug));
  const dbPosts = rows
    .filter((r) => r.status === "published" && (!r.published_at || new Date(r.published_at).getTime() <= now))
    .map(rowToPost);
  const staticPosts = STATIC_POSTS.filter((p) => !dbSlugs.has(p.slug));
  return [...dbPosts, ...staticPosts].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export async function getPublishedPostBySlug(slug: string): Promise<BlogPost | null> {
  const posts = await getPublishedPosts();
  return posts.find((p) => p.slug === slug) ?? null;
}

export function toCard(p: BlogPost): BlogCard {
  return {
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    category: p.category,
    date: p.date,
    author: p.author,
    readTime: p.readTime,
    cardImage: p.cardImage,
  };
}

/** Admin only, uncached: every database row, newest first. */
export async function listAllDbPosts(): Promise<BlogPostRow[]> {
  try {
    const { data, error } = await getSupabaseAdmin()
      .from(BLOG_TABLE)
      .select("*")
      .order("created_at", { ascending: false });
    if (error) {
      console.error("Failed to list blog posts:", error.message);
      return [];
    }
    return (data ?? []) as BlogPostRow[];
  } catch (err) {
    console.error("Failed to list blog posts:", err);
    return [];
  }
}

/** Admin only, uncached. */
export async function getDbPostById(id: string): Promise<BlogPostRow | null> {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  try {
    const { data, error } = await getSupabaseAdmin().from(BLOG_TABLE).select("*").eq("id", id).maybeSingle();
    if (error) {
      console.error("Failed to load blog post:", error.message);
      return null;
    }
    return (data as BlogPostRow) ?? null;
  } catch (err) {
    console.error("Failed to load blog post:", err);
    return null;
  }
}
