/** What the photo shows, e.g. "Necklace", "Pair of earrings". */
export function ProductDetails({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <section className={className} aria-labelledby="in-photo-title">
      <h2 id="in-photo-title" className="font-display text-2xl">
        In the photo
      </h2>
      <ul className="mt-4 flex flex-wrap gap-2">
        {items.map((item) => (
          <li key={item} className="rounded-full bg-sand px-4 py-2 font-display text-lg leading-snug">
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
