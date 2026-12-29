import { COLOURS, SORTS, type Sort } from "@/lib/format";
import { getCategory } from "@/lib/catalog";

export type ShopFilters = {
  search: string;
  category: string;
  colour: string;
  sort: Sort;
};

/** Reads the filters from the address. Unknown values are ignored rather than showing an empty page. */
export function parseFilters(params: URLSearchParams, fixedCategory?: string): ShopFilters {
  const category = params.get("category") ?? "";
  const colour = params.get("colour") ?? "";
  const sort = params.get("sort") ?? "";
  return {
    search: (params.get("search") ?? "").trim().slice(0, 80),
    category: fixedCategory ?? (getCategory(category) ? category : ""),
    colour: COLOURS.find((c) => c === colour) ?? "",
    sort: SORTS.find((s) => s === sort) ?? "featured",
  };
}

/** Build a URL for the listing, dropping defaults. `fixedCategory` routes keep the category in the path. */
export function filtersToHref(basePath: string, f: Partial<ShopFilters>, fixedCategory?: string) {
  const qs = new URLSearchParams();
  if (f.search) qs.set("search", f.search);
  if (f.category && !fixedCategory) qs.set("category", f.category);
  if (f.colour) qs.set("colour", f.colour);
  if (f.sort && f.sort !== "featured") qs.set("sort", f.sort);
  const s = qs.toString();
  return s ? `${basePath}?${s}` : basePath;
}
