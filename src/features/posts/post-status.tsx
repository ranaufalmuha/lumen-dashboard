import { Badge, type BadgeVariant } from "@/components/ui/badge";
import type { PostStatus } from "@/lib/data/posts";

export const POST_STATUS_META: Record<
  PostStatus,
  { label: string; variant: BadgeVariant }
> = {
  published: { label: "Published", variant: "success" },
  draft: { label: "Draft", variant: "neutral" },
  scheduled: { label: "Scheduled", variant: "accent" },
};

export function PostStatusBadge({ status }: { status: PostStatus }) {
  const meta = POST_STATUS_META[status];
  return <Badge variant={meta.variant}>{meta.label}</Badge>;
}
