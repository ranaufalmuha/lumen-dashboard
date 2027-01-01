"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, LayoutDashboard } from "lucide-react";
import { getCustomerById } from "@/lib/data/customers";
import { seedPosts } from "@/lib/data/posts";
import { SEGMENT_LABELS } from "@/lib/nav";

function resolveLabel(segment: string, parent?: string) {
  if (SEGMENT_LABELS[segment]) return SEGMENT_LABELS[segment];
  if (parent === "customers") {
    return getCustomerById(segment)?.name ?? segment;
  }
  if (parent === "posts") {
    return seedPosts.find((post) => post.slug === segment)?.title ?? "Edit post";
  }
  return segment;
}

export function Breadcrumbs() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  const crumbs = segments.map((segment, index) => ({
    href: `/${segments.slice(0, index + 1).join("/")}`,
    label: resolveLabel(segment, segments[index - 1]),
  }));

  return (
    <nav aria-label="Breadcrumb" className="min-w-0">
      <ol className="flex items-center gap-1 text-sm">
        <li className="shrink-0">
          <Link
            href="/"
            aria-label="Home"
            className="grid size-7 place-items-center rounded-lg text-muted transition-colors outline-none hover:bg-surface-2 hover:text-fg focus-visible:ring-2 focus-visible:ring-accent"
          >
            <LayoutDashboard className="size-4" aria-hidden="true" />
          </Link>
        </li>
        {crumbs.length === 0 ? (
          <li className="flex items-center gap-1">
            <ChevronRight className="size-3.5 text-faint" aria-hidden="true" />
            <span aria-current="page" className="font-medium text-fg">
              Overview
            </span>
          </li>
        ) : (
          crumbs.map((crumb, index) => {
            const isLast = index === crumbs.length - 1;
            return (
              <li
                key={crumb.href}
                className={
                  isLast
                    ? "flex min-w-0 items-center gap-1"
                    : "hidden min-w-0 items-center gap-1 sm:flex"
                }
              >
                <ChevronRight
                  className="size-3.5 shrink-0 text-faint"
                  aria-hidden="true"
                />
                {isLast ? (
                  <span
                    aria-current="page"
                    className="max-w-[200px] truncate font-medium text-fg"
                  >
                    {crumb.label}
                  </span>
                ) : (
                  <Link
                    href={crumb.href}
                    className="max-w-[160px] truncate rounded-md px-1 py-0.5 text-muted transition-colors outline-none hover:text-fg focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    {crumb.label}
                  </Link>
                )}
              </li>
            );
          })
        )}
      </ol>
    </nav>
  );
}
