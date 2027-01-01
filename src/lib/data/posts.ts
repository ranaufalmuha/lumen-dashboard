export type PostStatus = "published" | "draft" | "scheduled";

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  status: PostStatus;
  category: string;
  author: string;
  publishedAt: string;
  updatedAt: string;
  views: number;
  featured: boolean;
};

export const POST_CATEGORIES = [
  "Product",
  "Design",
  "Engineering",
  "Company",
  "Guides",
];

export const POST_STATUSES: PostStatus[] = ["published", "draft", "scheduled"];

export const POST_AUTHORS = [
  "Amelia Hart",
  "Theo Brooks",
  "Priya Patel",
  "Lucas Fischer",
];

export const seedPosts: Post[] = [
  {
    slug: "introducing-lumen-2",
    title: "Introducing Lumen 2.0",
    excerpt:
      "A faster workspace, a new analytics engine and a calmer interface. Here is everything that changed.",
    body: "<h2>A calmer, faster workspace</h2><p>Lumen 2.0 is our biggest release yet. We rebuilt the dashboard from the ground up around three ideas: speed, clarity and focus.</p><figure><img src=\"/images/dashboard-preview.svg\" alt=\"The new Lumen overview dashboard\" loading=\"lazy\"><figcaption>The new Lumen overview dashboard</figcaption></figure><h3>What changed</h3><ul><li><strong>Instant navigation</strong> — every page loads in under 200ms on a cold cache.</li><li><strong>New analytics engine</strong> — cohort, funnel and retention reports out of the box.</li><li><strong>Refined interface</strong> — a quieter palette, clearer typography and better contrast.</li></ul><blockquote>Good tools disappear. The work is what matters.</blockquote><hr><p>Read the <a href=\"https://example.com/migrate\" target=\"_blank\" rel=\"noreferrer noopener\">migration guide</a> to upgrade your workspace today.</p>",
    status: "published",
    category: "Product",
    author: "Amelia Hart",
    publishedAt: "2026-12-18",
    updatedAt: "2026-12-18T10:24:00Z",
    views: 12840,
    featured: true,
  },
  {
    slug: "designing-quiet-interfaces",
    title: "Designing quiet interfaces",
    excerpt:
      "Why restraint is the most underrated skill in product design, and how we apply it at Lumen.",
    body: "<h2>Designing quiet interfaces</h2><p>Calm products leave room for the work. Every pixel you remove is a decision the reader no longer has to make.</p><h3>Three rules we follow</h3><ol><li>One accent color, used sparingly.</li><li>Borders before shadows.</li><li>Motion that confirms, never decorates.</li></ol><p>When in doubt, remove it. If it still reads clearly, it was never needed.</p>",
    status: "published",
    category: "Design",
    author: "Theo Brooks",
    publishedAt: "2026-12-09",
    updatedAt: "2026-12-11T15:02:00Z",
    views: 7320,
    featured: false,
  },
  {
    slug: "how-we-cut-page-loads-in-half",
    title: "How we cut page loads in half",
    excerpt:
      "A practical look at streaming, caching and the small architectural changes that added up to a 52% speedup.",
    body: "<h2>How we cut page loads in half</h2><p>Performance is a feature. Last quarter we set out to halve load times without changing the look of the product.</p><h3>What moved the needle</h3><ul><li>Streaming the shell first so content paints while data loads.</li><li>Caching expensive aggregates at the edge.</li><li>Removing three client-side libraries we no longer needed.</li></ul><p>The biggest win came from <strong>deleting code</strong>, not adding it.</p>",
    status: "published",
    category: "Engineering",
    author: "Priya Patel",
    publishedAt: "2026-11-27",
    updatedAt: "2026-11-28T09:10:00Z",
    views: 5980,
    featured: false,
  },
  {
    slug: "a-field-guide-to-billing",
    title: "A field guide to billing",
    excerpt:
      "Proration, dunning, refunds and taxes — everything a growing SaaS team needs to get right.",
    body: "<h2>A field guide to billing</h2><p>Billing is the part of your product customers trust the most, and the part teams test the least.</p><h3>Start simple</h3><ul><li>Charge once, clearly.</li><li>Show every line item on the invoice.</li><li>Send a receipt immediately, a reminder three days before the due date.</li></ul><p>Once that works, add proration and annual plans. Not before.</p>",
    status: "published",
    category: "Guides",
    author: "Lucas Fischer",
    publishedAt: "2026-11-15",
    updatedAt: "2026-11-15T12:00:00Z",
    views: 4110,
    featured: false,
  },
  {
    slug: "lumen-is-now-soc-2-type-ii",
    title: "Lumen is now SOC 2 Type II certified",
    excerpt:
      "An independent auditor confirmed our controls across security, availability and confidentiality.",
    body: "<h2>Lumen is now SOC 2 Type II certified</h2><p>Trust is earned in audits. We are proud to share that Lumen has completed its SOC 2 Type II report.</p><p>The report covers a full 12-month observation window across security, availability, processing integrity and confidentiality.</p><p>You can request a copy from your account manager.</p>",
    status: "published",
    category: "Company",
    author: "Amelia Hart",
    publishedAt: "2026-10-30",
    updatedAt: "2026-10-30T08:45:00Z",
    views: 3240,
    featured: false,
  },
  {
    slug: "five-reports-every-founder-checks",
    title: "Five reports every founder checks on Monday",
    excerpt:
      "A short list of numbers worth watching weekly — and the vanity metrics to ignore.",
    body: "<h2>Five reports every founder checks on Monday</h2><ol><li><strong>Net revenue retention</strong> — are existing customers growing?</li><li><strong>Customer acquisition cost</strong> — what does each new logo cost?</li><li><strong>Activation rate</strong> — do trials reach their first win?</li><li><strong>Support response time</strong> — how fast do you show up?</li><li><strong>Runway</strong> — how many months of breathing room remain?</li></ol><p>If a number does not change a decision, stop reporting it.</p>",
    status: "published",
    category: "Guides",
    author: "Theo Brooks",
    publishedAt: "2026-10-14",
    updatedAt: "2026-10-14T16:30:00Z",
    views: 2870,
    featured: false,
  },
  {
    slug: "tokens-that-scale",
    title: "Design tokens that scale across themes",
    excerpt:
      "How a small set of semantic tokens keeps light and dark mode consistent without a second stylesheet.",
    body: "<h2>Design tokens that scale across themes</h2><p>Raw hex values multiply. Semantic tokens converge.</p><p>Map primitive values to roles like <code>surface</code>, <code>line</code> and <code>muted</code>, then override those roles under <code>.dark</code>. Components never know which theme is active.</p><pre><code>--surface: #ffffff; /* light */\n.dark { --surface: #151517; }</code></pre>",
    status: "draft",
    category: "Design",
    author: "Priya Patel",
    publishedAt: "2026-12-29",
    updatedAt: "2026-12-30T14:20:00Z",
    views: 0,
    featured: false,
  },
  {
    slug: "writing-changelogs-people-read",
    title: "Writing changelogs people actually read",
    excerpt:
      "Lead with the outcome, name the benefit, skip the internal ticket numbers.",
    body: "<h2>Writing changelogs people actually read</h2><p>A changelog is marketing to your most loyal audience.</p><p>Start with what changed for the reader. Skip the pull request numbers. One clear sentence beats three vague ones.</p>",
    status: "draft",
    category: "Product",
    author: "Lucas Fischer",
    publishedAt: "2026-12-31",
    updatedAt: "2026-12-30T17:05:00Z",
    views: 0,
    featured: false,
  },
  {
    slug: "our-2027-roadmap",
    title: "Our 2027 roadmap",
    excerpt:
      "What we are building next year: deeper analytics, a public API and a faster mobile experience.",
    body: "<h2>Our 2027 roadmap</h2><p>Three themes guide the year ahead:</p><ul><li><strong>Deeper analytics</strong> — cohorts, funnels and custom dashboards.</li><li><strong>A public API</strong> — every view you see, available programmatically.</li><li><strong>Mobile first</strong> — the entire workspace usable on a phone.</li></ul><p>We will share details as each piece ships.</p>",
    status: "scheduled",
    category: "Company",
    author: "Amelia Hart",
    publishedAt: "2027-01-06",
    updatedAt: "2026-12-28T11:00:00Z",
    views: 0,
    featured: true,
  },
  {
    slug: "a-practical-guide-to-web-accessibility",
    title: "A practical guide to web accessibility",
    excerpt:
      "Contrast, focus states, keyboard paths and labels — the 80% of accessibility that takes 20% of the effort.",
    body: "<h2>A practical guide to web accessibility</h2><p>Accessibility is a baseline, not a feature.</p><ul><li>Every interactive element is reachable with a keyboard.</li><li>Focus states are visible and never removed.</li><li>Text meets WCAG AA contrast in both themes.</li><li>Dialogs trap focus and close on Escape.</li></ul><p>Ship these first. Audit everything else second.</p>",
    status: "scheduled",
    category: "Design",
    author: "Theo Brooks",
    publishedAt: "2027-01-20",
    updatedAt: "2026-12-22T10:15:00Z",
    views: 0,
    featured: false,
  },
  {
    slug: "inside-our-summer-build-week",
    title: "Inside our summer build week",
    excerpt:
      "What a small team shipped in five days when meetings were banned.",
    body: "<h2>Inside our summer build week</h2><p>We cancelled every meeting for five days and asked one question: what would make customers happiest?</p><p>The team shipped 14 improvements, from faster exports to a redesigned empty state. Most of them took less than a day.</p>",
    status: "published",
    category: "Company",
    author: "Priya Patel",
    publishedAt: "2026-09-04",
    updatedAt: "2026-09-04T09:00:00Z",
    views: 2140,
    featured: false,
  },
  {
    slug: "why-owners-still-read-docs",
    title: "Why owners still read docs",
    excerpt:
      "Documentation is part of the product. Treat it like a feature, not an afterthought.",
    body: "<h2>Why owners still read docs</h2><p>Even the busiest operators read docs when they are stuck. Good documentation turns a support ticket into a self-serve win.</p><p>Write for the person who is already trying to use the product. Lead with the task, then explain the concept.</p>",
    status: "published",
    category: "Guides",
    author: "Lucas Fischer",
    publishedAt: "2026-08-19",
    updatedAt: "2026-08-19T13:40:00Z",
    views: 1890,
    featured: false,
  },
];

export function getPostBySlug(slug: string) {
  return seedPosts.find((post) => post.slug === slug);
}
