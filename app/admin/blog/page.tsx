import Link from "next/link";
import { Plus, ExternalLink, Pencil } from "lucide-react";
import { STATIC_POSTS, listAllDbPosts, formatDisplayDate } from "@/lib/blog/data";

export const dynamic = "force-dynamic";

function currentTime() {
  return Date.now();
}

export default async function AdminBlogPage({
  searchParams,
}: {
  searchParams: Promise<{ deleted?: string }>;
}) {
  const [{ deleted }, rows] = await Promise.all([searchParams, listAllDbPosts()]);
  const dbSlugs = new Set(rows.map((r) => r.slug));
  const now = currentTime();

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Blog</h1>
          <p className="text-gray-500 font-medium">
            Write, publish and edit articles. Published posts appear on /blog and in the sitemap right away.
          </p>
        </div>
        <Link
          href="/admin/blog/new"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#8B5CF6] text-white text-sm font-bold rounded-xl hover:bg-[#7C3AED] transition-colors"
        >
          <Plus className="w-4 h-4" /> New Post
        </Link>
      </div>

      {deleted && <p className="mb-4 text-sm font-semibold text-green-600">Post deleted.</p>}

      <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Your posts</h2>
      {rows.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 text-center text-gray-500 font-medium mb-10">
          No posts yet. Click <span className="font-bold text-gray-700">New Post</span> to write your first article.
        </div>
      ) : (
        <div className="space-y-3 mb-10">
          {rows.map((row) => {
            const scheduled =
              row.status === "published" && row.published_at && new Date(row.published_at).getTime() > now;
            return (
              <div
                key={row.id}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm px-5 py-4 flex flex-wrap items-center gap-4"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span
                      className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                        scheduled
                          ? "bg-amber-50 text-amber-600"
                          : row.status === "published"
                            ? "bg-green-50 text-green-600"
                            : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      {scheduled ? "Scheduled" : row.status === "published" ? "Published" : "Draft"}
                    </span>
                    {STATIC_POSTS.some((p) => p.slug === row.slug) && (
                      <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-purple-50 text-[#8B5CF6]">
                        Replaces built-in
                      </span>
                    )}
                    {row.category && <span className="text-xs font-semibold text-gray-400">{row.category}</span>}
                  </div>
                  <p className="font-bold text-gray-900 truncate">{row.title}</p>
                  <p className="text-xs text-gray-400 font-medium">
                    /blog/{row.slug}
                    {row.published_at && ` · ${formatDisplayDate(row.published_at)}`}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {row.status === "published" && !scheduled && (
                    <Link
                      href={`/blog/${row.slug}`}
                      target="_blank"
                      className="inline-flex items-center gap-1.5 px-3 py-2 bg-gray-50 text-gray-600 text-sm font-bold rounded-xl hover:bg-gray-100 transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" /> View
                    </Link>
                  )}
                  <Link
                    href={`/admin/blog/${row.id}`}
                    className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#8B5CF6] text-white text-sm font-bold rounded-xl hover:bg-[#7C3AED] transition-colors"
                  >
                    <Pencil className="w-3.5 h-3.5" /> Edit
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Built-in articles</h2>
      <p className="text-sm text-gray-500 font-medium mb-3">
        These ship with the site code. Editing one saves a copy here that replaces it on the live site.
      </p>
      <div className="space-y-3">
        {STATIC_POSTS.filter((p) => !dbSlugs.has(p.slug)).map((post) => (
          <div
            key={post.slug}
            className="bg-white rounded-2xl border border-gray-100 shadow-sm px-5 py-4 flex flex-wrap items-center gap-4"
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-blue-50 text-blue-600">Built-in</span>
                <span className="text-xs font-semibold text-gray-400">{post.category}</span>
              </div>
              <p className="font-bold text-gray-900 truncate">{post.title}</p>
              <p className="text-xs text-gray-400 font-medium">
                /blog/{post.slug} · {post.date}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href={`/blog/${post.slug}`}
                target="_blank"
                className="inline-flex items-center gap-1.5 px-3 py-2 bg-gray-50 text-gray-600 text-sm font-bold rounded-xl hover:bg-gray-100 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" /> View
              </Link>
              <Link
                href={`/admin/blog/new?from=${post.slug}`}
                className="inline-flex items-center gap-1.5 px-3 py-2 bg-gray-50 text-gray-600 text-sm font-bold rounded-xl hover:bg-gray-100 transition-colors"
              >
                <Pencil className="w-3.5 h-3.5" /> Edit
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
