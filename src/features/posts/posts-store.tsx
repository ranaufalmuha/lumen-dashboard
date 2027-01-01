"use client";

import * as React from "react";
import {
  seedPosts,
  type Post,
  type PostStatus,
} from "@/lib/data/posts";

export type PostDraft = {
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  status: PostStatus;
  category: string;
  author: string;
  publishedAt: string;
  featured: boolean;
};

export type SaveResult = { ok: true } | { ok: false; error: string };

type PostsContextValue = {
  posts: Post[];
  savePost: (draft: PostDraft, originalSlug?: string) => SaveResult;
  deletePost: (slug: string) => void;
};

const PostsContext = React.createContext<PostsContextValue | null>(null);

/**
 * In-memory post store seeded from mock data.
 * Create/edit/delete work for the whole browser session; swap for API calls in production.
 */
export function PostsProvider({ children }: { children: React.ReactNode }) {
  const [posts, setPosts] = React.useState<Post[]>(seedPosts);

  const savePost = React.useCallback(
    (draft: PostDraft, originalSlug?: string): SaveResult => {
      const slug = draft.slug.trim();
      if (!slug) return { ok: false, error: "A slug is required." };

      if (posts.some((post) => post.slug === slug && post.slug !== originalSlug)) {
        return {
          ok: false,
          error: "Another post already uses this slug. Pick a different one.",
        };
      }

      const existing = originalSlug
        ? posts.find((post) => post.slug === originalSlug)
        : undefined;

      const record: Post = {
        slug,
        title: draft.title.trim(),
        excerpt: draft.excerpt.trim(),
        body: draft.body,
        status: draft.status,
        category: draft.category,
        author: draft.author,
        publishedAt: draft.publishedAt,
        updatedAt: new Date().toISOString(),
        views: existing?.views ?? 0,
        featured: draft.featured,
      };

      setPosts((current) =>
        existing
          ? current.map((post) => (post.slug === originalSlug ? record : post))
          : [record, ...current],
      );
      return { ok: true };
    },
    [posts],
  );

  const deletePost = React.useCallback((slug: string) => {
    setPosts((current) => current.filter((post) => post.slug !== slug));
  }, []);

  const value = React.useMemo(
    () => ({ posts, savePost, deletePost }),
    [posts, savePost, deletePost],
  );

  return (
    <PostsContext.Provider value={value}>{children}</PostsContext.Provider>
  );
}

export function usePosts() {
  const context = React.useContext(PostsContext);
  if (!context) {
    throw new Error("usePosts must be used inside <PostsProvider>");
  }
  return context;
}
