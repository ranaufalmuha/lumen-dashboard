"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  CornerDownLeft,
  FileText,
  Plus,
  ReceiptText,
  Search,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Modal } from "@/components/ui/modal";
import { customers } from "@/lib/data/customers";
import { seedPosts } from "@/lib/data/posts";
import { NAV_SECTIONS, SETTINGS_NAV } from "@/lib/nav";
import { cn } from "@/lib/utils";

type PaletteItem = {
  id: string;
  label: string;
  hint?: string;
  group: string;
  icon: LucideIcon;
  href: string;
  keywords?: string;
};

const BASE_ITEMS: PaletteItem[] = [
  ...NAV_SECTIONS.flatMap((section) =>
    section.items.map((item) => ({
      id: `nav-${item.href}`,
      label: item.label,
      hint: item.description,
      group: "Navigate",
      icon: item.icon,
      href: item.href,
      keywords: section.label,
    })),
  ),
  ...SETTINGS_NAV.map((item) => ({
    id: `settings-${item.href}`,
    label: item.label,
    hint: item.description,
    group: "Settings",
    icon: item.icon,
    href: item.href,
  })),
  {
    id: "action-new-post",
    label: "New post",
    hint: "Start writing a new article",
    group: "Quick actions",
    icon: Plus,
    href: "/posts/new",
  },
  {
    id: "action-orders",
    label: "Review orders",
    hint: "Open invoices and payments",
    group: "Quick actions",
    icon: ReceiptText,
    href: "/orders",
  },
];

const CUSTOMER_ITEMS: PaletteItem[] = customers.map((customer) => ({
  id: `customer-${customer.id}`,
  label: customer.name,
  hint: `${customer.company} · ${customer.email}`,
  group: "Customers",
  icon: Users,
  href: `/customers/${customer.id}`,
  keywords: customer.id,
}));

const POST_ITEMS: PaletteItem[] = seedPosts.map((post) => ({
  id: `post-${post.slug}`,
  label: post.title,
  hint: `Post · ${post.status}`,
  group: "Posts",
  icon: FileText,
  href: `/posts/${post.slug}`,
  keywords: post.category,
}));

export type CommandPaletteProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

/** ⌘K command palette: jump to pages, search customers and posts, or start a new post. */
export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const router = useRouter();
  const [query, setQuery] = React.useState("");
  const [active, setActive] = React.useState(0);

  const items = React.useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return BASE_ITEMS;
    const pool = [...BASE_ITEMS, ...CUSTOMER_ITEMS, ...POST_ITEMS];
    return pool
      .filter((item) =>
        `${item.label} ${item.hint ?? ""} ${item.keywords ?? ""}`
          .toLowerCase()
          .includes(needle),
      )
      .slice(0, 16);
  }, [query]);

  const activeIndex = Math.min(active, Math.max(0, items.length - 1));

  const close = React.useCallback(() => {
    onOpenChange(false);
    setQuery("");
    setActive(0);
  }, [onOpenChange]);

  const select = React.useCallback(
    (item: PaletteItem) => {
      router.push(item.href);
      close();
    },
    [router, close],
  );

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((items.length ? activeIndex + 1 : 0) % Math.max(1, items.length));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive(
        (items.length ? activeIndex - 1 + items.length : 0) %
          Math.max(1, items.length),
      );
    } else if (event.key === "Enter" && items[activeIndex]) {
      event.preventDefault();
      select(items[activeIndex]);
    }
  };

  let lastGroup = "";

  return (
    <Modal
      open={open}
      onClose={close}
      ariaLabel="Command palette"
      className="z-[90] items-start justify-center p-4 sm:pt-[12vh]"
      panelClassName="animate-fade-in w-full max-w-lg overflow-hidden rounded-[16px] bg-surface text-fg shadow-2xl ring-1 ring-line"
    >
      <div className="flex items-center gap-2.5 border-b border-line px-4">
        <Search className="size-4 shrink-0 text-muted" aria-hidden="true" />
        <input
          role="combobox"
          aria-expanded="true"
          aria-controls="command-list"
          aria-activedescendant={
            items[activeIndex] ? `command-${items[activeIndex].id}` : undefined
          }
          aria-label="Search pages, customers and posts"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
          }}
          onKeyDown={onKeyDown}
          placeholder="Search pages, customers, posts…"
          className="h-12 w-full bg-transparent text-sm text-fg outline-none placeholder:text-faint"
        />
        <kbd className="hidden shrink-0 rounded-md bg-surface-2 px-1.5 py-0.5 font-sans text-[10px] font-medium text-muted ring-1 ring-line sm:inline-block">
          Esc
        </kbd>
      </div>

      <div
        id="command-list"
        role="listbox"
        aria-label="Results"
        className="max-h-[min(360px,50vh)] overflow-y-auto p-1.5"
      >
        {items.length === 0 ? (
          <p className="px-3 py-10 text-center text-sm text-muted">
            No results for “{query.trim()}”. Try a customer name or page.
          </p>
        ) : (
          items.map((item, index) => {
            const showGroup = item.group !== lastGroup;
            lastGroup = item.group;
            const isActive = index === activeIndex;
            const Icon = item.icon;
            return (
              <React.Fragment key={item.id}>
                {showGroup ? (
                  <p className="px-2.5 pt-3 pb-1 text-[10px] font-semibold tracking-[0.08em] text-faint uppercase first:pt-1">
                    {item.group}
                  </p>
                ) : null}
                <div
                  id={`command-${item.id}`}
                  role="option"
                  aria-selected={isActive}
                  onPointerMove={() => setActive(index)}
                  onClick={() => select(item)}
                  className={cn(
                    "flex cursor-pointer items-center gap-2.5 rounded-[10px] px-2.5 py-2 text-sm transition-colors",
                    isActive ? "bg-surface-2 text-fg" : "text-muted",
                  )}
                >
                  <Icon className="size-4 shrink-0" aria-hidden="true" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium text-fg">
                      {item.label}
                    </span>
                    {item.hint ? (
                      <span className="block truncate text-xs text-muted">
                        {item.hint}
                      </span>
                    ) : null}
                  </span>
                  {isActive ? (
                    <CornerDownLeft
                      className="size-3.5 shrink-0 text-faint"
                      aria-hidden="true"
                    />
                  ) : null}
                </div>
              </React.Fragment>
            );
          })
        )}
      </div>

      <div className="flex items-center gap-4 border-t border-line px-4 py-2.5 text-[11px] text-muted">
        <span className="flex items-center gap-1.5">
          <kbd className="rounded bg-surface-2 px-1.5 py-0.5 font-sans ring-1 ring-line">
            ↑
          </kbd>
          <kbd className="rounded bg-surface-2 px-1.5 py-0.5 font-sans ring-1 ring-line">
            ↓
          </kbd>
          to navigate
        </span>
        <span className="flex items-center gap-1.5">
          <kbd className="rounded bg-surface-2 px-1.5 py-0.5 font-sans ring-1 ring-line">
            ↵
          </kbd>
          to open
        </span>
      </div>
    </Modal>
  );
}
