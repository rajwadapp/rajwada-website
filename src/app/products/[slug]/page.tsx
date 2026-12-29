import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { getProduct, getProducts, getRelated } from "@/lib/catalog";
import { container, h2 } from "@/lib/ui";
import { ProductGallery } from "@/components/product/product-gallery";
import { pageUrl, site, SITE_URL } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/json-ld";
import { ProductGrid } from "@/components/product/product-card";
import { ProductPurchase } from "@/components/product/product-purchase";
import { ProductDetails } from "@/components/product/product-details";

export const dynamicParams = false;

export const generateStaticParams = () => getProducts().products.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const product = getProduct((await params).slug);
  if (!product) return {};
  return pageMetadata({
    title: `${product.name} (${product.code})`,
    description: `${product.description} From ${site.name}, Jaipur.`,
    path: `/products/${product.slug}`,
    photo: { name: product.images[0], alt: product.name },
  });
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  const { category } = product;
  const url = pageUrl(`/products/${product.slug}`);

  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.code,
    image: product.images.map((name) => `${SITE_URL}/photos/${name}.jpg`),
    description: product.description,
    category: category.name,
    url,
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { name: "Shop", item: pageUrl("/shop") },
      { name: category.name, item: pageUrl(`/collections/${category.slug}`) },
      { name: product.name, item: url },
    ].map((e, i) => ({ "@type": "ListItem", position: i + 1, ...e })),
  };

  return (
    <>
      <JsonLd data={productLd} />
      <JsonLd data={breadcrumbLd} />
      <div className={container}>
        <nav aria-label="Breadcrumb" className="text-sm text-muted">
          <ol className="flex flex-wrap items-center gap-1">
            <li>
              <Link href="/shop" className="inline-block py-1.5 hover:text-espresso">
                Shop
              </Link>
            </li>
            <ChevronRight className="size-3.5" aria-hidden />
            <li>
              <Link href={`/collections/${category.slug}`} className="inline-block py-1.5 hover:text-espresso">
                {category.name}
              </Link>
            </li>
            <ChevronRight className="size-3.5" aria-hidden />
            <li aria-current="page" className="text-espresso">
              {product.name}
            </li>
          </ol>
        </nav>

        <div className="mt-6 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <ProductGallery name={product.name} images={product.images} />
          </div>

          <div className="lg:py-4">
            <p className="text-xs font-semibold tracking-[0.2em] text-clay uppercase">{category.name}</p>
            <h1 className="mt-2 font-display text-[2.75rem] leading-[1.02] tracking-[-0.02em] text-balance sm:text-6xl">{product.name}</h1>
            <p className="mt-3 text-lg text-muted">{product.tagline}</p>

            <div className="mt-6">
              <ProductPurchase product={product} />
            </div>

            <ul className="mt-8 grid list-inside list-[square] gap-2 border-y border-line py-5 text-sm text-espresso/90 marker:text-clay">
              <li>Ask us for the price and availability</li>
              <li>Sent across India and worldwide</li>
              <li>Wholesale orders taken</li>
            </ul>

            <div className="mt-8">
              <h2 className="font-display text-2xl">Details</h2>
              <p className="mt-3 leading-relaxed text-espresso/90">{product.description}</p>
            </div>

            <ProductDetails items={product.inPhoto} className="mt-10" />
          </div>
        </div>
      </div>

      <section className={`${container} mt-24`} aria-labelledby="related-title">
        <h2 id="related-title" className={h2}>
          You may also like
        </h2>
        <div className="mt-10">
          <ProductGrid products={getRelated(product)} />
        </div>
      </section>
    </>
  );
}
