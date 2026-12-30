import { COLLECTIONS, PIECES } from "@/data/pieces";
import type { Category, Product } from "./types";
import type { Sort } from "./format";

/* Reads the local list of pieces. Plain functions, so they run at build time and in the browser alike. */

const collectionName = new Map(COLLECTIONS.map((c) => [c.slug, c.name]));

const products: Product[] = PIECES.map(({ collection, featured, ...piece }) => ({
  ...piece,
  category: { slug: collection, name: collectionName.get(collection) ?? "" },
  featured: featured ?? false,
}));

const categories: Category[] = COLLECTIONS.map((c) => ({
  ...c,
  productCount: products.filter((p) => p.category.slug === c.slug).length,
}));

export const getCategories = () => categories;
export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);

export type ProductQuery = {
  search?: string;
  category?: string;
  colour?: string;
  sort?: Sort;
  featured?: boolean;
  limit?: number;
};

const words = (text: string) => text.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
const haystack = new Map(
  products.map((p) => [p.code, words([p.name, p.code, p.category.name, p.tagline, p.description, ...p.colours].join(" "))]),
);

/** Every word must match the start of a word on the piece; "RJ-01", "rj01" and "01" all find the code. */
function matches(product: Product, search: string) {
  const code = product.code.toLowerCase().replace("-", "");
  if (search.toLowerCase().replace(/[^a-z0-9]/g, "") === code) return true;
  const found = haystack.get(product.code) ?? [];
  return words(search).every((w) => found.some((h) => h.startsWith(w) || (w.length > 3 && w === `${h}s`)));
}

export function getProducts(query: ProductQuery = {}) {
  const found = products.filter(
    (p) =>
      (!query.category || p.category.slug === query.category) &&
      (!query.colour || p.colours.some((c) => c === query.colour)) &&
      (!query.featured || p.featured) &&
      (!query.search || matches(p, query.search)),
  );
  if (query.sort === "name") found.sort((a, b) => a.name.localeCompare(b.name));
  else if (query.sort === "code") found.sort((a, b) => a.code.localeCompare(b.code));
  else found.sort((a, b) => Number(b.featured) - Number(a.featured));
  return { products: query.limit ? found.slice(0, query.limit) : found, total: found.length };
}

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

const byCode = new Map(products.map((p) => [p.code, p]));
export const getProductByCode = (code: string) => byCode.get(code);

/** Up to four others: the same collection first, then the featured ones. */
export function getRelated(product: Product) {
  const others = products.filter((p) => p.code !== product.code);
  const same = others.filter((p) => p.category.slug === product.category.slug);
  const rest = others.filter((p) => p.category.slug !== product.category.slug && p.featured);
  return [...same, ...rest].slice(0, 4);
}
