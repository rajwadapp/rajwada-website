"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { getCategories, getProducts } from "@/lib/catalog";
import { COLOURS } from "@/lib/format";
import { btn } from "@/lib/ui";
import { ProductGrid } from "@/components/product/product-card";
import { ShopFilters } from "./shop-filters";
import { filtersToHref, parseFilters, type ShopFilters as Filters } from "./query";

type Props = { basePath: string; fixedCategory?: string };

/**
 * The pieces with their filters. The filters live in the address, which only the browser knows, so the
 * page is written with every piece in it (for search engines and visitors without JavaScript) and the
 * browser then applies the filters.
 */
export function CatalogResults(props: Props) {
  return (
    <Suspense fallback={<Results {...props} filters={parseFilters(new URLSearchParams(), props.fixedCategory)} />}>
      <FilteredResults {...props} />
    </Suspense>
  );
}

function FilteredResults(props: Props) {
  const params = useSearchParams();
  return <Results {...props} filters={parseFilters(new URLSearchParams(params), props.fixedCategory)} />;
}

function Results({ basePath, fixedCategory, filters }: Props & { filters: Filters }) {
  const { products, total } = getProducts(filters);
  // Only offer colours that exist in this collection.
  const inCollection = getProducts({ category: fixedCategory }).products;
  const colours = COLOURS.filter((c) => inCollection.some((p) => p.colours.includes(c)));
  return (
    <ShopFilters
      basePath={basePath}
      filters={filters}
      fixedCategory={fixedCategory}
      categories={getCategories()}
      colours={colours}
      total={total}
    >
      {products.length === 0 ? (
        <EmptyState basePath={basePath} fixedCategory={fixedCategory} filters={filters} />
      ) : (
        <ProductGrid products={products} priorityCount={2} />
      )}
    </ShopFilters>
  );
}

function EmptyState({ basePath, fixedCategory, filters }: Props & { filters: Filters }) {
  return (
    <div className="rounded-3xl bg-ivory px-6 py-16 text-center shadow-soft">
      <p className="font-display text-3xl">Nothing matches.</p>
      <p className="mx-auto mt-3 max-w-sm text-muted">
        {filters.search ? `No pieces match “${filters.search}” with these filters.` : "No pieces match these filters."} Try a word like “kundan”
        or “peacock”, clear the filters, or browse the collections.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href={filtersToHref(basePath, {}, fixedCategory)} className={btn.primary}>
          Clear filters
        </Link>
        <Link href="/collections" className={btn.secondary}>
          Browse collections
        </Link>
      </div>
    </div>
  );
}
