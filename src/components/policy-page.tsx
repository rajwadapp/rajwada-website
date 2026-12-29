import type { ReactNode } from "react";
import Link from "next/link";
import { site } from "@/lib/site";
import { container, eyebrow, h1 } from "@/lib/ui";

const POLICY_LINKS = [
  { href: "/policies/privacy", label: "Privacy" },
  { href: "/policies/terms", label: "Terms" },
  { href: "/contact", label: "Contact" },
] as const;

/** Shared layout for the legal and help pages: title, last-updated line, readable prose column. */
export function PolicyPage({ title, intro, current, children }: { title: string; intro?: string; current: string; children: ReactNode }) {
  return (
    <div className={`${container} grid gap-12 pt-6 pb-8 sm:pt-10 lg:grid-cols-[220px_minmax(0,1fr)]`}>
      <nav aria-label="Policies" className="lg:pt-24">
        <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm lg:flex-col lg:gap-1">
          {POLICY_LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={l.href === current ? "page" : undefined}
                className="inline-block py-1.5 text-muted transition-colors hover:text-espresso aria-[current=page]:font-semibold aria-[current=page]:text-espresso"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <article className="max-w-2xl">
        <p className={eyebrow}>Help</p>
        <h1 className={`${h1} mt-3 text-balance`}>{title}</h1>
        {current.startsWith("/policies/") && <p className="mt-4 text-sm text-muted">Last updated {site.policiesUpdated}</p>}
        {intro && <p className="mt-8 text-lg leading-relaxed text-muted">{intro}</p>}
        <div className="policy mt-10 space-y-10">{children}</div>
      </article>
    </div>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="font-display text-2xl leading-snug">{title}</h2>
      <div className="mt-3 space-y-3 leading-relaxed text-espresso/85 [&_a]:font-semibold [&_a]:text-clay [&_a]:underline-offset-4 hover:[&_a]:underline [&_li]:pl-1 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
        {children}
      </div>
    </section>
  );
}
