"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Menu, Search, X } from "lucide-react";
import { site } from "@/lib/site";
import { btn, container } from "@/lib/ui";
import { Sheet } from "@/components/sheet";
import { Wordmark } from "@/components/brand/wordmark";
import { SearchPanel } from "./search-panel";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-espresso px-4 py-2 text-ivory focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <header className="fixed inset-x-0 top-3 z-40 px-3 sm:top-4 sm:px-6">
        <div className="mx-auto grid h-14 max-w-7xl grid-cols-[1fr_auto_1fr] items-center rounded-full border border-espresso/10 bg-ivory/80 px-2 shadow-soft backdrop-blur-md sm:h-16 sm:px-4">
          <div className="flex items-center">
            <button type="button" className={`${btn.icon} lg:hidden`} aria-label="Open menu" onClick={() => setMenuOpen(true)}>
              <Menu className="size-5" />
            </button>
            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center gap-1">
                {site.nav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="rounded-full px-3.5 py-2 text-sm font-semibold text-espresso/80 transition-colors hover:bg-sand/60 hover:text-espresso"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <Link href="/" className="flex items-center rounded-full px-2 py-1" aria-label={`${site.name} home`}>
            <Wordmark alt="" preload className="h-[34px] w-auto sm:h-10" />
          </Link>

          <div className="flex items-center justify-end gap-0.5">
            <button type="button" className={btn.icon} aria-label="Search" onClick={() => setSearchOpen(true)}>
              <Search className="size-5" />
            </button>
          </div>
        </div>
      </header>

      <Sheet open={menuOpen} onClose={() => setMenuOpen(false)} label="Menu">
        <div className="rounded-b-3xl bg-ivory pb-8 shadow-lift">
          <div className={`${container} flex h-20 items-center justify-between`}>
            <Wordmark className="h-[34px] w-auto" />
            <button type="button" className={btn.icon} aria-label="Close menu" onClick={() => setMenuOpen(false)}>
              <X className="size-5" />
            </button>
          </div>
          <nav aria-label="Mobile" className={container}>
            <ul className="divide-y divide-line border-y border-line">
              {[...site.nav, { href: "/contact", label: "Contact" }].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between py-4 font-display text-2xl"
                  >
                    {item.label}
                    <ArrowRight className="size-5 text-muted" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Sheet>

      <Sheet open={searchOpen} onClose={() => setSearchOpen(false)} label="Search">
        {/* Mounted only while open, so each search starts fresh. */}
        {searchOpen && <SearchPanel onClose={() => setSearchOpen(false)} />}
      </Sheet>
    </>
  );
}
