"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, FileQuestion, Save, Trash2 } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { Field } from "@/components/ui/field";
import { DatePicker } from "@/components/ui/date-picker";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { PageHeader } from "@/components/ui/page-header";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/components/ui/toast";
import { usePosts, type PostDraft } from "@/features/posts/posts-store";
import { RichTextEditor } from "@/features/posts/rich-text-editor";
import {
  POST_AUTHORS,
  POST_CATEGORIES,
  POST_STATUSES,
  type Post,
  type PostStatus,
} from "@/lib/data/posts";
import { formatDate, slugify } from "@/lib/format";

const STATUS_LABELS: Record<PostStatus, string> = {
  published: "Published",
  draft: "Draft",
  scheduled: "Scheduled",
};

function draftFromPost(post: Post): PostDraft {
  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    body: post.body,
    status: post.status,
    category: post.category,
    author: post.author,
    publishedAt: post.publishedAt,
    featured: post.featured,
  };
}

function htmlToText(html: string) {
  return html
    .replace(/<figure[\s\S]*?<\/figure>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function PostEditor({ slug, today }: { slug?: string; today: string }) {
  const { posts, savePost, deletePost } = usePosts();
  const router = useRouter();
  const { toast } = useToast();

  const editing = Boolean(slug);
  const existing = slug ? posts.find((post) => post.slug === slug) : undefined;

  const [draft, setDraft] = React.useState<PostDraft>(() =>
    existing
      ? draftFromPost(existing)
      : {
          slug: "",
          title: "",
          excerpt: "",
          body: "",
          status: "draft",
          category: POST_CATEGORIES[0],
          author: POST_AUTHORS[0],
          publishedAt: today,
          featured: false,
        },
  );
  const [slugTouched, setSlugTouched] = React.useState(editing);
  const [error, setError] = React.useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = React.useState(false);

  if (editing && !existing) {
    return (
      <EmptyState
        icon={<FileQuestion />}
        title="Post not found"
        description="This post may have been deleted, or it only exists in another session."
        action={
          <Link href="/posts" className={buttonVariants({ variant: "primary" })}>
            Back to posts
          </Link>
        }
        className="mt-10"
      />
    );
  }

  const baseline: PostDraft = existing
    ? draftFromPost(existing)
    : {
        slug: "",
        title: "",
        excerpt: "",
        body: "",
        status: "draft",
        category: POST_CATEGORIES[0],
        author: POST_AUTHORS[0],
        publishedAt: today,
        featured: false,
      };
  const dirty = JSON.stringify(draft) !== JSON.stringify(baseline);

  const update = (patch: Partial<PostDraft>) =>
    setDraft((current) => ({ ...current, ...patch }));

  const text = htmlToText(draft.body);
  const words = text ? text.split(/\s+/).length : 0;
  const readingMinutes = Math.max(1, Math.ceil(words / 200));

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const title = draft.title.trim();
    if (!title) {
      setError("Add a title before saving.");
      return;
    }

    const finalSlug = slugify(draft.slug || title);
    if (!finalSlug || !SLUG_PATTERN.test(finalSlug)) {
      setError(
        "Slug can only contain lowercase letters, numbers and single dashes.",
      );
      return;
    }

    const result = savePost(
      {
        ...draft,
        title,
        slug: finalSlug,
        publishedAt: draft.publishedAt || today,
      },
      editing ? slug : undefined,
    );

    if (!result.ok) {
      setError(result.error);
      return;
    }

    toast({
      title: editing ? "Post updated" : "Post created",
      description: `“${title}” was saved as ${STATUS_LABELS[draft.status].toLowerCase()}.`,
      variant: "success",
    });
    router.push("/posts");
  };

  const onDelete = () => {
    if (!slug) return;
    deletePost(slug);
    setConfirmOpen(false);
    toast({
      title: "Post deleted",
      description: `“${existing?.title ?? slug}” was removed.`,
      variant: "success",
    });
    router.push("/posts");
  };

  return (
    <>
      <PageHeader
        title={editing ? "Edit post" : "New post"}
        description={
          editing
            ? `Last updated ${formatDate(existing?.updatedAt ?? today, "long")}`
            : "Write, format and publish a new article."
        }
      >
        {dirty ? (
          <span className="rounded-full bg-accent-soft px-2 py-0.5 text-xs font-medium text-accent-text">
            Unsaved changes
          </span>
        ) : null}
        <Link href="/posts" className={buttonVariants({ variant: "secondary" })}>
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to posts
        </Link>
        {editing ? (
          <Button variant="danger-ghost" onClick={() => setConfirmOpen(true)}>
            <Trash2 className="size-4" aria-hidden="true" />
            Delete
          </Button>
        ) : null}
        <Button type="submit" form="post-form">
          <Save className="size-4" aria-hidden="true" />
          Save post
        </Button>
      </PageHeader>

      <form
        id="post-form"
        onSubmit={onSubmit}
        noValidate
        className="flex flex-col gap-3"
      >
        {error ? (
          <p
            role="alert"
            className="rounded-[10px] bg-danger-soft px-3.5 py-2.5 text-sm font-medium text-danger"
          >
            {error}
          </p>
        ) : null}

        <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="flex min-w-0 flex-col gap-3">
            <Card>
              <CardHeader title="Content" />

              <div className="flex flex-col gap-4">
                <Field label="Title">
                  <Input
                    value={draft.title}
                    onChange={(event) => {
                      const title = event.target.value;
                      if (slugTouched) update({ title });
                      else update({ title, slug: slugify(title) });
                      if (error) setError(null);
                    }}
                    placeholder="A clear, specific headline"
                    required
                    aria-invalid={Boolean(error && !draft.title.trim())}
                    className="h-11 text-lg font-semibold tracking-[-0.01em]"
                  />
                </Field>

                <Field
                  label="Excerpt"
                  hint="Shown on the posts list and in search results."
                >
                  <Input
                    value={draft.excerpt}
                    onChange={(event) => update({ excerpt: event.target.value })}
                    placeholder="One or two sentences that make people want to read it."
                  />
                </Field>

                <div>
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-muted">
                      Article
                    </span>
                    <span className="hidden text-[11px] text-muted sm:inline">
                      Click into the page and type — select text to format it
                    </span>
                  </div>
                  <RichTextEditor
                    initialHtml={draft.body}
                    onChange={(body) => update({ body })}
                    placeholder="Tell your story… Use the toolbar to add headings, images, lists and more."
                    ariaLabel="Article body"
                  />
                  <p className="mt-1.5 text-xs text-muted">
                    {words} {words === 1 ? "word" : "words"} · {readingMinutes}{" "}
                    min read
                  </p>
                </div>
              </div>
            </Card>
          </div>

          <div className="flex min-w-0 flex-col gap-3">
            <Card>
              <CardHeader title="Publishing" />
              <div className="flex flex-col gap-4">
                <Field label="Status">
                  <Select
                    value={draft.status}
                    onChange={(value) => update({ status: value as PostStatus })}
                    options={POST_STATUSES.map((value) => ({
                      value,
                      label: STATUS_LABELS[value],
                    }))}
                    ariaLabel="Status"
                  />
                </Field>
                <Field label="Publish date">
                  <DatePicker
                    value={draft.publishedAt}
                    onChange={(publishedAt) => update({ publishedAt })}
                    ariaLabel="Publish date"
                  />
                </Field>
                <Field label="Category">
                  <Select
                    value={draft.category}
                    onChange={(category) => update({ category })}
                    options={POST_CATEGORIES.map((value) => ({
                      value,
                      label: value,
                    }))}
                    ariaLabel="Category"
                  />
                </Field>
                <Field label="Author">
                  <Select
                    value={draft.author}
                    onChange={(author) => update({ author })}
                    options={POST_AUTHORS.map((value) => ({
                      value,
                      label: value,
                    }))}
                    ariaLabel="Author"
                  />
                </Field>
                <div className="flex items-start justify-between gap-3 border-t border-line pt-4">
                  <div>
                    <p className="text-sm font-medium text-fg">
                      Feature this post
                    </p>
                    <p className="mt-0.5 text-xs text-muted">
                      Highlighted at the top of the blog.
                    </p>
                  </div>
                  <Switch
                    label="Feature this post"
                    checked={draft.featured}
                    onChange={(featured) => update({ featured })}
                  />
                </div>
              </div>
            </Card>

            <Card>
              <CardHeader title="URL" />
              <Field
                label="Slug"
                hint={
                  draft.slug
                    ? `lumen.app/posts/${draft.slug}`
                    : "Generated from the title. You can edit it."
                }
              >
                <Input
                  value={draft.slug}
                  onChange={(event) => {
                    setSlugTouched(true);
                    update({ slug: slugify(event.target.value) });
                  }}
                  placeholder="my-post-slug"
                  className="font-mono text-xs"
                />
              </Field>
            </Card>
          </div>
        </div>
      </form>

      <ConfirmDialog
        open={confirmOpen}
        title="Delete this post?"
        description={`“${existing?.title ?? ""}” will be removed from the list. This cannot be undone.`}
        confirmLabel="Delete post"
        onConfirm={onDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </>
  );
}
