import brand from "@/data/brand.json";

/* Everything here comes from src/data/brand.json: change the phone number, address or links there. */

const { address } = brand;

export const site = {
  name: brand.name,
  tagline: brand.tagline,
  description: brand.description,
  phone: brand.phone,
  /** International format without "+" or spaces, as wa.me expects. */
  whatsapp: brand.phone.replace(/\D/g, ""),
  instagram: brand.instagram,
  address,
  addressLine: `${address.shop}, ${address.street}, ${address.city}, ${address.state}, ${address.country}`,
  colors: brand.colors,
  policiesUpdated: brand.policiesUpdated,
  year: 2026,
  nav: [
    { href: "/shop", label: "Shop" },
    { href: "/collections", label: "Collections" },
    { href: "/collections/bridal-and-choker-sets", label: "Bridal" },
    { href: "/about", label: "About" },
  ],
};

/** The live address of the site (no trailing slash). */
export const SITE_URL = brand.website.replace(/\/$/, "");

/** Full address of a page, with the trailing slash the static files are served under. */
export const pageUrl = (path: string) => `${SITE_URL}${path === "/" ? "" : path}/`;

export function whatsappUrl(text = `Hi ${site.name}! I have a question.`) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const contactLinks = {
  whatsapp: whatsappUrl(),
  phone: `tel:${brand.phone.replace(/\s/g, "")}`,
  instagram: `https://www.instagram.com/${site.instagram}`,
  map: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.name}, ${site.addressLine}`)}`,
};

/** WhatsApp link for one piece. The page link goes last, so WhatsApp shows the piece's photo with the message. */
export function enquiryUrl(piece: { name: string; code: string; slug: string; category: { name: string } }) {
  return whatsappUrl(
    [
      `Namaste ${site.name}! I'd like to ask about this piece:`,
      "",
      `*${piece.name}*`,
      `Code: ${piece.code}`,
      `Collection: ${piece.category.name}`,
      "Price: please share the price and availability",
      "",
      pageUrl(`/products/${piece.slug}`),
    ].join("\n"),
  );
}
