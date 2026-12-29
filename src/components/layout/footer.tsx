import Link from "next/link";
import { getCategories } from "@/lib/catalog";
import { contactLinks, site } from "@/lib/site";
import { container } from "@/lib/ui";
import { Wordmark } from "@/components/brand/wordmark";

type FooterLink = { href: string; label: string; external?: boolean };

const columns: { title: string; links: FooterLink[] }[] = [
  {
    title: "Shop",
    links: [{ href: "/shop", label: "Shop all" }, ...getCategories().map((c) => ({ href: `/collections/${c.slug}`, label: c.name }))],
  },
  {
    title: "Help",
    links: [
      { href: "/#faq", label: "Questions" },
      { href: "/policies/privacy", label: "Privacy" },
      { href: "/policies/terms", label: "Terms" },
    ],
  },
  {
    title: "Contact",
    links: [
      { href: "/about", label: "About us" },
      { href: contactLinks.whatsapp, label: `WhatsApp ${site.phone}`, external: true },
      { href: contactLinks.phone, label: "Call the shop", external: true },
      { href: contactLinks.instagram, label: "Instagram", external: true },
      { href: contactLinks.map, label: "Find us on the map", external: true },
      { href: "/contact", label: "Contact us" },
    ],
  },
];

const linkClass = "inline-block py-1.5 break-words text-ivory/85 underline-offset-4 transition-colors hover:text-ivory hover:underline";

export function Footer() {
  return (
    <footer className="on-dark mt-24 bg-clay-dark text-ivory sm:mt-32">
      <div className={`${container} grid gap-14 py-16 sm:py-20 lg:grid-cols-[1.1fr_2fr]`}>
        <div>
          <Wordmark art="logoOnDark" className="h-32 w-auto" />
          <p className="mt-6 max-w-sm leading-relaxed text-ivory/85">{site.description}</p>
          <p className="mt-6 max-w-sm leading-relaxed text-ivory/85">{site.addressLine}</p>
        </div>
        <div className="grid gap-10 sm:grid-cols-3">
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="text-xs font-semibold tracking-[0.2em] text-blush uppercase">{col.title}</p>
              <ul className="mt-3">
                {col.links.map((l) => (
                  <li key={l.href}>
                    {l.external ? (
                      <a href={l.href} className={linkClass} {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                        {l.label}
                        {l.href.startsWith("http") && <span className="sr-only"> (opens in a new tab)</span>}
                      </a>
                    ) : (
                      <Link href={l.href} className={linkClass}>
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="border-t border-ivory/15">
        <div className={`${container} flex flex-col gap-2 py-6 text-sm text-ivory/85 sm:flex-row sm:items-center sm:justify-between`}>
          <p>
            © {site.year} {site.name}, Jaipur
          </p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-1">
            <Link href="/policies/terms" className="py-1.5 hover:text-ivory">Terms</Link>
            <Link href="/policies/privacy" className="py-1.5 hover:text-ivory">Privacy</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
