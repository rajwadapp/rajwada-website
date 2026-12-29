/* Shared class recipes so buttons and fields stay consistent across the app. */

const btnBase =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-[background-color,color,border-color,transform,opacity] duration-200 motion-safe:active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 motion-safe:disabled:active:scale-100";

export const btn = {
  primary: `${btnBase} bg-brand text-ivory hover:bg-clay-dark px-6 h-12 text-[0.9375rem]`,
  secondary: `${btnBase} border border-espresso/20 bg-transparent text-espresso hover:border-espresso/50 hover:bg-ivory px-6 h-12 text-[0.9375rem]`,
  /** For magenta backgrounds. */
  light: `${btnBase} bg-ivory text-clay-dark hover:bg-blush px-6 h-12 text-[0.9375rem]`,
  outlineLight: `${btnBase} border border-ivory/45 bg-transparent text-ivory hover:border-ivory hover:bg-ivory/10 px-6 h-12 text-[0.9375rem]`,
  icon: "inline-flex size-11 items-center justify-center rounded-full text-espresso transition-colors hover:bg-sand/70",
};

export const field = {
  label: "block text-sm font-semibold text-espresso",
  input:
    "mt-1.5 block w-full rounded-2xl border border-line bg-ivory px-4 py-3 text-[0.9375rem] text-espresso placeholder:text-muted transition-colors hover:border-sand-deep focus:border-clay focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-clay aria-[invalid=true]:border-danger",
};

export const container = "mx-auto w-full max-w-7xl px-5 sm:px-8";
/** Small spaced capitals, like "JEWELLERS" in the logo. */
export const eyebrow = "text-xs font-semibold uppercase tracking-[0.2em] text-clay";
export const h1 = "font-display text-[2.5rem] leading-[1.05] tracking-[-0.02em] sm:text-6xl";
export const h2 = "font-display text-3xl leading-[1.1] tracking-[-0.015em] sm:text-[2.75rem]";
