import type { Product } from "@/lib/types";
import { contactLinks, enquiryUrl, site } from "@/lib/site";
import { btn } from "@/lib/ui";
import { WhatsAppIcon } from "@/components/brand/whatsapp-icon";
import { AddToCart } from "@/components/cart/add-to-cart";

/** The piece's code and what to do with it: add it to the cart, or ask about it on WhatsApp. */
export function ProductPurchase({ product }: { product: Product }) {
  return (
    <div>
      <p className="text-muted">
        Code <span className="font-semibold text-espresso num">{product.code}</span>
      </p>
      <div className="mt-6 space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <AddToCart product={product} />
          <a href={enquiryUrl(product)} target="_blank" rel="noopener noreferrer" className={`${btn.secondary} w-full whitespace-nowrap sm:w-auto`}>
            <WhatsAppIcon className="size-5" />
            Ask on WhatsApp
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
        <p className="text-sm text-muted">
          Add the pieces you like to your cart and send them to us in one WhatsApp message, or ask about just this one. We reply with the price. Or call us on{" "}
          <a href={contactLinks.phone} className="inline-block py-1 font-semibold whitespace-nowrap text-clay underline-offset-4 hover:underline num">
            {site.phone}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
