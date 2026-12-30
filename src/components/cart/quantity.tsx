"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { MAX_QTY, setQty } from "@/lib/cart";

const step = "inline-flex size-11 items-center justify-center rounded-full transition-colors hover:bg-sand/70 disabled:opacity-35 disabled:hover:bg-transparent";

/** Minus, a number you can type in (wholesale orders can be large), plus. */
export function Quantity({ code, name, qty }: { code: string; name: string; qty: number }) {
  // What is being typed, so the box can be empty for a moment.
  const [draft, setDraft] = useState<string | null>(null);
  return (
    <div role="group" aria-label={`Quantity of ${name}`} className="inline-flex h-12 items-center rounded-full border border-espresso/20 px-0.5">
      <button type="button" className={step} aria-label="One fewer" disabled={qty <= 1} onClick={() => setQty(code, qty - 1)}>
        <Minus className="size-4" />
      </button>
      <input
        type="text"
        inputMode="numeric"
        autoComplete="off"
        maxLength={3}
        aria-label={`Quantity of ${name}`}
        value={draft ?? String(qty)}
        onFocus={(e) => e.currentTarget.select()}
        onChange={(e) => {
          const digits = e.target.value.replace(/\D/g, "");
          setDraft(digits);
          if (Number(digits) > 0) setQty(code, Number(digits));
        }}
        onBlur={() => setDraft(null)}
        className="num h-11 w-11 rounded-lg bg-transparent text-center text-base font-semibold"
      />
      <button type="button" className={step} aria-label="One more" disabled={qty >= MAX_QTY} onClick={() => setQty(code, qty + 1)}>
        <Plus className="size-4" />
      </button>
    </div>
  );
}
