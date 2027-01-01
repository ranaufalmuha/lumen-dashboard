import * as React from "react";
import {
  FileText,
  Info,
  ReceiptText,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Card, CardHeader } from "@/components/ui/card";
import type { ActivityItem, ActivityKind } from "@/lib/data/activity";
import { formatRelative } from "@/lib/format";
import { cn } from "@/lib/utils";

const KIND_ICONS: Record<ActivityKind, LucideIcon> = {
  order: ReceiptText,
  customer: Users,
  post: FileText,
  system: Info,
};

export function ActivityFeed({
  items,
  className,
}: {
  items: ActivityItem[];
  className?: string;
}) {
  return (
    <Card className={cn("flex flex-col", className)}>
      <CardHeader
        title="Recent activity"
        description="Latest events across your workspace"
      />
      <ol className="flex flex-1 flex-col">
        {items.map((item, index) => {
          const Icon = KIND_ICONS[item.kind];
          return (
            <li
              key={item.id}
              className={cn(
                "flex items-start gap-3 py-3",
                index !== 0 && "border-t border-line",
              )}
            >
              <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-surface-2 text-muted">
                <Icon className="size-3.5" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm leading-snug text-fg">
                  <span className="font-medium">{item.actor}</span>{" "}
                  <span className="text-muted">{item.action}</span>{" "}
                  <span className="font-medium">{item.target}</span>
                </p>
                <p className="mt-0.5 text-xs text-faint">
                  {formatRelative(item.at)}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </Card>
  );
}
