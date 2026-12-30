import Link from "next/link";
import { ArrowRight, MapPin, Phone, Plus } from "lucide-react";
import type { Category, Product } from "@/lib/types";
import { photos } from "@/lib/brand-photos";
import { contactLinks, site, whatsappUrl } from "@/lib/site";
import { btn, container, eyebrow, h2 } from "@/lib/ui";
import { WhatsAppIcon } from "@/components/brand/whatsapp-icon";
import { ProductVisual } from "@/components/product-visual";
import { ProductGrid } from "@/components/product/product-card";

export function SectionHeader({ kicker, title, href, linkLabel }: { kicker: string; title: string; href?: string; linkLabel?: string }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-xl">
        <p className={eyebrow}>{kicker}</p>
        <h2 className={`${h2} mt-3`}>{title}</h2>
      </div>
      {href && (
        <Link href={href} className="group inline-flex items-center gap-2 text-sm font-semibold text-espresso hover:text-clay">
          {linkLabel}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </Link>
      )}
    </div>
  );
}

export function CollectionsRow({ categories }: { categories: Category[] }) {
  return (
    <section className={`${container} reveal`}>
      <SectionHeader kicker="Collections" title="Shop by collection" href="/collections" linkLabel="All collections" />
      <ul className="-mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-x-5 sm:gap-y-10 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-5">
        {categories.map((c) => (
          <li key={c.slug} className="w-[62%] shrink-0 snap-start min-[480px]:w-[42%] sm:w-auto">
            <CollectionCard category={c} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export function CollectionCard({ category, large }: { category: Category; large?: boolean }) {
  return (
    <Link href={`/collections/${category.slug}`} className="group block">
      <div className="overflow-hidden rounded-3xl">
        <ProductVisual
          name={category.name}
          image={category.image}
          decorative
          sizes={large ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" : "(max-width: 640px) 62vw, (max-width: 1024px) 33vw, 20vw"}
          className={`${large ? "aspect-[4/3]" : "aspect-[3/4]"} w-full transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
        />
      </div>
      <div className={`mt-4 ${large ? "flex items-baseline justify-between gap-2" : ""}`}>
        <h3 className={`font-display leading-tight group-hover:text-clay ${large ? "text-2xl" : "text-xl"}`}>{category.name}</h3>
        <span className={`text-sm text-muted ${large ? "" : "mt-1 block"}`}>
            {category.productCount} {category.productCount === 1 ? "piece" : "pieces"}
          </span>
      </div>
      {large && <p className="mt-1 text-muted">{category.description}</p>}
    </Link>
  );
}

export function ProductRow({ kicker, title, products, href, linkLabel }: { kicker: string; title: string; products: Product[]; href: string; linkLabel: string }) {
  if (!products.length) return null;
  return (
    <section className={`${container} reveal`}>
      <SectionHeader kicker={kicker} title={title} href={href} linkLabel={linkLabel} />
      <div className="mt-10">
        <ProductGrid products={products} />
      </div>
    </section>
  );
}

const HIGHLIGHTS = [
  {
    title: "Bridal jewellery",
    body: "Full necklaces and broad chokers with matching earrings, some with a maang tikka.",
    href: "/collections/bridal-and-choker-sets",
    image: photos.bridal,
    position: "object-[50%_30%]",
  },
  {
    title: "Meenakari hasli",
    body: "Curved necklaces in red, green, blue and maroon enamel, with flowers and peacocks.",
    href: "/collections/meenakari-hasli",
    image: photos.hasli,
    position: "object-center",
  },
  {
    title: "Bangles",
    body: "Broad bangles set with clear and red stones, to wear as a pair.",
    href: "/collections/bangles",
    image: photos.bangles,
    position: "object-center",
  },
];

/** Three photo-led entries into the range. */
export function Highlights() {
  return (
    <section className={`${container} reveal`} aria-labelledby="highlights-title">
      <div className="max-w-2xl">
        <p className={eyebrow}>Where to start</p>
        <h2 id="highlights-title" className={`${h2} mt-3`}>
          For the wedding, the party and every day.
        </h2>
      </div>
      <ul className="mt-10 grid gap-5 md:grid-cols-3">
        {HIGHLIGHTS.map((h) => (
          <li key={h.href}>
            <Link href={h.href} className="group relative block overflow-hidden rounded-[2rem]">
              <ProductVisual
                name=""
                image={h.image}
                decorative
                sizes="(max-width: 768px) 100vw, 33vw"
                imageClassName={h.position}
                className="aspect-[4/5] w-full transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-clay-dark via-clay-dark/80 to-transparent px-6 pt-24 pb-6 text-ivory">
                <h3 className="font-display text-3xl">{h.title}</h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-ivory/90">{h.body}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">
                  Explore <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Wholesale and larger orders. */
export function Wholesale() {
  return (
    <section className={`${container} reveal`} aria-labelledby="wholesale-title">
      <div className="satin on-dark grid items-center gap-10 overflow-hidden rounded-[2rem] px-6 py-12 text-ivory sm:rounded-[2.5rem] sm:px-12 sm:py-16 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-ivory uppercase">Wholesale</p>
          <h2 id="wholesale-title" className={`${h2} mt-3 text-balance`}>
            Buying for your own shop?
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-ivory">
            We take wholesale orders, keep ready stock, and send across India and worldwide. Tell us the pieces and quantities you have in
            mind.
          </p>
          <ul className="mt-6 grid gap-2 text-ivory sm:grid-cols-2">
            {["Wholesale orders", "Ready stock", "Delivery across India", "Worldwide shipping"].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span className="size-1.5 rotate-45 bg-silver" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={whatsappUrl(`Hi ${site.name}! I'd like to ask about a wholesale order.`)} target="_blank" rel="noopener noreferrer" className={btn.light}>
              <WhatsAppIcon className="size-5" /> Ask on WhatsApp
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a href={contactLinks.phone} className={btn.outlineLight}>
              <Phone className="size-4" aria-hidden /> Call us
            </a>
          </div>
        </div>
        <div className="relative mx-auto grid w-full max-w-[520px] grid-cols-[1.25fr_1fr] gap-4" aria-hidden>
          <ProductVisual
            name=""
            image={photos.wholesaleMain}
            decorative
            sizes="(max-width: 1024px) 55vw, 25vw"
            className="row-span-2 aspect-[3/4] h-full w-full rounded-t-full rounded-b-[1.5rem] ring-1 ring-silver/50"
          />
          <ProductVisual
            name=""
            image={photos.wholesaleSecond}
            decorative
            sizes="(max-width: 1024px) 40vw, 18vw"
            className="aspect-square w-full rounded-[1.5rem] ring-1 ring-silver/50"
          />
          <ProductVisual
            name=""
            image={photos.wholesaleThird}
            decorative
            sizes="(max-width: 1024px) 40vw, 18vw"
            className="aspect-square w-full rounded-[1.5rem] ring-1 ring-silver/50"
          />
        </div>
      </div>
    </section>
  );
}

/** Where the shop is, with a photo of its display. */
export function VisitShop() {
  return (
    <section id="visit" className={`${container} reveal scroll-mt-28`} aria-labelledby="visit-title">
      <div className="grid items-center gap-8 overflow-hidden rounded-[2rem] bg-ivory shadow-soft sm:rounded-[2.5rem] md:grid-cols-[1.3fr_1fr]">
        <div className="px-6 pt-10 sm:px-12 md:py-14">
          <p className={eyebrow}>Visit the shop</p>
          <h2 id="visit-title" className={`${h2} mt-3`}>
            On MI Road, Jaipur
          </h2>
          <address className="mt-4 max-w-md text-lg leading-relaxed text-muted not-italic">
            {site.address.shop}, {site.address.street}
            <br />
            {site.address.city}, {site.address.state}, {site.address.country}
          </address>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={contactLinks.map} target="_blank" rel="noopener noreferrer" className={btn.primary}>
              <MapPin className="size-4" aria-hidden /> Open in Google Maps
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a href={contactLinks.phone} className={btn.secondary}>
              <Phone className="size-4" aria-hidden /> <span className="num">{site.phone}</span>
            </a>
          </div>
        </div>
        <ProductVisual
          name="Glass display at the shop, with rows of necklaces, earrings and bangles above a red sign in Hindi"
          image={photos.shopFront}
          sizes="(max-width: 768px) 100vw, 40vw"
          className="aspect-[4/3] h-full w-full md:aspect-auto md:min-h-[26rem]"
        />
      </div>
    </section>
  );
}

export type FaqItem = { q: string; a: string };

/** The home FAQ as plain data: rendered by `Faq` and emitted as FAQPage JSON-LD from the same list. */
export const FAQS: FaqItem[] = [
  {
    q: "How do I order?",
    a: "Tap Add to cart on the pieces you like, open the cart and tap Send on WhatsApp. Your message has every piece, its code and how many you want. We reply with the price and agree the payment and delivery with you there. You can also call us or come to the shop.",
  },
  {
    q: "Where can I see the prices?",
    a: "Prices are not on this website. Send us your cart, or the code of a piece, on WhatsApp and we will tell you the price and whether it is available.",
  },
  {
    q: "Do you send outside Jaipur?",
    a: "Yes, across India and worldwide. Tell us your city or country on WhatsApp and we will tell you what delivery involves.",
  },
  {
    q: "Do you take wholesale orders?",
    a: "Yes. Add the pieces to your cart, set how many you need of each, and send it to us on WhatsApp.",
  },
  {
    q: "What does AD mean?",
    a: "AD is short for American diamond, the name used for the small, clear, sparkling stones in these sets.",
  },
  {
    q: "Where is the shop?",
    a: `${site.addressLine}.`,
  },
];

export function Faq() {
  return (
    <section id="faq" className={`${container} reveal grid scroll-mt-28 gap-10 lg:grid-cols-[1fr_1.5fr]`} aria-labelledby="faq-title">
      <div>
        <p className={eyebrow}>Questions</p>
        <h2 id="faq-title" className={`${h2} mt-3`}>
          Good to know
        </h2>
        <p className="mt-4 max-w-sm text-muted">Anything else? Message us on WhatsApp or call the shop.</p>
      </div>
      <div className="divide-y divide-line border-y border-line">
        {FAQS.map((f) => (
          <details key={f.q} className="group py-1">
            <summary className="flex cursor-pointer items-center justify-between gap-4 rounded-xl py-4 font-display text-xl">
              {f.q}
              <Plus className="size-5 shrink-0 text-clay transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none" aria-hidden />
            </summary>
            <p className="max-w-2xl pb-5 leading-relaxed text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
