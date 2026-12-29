import { FadeImage } from "@/components/fade-image";

type Props = {
  name: string;
  image: string;
  className?: string;
  sizes?: string;
  /** Preload the image (use for the largest image above the fold). */
  priority?: boolean;
  /** Hide from assistive tech when the name is already next to it. */
  decorative?: boolean;
  /** "contain" shows the whole photo; "cover" fills the frame. */
  fit?: "cover" | "contain";
  /** Extra classes for the <img>, e.g. an object-position. */
  imageClassName?: string;
};

/** A photo in a frame. The frame has its own size, so nothing moves while the photo loads. */
export function ProductVisual({
  name,
  image,
  className = "",
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
  priority,
  decorative,
  fit = "cover",
  imageClassName = "",
}: Props) {
  return (
    <div className={`relative overflow-hidden bg-sand ${className}`}>
      <FadeImage
        src={image}
        alt={decorative ? "" : name}
        sizes={sizes}
        priority={priority}
        className={`${fit === "contain" ? "object-contain" : "object-cover"} ${imageClassName}`}
      />
    </div>
  );
}
