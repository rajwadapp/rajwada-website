import Image from "next/image";
import brand from "@/data/brand.json";

type Props = {
  /** "name": magenta lettering for light backgrounds. "nameOnDark" / "emblemOnDark" / "logoOnDark": white, for magenta. */
  art?: keyof typeof brand.logos;
  /** Size classes, e.g. "h-8 w-auto". */
  className?: string;
  /** Alt text. Pass "" when the surrounding link already carries the name. */
  alt?: string;
  preload?: boolean;
};

/** The shop's own logo artwork, cut out of the logo file by tools/make-images.py. */
export function Wordmark({ art = "name", className = "h-8 w-auto", alt = brand.name, preload }: Props) {
  const { src, width, height } = brand.logos[art];
  return <Image src={src} width={width} height={height} alt={alt} preload={preload} className={`select-none ${className}`} />;
}
