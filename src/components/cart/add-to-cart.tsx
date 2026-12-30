"use client";

import { useState, type MouseEvent } from "react";
import { useRouter } from "next/navigation";
import { Check, ShoppingBag } from "lucide-react";
import { addToCart, useCart } from "@/lib/cart";
import { btn } from "@/lib/ui";
import type { Product } from "@/lib/types";
import { Quantity } from "./quantity";

/** Adds the piece; once it is in the cart the same button opens the cart. */
function useAdd(product: Product) {
  const router = useRouter();
  const line = useCart()?.find((l) => l.product.code === product.code);
  const [added, setAdded] = useState(false);
  function onClick(e: MouseEvent) {
    if (!line) {
      addToCart(product);
      setAdded(true);
    } else if (e.detail < 2) {
      // The second tap of a double tap should not jump to the cart.
      router.push("/cart");
    }
  }
  const status = (
    <span role="status" className="sr-only">
      {added && line ? `${product.name} added to your cart` : ""}
    </span>
  );
  return { line, onClick, status };
}

/** The small button on a product card's photo. */
export function CardAddToCart({ product }: { product: Product }) {
  const { line, onClick, status } = useAdd(product);
  return (
    <>
      <button
        type="button"
        onClick={onClick}
        aria-label={line ? `View cart: ${product.name} is in it` : `Add to cart: ${product.name}`}
        className={`absolute right-3 bottom-3 z-10 inline-flex h-11 items-center gap-1.5 rounded-full px-4 text-sm font-semibold shadow-soft transition-[background-color,color,transform] motion-safe:active:scale-95 ${
          line ? "bg-ivory text-clay hover:bg-blush" : "bg-espresso text-ivory hover:bg-clay"
        }`}
      >
        {line ? <Check className="size-4" aria-hidden /> : <ShoppingBag className="size-4" aria-hidden />}
        {line ? "View cart" : "Add to cart"}
      </button>
      {status}
    </>
  );
}

/** The main button on a piece's own page, with the quantity once it is in the cart. */
export function AddToCart({ product }: { product: Product }) {
  const { line, onClick, status } = useAdd(product);
  return (
    <>
      <button type="button" onClick={onClick} className={`${btn.primary} flex-1 whitespace-nowrap sm:flex-none sm:px-10`}>
        {line ? <Check className="size-5" aria-hidden /> : <ShoppingBag className="size-5" aria-hidden />}
        {line ? "View cart" : "Add to cart"}
      </button>
      {line && <Quantity code={product.code} name={product.name} qty={line.qty} />}
      {status}
    </>
  );
}
