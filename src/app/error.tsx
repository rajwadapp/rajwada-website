"use client";

import Link from "next/link";
import { useEffect } from "react";
import { btn, container } from "@/lib/ui";

export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className={`${container} py-24 text-center`}>
      <p className="text-sm font-semibold text-clay">Something went wrong</p>
      <h1 className="mx-auto mt-3 max-w-xl font-display text-4xl leading-tight sm:text-5xl">We couldn&rsquo;t load this page.</h1>
      <p className="mx-auto mt-4 max-w-md text-muted">Try again, or go back to all pieces.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={() => retry()} className={btn.primary}>
          Try again
        </button>
        <Link href="/shop" className={btn.secondary}>
          Shop all
        </Link>
      </div>
    </section>
  );
}
