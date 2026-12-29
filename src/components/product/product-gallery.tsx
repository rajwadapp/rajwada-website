"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ProductVisual } from "@/components/product-visual";

type Props = {
  name: string;
  images: string[];
};

/**
 * Product photos: the selected one large, the rest as thumbnail buttons. Arrow keys move between
 * thumbnails (and select them), as well as Tab; Home/End jump to the ends. With one photo it is just the photo.
 */
export function ProductGallery({ name, images }: Props) {
  const photos = images;
  const [active, setActive] = useState(0);
  const thumbs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = Math.min(active, Math.max(photos.length - 1, 0));
  // The photo being replaced stays underneath for a moment so the new one fades in over it (a cross-fade).
  const [leaving, setLeaving] = useState<{ src: string; to: number } | null>(null);
  useEffect(() => {
    if (!leaving) return;
    const t = window.setTimeout(() => setLeaving(null), 600);
    return () => window.clearTimeout(t);
  }, [leaving]);

  function select(next: number) {
    if (next === current) return;
    setLeaving({ src: photos[current], to: next });
    setActive(next);
  }

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const last = photos.length - 1;
    const next =
      e.key === "ArrowRight" || e.key === "ArrowDown"
        ? current === last ? 0 : current + 1
        : e.key === "ArrowLeft" || e.key === "ArrowUp"
          ? current === 0 ? last : current - 1
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? last
              : null;
    if (next === null) return;
    e.preventDefault();
    select(next);
    thumbs.current[next]?.focus();
  }

  return (
    <div>
      <div className="relative">
        {leaving && leaving.to === current && photos[current] !== leaving.src && (
          <div className="fade-out pointer-events-none absolute inset-0 z-10 motion-reduce:hidden" aria-hidden>
            <ProductVisual name="" image={leaving.src} decorative fit="contain" sizes="(max-width: 1024px) 100vw, 55vw" className="h-full w-full rounded-3xl" />
          </div>
        )}
        <ProductVisual
          // Re-mount per photo; the new one fades in over the one it replaces.
          key={photos[current]}
          name={photos.length > 1 ? `${name}, photo ${current + 1} of ${photos.length}` : name}
         
          image={photos[current]}
          priority={current === 0 && !leaving}
          fit="contain"
          sizes="(max-width: 1024px) 100vw, 55vw"
          className="aspect-square w-full rounded-3xl"
        />
      </div>

      {photos.length > 1 && (
        <div role="group" aria-label={`${name} photos`} onKeyDown={onKeyDown} className="mt-4 grid grid-cols-6 gap-2 sm:gap-3">
          {photos.map((src, i) => {
            const selected = i === current;
            return (
              <button
                key={src}
                ref={(el) => {
                  thumbs.current[i] = el;
                }}
                type="button"
                onClick={() => select(i)}
                aria-label={`Show photo ${i + 1} of ${photos.length}`}
                aria-current={selected ? "true" : undefined}
                className={`overflow-hidden rounded-xl ring-offset-2 ring-offset-cream transition-[box-shadow,opacity] duration-200 sm:rounded-2xl ${
                  selected ? "ring-2 ring-clay" : "opacity-75 ring-1 ring-line hover:opacity-100"
                }`}
              >
                <ProductVisual name="" image={src} decorative sizes="96px" className="aspect-square w-full" />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
