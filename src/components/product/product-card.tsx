import Link from "next/link";
import type { CSSProperties } from "react";
import type { Product } from "@/lib/types";
import { enquiryUrl } from "@/lib/site";
import { WhatsAppIcon } from "@/components/brand/whatsapp-icon";
import { ProductVisual } from "@/components/product-visual";

export function ProductCard({ product, priority }: { product: Product; priority?: boolean }) {
  return (
    <article className="group relative flex flex-col">
      <div className="relative">
        <div className="overflow-hidden rounded-3xl">
          {/* Square, not taller: the pieces are wide, and a taller frame would cut off their sides. */}
          <ProductVisual
            name={product.name}
            image={product.images[0]}
            priority={priority}
            decorative
            sizes="(max-width: 479px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="aspect-square w-full transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </div>
        <a
          href={enquiryUrl(product)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Ask about ${product.name} on WhatsApp (opens in a new tab)`}
          className="absolute right-3 bottom-3 z-10 inline-flex h-11 items-center gap-1.5 rounded-full bg-espresso px-4 text-sm font-semibold text-ivory shadow-soft transition-[background-color,transform] hover:bg-clay motion-safe:active:scale-95"
        >
          <WhatsAppIcon className="size-4" /> Ask
        </a>
      </div>
      <div className="mt-4 flex flex-1 flex-col px-1">
        <p className="text-xs font-semibold text-muted">
          {product.category.name} · <span className="num">{product.code}</span>
        </p>
        <h3 className="mt-1 font-display text-xl leading-tight">
          <Link href={`/products/${product.slug}`} className="after:absolute after:inset-0 after:rounded-3xl after:content-[''] hover:text-clay focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-clay">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-muted">{product.tagline}</p>
      </div>
    </article>
  );
}

export function ProductGrid({ products, priorityCount = 0 }: { products: Product[]; priorityCount?: number }) {
  return (
    <ul className="grid grid-cols-1 gap-x-6 gap-y-12 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((p, i) => (
        <li key={p.code} className="reveal reveal-card" style={{ "--i": i % 4 } as CSSProperties}>
          <ProductCard product={p} priority={i < priorityCount} />
        </li>
      ))}
    </ul>
  );
}
