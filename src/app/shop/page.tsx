import { container, eyebrow, h1 } from "@/lib/ui";
import { CatalogResults } from "@/components/shop/catalog-results";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Shop all",
  description: "Every piece on the Rajwada Jewellers website: bridal, kundan and American diamond sets, meenakari haslis, bangles, bracelets, earrings, maang tikka and nath.",
  path: "/shop",
});

export default function ShopPage() {
  return (
    <div className={container}>
      <header className="max-w-2xl pt-6 pb-12 sm:pt-10">
        <p className={eyebrow}>Every piece</p>
        <h1 className={`${h1} mt-3`}>Shop all</h1>
        <p className="mt-4 text-lg text-muted">Filter by collection or colour, or search for a code. Add the pieces you like to your cart and send it to us on WhatsApp for the price.</p>
      </header>
      <CatalogResults basePath="/shop" />
    </div>
  );
}
