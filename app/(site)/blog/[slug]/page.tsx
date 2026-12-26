import { notFound } from "next/navigation";
import { ArticlePage } from "@/components/fovestta/ArticlePage";
import { getPageMetadata, SEO_PAGES } from "@/lib/seo/data";
import { getPublishedPostBySlug, getPublishedPosts } from "@/lib/blog/data";

export const revalidate = 3600;

export async function generateStaticParams() {
  return (await getPublishedPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);
  if (!post) return { title: "Article not found | Fovestta™" };
  // Built-in articles keep their hand-written SEO entry unless the admin set one on the post.
  const builtIn = SEO_PAGES.find((p) => p.path === `/blog/${slug}`);
  return getPageMetadata(`/blog/${slug}`, {
    title: post.seoTitle || builtIn?.title || `${post.title} | Fovestta™`,
    description: post.seoDescription || builtIn?.description || post.excerpt,
    image: post.image || undefined,
  });
}

export default async function BlogArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);
  if (!post) notFound();
  return <ArticlePage article={post} />;
}
