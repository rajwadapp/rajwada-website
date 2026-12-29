import type { Metadata } from "next";
import { site } from "./site";

/** Title, description, canonical address and share card for one page. */
export function pageMetadata({ title, description, path, photo }: { title: string; description: string; path: string; photo?: { name: string; alt: string } }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: site.name,
      url: path,
      title,
      description,
      images: [photo ? { url: `/photos/${photo.name}.jpg`, alt: photo.alt } : { url: "/og.jpg", width: 1200, height: 630, alt: `${site.name}, Jaipur` }],
    },
    twitter: { card: "summary_large_image" },
  };
}
