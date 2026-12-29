import type { MetadataRoute } from "next";
import { getCategories, getProducts } from "@/lib/catalog";
import { pageUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/shop",
    "/collections",
    ...getCategories().map((c) => `/collections/${c.slug}`),
    ...getProducts().products.map((p) => `/products/${p.slug}`),
    "/about",
    "/contact",
    "/policies/privacy",
    "/policies/terms",
  ].map((path) => ({ url: pageUrl(path) }));
}
