# Lumen Dashboard

A clean, production-quality admin dashboard template built with Next.js (App Router), TypeScript, React 19, Tailwind CSS v4 and shadcn-style components. Neutral black-and-white base with a yellow accent, semantic status colors (success, warning, danger, info, violet) for depth, and dark (clean black) theme by default. Light and dark themes, responsive down to small phones, keyboard and screen-reader friendly, and driven entirely by typed mock data — no backend required.

Layout and density follow the Clean Dashboard template; `fu-*` light tokens are copied into `src/app/globals.css` as reference, while the semantic palette is neutral black, white and gray with a `#facc15` yellow accent, and dark mode is the default when no preference is stored.

## Features

**App shell**
- Collapsible sidebar (icon rail on desktop) with grouped navigation, active states and `aria-current`
- Responsive mobile navigation drawer (Escape / overlay / link tap to close)
- Header with breadcrumbs (resolves customer names and post titles), search trigger, theme toggle, notifications menu with unread state and "mark all read", and an account menu
- Command palette (`⌘K` / `Ctrl+K`): pages, settings, quick actions, and live search over customers and posts with full keyboard navigation
- Skip-to-content link

**Auth shell**
- Split-screen layout with brand panel, headline stats and a testimonial marquee (`prefers-reduced-motion` aware)
- `/login` — validation, show/hide password, SSO placeholder, loading state
- `/signup` — validation, terms checkbox, show/hide password
- `/forgot-password` — validation and a "check your inbox" success state with resend

**Pages**
- `/` **Overview** — KPI stat cards with trend deltas, revenue vs target area chart (6M / 12M), plan-mix donut, recent orders table, activity feed
- `/analytics` — KPI summary computed from 90 days of mock data, range switcher (7D / 30D / 90D), traffic area chart, device donut, top pages table, channel and country bar lists, insights
- `/customers` — summary stats, search, status and plan filters, sortable columns, pagination, quick-view drawer, and a full profile page at `/customers/[id]` with details, orders, notes and `notFound()` handling
- `/posts` — searchable/filterable posts table with pagination; `/posts/new` and `/posts/[slug]` Notion-style WYSIWYG article editor: type directly in the styled page (contenteditable), toolbar for H2/H3, bold, italic, link, image, bullet/numbered lists, quote, code block and divider, `⌘K` link shortcut, plain-text paste, inline link/image panels with validation and alt text, allowlisted HTML sanitizer (`lib/sanitize.ts`), article typography in `.prose-article`, word count/read time, slug generation, validation, featured toggle, delete confirmation and in-memory create/edit/delete for the session. Body content is stored as sanitized article HTML
- `/orders` — billing stats, status tabs with counts, search, pagination, invoice drawer with line items/totals and a real text invoice download
- `/settings` — tabbed page (no secondary sidebar; `components/ui/tabs.tsx` with Arrow/Home/End keyboard nav): profile, appearance (light/dark/system via `useTheme` + live token preview), notifications (grouped switches), security (password validation, 2FA toggle, removable sessions); `/settings` redirects to `/settings/profile`
- `/login`, `/signup`, `/forgot-password`

**States & polish**
- `loading.tsx` skeleton shown during navigation, `error.tsx` boundaries (root and inside the shell) with retry, `not-found.tsx` (root and inside the shell), empty states for every table/filter, toast notifications, and in-house overlay components (Modal, Drawer, ConfirmDialog, CommandPalette) with focus trap, Escape, scroll lock and focus restore
- Dark mode via `.dark` class with a pre-paint script (no flash) and `localStorage` persistence
- Charts are dependency-free SVG/HTML components (`AreaChart`, `BarList`, `DonutChart`) with hover crosshair/tooltip on the area chart

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, React 19, Turbopack) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 (`@theme` tokens in `globals.css`) |
| Icons | `lucide-react` |
| Utilities | `clsx`, `tailwind-merge` (`cn`) |
| Lint | ESLint 9 flat config (`eslint-config-next`) |

No chart library, no state library, no UI kit runtime.

## Getting started

Requires Node.js 20.9+ and pnpm.

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

| Script | Description |
| --- | --- |
| `pnpm dev` | Start the dev server |
| `pnpm build` | Production build |
| `pnpm start` | Serve the production build |
| `pnpm lint` | Run ESLint |
| `pnpm typecheck` | Run `tsc --noEmit` |

## Project structure

```
src/
├── app/
│   ├── globals.css            # Tailwind v4, fu-* tokens, semantic light/dark tokens, keyframes
│   ├── layout.tsx             # Root layout: metadata, theme script, ToastProvider
│   ├── error.tsx              # Root error boundary
│   ├── not-found.tsx          # Root 404
│   ├── icon.svg               # Favicon
│   ├── (auth)/
│   │   ├── layout.tsx         # AuthShell
│   │   ├── login/page.tsx
│   │   ├── signup/page.tsx
│   │   └── forgot-password/page.tsx
│   └── (app)/
│       ├── layout.tsx         # AppShell + PostsProvider
│       ├── loading.tsx        # Skeleton loading UI
│       ├── error.tsx          # Error boundary inside the shell
│       ├── not-found.tsx
│       ├── page.tsx           # Overview
│       ├── analytics/page.tsx
│       ├── customers/page.tsx
│       ├── customers/[id]/page.tsx
│       ├── posts/page.tsx
│       ├── posts/new/page.tsx
│       ├── posts/[slug]/page.tsx
│       ├── orders/page.tsx
│       └── settings/
│           ├── layout.tsx     # Page header + section nav
│           ├── page.tsx       # Redirects to /settings/profile
│           ├── profile/page.tsx
│           ├── appearance/page.tsx
│           ├── notifications/page.tsx
│           └── security/page.tsx
├── components/
│   ├── ui/                    # button, badge, card, input, field, switch, checkbox,
│   │                          # select, date-picker, avatar, table, pagination, dropdown,
│   │                          # modal, drawer, confirm-dialog, toast, tabs, skeleton,
│   │                          # empty-state, page-header, stat-card, use-dialog
│   ├── layout/                # app-shell, auth-shell, command-palette, breadcrumbs,
│   │                          # theme-toggle, brand
│   ├── charts/                # area-chart, bar-list, donut-chart
│   └── feedback/              # error-panel, not-found-content
├── features/
│   ├── auth/                  # login-form, signup-form, forgot-password-form
│   ├── dashboard/             # revenue-card, recent-orders, activity-feed
│   ├── analytics/             # analytics-view
│   ├── customers/             # customers-view, customer-badges
│   ├── orders/                # orders-view, order-status
│   ├── posts/                 # posts-store, posts-table, post-editor, post-status
│   └── settings/              # settings-nav, profile-form, appearance/notification/security
└── lib/
    ├── data/                  # customers, orders, posts, analytics, overview,
    │                          # notifications, activity (deterministic mock modules)
    ├── format.ts              # currency, number, percent, date, relative time, slugify, seeded PRNG
    ├── nav.ts                 # navigation config, breadcrumb labels, current user
    ├── theme.ts               # class-based theme store (useSyncExternalStore) + init script
    ├── chart.ts               # axis helpers
    ├── sanitize.ts            # allowlist HTML sanitizer for rich-text article bodies
    └── utils.ts               # cn()
```

## Design tokens

`src/app/globals.css` contains:

1. **`fu-*` tokens** copied verbatim from `my-web` (`src/shared/style/tokens/colors.css`) — `fu-page #f2f2f2`, `fu-surface #ffffff`, `fu-line #ebebeb`, `fu-accent #ff9a17`, etc.
2. **Semantic tokens** (`--page`, `--surface`, `--surface-2`, `--sidebar`, `--line`, `--fg`, `--muted`, `--accent`, …) declared for light in `:root` and overridden under `.dark`. Base surfaces are monochrome (light `#f5f5f5`/`#ffffff`, dark clean black `#050505`/`#121212`) with a `#facc15` yellow accent. Status colors add depth: `--success` (green), `--warning` (amber), `--danger` (red), `--info` (blue), `--violet` (purple), each with a `--*-soft` surface tint, exposed as `bg-success-soft`, `text-success`, `text-danger`, etc. `--chart-2`..`--chart-5` map to these hues for chart series.
3. An `@theme inline` block that exposes them as Tailwind utilities: `bg-surface`, `text-fg`, `text-muted`, `ring-line`, `bg-accent`, `text-accent-text`, `bg-success-soft`, `stroke-chart-2`, etc.

Prefer semantic tokens in components so both themes work automatically. Dark mode is class-based via `@custom-variant dark (&:where(.dark, .dark *))`.

## Mock data

All data lives in `src/lib/data/*` and is deterministic (seeded PRNG + a fixed `MOCK_NOW`) so server and client render identical output. To connect a real backend:

- Replace imports from `@/lib/data/*` in the route files with your data fetching (server components can `await` directly).
- `PostsProvider` (`src/features/posts/posts-store.tsx`) holds posts in memory for the session — swap `savePost` / `deletePost` for API mutations.
- Auth forms only simulate a sign-in and redirect to `/`; wire them to your auth provider.
- Signed-in user details and navigation live in `src/lib/nav.ts` (`CURRENT_USER`, `NAV_SECTIONS`, `SETTINGS_NAV`).

## Accessibility notes

- Semantic landmarks (`nav`, `main`, `header`, `aside`), skip link, `aria-current` navigation, labelled controls and table headers with `scope="col"` and `aria-sort`
- Modal, Drawer, ConfirmDialog and CommandPalette are our own components (`components/ui/modal.tsx` + `use-dialog.ts`): focus trap, Escape to close, scroll lock, overlay click and focus restore to the trigger
- Select, Checkbox and DatePicker are custom components too (no native `<select>`, `<input type="checkbox">` or `<input type="date">`), with full keyboard support (Arrow keys, Home/End, Enter/Space, Escape)
- Menus expose `aria-expanded` / `aria-haspopup` and close on Escape (focus returns to the trigger); the command palette follows the combobox/listbox pattern
- Visible `focus-visible` rings on every interactive element, WCAG AA text contrast in both themes, and reduced-motion support

## License

MIT — use it as a starting point for your own product.
