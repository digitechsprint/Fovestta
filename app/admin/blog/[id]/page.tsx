import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getDbPostById, isStaticSlug } from "@/lib/blog/data";
import { BlogEditor } from "../BlogEditor";

export const dynamic = "force-dynamic";

function toIstDate(iso: string | null): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  // en-CA formats as YYYY-MM-DD.
  return d.toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
}

export default async function EditBlogPostPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  const [{ id }, { saved }] = await Promise.all([params, searchParams]);
  const row = await getDbPostById(id);
  if (!row) notFound();

  return (
    <div>
      <Link
        href="/admin/blog"
        className="inline-flex items-center gap-1.5 text-sm font-bold text-gray-500 hover:text-[#8B5CF6] mb-4"
      >
        <ArrowLeft className="w-4 h-4" /> All posts
      </Link>
      <h1 className="text-2xl font-bold text-gray-900 mb-1">Edit post</h1>
      <p className="text-gray-500 font-medium mb-8">/blog/{row.slug}</p>
      <BlogEditor
        id={row.id}
        overridesStatic={isStaticSlug(row.slug)}
        initialMessage={
          saved === "published" ? "Published. It's live on the blog." : saved === "draft" ? "Draft saved." : undefined
        }
        initial={{
          title: row.title,
          slug: row.slug,
          excerpt: row.excerpt ?? "",
          category: row.category ?? "",
          author: row.author ?? "",
          author_role: row.author_role ?? "",
          read_time: row.read_time ?? "",
          cover_image_url: row.cover_image_url ?? "",
          content: row.content,
          status: row.status,
          published_date: toIstDate(row.published_at),
          seo_title: row.seo_title ?? "",
          seo_description: row.seo_description ?? "",
        }}
      />
    </div>
  );
}
