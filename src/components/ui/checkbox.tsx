"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export type CheckboxProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  children?: React.ReactNode;
  /** Accessible name when there is no visible label text. */
  ariaLabel?: string;
  className?: string;
};

/** Custom checkbox (button with role="checkbox") — no native <input type="checkbox">. */
export function Checkbox({
  checked,
  onChange,
  children,
  ariaLabel,
  className,
}: CheckboxProps) {
  return (
    <div className={cn("flex items-start gap-2.5 text-sm text-muted", className)}>
      <button
        type="button"
        role="checkbox"
        aria-checked={checked}
        aria-label={ariaLabel}
        onClick={() => onChange(!checked)}
        className={cn(
          "grid size-4 shrink-0 place-items-center rounded-[5px] border transition-colors outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1 focus-visible:ring-offset-surface",
          checked
            ? "border-accent bg-accent text-accent-fg"
            : "border-line bg-surface hover:border-faint",
        )}
      >
        {checked ? (
          <Check className="size-3" strokeWidth={3} aria-hidden="true" />
        ) : null}
      </button>
      {children ? (
        <span
          className="cursor-pointer select-none leading-snug"
          onClick={() => onChange(!checked)}
        >
          {children}
        </span>
      ) : null}
    </div>
  );
}
