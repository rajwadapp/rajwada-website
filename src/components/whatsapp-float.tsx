"use client";

import { usePathname } from "next/navigation";
import { WhatsAppIcon } from "@/components/brand/whatsapp-icon";
import { getProduct } from "@/lib/catalog";
import { enquiryUrl, pageUrl, site, whatsappUrl } from "@/lib/site";

/** The message fits the page: a piece's name and code, or a link to the collection. */
function linkFor(pathname: string) {
  const [, section, slug] = pathname.split("/");
  const piece = section === "products" && slug ? getProduct(slug) : undefined;
  if (piece) return enquiryUrl(piece);
  if (section === "collections" && slug) return whatsappUrl(`Hi ${site.name}! I have a question about this:\n${pageUrl(`/collections/${slug}`)}`);
  return whatsappUrl();
}

/** A WhatsApp chat button fixed to the corner of every page except the cart. */
export function WhatsAppFloat() {
  const pathname = usePathname();
  // The cart has its own WhatsApp button, which this one would cover on a phone.
  if (pathname.split("/")[1] === "cart") return null;
  return (
    <a
      href={linkFor(pathname)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp (opens in a new tab)"
      className="fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-espresso shadow-lift transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso active:scale-95 motion-reduce:transition-none motion-reduce:hover:scale-100 sm:right-6 sm:bottom-[calc(1.5rem+env(safe-area-inset-bottom))] print:hidden"
    >
      <WhatsAppIcon className="size-7" />
      <span className="hidden pr-1.5 text-sm font-semibold sm:inline">Chat with us</span>
    </a>
  );
}
