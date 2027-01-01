"use client";

import * as React from "react";
import Link from "next/link";
import { FileText, Search, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Pagination } from "@/components/ui/pagination";
import { Table, THead, Th, Td, Tr } from "@/components/ui/table";
import { POST_STATUS_META, PostStatusBadge } from "@/features/posts/post-status";
import { usePosts } from "@/features/posts/posts-store";
import { POST_STATUSES, type PostStatus } from "@/lib/data/posts";
import { formatDate, formatNumber, formatRelative } from "@/lib/format";

const PAGE_SIZE = 8;

export function PostsTable() {
  const { posts } = usePosts();
  const [query, setQuery] = React.useState("");
  const [status, setStatus] = React.useState<"all" | PostStatus>("all");
  const [page, setPage] = React.useState(1);

  const filtered = React.useMemo(() => {
    const needle = query.trim().toLowerCase();
    return posts
      .filter(
        (post) =>
          (status === "all" || post.status === status) &&
          (!needle ||
            `${post.title} ${post.excerpt} ${post.category} ${post.author}`
              .toLowerCase()
              .includes(needle)),
      )
      .sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt));
  }, [posts, query, status]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount);
  const rows = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  const filtersActive = query !== "" || status !== "all";
  const clearFilters = () => {
    setQuery("");
    setStatus("all");
    setPage(1);
  };

  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative w-full max-w-xs sm:w-64">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-faint"
            aria-hidden="true"
          />
          <Input
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(1);
            }}
            placeholder="Search posts…"
            aria-label="Search posts"
            className="pl-9"
          />
        </div>
        <Select
          value={status}
          onChange={(value) => {
            setStatus(value as "all" | PostStatus);
            setPage(1);
          }}
          options={[
            { value: "all", label: "All statuses" },
            ...POST_STATUSES.map((value) => ({
              value,
              label: POST_STATUS_META[value].label,
            })),
          ]}
          ariaLabel="Filter by status"
          className="w-[150px]"
        />
        {filtersActive ? (
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            Clear filters
          </Button>
        ) : null}
        <p className="ml-auto text-xs text-muted">
          {filtered.length} {filtered.length === 1 ? "post" : "posts"}
        </p>
      </div>

      <div className="mt-3">
        {rows.length === 0 ? (
          <EmptyState
            icon={<FileText />}
            title={posts.length === 0 ? "No posts yet" : "No posts found"}
            description={
              posts.length === 0
                ? "Write your first article to see it here."
                : "No posts match your search and status filter."
            }
            action={
              posts.length === 0 ? (
                <Link
                  href="/posts/new"
                  className="inline-flex h-9 items-center rounded-[10px] bg-accent px-3 text-sm font-medium text-accent-fg"
                >
                  New post
                </Link>
              ) : (
                <Button variant="secondary" onClick={clearFilters}>
                  Clear filters
                </Button>
              )
            }
          />
        ) : (
          <Table minWidth={820} aria-label="Posts">
            <THead>
              <Th>Title</Th>
              <Th>Status</Th>
              <Th>Category</Th>
              <Th>Author</Th>
              <Th>Updated</Th>
              <Th className="text-right">Views</Th>
              <Th className="text-right">
                <span className="sr-only">Actions</span>
              </Th>
            </THead>
            <tbody>
              {rows.map((post) => (
                <Tr key={post.slug}>
                  <Td className="max-w-[340px]">
                    <div className="flex items-start gap-1.5">
                      <div className="min-w-0">
                        <Link
                          href={`/posts/${post.slug}`}
                          className="block truncate rounded font-medium text-fg outline-none hover:underline focus-visible:ring-2 focus-visible:ring-accent"
                        >
                          {post.title}
                        </Link>
                        <p className="truncate text-xs text-muted">
                          {post.excerpt}
                        </p>
                      </div>
                      {post.featured ? (
                        <span title="Featured">
                          <Star
                            className="mt-0.5 size-3.5 shrink-0 fill-accent text-accent"
                            aria-hidden="true"
                          />
                          <span className="sr-only">Featured</span>
                        </span>
                      ) : null}
                    </div>
                  </Td>
                  <Td>
                    <PostStatusBadge status={post.status} />
                  </Td>
                  <Td className="text-muted">{post.category}</Td>
                  <Td className="whitespace-nowrap text-muted">{post.author}</Td>
                  <Td className="whitespace-nowrap text-muted">
                    <span title={formatDate(post.updatedAt, "long")}>
                      {formatRelative(post.updatedAt)}
                    </span>
                  </Td>
                  <Td className="text-right tabular-nums text-muted">
                    {post.views > 0 ? formatNumber(post.views) : "—"}
                  </Td>
                  <Td className="text-right">
                    <Link
                      href={`/posts/${post.slug}`}
                      className="inline-flex h-8 items-center rounded-lg bg-surface px-2.5 text-xs font-medium text-fg ring-1 ring-line ring-inset transition-colors outline-none hover:bg-surface-2 focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      Edit
                    </Link>
                  </Td>
                </Tr>
              ))}
            </tbody>
          </Table>
        )}
      </div>

      <Pagination
        className="mt-3"
        page={safePage}
        pageCount={pageCount}
        total={filtered.length}
        pageSize={PAGE_SIZE}
        onPageChange={setPage}
      />
    </>
  );
}
