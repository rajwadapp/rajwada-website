import Link from "next/link";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { contactLinks, site } from "@/lib/site";
import { photos } from "@/lib/brand-photos";
import { btn, container, eyebrow, h1, h2 } from "@/lib/ui";
import { ProductVisual } from "@/components/product-visual";
import { Wordmark } from "@/components/brand/wordmark";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About us",
  description: `${site.name} is a jewellery shop in Saraogi Mansion on MI Road, Jaipur, with bridal, party and everyday pieces sent across India and worldwide.`,
  path: "/about",
});

const RANGE = [
  {
    title: "Bridal and choker sets",
    body: "Full necklaces with matching earrings, some with a maang tikka.",
    image: "bridal-green-centre",
    href: "/collections/bridal-and-choker-sets",
  },
  {
    title: "Meenakari hasli",
    body: "Curved necklaces covered in coloured enamel, with flowers and peacocks.",
    image: "hasli-red-almond",
    href: "/collections/meenakari-hasli",
  },
  {
    title: "Bangles",
    body: "Broad bangles set with clear and red stones.",
    image: "bangles-square",
    href: "/collections/bangles",
  },
];

export default function AboutPage() {
  return (
    <div className="space-y-24 sm:space-y-32">
      <section className={`${container} grid items-center gap-12 pt-6 sm:pt-10 lg:grid-cols-2`}>
        <div className="rise">
          <p className={eyebrow}>About us</p>
          <h1 className={`${h1} mt-3 text-balance`}>{site.tagline}.</h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
            {site.name} is a jewellery shop in Saraogi Mansion on MI Road, Jaipur. You will find moissanite and zircon jewellery, American
            diamond sets, kundan, meenakari and South Indian temple styles, for weddings, parties and every day.
          </p>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-muted">
            We sell from the shop and on WhatsApp, take wholesale orders, and send across India and worldwide.
          </p>
        </div>
        {/* The logo, rebuilt sharp: satin drawn in CSS, the white artwork on top. */}
        <div className="satin on-dark flex aspect-square w-full flex-col items-center justify-center rounded-[2rem] px-[12%] text-ivory">
          <Wordmark art="logoOnDark" preload className="h-auto w-full" />
        </div>
      </section>

      <section className={container} aria-labelledby="range-title">
        <p className={eyebrow}>What we sell</p>
        <h2 id="range-title" className={`${h2} mt-3`}>
          Three places to start
        </h2>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {RANGE.map((r) => (
            <li key={r.title} className="flex flex-col overflow-hidden rounded-3xl bg-ivory shadow-soft">
              <ProductVisual name="" image={r.image} decorative sizes="(max-width: 768px) 100vw, 33vw" className="aspect-[4/3] w-full" />
              <div className="flex flex-1 flex-col p-7">
                <h3 className="font-display text-2xl">{r.title}</h3>
                <p className="mt-2 flex-1 leading-relaxed text-muted">{r.body}</p>
                <Link href={r.href} className="mt-4 inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-clay hover:underline">
                  See {r.title.toLowerCase()} <ArrowRight className="size-4" aria-hidden />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className={container} aria-labelledby="visit-title">
        <div className="satin on-dark grid items-center gap-10 overflow-hidden rounded-[2rem] px-6 py-12 text-ivory sm:rounded-[2.5rem] sm:px-12 sm:py-16 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-ivory uppercase">Visit the shop</p>
            <h2 id="visit-title" className={`${h2} mt-3 text-balance`}>
              Come and see them in Jaipur
            </h2>
            <address className="mt-5 max-w-lg text-lg leading-relaxed text-ivory not-italic">{site.addressLine}</address>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={contactLinks.map} target="_blank" rel="noopener noreferrer" className={btn.light}>
                <MapPin className="size-4" aria-hidden /> Open in Google Maps
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a href={contactLinks.phone} className={btn.outlineLight}>
                <Phone className="size-4" aria-hidden /> Call us
              </a>
            </div>
          </div>
          <ProductVisual
            name="Shelves of necklaces, earrings and bangles in the shop's glass display"
            image={photos.shopFront}
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="mx-auto aspect-square w-full max-w-[430px] rounded-t-full rounded-b-[1.5rem] ring-1 ring-silver/50"
          />
        </div>
      </section>

      <section className={container}>
        <div className="rounded-[2rem] bg-sand/70 px-6 py-14 text-center sm:rounded-[2.5rem] sm:py-20">
          <h2 className={`${h2} mx-auto max-w-xl text-balance`}>Find the one you want to wear.</h2>
          <Link href="/shop" className={`${btn.primary} mt-8`}>
            Shop all <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </section>
    </div>
  );
}
