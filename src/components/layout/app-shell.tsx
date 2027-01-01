"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  ChevronDown,
  FileText,
  Info,
  LogOut,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  ReceiptText,
  Search,
  Settings,
  User,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import { Brand, BrandMark } from "@/components/layout/brand";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { CommandPalette } from "@/components/layout/command-palette";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Dropdown, dropdownItemClass } from "@/components/ui/dropdown";
import {
  notifications as seedNotifications,
  type NotificationKind,
} from "@/lib/data/notifications";
import { formatRelative } from "@/lib/format";
import { CURRENT_USER, isNavActive, NAV_SECTIONS } from "@/lib/nav";
import { cn } from "@/lib/utils";

const NOTIFICATION_ICONS: Record<NotificationKind, LucideIcon> = {
  order: ReceiptText,
  customer: Users,
  post: FileText,
  system: Info,
};

function SidebarContent({
  collapsed,
  pathname,
  onNavigate,
  onClose,
}: {
  collapsed: boolean;
  pathname: string;
  onNavigate?: () => void;
  onClose?: () => void;
}) {
  return (
    <>
      <div
        className={cn(
          "flex h-[68px] shrink-0 items-center border-b border-line",
          collapsed ? "justify-center px-0" : "justify-between px-4",
        )}
      >
        <Link
          href="/"
          onClick={onNavigate}
          aria-label="Lumen dashboard home"
          className="flex items-center rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          {collapsed ? <BrandMark /> : <Brand />}
        </Link>
        {!collapsed ? (
          onClose ? (
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Close navigation menu"
              onClick={onClose}
            >
              <X />
            </Button>
          ) : (
            <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-semibold tracking-wide text-accent-text uppercase">
              Pro
            </span>
          )
        ) : null}
      </div>

      <nav aria-label="Primary" className="flex-1 overflow-y-auto px-3 py-4">
        {NAV_SECTIONS.map((section) => (
          <div key={section.label} className="mb-4 last:mb-0">
            {collapsed ? (
              <div className="mx-auto mb-2 h-px w-6 bg-line" aria-hidden="true" />
            ) : (
              <p className="mb-1.5 px-2.5 text-[10px] font-semibold tracking-[0.08em] text-faint uppercase">
                {section.label}
              </p>
            )}
            <ul className="flex flex-col gap-0.5">
              {section.items.map((item) => {
                const active = isNavActive(pathname, item.href);
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      title={collapsed ? item.label : undefined}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "group flex h-9 items-center gap-2.5 rounded-[10px] px-2.5 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-accent",
                        collapsed && "justify-center px-0",
                        active
                          ? "bg-surface text-fg shadow-[0_0_0_1px_var(--line)]"
                          : "text-muted hover:bg-surface-2 hover:text-fg",
                      )}
                    >
                      <Icon
                        className={cn(
                          "size-4 shrink-0 transition-colors",
                          active
                            ? "text-accent"
                            : "text-faint group-hover:text-muted",
                        )}
                        aria-hidden="true"
                      />
                      {collapsed ? (
                        <span className="sr-only">{item.label}</span>
                      ) : (
                        <span className="truncate">{item.label}</span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div
        className={cn(
          "shrink-0 border-t border-line p-3",
          collapsed && "flex justify-center px-2",
        )}
      >
        {collapsed ? (
          <Avatar name={CURRENT_USER.name} size="sm" />
        ) : (
          <div className="flex items-center gap-2.5 px-1 py-0.5">
            <Avatar name={CURRENT_USER.name} size="md" />
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-fg">
                {CURRENT_USER.name}
              </p>
              <p className="truncate text-xs text-muted">{CURRENT_USER.role}</p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [paletteOpen, setPaletteOpen] = React.useState(false);
  const [notifications, setNotifications] = React.useState(seedNotifications);

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      } else if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const unreadCount = notifications.filter((item) => !item.read).length;

  return (
    <div className="min-h-dvh bg-sidebar">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-surface focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-fg focus:ring-1 focus:ring-line"
      >
        Skip to content
      </a>

      <div className="flex min-h-dvh bg-sidebar">
        <aside
          className={cn(
            "hidden shrink-0 flex-col border-r border-line bg-sidebar transition-[width] duration-200 lg:sticky lg:top-0 lg:flex lg:h-dvh",
            collapsed ? "w-[72px]" : "w-[248px]",
          )}
        >
          <SidebarContent collapsed={collapsed} pathname={pathname} />
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 flex h-[68px] shrink-0 items-center gap-2 border-b border-line bg-sidebar/95 px-3 backdrop-blur sm:px-4 lg:px-6">
            <Button
              variant="secondary"
              size="icon"
              className="lg:hidden"
              aria-label="Open navigation menu"
              onClick={() => setMobileOpen(true)}
            >
              <Menu />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="hidden lg:inline-flex"
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              aria-pressed={collapsed}
              onClick={() => setCollapsed((value) => !value)}
            >
              {collapsed ? <PanelLeftOpen /> : <PanelLeftClose />}
            </Button>

            <Breadcrumbs />

            <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                aria-label="Search (Command K)"
                className="inline-flex h-9 items-center gap-2 rounded-[10px] bg-surface px-2.5 text-sm text-muted ring-1 ring-line ring-inset transition-colors outline-none hover:bg-surface-2 hover:text-fg focus-visible:ring-2 focus-visible:ring-accent sm:px-3"
              >
                <Search className="size-4" aria-hidden="true" />
                <span className="hidden md:inline">Search…</span>
                <kbd className="ml-2 hidden rounded-md bg-surface-2 px-1.5 py-0.5 font-sans text-[10px] font-medium text-muted ring-1 ring-line sm:inline-block">
                  ⌘K
                </kbd>
              </button>

              <ThemeToggle />

              <Dropdown
                align="end"
                trigger={(props) => (
                  <Button
                    variant="secondary"
                    size="icon"
                    {...props}
                    aria-label={`Notifications, ${unreadCount} unread`}
                    className="relative"
                  >
                    <Bell />
                    {unreadCount > 0 ? (
                      <span
                        className="absolute top-1.5 right-1.5 size-2 rounded-full bg-accent ring-2 ring-surface"
                        aria-hidden="true"
                      />
                    ) : null}
                  </Button>
                )}
              >
                {({ close }) => (
                  <div className="w-[min(340px,calc(100vw-2rem))]">
                    <div className="flex items-center justify-between px-2 py-1.5">
                      <p className="text-sm font-semibold text-fg">
                        Notifications
                      </p>
                      {unreadCount > 0 ? (
                        <button
                          type="button"
                          onClick={() =>
                            setNotifications((current) =>
                              current.map((item) => ({ ...item, read: true })),
                            )
                          }
                          className="rounded-md px-1.5 py-0.5 text-xs font-medium text-accent-text outline-none hover:bg-accent-soft focus-visible:ring-2 focus-visible:ring-accent"
                        >
                          Mark all read
                        </button>
                      ) : null}
                    </div>
                    <ul className="max-h-[360px] overflow-y-auto">
                      {notifications.map((item) => {
                        const Icon = NOTIFICATION_ICONS[item.kind];
                        return (
                          <li key={item.id}>
                            <Link
                              href={item.href ?? "/"}
                              onClick={() => {
                                setNotifications((current) =>
                                  current.map((entry) =>
                                    entry.id === item.id
                                      ? { ...entry, read: true }
                                      : entry,
                                  ),
                                );
                                close();
                              }}
                              className={cn(dropdownItemClass, "items-start py-2.5")}
                            >
                              <span
                                className={cn(
                                  "mt-0.5 grid size-7 shrink-0 place-items-center rounded-full",
                                  item.read
                                    ? "bg-surface-2 text-muted"
                                    : "bg-accent-soft text-accent-text",
                                )}
                              >
                                <Icon className="size-3.5" aria-hidden="true" />
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="flex items-center gap-2">
                                  <span
                                    className={cn(
                                      "truncate text-sm text-fg",
                                      !item.read && "font-semibold",
                                    )}
                                  >
                                    {item.title}
                                  </span>
                                  {item.read ? null : (
                                    <span
                                      className="size-1.5 shrink-0 rounded-full bg-accent"
                                      aria-hidden="true"
                                    />
                                  )}
                                </span>
                                <span className="mt-0.5 block text-xs leading-relaxed text-muted">
                                  {item.body}
                                </span>
                                <span className="mt-1 block text-[11px] text-faint">
                                  {formatRelative(item.at)}
                                </span>
                              </span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </Dropdown>

              <Dropdown
                align="end"
                trigger={(props) => (
                  <button
                    type="button"
                    {...props}
                    aria-label="Account menu"
                    className="flex h-9 items-center gap-2 rounded-[10px] bg-surface pr-2 pl-1.5 ring-1 ring-line ring-inset transition-colors outline-none hover:bg-surface-2 focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <Avatar name={CURRENT_USER.name} size="sm" />
                    <span className="hidden max-w-28 truncate text-sm font-medium text-fg md:inline">
                      {CURRENT_USER.name.split(" ")[0]}
                    </span>
                    <ChevronDown
                      className="size-3.5 text-muted"
                      aria-hidden="true"
                    />
                  </button>
                )}
              >
                {({ close }) => (
                  <>
                    <div className="px-2.5 py-2">
                      <p className="text-sm font-medium text-fg">
                        {CURRENT_USER.name}
                      </p>
                      <p className="text-xs text-muted">{CURRENT_USER.email}</p>
                    </div>
                    <div className="my-1 h-px bg-line" role="separator" />
                    <Link
                      href="/settings/profile"
                      role="menuitem"
                      onClick={close}
                      className={dropdownItemClass}
                    >
                      <User className="size-4 text-muted" aria-hidden="true" />
                      Profile
                    </Link>
                    <Link
                      href="/settings"
                      role="menuitem"
                      onClick={close}
                      className={dropdownItemClass}
                    >
                      <Settings className="size-4 text-muted" aria-hidden="true" />
                      Settings
                    </Link>
                    <div className="my-1 h-px bg-line" role="separator" />
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        close();
                        router.push("/login");
                      }}
                      className={cn(
                        dropdownItemClass,
                        "text-danger hover:bg-danger-soft focus-visible:bg-danger-soft",
                      )}
                    >
                      <LogOut className="size-4" aria-hidden="true" />
                      Sign out
                    </button>
                  </>
                )}
              </Dropdown>
            </div>
          </header>

          <main
            id="main-content"
            tabIndex={-1}
            className="min-w-0 flex-1 bg-sidebar px-4 py-5 outline-none lg:px-6 lg:py-6"
          >
            <div className="w-full">{children}</div>
          </main>
        </div>
      </div>

      {mobileOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="animate-fade-in absolute inset-0 bg-black/40 backdrop-blur-[2px]"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Navigation"
            className="animate-drawer-in absolute inset-y-0 left-0 flex w-[280px] max-w-[85vw] flex-col bg-sidebar shadow-2xl ring-1 ring-line"
          >
            <SidebarContent
              collapsed={false}
              pathname={pathname}
              onNavigate={() => setMobileOpen(false)}
              onClose={() => setMobileOpen(false)}
            />
          </div>
        </div>
      ) : null}

      <CommandPalette
        key={paletteOpen ? "open" : "closed"}
        open={paletteOpen}
        onOpenChange={setPaletteOpen}
      />
    </div>
  );
}
