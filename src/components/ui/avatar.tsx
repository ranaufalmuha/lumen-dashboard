import * as React from "react";
import { initials } from "@/lib/format";
import { cn } from "@/lib/utils";

const SIZES = {
  sm: "size-7 text-[11px]",
  md: "size-9 text-xs",
  lg: "size-12 text-sm",
  xl: "size-16 text-lg",
} as const;

export type AvatarProps = {
  name: string;
  size?: keyof typeof SIZES;
  className?: string;
};

/** Neutral initials avatar. Decorative — pair with the name in text. */
export function Avatar({ name, size = "md", className }: AvatarProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-grid shrink-0 place-items-center rounded-full bg-surface-2 font-semibold text-fg ring-1 ring-inset ring-line",
        SIZES[size],
        className,
      )}
    >
      {initials(name)}
    </span>
  );
}
