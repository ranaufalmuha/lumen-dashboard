import * as React from "react";
import { cn } from "@/lib/utils";

export const controlClass =
  "w-full rounded-[10px] border border-line bg-surface text-sm text-fg placeholder:text-faint outline-none transition-colors focus:border-accent focus-visible:ring-2 focus-visible:ring-accent/25 disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-danger";

export type InputProps = React.ComponentProps<"input">;

export function Input({ className, ...props }: InputProps) {
  return <input className={cn(controlClass, "h-9 px-3", className)} {...props} />;
}

export type TextareaProps = React.ComponentProps<"textarea">;

export function Textarea({ className, ...props }: TextareaProps) {
  return (
    <textarea
      className={cn(controlClass, "min-h-24 resize-y px-3 py-2 leading-relaxed", className)}
      {...props}
    />
  );
}
