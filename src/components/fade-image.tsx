"use client";

import { preload } from "react-dom";
import { useCallback, useState } from "react";
import sizeList from "@/data/photos.json";

const files: Record<string, { width: number; height: number; widths: number[] }> = sizeList;

export const photoUrl = (name: string) => `/photos/${name}.jpg`;

type Props = {
  /** Photo name from tools/make-images.py. */
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
};

/**
 * A photo that fades in once loaded, over whatever sits behind it. Fills its (positioned) parent.
 * The browser picks one of the WebP sizes made by tools/make-images.py, or the JPG if it can't read
 * WebP. Above-the-fold (priority) images are never hidden, so they cannot delay the first paint.
 * Reduced motion gets no fade at all.
 */
export function FadeImage({ src, alt, sizes, priority, className = "" }: Props) {
  const [loaded, setLoaded] = useState(false);
  // An image can finish loading before hydration, so onLoad never fires: check on mount.
  const ref = useCallback((img: HTMLImageElement | null) => {
    if (img?.complete) setLoaded(true);
  }, []);
  const file = files[src];
  if (!file) throw new Error(`No photo called "${src}": add it to tools/make-images.py`);
  const srcSet = file.widths.map((w) => `/photos/${src}-${w}.webp ${w}w`).join(", ");
  if (priority) preload(photoUrl(src), { as: "image", imageSrcSet: srcSet, imageSizes: sizes, type: "image/webp", fetchPriority: "high" });
  const hidden = !priority && !loaded;
  return (
    <picture>
      <source type="image/webp" srcSet={srcSet} sizes={sizes} />
      {/* A plain img: next/image has no srcset in a static export. */}
      <img
        ref={ref}
        src={photoUrl(src)}
        alt={alt}
        width={file.width}
        height={file.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`fade-image absolute inset-0 size-full ${className} motion-safe:transition-opacity motion-safe:duration-500 motion-safe:ease-out ${hidden ? "motion-safe:opacity-0" : ""}`}
      />
    </picture>
  );
}
