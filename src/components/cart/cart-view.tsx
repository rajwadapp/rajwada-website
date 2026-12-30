"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { clearCart, countPieces, removeFromCart, useCart } from "@/lib/cart";
import { cartUrl, contactLinks, site } from "@/lib/site";
import { btn, h1 } from "@/lib/ui";
import { WhatsAppIcon } from "@/components/brand/whatsapp-icon";
import { ProductVisual } from "@/components/product-visual";
import { Quantity } from "./quantity";

const textButton = "py-2 text-sm font-semibold text-muted underline-offset-4 hover:text-clay hover:underline";

export function CartView() {
  const cart = useCart();
  const title = useRef<HTMLHeadingElement>(null);
  const [opened, setOpened] = useState(false);
  const pieces = countPieces(cart);

  /** The button that was pressed is gone afterwards, so move focus to the title. */
  function andFocusTitle(change: () => void) {
    change();
    setOpened(false);
    title.current?.focus();
  }

  return (
    <>
      <header className="pt-6 pb-10 sm:pt-10">
        <h1 ref={title} tabIndex={-1} className={`${h1} outline-none`}>
          Your cart
        </h1>
        {cart && cart.length > 0 && (
          <p className="mt-4 text-lg text-muted" role="status">
            {pieces} {pieces === 1 ? "piece" : "pieces"}. Send the list to us on WhatsApp and we reply with the price.
          </p>
        )}
        <noscript>
          <p className="mt-4 text-lg text-muted">The cart needs JavaScript. You can also message or call us on {site.phone}.</p>
        </noscript>
      </header>

      {cart === null ? (
        <div className="min-h-80" aria-hidden />
      ) : cart.length === 0 ? (
        <div className="min-h-80 border-t border-line pt-8">
          <p className="max-w-md text-lg text-muted">Nothing here yet. Tap Add to cart on the pieces you like, then send them all to us in one WhatsApp message.</p>
          <Link href="/shop" className={`${btn.primary} mt-6`}>
            Shop all
          </Link>
        </div>
      ) : (
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <section aria-label="Pieces in your cart">
            <ul className="divide-y divide-line border-y border-line">
              {cart.map(({ product, qty }) => (
                <li key={product.code} className="flex gap-4 py-5 sm:gap-6">
                  <Link href={`/products/${product.slug}`} tabIndex={-1} aria-hidden className="shrink-0">
                    <ProductVisual name="" image={product.images[0]} decorative sizes="128px" className="size-24 rounded-2xl sm:size-32" />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <h2 className="font-display text-xl leading-tight sm:text-2xl">
                      <Link href={`/products/${product.slug}`} className="hover:text-clay">
                        {product.name}
                      </Link>
                    </h2>
                    <p className="mt-1 text-sm text-muted">
                      Code <span className="num">{product.code}</span>
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1">
                      <Quantity code={product.code} name={product.name} qty={qty} />
                      <button type="button" className={textButton} onClick={() => andFocusTitle(() => removeFromCart(product.code))}>
                        Remove<span className="sr-only"> {product.name}</span>
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex flex-wrap justify-between gap-x-6">
              <Link href="/shop" className={textButton}>
                Add more pieces
              </Link>
              <button type="button" className={textButton} onClick={() => andFocusTitle(clearCart)}>
                Clear cart
              </button>
            </div>
          </section>

          <section aria-labelledby="send-title" className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="send-title" className="font-display text-2xl">
              Ask for the price
            </h2>
            <a
              href={cartUrl(cart)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpened(true)}
              className={`${btn.primary} mt-6 w-full`}
            >
              <WhatsAppIcon className="size-5" />
              Send on WhatsApp
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <p className="mt-4 text-sm text-muted" role="status">
              {opened
                ? "Now press send in WhatsApp, so that we get your list. Your cart stays here until you clear it."
                : "WhatsApp opens with your list written out. You pay nothing on this website."}
            </p>
            <p className="mt-1 text-sm text-muted">
              No WhatsApp? Call{" "}
              <a href={contactLinks.phone} className="num inline-block py-1 font-semibold whitespace-nowrap text-clay underline-offset-4 hover:underline">
                {site.phone}
              </a>
            </p>
          </section>
        </div>
      )}
    </>
  );
}
