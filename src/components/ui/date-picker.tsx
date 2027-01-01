"use client";

import * as React from "react";
import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

const pad = (value: number) => String(value).padStart(2, "0");

function parseIso(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const date = new Date(
    Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])),
  );
  return Number.isNaN(date.getTime()) ? null : date;
}

function toIso(year: number, month: number, day: number) {
  return `${year}-${pad(month + 1)}-${pad(day)}`;
}

export type DatePickerProps = {
  /** ISO date string, YYYY-MM-DD. */
  value: string;
  onChange: (value: string) => void;
  ariaLabel?: string;
  className?: string;
};

/** Custom calendar date picker (popover + month grid) — no native <input type="date">. */
export function DatePicker({
  value,
  onChange,
  ariaLabel = "Choose date",
  className,
}: DatePickerProps) {
  const [open, setOpen] = React.useState(false);
  const rootRef = React.useRef<HTMLDivElement>(null);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const baseId = React.useId();
  const dialogId = `${baseId}-calendar`;

  const selected = parseIso(value);
  const [view, setView] = React.useState(() => {
    const base = selected ?? new Date();
    return { year: base.getUTCFullYear(), month: base.getUTCMonth() };
  });

  const today = new Date();
  const todayIso = toIso(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  );

  const close = (restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) triggerRef.current?.focus();
  };

  const toggle = () => {
    if (open) {
      close();
      return;
    }
    const base = selected ?? new Date();
    setView({ year: base.getUTCFullYear(), month: base.getUTCMonth() });
    setOpen(true);
  };

  const shiftMonth = (direction: number) => {
    setView((current) => {
      const date = new Date(Date.UTC(current.year, current.month + direction, 1));
      return { year: date.getUTCFullYear(), month: date.getUTCMonth() };
    });
  };

  const choose = (iso: string) => {
    onChange(iso);
    close();
  };

  React.useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const firstWeekday = new Date(Date.UTC(view.year, view.month, 1)).getUTCDay();
  const daysInMonth = new Date(
    Date.UTC(view.year, view.month + 1, 0),
  ).getUTCDate();
  const cells: (number | null)[] = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);

  const monthLabel = new Date(Date.UTC(view.year, view.month, 1)).toLocaleDateString(
    "en-US",
    { month: "long", year: "numeric", timeZone: "UTC" },
  );

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? dialogId : undefined}
        aria-label={ariaLabel}
        onClick={toggle}
        className={cn(
          "flex h-9 w-full items-center justify-between gap-2 rounded-[10px] border border-line bg-surface px-3 text-left text-sm text-fg outline-none transition-colors hover:bg-surface-2 focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/25",
          open && "border-accent ring-2 ring-accent/25",
        )}
      >
        <span className={cn("truncate", !selected && "text-faint")}>
          {selected ? formatDate(value, "long") : "Pick a date"}
        </span>
        <Calendar className="size-4 shrink-0 text-muted" aria-hidden="true" />
      </button>

      {open ? (
        <div
          id={dialogId}
          role="dialog"
          aria-label={ariaLabel}
          className="animate-fade-in absolute top-[calc(100%+6px)] left-0 z-50 w-[280px] rounded-[14px] bg-surface p-3 shadow-xl ring-1 ring-line"
        >
          <div className="mb-2 flex items-center justify-between gap-2">
            <button
              type="button"
              aria-label="Previous month"
              onClick={() => shiftMonth(-1)}
              className="grid size-8 place-items-center rounded-lg text-muted transition-colors outline-none hover:bg-surface-2 hover:text-fg focus-visible:ring-2 focus-visible:ring-accent"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>
            <p className="text-sm font-medium text-fg" aria-live="polite">
              {monthLabel}
            </p>
            <button
              type="button"
              aria-label="Next month"
              onClick={() => shiftMonth(1)}
              className="grid size-8 place-items-center rounded-lg text-muted transition-colors outline-none hover:bg-surface-2 hover:text-fg focus-visible:ring-2 focus-visible:ring-accent"
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-0.5">
            {WEEKDAYS.map((day) => (
              <span
                key={day}
                aria-hidden="true"
                className="grid h-7 place-items-center text-[10px] font-medium text-faint"
              >
                {day}
              </span>
            ))}
            {cells.map((day, index) => {
              if (day === null) {
                return <span key={`empty-${index}`} aria-hidden="true" />;
              }
              const iso = toIso(view.year, view.month, day);
              const isSelected = iso === value;
              const isToday = iso === todayIso;
              return (
                <button
                  key={iso}
                  type="button"
                  aria-label={formatDate(iso, "long")}
                  aria-pressed={isSelected}
                  aria-current={isToday ? "date" : undefined}
                  onClick={() => choose(iso)}
                  className={cn(
                    "grid size-8 place-items-center rounded-lg text-xs tabular-nums transition-colors outline-none focus-visible:ring-2 focus-visible:ring-accent",
                    isSelected
                      ? "bg-accent font-semibold text-accent-fg"
                      : "text-fg hover:bg-surface-2",
                    isToday && !isSelected && "font-semibold text-accent-text",
                  )}
                >
                  {day}
                </button>
              );
            })}
          </div>

          <div className="mt-2 flex items-center justify-between border-t border-line pt-2">
            <button
              type="button"
              onClick={() => choose(todayIso)}
              className="rounded-md px-2 py-1 text-xs font-medium text-accent-text outline-none hover:bg-accent-soft focus-visible:ring-2 focus-visible:ring-accent"
            >
              Today
            </button>
            <button
              type="button"
              onClick={() => close()}
              className="rounded-md px-2 py-1 text-xs font-medium text-muted outline-none hover:bg-surface-2 hover:text-fg focus-visible:ring-2 focus-visible:ring-accent"
            >
              Close
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
