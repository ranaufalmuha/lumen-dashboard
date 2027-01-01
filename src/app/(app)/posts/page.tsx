import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import { PostsTable } from "@/features/posts/posts-table";

export const metadata: Metadata = { title: "Posts" };

export default function PostsPage() {
  return (
    <>
      <PageHeader
        title="Posts"
        description="Write, edit and publish articles for your audience."
      >
        <Link href="/posts/new" className={buttonVariants({ variant: "primary" })}>
          <Plus className="size-4" aria-hidden="true" />
          New post
        </Link>
      </PageHeader>
      <PostsTable />
    </>
  );
}
