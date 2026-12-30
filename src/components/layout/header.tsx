"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Menu, Search, ShoppingBag, X } from "lucide-react";
import { countPieces, useCart } from "@/lib/cart";
import { site } from "@/lib/site";
import { btn, container } from "@/lib/ui";
import { Sheet } from "@/components/sheet";
import { Wordmark } from "@/components/brand/wordmark";
import { SearchPanel } from "./search-panel";

const iconOnBrand = "inline-flex size-11 items-center justify-center rounded-full text-ivory transition-colors hover:bg-ivory/15";

/** The shop's logo laid out in one line: the MK emblem, then the name. */
function Logo() {
  return (
    <span className="flex items-center gap-2.5 sm:gap-3">
      <Wordmark art="emblemOnDark" alt="" preload className="h-11 w-auto sm:h-14" />
      <Wordmark art="nameOnDark" alt="" preload className="h-6 w-auto min-[360px]:h-8 sm:h-10" />
    </span>
  );
}

function CartLink() {
  const pieces = countPieces(useCart());
  return (
    <Link href="/cart" className={`${iconOnBrand} relative`} aria-label={pieces ? `Cart, ${pieces} ${pieces === 1 ? "piece" : "pieces"}` : "Cart"}>
      <ShoppingBag className="size-5" />
      {pieces > 0 && (
        <span className="num absolute top-0.5 right-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-ivory px-1 text-xs font-bold text-clay-dark" aria-hidden>
          {pieces > 99 ? "99+" : pieces}
        </span>
      )}
    </Link>
  );
}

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
      <header className="on-dark fixed inset-x-0 top-0 z-40 bg-brand text-ivory shadow-lift">
        <div className={`${container} flex h-16 items-center justify-between gap-1 max-[359px]:px-3 min-[400px]:gap-4 sm:h-20`}>
          <Link href="/" className="-ml-1 flex shrink-0 items-center rounded-lg p-1" aria-label={`${site.name} home`}>
            <Logo />
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="border-b-2 border-transparent py-2 text-[0.9375rem] font-semibold text-ivory transition-colors hover:border-ivory"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center min-[400px]:gap-1 sm:gap-2">
            <button type="button" className={iconOnBrand} aria-label="Search" onClick={() => setSearchOpen(true)}>
              <Search className="size-5" />
            </button>
            <CartLink />
            <Link href="/contact" className={`${btn.light} h-11 max-lg:hidden`}>
              Visit the shop
            </Link>
            <button type="button" className={`${iconOnBrand} lg:hidden`} aria-label="Open menu" onClick={() => setMenuOpen(true)}>
              <Menu className="size-6" />
            </button>
          </div>
        </div>
      </header>

      <Sheet open={menuOpen} onClose={() => setMenuOpen(false)} label="Menu">
        <div className="bg-ivory pb-8 shadow-lift">
          <div className="on-dark bg-brand text-ivory">
            <div className={`${container} flex h-16 items-center justify-between sm:h-20`}>
              <Logo />
              <button type="button" className={iconOnBrand} aria-label="Close menu" onClick={() => setMenuOpen(false)}>
                <X className="size-6" />
              </button>
            </div>
          </div>
          <nav aria-label="Mobile" className={container}>
            <ul className="divide-y divide-line border-b border-line">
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
