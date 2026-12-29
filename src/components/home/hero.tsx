import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Wordmark } from "@/components/brand/wordmark";
import { ProductVisual } from "@/components/product-visual";
import { photos } from "@/lib/brand-photos";
import { site } from "@/lib/site";
import { btn, container } from "@/lib/ui";

export function Hero() {
  return (
    <section className={`${container} pt-2 sm:pt-4`} aria-labelledby="hero-title">
      <div className="satin on-dark relative isolate overflow-hidden rounded-[2rem] text-ivory sm:rounded-[2.5rem]">
        <div className="grid items-center gap-12 px-6 pt-12 pb-10 sm:px-12 sm:pt-16 lg:grid-cols-[1fr_1.05fr] lg:gap-6 lg:py-20 xl:px-16">
          <div className="rise max-w-xl">
            <Wordmark art="nameOnDark" preload className="h-12 w-auto sm:h-16" />
            <p className="mt-8 flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-ivory uppercase">
              <span className="h-px w-8 bg-silver/70" aria-hidden />
              MI Road, Jaipur
            </p>
            <h1
              id="hero-title"
              className="mt-6 font-display text-[3.1rem] leading-[0.98] tracking-[-0.02em] text-balance min-[400px]:text-6xl sm:text-7xl xl:text-[5.75rem]"
            >
              {site.tagline}.
            </h1>
            <p className="mt-7 max-w-md text-lg leading-relaxed text-ivory">
              Bridal, party and everyday jewellery. Look through the pieces here, then ask us about any of them on WhatsApp.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/shop" className={`${btn.light} h-13 px-7 text-base`}>
                Explore the collection <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link href="/collections/bridal-and-choker-sets" className={`${btn.outlineLight} h-13 px-7 text-base`}>
                Bridal sets
              </Link>
            </div>
          </div>

          {/* Three real photos: a bride in an arch, a bridal set and a pair of bangles. Decorative: the copy says it all. */}
          <div className="relative mx-auto aspect-[6/5] w-full max-w-[560px] lg:aspect-[11/12]" aria-hidden>
            <div className="absolute top-0 right-[4%] h-[92%] w-[60%] overflow-hidden rounded-t-full rounded-b-[1.75rem] ring-1 ring-silver/50">
              <ProductVisual name="" image={photos.heroMain} decorative priority sizes="(max-width: 1024px) 60vw, 30vw" className="h-full w-full" />
            </div>
            <div className="absolute bottom-0 left-0 h-[50%] w-[46%] overflow-hidden rounded-[1.5rem] ring-1 ring-silver/50">
              <ProductVisual name="" image={photos.heroSecond} decorative sizes="(max-width: 1024px) 45vw, 22vw" className="h-full w-full" />
            </div>
            <div className="absolute top-[8%] left-[6%] aspect-square w-[27%] overflow-hidden rounded-full ring-1 ring-silver/50">
              <ProductVisual name="" image={photos.heroSmall} decorative sizes="(max-width: 1024px) 30vw, 14vw" className="h-full w-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
