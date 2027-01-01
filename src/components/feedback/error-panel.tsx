import * as React from "react";
import Link from "next/link";
import { RefreshCw, TriangleAlert } from "lucide-react";
import { Brand } from "@/components/layout/brand";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type ErrorPanelProps = {
  error: Error & { digest?: string };
  reset: () => void;
  inShell?: boolean;
};

export function ErrorPanel({ error, reset, inShell = false }: ErrorPanelProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center px-6 text-center",
        inShell ? "min-h-[60vh]" : "min-h-dvh bg-page",
      )}
    >
      {!inShell ? <Brand className="mb-10" /> : null}
      <span className="grid size-12 place-items-center rounded-full bg-danger-soft text-danger">
        <TriangleAlert className="size-6" aria-hidden="true" />
      </span>
      <h1 className="mt-4 text-2xl font-semibold tracking-[-0.01em] text-fg">
        Something went wrong
      </h1>
      <p className="mt-2 max-w-md text-sm text-muted">
        An unexpected error interrupted this page. Try again — if it keeps
        happening, the details below will help you debug.
      </p>
      {error.message ? (
        <p className="mt-3 max-w-lg rounded-[10px] bg-surface-2 px-3 py-2 font-mono text-xs break-words text-muted ring-1 ring-line">
          {error.message}
          {error.digest ? ` · ${error.digest}` : ""}
        </p>
      ) : null}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
        <Button onClick={reset}>
          <RefreshCw className="size-4" aria-hidden="true" />
          Try again
        </Button>
        <Link href="/" className={buttonVariants({ variant: "secondary" })}>
          Back to overview
        </Link>
      </div>
    </div>
  );
}
