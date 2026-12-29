import { getCategories } from "@/lib/catalog";
import { container, eyebrow, h1 } from "@/lib/ui";
import { CollectionCard } from "@/components/home/sections";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Collections",
  description: "Browse Rajwada Jewellers by collection: bridal and choker sets, kundan, American diamond, meenakari hasli, long and temple sets, bangles, earrings, nath and more.",
  path: "/collections",
});

export default function CollectionsPage() {
  return (
    <div className={container}>
      <header className="max-w-2xl pt-6 pb-12 sm:pt-10">
        <p className={eyebrow}>Collections</p>
        <h1 className={`${h1} mt-3`}>Shop by collection</h1>
        <p className="mt-4 text-lg text-muted">From full bridal sets to a single nath. Start with what you are looking for.</p>
      </header>
      <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {getCategories().map((c) => (
          <li key={c.slug}>
            <CollectionCard category={c} large />
          </li>
        ))}
      </ul>
    </div>
  );
}
