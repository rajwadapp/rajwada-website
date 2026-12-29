import Link from "next/link";
import type { Metadata } from "next";
import { ProductVisual } from "@/components/product-visual";
import { photos } from "@/lib/brand-photos";
import { btn, container } from "@/lib/ui";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className={`${container} grid items-center gap-10 py-16 md:grid-cols-2 md:py-24`}>
      <div>
        <p className="text-xs font-semibold tracking-[0.2em] text-clay uppercase">404</p>
        <h1 className="mt-3 font-display text-5xl leading-[1.05] tracking-[-0.02em] sm:text-6xl">This page isn&rsquo;t here.</h1>
        <p className="mt-5 max-w-md text-lg text-muted">It may have moved, or the link may have a typing mistake. All our pieces are one tap away.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/shop" className={btn.primary}>
            Shop all
          </Link>
          <Link href="/" className={btn.secondary}>
            Back home
          </Link>
        </div>
      </div>
      <ProductVisual
        name="Small nath with clear stones and green enamel on dark green velvet"
        image={photos.notFound}
        priority
        sizes="(max-width: 768px) 100vw, 448px"
        className="aspect-square w-full max-w-md justify-self-center rounded-3xl"
      />
    </section>
  );
}
