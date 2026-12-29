"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import { getCategories, getProducts } from "@/lib/catalog";
import { ProductVisual } from "@/components/product-visual";

const IDEAS = ["Kundan", "Peacock", "Choker", "Green", "Jhumka", "Bangles"];
const COLLECTIONS = getCategories();

/** The header search: live suggestions as you type, a few ideas when empty. */
export function SearchPanel({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(-1);
  const q = query.trim();

  // The list of pieces is part of the site, so suggestions are instant.
  const shown = q.length >= 2 ? getProducts({ search: q, limit: 6 }) : null;

  function go(href: string) {
    onClose();
    router.push(href);
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (shown && active >= 0 && shown.products[active]) return go(`/products/${shown.products[active].slug}`);
    go(q ? `/shop?search=${encodeURIComponent(q)}` : "/shop");
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    const count = shown?.products.length ?? 0;
    if (!count) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => (i + 1) % count);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => (i <= 0 ? count - 1 : i - 1));
    }
  }

  return (
    <div className="rounded-b-[2rem] bg-ivory pt-5 pb-6 shadow-lift sm:pt-8 sm:pb-9">
      <div className="mx-auto w-full max-w-3xl px-5 sm:px-8">
        <form role="search" onSubmit={onSubmit} className="flex items-center gap-2">
          <label htmlFor="site-search" className="sr-only">
            Search the pieces
          </label>
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted" aria-hidden />
            <input
              ref={inputRef}
              id="site-search"
              name="q"
              type="search"
              autoFocus
              autoComplete="off"
              role="combobox"
              aria-expanded={Boolean(shown?.products.length)}
              aria-controls={listId}
              aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(-1);
              }}
              onKeyDown={onKeyDown}
              placeholder="Search by name or code"
              className="h-13 w-full rounded-full border border-line bg-cream pr-11 pl-12 text-base text-espresso placeholder:text-muted transition-colors focus:border-clay focus:bg-ivory focus:outline-none sm:h-14 sm:text-lg [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    inputRef.current?.focus();
                  }}
                  className="absolute top-1/2 right-1.5 flex size-11 -translate-y-1/2 items-center justify-center rounded-full text-muted hover:bg-sand/70 hover:text-espresso"
                  aria-label="Clear search"
                >
                  <X className="size-4" />
                </button>
            )}
          </div>
          <button type="button" onClick={onClose} className="h-11 shrink-0 rounded-full px-3 text-sm font-semibold text-muted hover:text-espresso">
            Close<span className="sr-only"> search</span>
          </button>
        </form>

        <div className="mt-5 min-h-24" aria-live="polite">
          {q.length < 2 ? (
            <div className="grid gap-6 sm:grid-cols-[1fr_1.2fr]">
              <section>
                <h2 className="text-xs font-semibold tracking-[0.16em] text-muted uppercase">Try</h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {IDEAS.map((term) => (
                    <li key={term}>
                      <button
                        type="button"
                        onClick={() => setQuery(term)}
                        className="rounded-full border border-line bg-cream px-4 py-2.5 text-sm sm:py-1.5 font-medium text-espresso hover:border-clay/50 hover:bg-blush/40"
                      >
                        {term}
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
              <section>
                <h2 className="text-xs font-semibold tracking-[0.16em] text-muted uppercase">Collections</h2>
                <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1">
                  {COLLECTIONS.map((c) => (
                    <li key={c.slug}>
                      <Link href={`/collections/${c.slug}`} onClick={onClose} className="flex min-h-11 items-center text-sm sm:min-h-8 font-medium text-espresso/85 hover:text-clay">
                        {c.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          ) : shown && shown.products.length === 0 ? (
            <p className="py-6 text-center text-muted">
              Nothing matches “{q}”. Try “kundan”, “bangles” or{" "}
              <Link href="/collections" onClick={onClose} className="font-semibold text-clay underline-offset-4 hover:underline">
                browse the collections
              </Link>
              .
            </p>
          ) : shown ? (
            <>
              <ul id={listId} role="listbox" aria-label="Suggestions" className="divide-y divide-line">
                {shown.products.map((p, i) => (
                  <li key={p.code} id={`${listId}-${i}`} role="option" aria-selected={i === active}>
                    <Link
                      href={`/products/${p.slug}`}
                      onClick={onClose}
                      className={`flex items-center gap-4 rounded-2xl px-2 py-2.5 transition-colors hover:bg-sand/50 ${i === active ? "bg-sand/50" : ""}`}
                    >
                      <ProductVisual name="" image={p.images[0]} decorative sizes="56px" className="size-14 shrink-0 rounded-xl" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-display text-lg leading-tight">{p.name}</span>
                        <span className="block truncate text-sm text-muted">{`${p.category.name} · ${p.code}`}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => go(`/shop?search=${encodeURIComponent(q)}`)}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-line py-3 text-sm font-semibold text-espresso hover:border-clay/50 hover:bg-cream"
              >
                See all {shown.total} {shown.total === 1 ? "result" : "results"} for “{q}” <ArrowRight className="size-4" aria-hidden />
              </button>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
