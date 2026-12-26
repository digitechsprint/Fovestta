import { getPageMetadata } from "@/lib/seo/data";
import { BlogPage } from "@/components/fovestta/BlogPage";
import { getPublishedPosts, toCard } from "@/lib/blog/data";

// Saves in the admin panel refresh this page immediately; the hourly
// revalidation makes scheduled posts appear once their date passes.
export const revalidate = 3600;

export async function generateMetadata() {
  return getPageMetadata("/blog");
}

export default async function Blog() {
  const posts = (await getPublishedPosts()).map(toCard);
  return <BlogPage posts={posts} />;
}
