import * as React from "react";
import { cn } from "@/lib/utils";

export type FieldProps = React.ComponentProps<"label"> & {
  /** Label rendered above the control. */
  label: React.ReactNode;
  /** Optional helper text below the control. */
  hint?: React.ReactNode;
  /** Validation message; switches the hint to an error style. */
  error?: React.ReactNode;
};

export function Field({
  label,
  hint,
  error,
  className,
  children,
  ...props
}: FieldProps) {
  return (
    <label
      data-slot="field"
      className={cn("flex flex-col gap-1.5 text-sm", className)}
      {...props}
    >
      <span className="text-xs font-medium text-muted">{label}</span>
      {children}
      {error ? (
        <span className="text-xs text-danger" role="alert">
          {error}
        </span>
      ) : hint ? (
        <span className="text-xs text-muted">{hint}</span>
      ) : null}
    </label>
  );
}
