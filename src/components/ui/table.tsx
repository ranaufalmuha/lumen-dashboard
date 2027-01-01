import * as React from "react";
import { cn } from "@/lib/utils";

export type TableProps = React.ComponentProps<"table"> & {
  /** Minimum table width in px before horizontal scrolling kicks in. */
  minWidth?: number;
};

/** Scrollable table surface with border and rounded corners. */
export function Table({
  className,
  minWidth = 640,
  style,
  ...props
}: TableProps) {
  return (
    <div className="overflow-x-auto rounded-[14px] bg-surface ring-1 ring-line">
      <table
        className={cn("w-full text-left text-sm", className)}
        style={{ minWidth, ...style }}
        {...props}
      />
    </div>
  );
}

export function THead({ children }: { children: React.ReactNode }) {
  return (
    <thead>
      <tr className="border-b border-line text-xs text-muted">{children}</tr>
    </thead>
  );
}

export function Th({ className, ...props }: React.ComponentProps<"th">) {
  return (
    <th
      scope="col"
      className={cn("px-4 py-3 font-medium whitespace-nowrap", className)}
      {...props}
    />
  );
}

export function Td({ className, ...props }: React.ComponentProps<"td">) {
  return <td className={cn("px-4 py-3 align-middle", className)} {...props} />;
}

export function Tr({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      className={cn(
        "border-b border-line transition-colors last:border-0 hover:bg-surface-2/60",
        className,
      )}
      {...props}
    />
  );
}
