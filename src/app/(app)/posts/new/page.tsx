import type { Metadata } from "next";
import { PostEditor } from "@/features/posts/post-editor";

export const metadata: Metadata = { title: "New post" };

// Rendered per request so the default publish date is always today's date.
export const dynamic = "force-dynamic";

export default function NewPostPage() {
  const today = new Date().toISOString().slice(0, 10);
  return <PostEditor key="new" today={today} />;
}
