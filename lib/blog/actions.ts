"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { verifyAdminSession } from "@/lib/admin/session";
import { getSupabaseAdmin } from "@/lib/supabase/server";
import { BLOG_CACHE_TAG, BLOG_TABLE, isStaticSlug, stripHtml } from "./data";
import { sanitizeArticleHtml } from "./sanitize";

export type BlogActionState = { error?: string; success?: boolean; message?: string } | null;

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const UUID_RE = /^[0-9a-f-]{36}$/i;

function text(formData: FormData, key: string, max = 500): string {
  const v = formData.get(key);
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

function orNull(v: string): string | null {
  return v ? v : null;
}

function refreshPublicBlog() {
  updateTag(BLOG_CACHE_TAG);
  revalidatePath("/blog");
  revalidatePath("/blog/[slug]", "page");
  revalidatePath("/sitemap.xml");
}

export async function savePost(_prev: BlogActionState, formData: FormData): Promise<BlogActionState> {
  if (!(await verifyAdminSession())) return { error: "Not authorized." };

  const id = text(formData, "id", 64);
  const title = text(formData, "title", 300);
  const slug = text(formData, "slug", 200).toLowerCase();
  const status = text(formData, "status", 20) === "published" ? "published" : "draft";
  const overridesStatic = text(formData, "overridesStatic", 10) === "1";
  const rawContent = formData.get("content");
  const content = sanitizeArticleHtml(typeof rawContent === "string" ? rawContent : "");
  const coverImage = text(formData, "cover_image_url", 1000);
  const publishedDate = text(formData, "published_date", 20);

  if (id && !UUID_RE.test(id)) return { error: "Invalid post." };
  if (!title) return { error: "Title is required." };
  if (!slug || !SLUG_RE.test(slug)) {
    return { error: "URL slug may only contain lowercase letters, numbers and single hyphens (e.g. my-new-post)." };
  }
  if (!stripHtml(content) && !/<img\b/i.test(content)) return { error: "Article content is required." };
  if (coverImage && !/^(https:\/\/|\/)/.test(coverImage)) {
    return { error: "Cover image must be an https:// URL or a site path starting with /." };
  }
  if (publishedDate && !/^\d{4}-\d{2}-\d{2}$/.test(publishedDate)) return { error: "Invalid publish date." };
  if (!id && isStaticSlug(slug) && !overridesStatic) {
    return { error: "That URL slug belongs to a built-in article. Choose a different slug." };
  }

  let readTime = text(formData, "read_time", 40);
  if (!readTime) {
    const words = stripHtml(content).split(" ").filter(Boolean).length;
    readTime = `${Math.max(1, Math.round(words / 200))} min read`;
  }

  const supabase = getSupabaseAdmin();
  let newId: string | null = null;

  try {
    let publishedAt: string | null = publishedDate ? `${publishedDate}T00:00:00+05:30` : null;
    if (!publishedAt && id) {
      const { data: existing } = await supabase.from(BLOG_TABLE).select("published_at").eq("id", id).maybeSingle();
      publishedAt = (existing?.published_at as string | null) ?? null;
    }
    if (!publishedAt && status === "published") publishedAt = new Date().toISOString();

    const record = {
      slug,
      title,
      excerpt: orNull(text(formData, "excerpt", 500)),
      category: orNull(text(formData, "category", 80)),
      author: orNull(text(formData, "author", 120)),
      author_role: orNull(text(formData, "author_role", 120)),
      read_time: readTime,
      cover_image_url: orNull(coverImage),
      content,
      status,
      published_at: publishedAt,
      seo_title: orNull(text(formData, "seo_title", 200)),
      seo_description: orNull(text(formData, "seo_description", 400)),
      updated_at: new Date().toISOString(),
    };

    if (id) {
      const { error } = await supabase.from(BLOG_TABLE).update(record).eq("id", id);
      if (error) {
        if (error.code === "23505") return { error: "Another post already uses that URL slug." };
        console.error("savePost update failed:", error.message);
        return { error: "Failed to save. Please try again." };
      }
    } else {
      const { data, error } = await supabase.from(BLOG_TABLE).insert(record).select("id").single();
      if (error) {
        if (error.code === "23505") return { error: "Another post already uses that URL slug." };
        console.error("savePost insert failed:", error.message);
        if (error.code === "42P01" || /does not exist|schema cache/i.test(error.message)) {
          return { error: "The fovestta_blog_posts table doesn't exist yet. Run the SQL from lib/supabase/schema.sql in Supabase." };
        }
        return { error: "Failed to save. Please try again." };
      }
      newId = data.id as string;
    }
  } catch (err) {
    console.error("savePost failed:", err);
    return { error: "Failed to save. Please try again." };
  }

  refreshPublicBlog();

  if (newId) redirect(`/admin/blog/${newId}?saved=${status}`);
  return { success: true, message: status === "published" ? "Published. It's live on the blog." : "Draft saved." };
}

export async function deletePost(id: string): Promise<BlogActionState> {
  if (!(await verifyAdminSession())) return { error: "Not authorized." };
  if (!UUID_RE.test(id)) return { error: "Invalid post." };

  try {
    const { error } = await getSupabaseAdmin().from(BLOG_TABLE).delete().eq("id", id);
    if (error) {
      console.error("deletePost failed:", error.message);
      return { error: "Failed to delete. Please try again." };
    }
  } catch (err) {
    console.error("deletePost failed:", err);
    return { error: "Failed to delete. Please try again." };
  }

  refreshPublicBlog();
  redirect("/admin/blog?deleted=1");
}
