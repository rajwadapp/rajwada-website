"use client";

import { useSyncExternalStore } from "react";
import { getProductByCode } from "./catalog";
import type { Product } from "./types";

/* The cart lives in the visitor's own browser. Nothing is sent anywhere until they press send in WhatsApp. */

export type CartLine = { product: Product; qty: number };

const KEY = "rajwada-cart";
export const MAX_QTY = 999;
const EMPTY: CartLine[] = [];

let lines: CartLine[] | null = null;
const listeners = new Set<() => void>();

const cleanQty = (qty: unknown) => Math.min(MAX_QTY, Math.max(1, Math.floor(Number(qty)) || 1));

/** Only codes and quantities are saved; anything unreadable or no longer sold is left out. */
function parse(saved: string | null): CartLine[] {
  try {
    const data: unknown = JSON.parse(saved ?? "[]");
    if (!Array.isArray(data)) return EMPTY;
    const found = new Map<string, CartLine>();
    for (const entry of data) {
      const product = typeof entry?.code === "string" ? getProductByCode(entry.code) : undefined;
      if (product) found.set(product.code, { product, qty: cleanQty(entry.qty) });
    }
    return [...found.values()];
  } catch {
    return EMPTY;
  }
}

function read() {
  if (lines === null) {
    try {
      lines = parse(window.localStorage.getItem(KEY));
    } catch {
      lines = EMPTY; // Storage is blocked: the cart still works until the page is closed.
    }
  }
  return lines;
}

function write(next: CartLine[]) {
  lines = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next.map((l) => ({ code: l.product.code, qty: l.qty }))));
  } catch {}
  listeners.forEach((l) => l());
}

/** Another tab changed the cart (key is null when storage was cleared). */
function onStorage(e: StorageEvent) {
  if (e.key !== KEY && e.key !== null) return;
  lines = parse(e.key === null ? null : e.newValue);
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  if (listeners.size === 0) window.addEventListener("storage", onStorage);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", onStorage);
  };
}

/** The cart, or null while the page is still loading (the built pages can't know what is in it). */
export const useCart = () => useSyncExternalStore<CartLine[] | null>(subscribe, read, () => null);

export const countPieces = (cart: CartLine[] | null) => (cart ?? EMPTY).reduce((sum, l) => sum + l.qty, 0);

export function addToCart(product: Product) {
  if (!read().some((l) => l.product.code === product.code)) write([...read(), { product, qty: 1 }]);
}

export function setQty(code: string, qty: number) {
  write(read().map((l) => (l.product.code === code ? { ...l, qty: cleanQty(qty) } : l)));
}

export const removeFromCart = (code: string) => write(read().filter((l) => l.product.code !== code));

export const clearCart = () => write(EMPTY);
