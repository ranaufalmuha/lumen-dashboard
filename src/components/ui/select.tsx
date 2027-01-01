"use client";

import * as React from "react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export type SelectOption = { value: string; label: string };

export type SelectProps = {
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  ariaLabel?: string;
  id?: string;
  placeholder?: string;
  className?: string;
};

/**
 * Custom select (button + listbox popup) — no native <select>.
 * Keyboard: ArrowUp/Down, Home/End, Enter/Space to choose, Escape to close, Tab closes.
 */
export function Select({
  value,
  onChange,
  options,
  ariaLabel,
  id,
  placeholder = "Select…",
  className,
}: SelectProps) {
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState(0);
  const rootRef = React.useRef<HTMLDivElement>(null);
  const buttonRef = React.useRef<HTMLButtonElement>(null);
  const baseId = React.useId();
  const listId = `${baseId}-list`;

  const selectedIndex = options.findIndex((option) => option.value === value);
  const selected = selectedIndex >= 0 ? options[selectedIndex] : undefined;
  const activeIndex = Math.min(Math.max(active, 0), Math.max(0, options.length - 1));

  const openList = () => {
    setActive(selectedIndex >= 0 ? selectedIndex : 0);
    setOpen(true);
  };

  const close = (restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) buttonRef.current?.focus();
  };

  const choose = (index: number) => {
    const option = options[index];
    if (option) onChange(option.value);
    close();
  };

  React.useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) {
        openList();
        return;
      }
      const direction = event.key === "ArrowDown" ? 1 : -1;
      setActive(
        (activeIndex + direction + options.length) %
          Math.max(1, options.length),
      );
    } else if (open && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      choose(activeIndex);
    } else if (open && event.key === "Home") {
      event.preventDefault();
      setActive(0);
    } else if (open && event.key === "End") {
      event.preventDefault();
      setActive(options.length - 1);
    } else if (open && event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      close();
    } else if (open && event.key === "Tab") {
      setOpen(false);
    }
  };

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        ref={buttonRef}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-activedescendant={
          open && options[activeIndex] ? `${baseId}-opt-${activeIndex}` : undefined
        }
        aria-label={ariaLabel}
        onClick={() => (open ? close() : openList())}
        onKeyDown={onKeyDown}
        className={cn(
          "flex h-9 w-full items-center justify-between gap-2 rounded-[10px] border border-line bg-surface px-2.5 text-left text-sm text-fg outline-none transition-colors hover:bg-surface-2 focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/25",
          open && "border-accent ring-2 ring-accent/25",
        )}
      >
        <span className={cn("truncate", !selected && "text-faint")}>
          {selected?.label ?? placeholder}
        </span>
        <ChevronDown
          className={cn(
            "size-3.5 shrink-0 text-muted transition-transform",
            open && "rotate-180",
          )}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <ul
          id={listId}
          role="listbox"
          aria-label={ariaLabel}
          tabIndex={-1}
          className="animate-fade-in absolute top-[calc(100%+6px)] left-0 z-50 max-h-64 w-full min-w-[180px] overflow-y-auto rounded-[12px] bg-surface p-1 shadow-xl ring-1 ring-line"
        >
          {options.map((option, index) => {
            const isSelected = option.value === value;
            const isActive = index === activeIndex;
            return (
              <li
                key={option.value}
                id={`${baseId}-opt-${index}`}
                role="option"
                aria-selected={isSelected}
                onPointerMove={() => setActive(index)}
                onClick={() => choose(index)}
                className={cn(
                  "flex cursor-pointer items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-sm transition-colors",
                  isActive ? "bg-surface-2 text-fg" : "text-muted",
                )}
              >
                <span className="truncate">{option.label}</span>
                {isSelected ? (
                  <Check className="size-3.5 shrink-0 text-accent" aria-hidden="true" />
                ) : null}
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
