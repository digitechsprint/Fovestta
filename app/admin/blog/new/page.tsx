import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { STATIC_POSTS } from "@/lib/blog/data";
import { BlogEditor, type EditorPost } from "../BlogEditor";

export const dynamic = "force-dynamic";

export default async function NewBlogPostPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string }>;
}) {
  const { from } = await searchParams;
  const source = from ? STATIC_POSTS.find((p) => p.slug === from) : undefined;

  const initial: EditorPost | null = source
    ? {
        title: source.title,
        slug: source.slug,
        excerpt: source.excerpt,
        category: source.category,
        author: source.author,
        author_role: source.role,
        read_time: source.readTime,
        cover_image_url: source.image,
        content: source.content,
        status: "draft",
        published_date: source.publishedAt.slice(0, 10),
        seo_title: "",
        seo_description: "",
      }
    : null;

  return (
    <div>
      <Link
        href="/admin/blog"
        className="inline-flex items-center gap-1.5 text-sm font-bold text-gray-500 hover:text-[#8B5CF6] mb-4"
      >
        <ArrowLeft className="w-4 h-4" /> All posts
      </Link>
      <h1 className="text-2xl font-bold text-gray-900 mb-1">{source ? "Edit built-in article" : "New post"}</h1>
      <p className="text-gray-500 font-medium mb-8">
        {source
          ? "Saving creates an editable copy that replaces the built-in version on the live site. Publish to make your changes live."
          : "Save as a draft to keep working, or Publish to put it live on /blog."}
      </p>
      <BlogEditor initial={initial} overridesStatic={!!source} />
    </div>
  );
}
