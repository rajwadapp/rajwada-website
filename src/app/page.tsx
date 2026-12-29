import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { CollectionsRow, Faq, FAQS, Highlights, ProductRow, VisitShop, Wholesale } from "@/components/home/sections";
import { JsonLd } from "@/components/json-ld";
import { getCategories, getProducts } from "@/lib/catalog";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function Home() {
  return (
    <div className="space-y-24 sm:space-y-32">
      <JsonLd data={faqLd} />
      <Hero />
      <CollectionsRow categories={getCategories()} />
      <ProductRow kicker="Featured" title="A few to begin with" products={getProducts({ featured: true, limit: 4 }).products} href="/shop" linkLabel="Shop all" />
      <Highlights />
      <ProductRow
        kicker="Meenakari"
        title="Haslis in coloured enamel"
        products={getProducts({ category: "meenakari-hasli", limit: 4 }).products}
        href="/collections/meenakari-hasli"
        linkLabel="All haslis"
      />
      <Wholesale />
      <VisitShop />
      <Faq />
    </div>
  );
}
