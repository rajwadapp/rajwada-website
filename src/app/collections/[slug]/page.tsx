import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { getCategories, getCategory } from "@/lib/catalog";
import { btn, container, h1 } from "@/lib/ui";
import { ProductVisual } from "@/components/product-visual";
import { CatalogResults } from "@/components/shop/catalog-results";
import { WhatsAppIcon } from "@/components/brand/whatsapp-icon";
import { pageUrl, site, whatsappUrl } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/json-ld";

export const dynamicParams = false;

export const generateStaticParams = () => getCategories().map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/collections/[slug]">): Promise<Metadata> {
  const category = getCategory((await params).slug);
  if (!category) return {};
  return pageMetadata({
    title: category.name,
    description: `${category.description} From ${site.name}, MI Road, Jaipur.`,
    path: `/collections/${category.slug}`,
    photo: { name: category.image, alt: category.name },
  });
}

export default async function CollectionPage({ params }: PageProps<"/collections/[slug]">) {
  const category = getCategory((await params).slug);
  if (!category) notFound();

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Collections", item: pageUrl("/collections") },
      { "@type": "ListItem", position: 2, name: category.name, item: pageUrl(`/collections/${category.slug}`) },
    ],
  };

  return (
    <div className={container}>
      <JsonLd data={breadcrumbLd} />
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <ol className="flex items-center gap-1">
          <li>
            <Link href="/collections" className="inline-block py-1.5 hover:text-espresso">
              Collections
            </Link>
          </li>
          <ChevronRight className="size-3.5" aria-hidden />
          <li aria-current="page" className="text-espresso">
            {category.name}
          </li>
        </ol>
      </nav>
      <header className="mt-6 mb-14 grid items-center gap-8 overflow-hidden rounded-[2rem] bg-ivory shadow-soft sm:rounded-[2.5rem] md:grid-cols-[1.3fr_1fr]">
        <div className="px-6 pt-10 sm:px-12 md:py-14">
          <p className="text-sm font-semibold text-clay">
            {category.productCount} {category.productCount === 1 ? "piece" : "pieces"}
          </p>
          <h1 className={`${h1} mt-3`}>{category.name}</h1>
          <p className="mt-4 max-w-md text-lg text-muted">{category.description}</p>
          <a
            href={whatsappUrl(`Hi ${site.name}! I'd like to ask about this collection: ${category.name}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className={`${btn.secondary} mt-7`}
          >
            <WhatsAppIcon className="size-5 text-[#1a9e4b]" />
            Ask on WhatsApp
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
        <ProductVisual
          name={category.name}
          image={category.image}
          decorative
          priority
          sizes="(max-width: 768px) 100vw, 40vw"
          className="aspect-[4/3] h-full w-full md:aspect-auto md:min-h-96"
        />
      </header>
      <CatalogResults basePath={`/collections/${category.slug}`} fixedCategory={category.slug} />
    </div>
  );
}
