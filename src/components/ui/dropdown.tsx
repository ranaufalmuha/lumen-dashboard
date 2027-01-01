"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export type DropdownTriggerProps = {
  onClick: () => void;
  "aria-expanded": boolean;
  "aria-haspopup": "menu";
};

export type DropdownProps = {
  trigger: (props: DropdownTriggerProps) => React.ReactNode;
  children: (api: { close: () => void }) => React.ReactNode;
  align?: "start" | "end";
  className?: string;
};

/** Accessible popover menu: closes on outside click, Escape and item selection. */
export function Dropdown({
  trigger,
  children,
  align = "end",
  className,
}: DropdownProps) {
  const [open, setOpen] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const close = React.useCallback(() => setOpen(false), []);

  React.useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        containerRef.current?.querySelector<HTMLElement>("button")?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative inline-flex">
      {trigger({
        onClick: () => setOpen((value) => !value),
        "aria-expanded": open,
        "aria-haspopup": "menu",
      })}
      {open ? (
        <div
          role="menu"
          className={cn(
            "animate-fade-in absolute top-[calc(100%+8px)] z-50 min-w-56 rounded-[14px] bg-surface p-1.5 shadow-xl ring-1 ring-line",
            align === "end" ? "right-0" : "left-0",
            className,
          )}
        >
          {children({ close })}
        </div>
      ) : null}
    </div>
  );
}

export const dropdownItemClass =
  "flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm text-fg outline-none transition-colors hover:bg-surface-2 focus-visible:bg-surface-2";
