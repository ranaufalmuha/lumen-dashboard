"use client";

import * as React from "react";
import { Check, Monitor, Moon, Sun, type LucideIcon } from "lucide-react";
import { Card, CardHeader } from "@/components/ui/card";
import { useTheme, type Theme } from "@/lib/theme";
import { cn } from "@/lib/utils";

const OPTIONS: {
  value: Theme;
  label: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    value: "light",
    label: "Light",
    description: "Bright surfaces for daytime work.",
    icon: Sun,
  },
  {
    value: "dark",
    label: "Dark",
    description: "Low-glare surfaces for late sessions.",
    icon: Moon,
  },
  {
    value: "system",
    label: "System",
    description: "Follow your operating system setting.",
    icon: Monitor,
  },
];

const SWATCHES: { label: string; token: string }[] = [
  { label: "Page", token: "var(--page)" },
  { label: "Surface", token: "var(--surface)" },
  { label: "Subtle", token: "var(--surface-2)" },
  { label: "Accent", token: "var(--accent)" },
  { label: "Text", token: "var(--fg)" },
];

export function AppearanceSettings() {
  const { theme, resolved, setTheme } = useTheme();

  return (
    <div className="flex flex-col gap-3">
      <Card>
        <CardHeader
          title="Theme"
          description="Choose how Lumen looks on this device. The change applies immediately."
        />
        <div
          role="radiogroup"
          aria-label="Theme"
          className="grid gap-3 sm:grid-cols-3"
        >
          {OPTIONS.map((option) => {
            const selected = theme === option.value;
            const Icon = option.icon;
            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => setTheme(option.value)}
                className={cn(
                  "flex flex-col items-start gap-2 rounded-[12px] p-4 text-left ring-1 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-accent",
                  selected
                    ? "bg-accent-soft/60 ring-accent"
                    : "bg-surface ring-line hover:bg-surface-2",
                )}
              >
                <span className="flex w-full items-center justify-between gap-2">
                  <span
                    className={cn(
                      "grid size-9 place-items-center rounded-[10px]",
                      selected
                        ? "bg-accent text-accent-fg"
                        : "bg-surface-2 text-muted",
                    )}
                  >
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  {selected ? (
                    <span className="grid size-5 place-items-center rounded-full bg-accent text-accent-fg">
                      <Check className="size-3" aria-hidden="true" />
                    </span>
                  ) : null}
                </span>
                <span className="text-sm font-medium text-fg">
                  {option.label}
                </span>
                <span className="text-xs leading-relaxed text-muted">
                  {option.description}
                </span>
              </button>
            );
          })}
        </div>
        <p className="mt-4 text-xs text-muted">
          Currently showing the{" "}
          <span className="font-medium text-fg">{resolved}</span> theme.
        </p>
      </Card>

      <Card>
        <CardHeader
          title="Preview"
          description="The core tokens of the active theme."
        />
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {SWATCHES.map((swatch) => (
            <li key={swatch.label}>
              <span
                className="block h-14 rounded-[10px] ring-1 ring-line ring-inset"
                style={{ background: swatch.token }}
                aria-hidden="true"
              />
              <span className="mt-2 block text-xs font-medium text-fg">
                {swatch.label}
              </span>
              <span className="block font-mono text-[10px] text-muted">
                {swatch.token}
              </span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
