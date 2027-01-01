import * as React from "react";
import Link from "next/link";
import { Brand } from "@/components/layout/brand";
import { initials } from "@/lib/format";

const TESTIMONIALS = [
  {
    quote:
      "Lumen replaced three tools for us. The overview alone saves my Monday mornings.",
    name: "Sarah Lindqvist",
    role: "COO, Northwind Labs",
  },
  {
    quote:
      "The cleanest dashboard I have used. Our team actually keeps it open all day.",
    name: "Marcus Chen",
    role: "Founder, Kestrel Digital",
  },
  {
    quote:
      "Set up in an afternoon, shipping insights the same week. Beautiful work.",
    name: "Aisha Bello",
    role: "Head of Growth, Brightline",
  },
];

const STATS: [string, string][] = [
  ["12k+", "Teams onboarded"],
  ["99.99%", "Uptime, last 12 months"],
  ["4.9/5", "Average rating"],
];

/** Split-screen shell shared by the login, signup and forgot-password pages. */
export function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-dvh grid-cols-1 bg-page lg:grid-cols-2">
      <div className="flex min-h-dvh flex-col bg-surface px-6 py-8 sm:px-10 lg:px-16">
        <Link
          href="/"
          aria-label="Lumen home"
          className="inline-flex w-fit rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <Brand />
        </Link>
        <div className="flex flex-1 items-center py-10">
          <div className="w-full max-w-md">{children}</div>
        </div>
        <p className="text-xs text-muted">
          © 2026 Lumen Labs, Inc. ·{" "}
          <Link href="/" className="rounded hover:text-fg hover:underline">
            Back to dashboard
          </Link>
        </p>
      </div>

      <div className="relative hidden overflow-hidden bg-[#0a0a0a] text-[#fafafa] lg:flex lg:flex-col lg:justify-between">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(120%_90%_at_15%_0%,rgba(250,204,21,0.16),transparent_55%),radial-gradient(90%_70%_at_100%_100%,rgba(255,255,255,0.06),transparent_60%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:56px_56px]"
        />

        <div className="relative z-10 p-10 xl:p-14">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#facc15] uppercase">
            Lumen workspace
          </p>
          <h2 className="mt-4 max-w-md text-3xl leading-tight font-semibold tracking-[-0.02em] xl:text-4xl">
            Clarity for every team, on every screen.
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-[#a3a3a3]">
            One calm place for revenue, customers and content — built to feel
            fast and stay out of your way.
          </p>
          <dl className="mt-8 grid max-w-md grid-cols-3 gap-4">
            {STATS.map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse">
                <dt className="mt-1 text-xs text-[#a3a3a3]">{label}</dt>
                <dd className="text-2xl font-semibold tracking-tight">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative z-10 overflow-hidden pb-10 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div
            className="animate-marquee flex w-max gap-4 px-4"
            style={{ "--marquee-duration": "48s" } as React.CSSProperties}
          >
            {[0, 1].map((copy) => (
              <div
                key={copy}
                aria-hidden={copy === 1 ? true : undefined}
                className="flex gap-4"
              >
                {TESTIMONIALS.map((testimonial) => (
                  <figure
                    key={testimonial.name}
                    className="w-[320px] shrink-0 rounded-[16px] bg-white/[0.06] p-5 ring-1 ring-white/10 backdrop-blur"
                  >
                    <blockquote className="text-sm leading-relaxed text-[#ededf0]">
                      “{testimonial.quote}”
                    </blockquote>
                    <figcaption className="mt-4 flex items-center gap-3">
                      <span
                        className="grid size-9 shrink-0 place-items-center rounded-full bg-white/10 text-xs font-semibold"
                        aria-hidden="true"
                      >
                        {initials(testimonial.name)}
                      </span>
                      <span>
                        <span className="block text-sm font-medium">
                          {testimonial.name}
                        </span>
                        <span className="block text-xs text-[#a3a3a3]">
                          {testimonial.role}
                        </span>
                      </span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
