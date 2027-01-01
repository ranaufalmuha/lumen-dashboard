import type { Metadata } from "next";
import { PostEditor } from "@/features/posts/post-editor";
import { getPostBySlug } from "@/lib/data/posts";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  return { title: post ? `Edit · ${post.title}` : "Edit post" };
}

export default async function EditPostPage({ params }: PageProps) {
  const { slug } = await params;
  const today = new Date().toISOString().slice(0, 10);
  return <PostEditor key={slug} slug={slug} today={today} />;
}
