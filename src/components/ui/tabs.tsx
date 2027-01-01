"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export type TabItem = React.ComponentProps<"button"> & {
  value: string;
  label: React.ReactNode;
  count?: number;
};

export type TabsProps = {
  items: Omit<TabItem, "onClick">[];
  value: string;
  onChange: (value: string) => void;
  ariaLabel: string;
  className?: string;
};

/** Underline tab bar following the ARIA tabs pattern (Arrow keys, Home/End, Tab). */
export function Tabs({
  items,
  value,
  onChange,
  ariaLabel,
  className,
}: TabsProps) {
  const baseId = React.useId();
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);

  const activeIndex = Math.max(
    0,
    items.findIndex((item) => item.value === value),
  );

  const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    let next: number | null = null;
    if (event.key === "ArrowRight") next = (activeIndex + 1) % items.length;
    else if (event.key === "ArrowLeft")
      next = (activeIndex - 1 + items.length) % items.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = items.length - 1;
    if (next === null) return;
    event.preventDefault();
    onChange(items[next].value);
    refs.current[next]?.focus();
  };

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        "-mx-4 flex gap-1 overflow-x-auto border-b border-line px-4 sm:mx-0 sm:px-0",
        className,
      )}
    >
      {items.map((item, index) => {
        const active = item.value === value;
        const { value: itemValue, label, count, className: itemClass, ...rest } = item;
        return (
          <button
            key={itemValue}
            ref={(element) => {
              refs.current[index] = element;
            }}
            type="button"
            role="tab"
            id={`${baseId}-tab-${itemValue}`}
            aria-selected={active}
            aria-controls={`${baseId}-panel-${itemValue}`}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(itemValue)}
            onKeyDown={onKeyDown}
            {...rest}
            className={cn(
              "relative flex h-10 shrink-0 items-center gap-2 px-3 text-sm font-medium whitespace-nowrap transition-colors outline-none focus-visible:ring-2 focus-visible:ring-accent",
              active ? "text-fg" : "text-muted hover:text-fg",
              itemClass,
            )}
          >
            {label}
            {count !== undefined ? (
              <span
                className={cn(
                  "rounded-full px-1.5 py-0.5 text-[11px] tabular-nums",
                  active
                    ? "bg-accent-soft text-accent-text"
                    : "bg-surface-2 text-muted",
                )}
              >
                {count}
              </span>
            ) : null}
            {active ? (
              <span
                aria-hidden="true"
                className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-accent"
              />
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

export function TabPanel({
  id,
  labelledBy,
  children,
  className,
}: {
  id: string;
  labelledBy: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      role="tabpanel"
      id={id}
      aria-labelledby={labelledBy}
      tabIndex={0}
      className={cn("focus:outline-none", className)}
    >
      {children}
    </div>
  );
}
