"use client";

import { useRouter } from "next/navigation";
import {
  useId,
  useState,
  useTransition,
  type FormEvent,
  type ReactNode,
} from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { colourLabel, SORTS, sortLabel, type Sort } from "@/lib/format";
import type { Colour } from "@/lib/types";
import { field } from "@/lib/ui";
import { filtersToHref, type ShopFilters as Filters } from "./query";

type Props = {
  basePath: string;
  filters: Filters;
  categories: { slug: string; name: string }[];
  colours: Colour[];
  fixedCategory?: string;
  total: number;
  children: ReactNode;
};

export function ShopFilters({
  basePath,
  filters,
  categories,
  colours,
  fixedCategory,
  total,
  children,
}: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [search, setSearch] = useState(filters.search);
  // The box follows the address (Back button, "Clear filters") without losing what is being typed.
  const [searched, setSearched] = useState(filters.search);
  if (searched !== filters.search) {
    setSearched(filters.search);
    setSearch(filters.search);
  }
  const [showFilters, setShowFilters] = useState(false);
  const uid = useId();
  const ids = {
    panel: `shop-filters${uid}`,
    search: `shop-search${uid}`,
    sort: `sort${uid}`,
  };

  function go(patch: Partial<Filters>) {
    const next = { ...filters, ...patch };
    startTransition(() =>
      router.push(filtersToHref(basePath, next, fixedCategory), {
        scroll: false,
      }),
    );
  }

  function onSearch(e: FormEvent) {
    e.preventDefault();
    go({ search: search.trim() });
  }

  const active =
    !!filters.search ||
    (!fixedCategory && !!filters.category) ||
    !!filters.colour;

  const chip = (on: boolean) =>
    `inline-flex min-h-11 items-center rounded-full border px-4 text-sm lg:min-h-9 lg:px-3.5 font-semibold transition-colors ${on ? "border-espresso bg-espresso text-ivory" : "border-line bg-ivory text-espresso hover:border-sand-deep"}`;

  return (
    <div className="grid gap-10 lg:grid-cols-[260px_1fr] lg:gap-12">
      <div>
        <button
          type="button"
          onClick={() => setShowFilters((s) => !s)}
          aria-expanded={showFilters}
          aria-controls={ids.panel}
          className="inline-flex h-11 items-center gap-2 rounded-full border border-line bg-ivory px-5 text-sm font-semibold lg:hidden"
        >
          <SlidersHorizontal className="size-4" aria-hidden />
          {showFilters ? "Hide filters" : "Filters"}
        </button>

        <aside
          id={ids.panel}
          aria-label="Filters"
          className={`${showFilters ? "mt-6 block" : "hidden"} space-y-8 lg:mt-0 lg:block`}
        >
          <form role="search" onSubmit={onSearch}>
            <label htmlFor={ids.search} className={field.label}>
              Search
            </label>
            <div className="relative mt-1.5">
              <input
                id={ids.search}
                name="search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Name or code"
                className={`${field.input} mt-0 pr-12`}
              />
              <button
                type="submit"
                className="absolute top-1/2 right-0.5 flex size-11 -translate-y-1/2 items-center justify-center rounded-full text-muted hover:bg-sand/60 hover:text-espresso"
                aria-label="Search"
              >
                <Search className="size-4" />
              </button>
            </div>
          </form>

          {!fixedCategory && (
            <fieldset>
              <legend className={field.label}>Collection</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  className={chip(!filters.category)}
                  aria-pressed={!filters.category}
                  onClick={() => go({ category: "" })}
                >
                  All
                </button>
                {categories.map((c) => (
                  <button
                    key={c.slug}
                    type="button"
                    className={chip(filters.category === c.slug)}
                    aria-pressed={filters.category === c.slug}
                    onClick={() => go({ category: c.slug })}
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          <fieldset>
            <legend className={field.label}>Colour</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                className={chip(!filters.colour)}
                aria-pressed={!filters.colour}
                onClick={() => go({ colour: "" })}
              >
                Any
              </button>
              {colours.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={chip(filters.colour === c)}
                  aria-pressed={filters.colour === c}
                  onClick={() => go({ colour: c })}
                >
                  {colourLabel[c]}
                </button>
              ))}
            </div>
          </fieldset>

          {active && (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                startTransition(() =>
                  router.push(
                    filtersToHref(
                      basePath,
                      { sort: filters.sort },
                      fixedCategory,
                    ),
                    { scroll: false },
                  ),
                );
              }}
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-clay hover:underline"
            >
              <X className="size-4" aria-hidden /> Clear all filters
            </button>
          )}
        </aside>
      </div>

      <div>
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
          <p className="text-sm text-muted" aria-live="polite">
            {pending
              ? "Updating…"
              : `${total} ${total === 1 ? "piece" : "pieces"}`}
            {filters.search && !pending && (
              <>
                {" "}
                for{" "}
                <span className="font-semibold text-espresso">
                  &ldquo;{filters.search}&rdquo;
                </span>
              </>
            )}
          </p>
          <div className="flex items-center gap-2">
            <label htmlFor={ids.sort} className="text-sm text-muted">
              Sort by
            </label>
            <select
              id={ids.sort}
              name="sort"
              value={filters.sort}
              onChange={(e) => go({ sort: e.target.value as Sort })}
              className="h-11 rounded-full border border-line bg-ivory pr-8 pl-4 text-sm font-semibold focus:border-clay focus:outline-none"
            >
              {SORTS.map((s) => (
                <option key={s} value={s}>
                  {sortLabel[s]}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div
          className={`transition-opacity duration-200 ${pending ? "opacity-50" : ""}`}
          aria-busy={pending}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
