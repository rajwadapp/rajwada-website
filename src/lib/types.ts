export type Category = {
  slug: string;
  name: string;
  description: string;
  /** Photo name from tools/make-images.py. */
  image: string;
  productCount: number;
};

export type Colour = "clear" | "white" | "green" | "red" | "pink" | "blue" | "purple";

export type Product = {
  /** The code customers quote on WhatsApp, e.g. "RJ-01". */
  code: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: { slug: string; name: string };
  /** Colours of the stones, beads and enamel that can be seen in the photo. */
  colours: Colour[];
  /** What the photo shows, e.g. "Necklace". */
  inPhoto: string[];
  images: string[];
  featured: boolean;
};
