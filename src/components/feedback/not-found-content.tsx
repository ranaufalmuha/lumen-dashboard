import * as React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Brand } from "@/components/layout/brand";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function NotFoundContent({ inShell = false }: { inShell?: boolean }) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center",
        inShell ? "min-h-[60vh]" : "min-h-dvh bg-page px-6",
      )}
    >
      {!inShell ? <Brand className="mb-10" /> : null}
      <p className="text-xs font-semibold tracking-[0.14em] text-accent-text uppercase">
        Error 404
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-fg sm:text-4xl">
        We couldn’t find that page
      </h1>
      <p className="mt-2 max-w-md text-sm text-muted">
        The page may have been moved, deleted, or never existed. Check the
        address or head back to familiar ground.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
        <Link href="/" className={buttonVariants({ variant: "primary" })}>
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to overview
        </Link>
        <Link
          href="/customers"
          className={buttonVariants({ variant: "secondary" })}
        >
          Browse customers
        </Link>
      </div>
    </div>
  );
}
