# Rajwada Jewellers website

A website for the shop with no prices, payment, login or cookies. Customers add pieces to a cart, which is saved in their own browser (`src/lib/cart.ts`), and "Send on WhatsApp" opens a chat with the whole list filled in (`cartUrl` in `src/lib/site.ts`). "Ask on WhatsApp" does the same for one piece. Built with Next.js as plain static files.

## Work on it

```
npm ci
npm run dev        # http://localhost:3300
npm run typecheck
npm run lint
npm run build      # writes the finished site to out/
```

`npm run build` needs an internet connection the first time, because it downloads the fonts. Visitors get the fonts from this site, not from Google.

## Change the phone number, address or Instagram

Edit `src/data/brand.json`. Every WhatsApp link, phone link and page follows it. Then change the number in `public/llms.txt` too, and build again.

## Add a piece

1. Put the photo in `source-photos/` (this folder is not in git; keep your own backup).
2. In `tools/make-images.py`, add a line to `CROPS` with a name, the photo number and the crop box. Leave out any printed logo, phone number or code. A square crop at least 600 pixels wide looks best.
3. Run `python tools/make-images.py` (needs `pip install pillow`) and look at the new files in `public/photos/`.
4. In `src/data/pieces.ts`, add an entry with the next free code. Never reuse a code: customers quote them.
5. Build again.

New collections go in `COLLECTIONS` in the same file.

## Deploy

On Vercel, import the repository and keep the defaults: it finds Next.js, runs the build and serves `out/`. `vercel.json` adds the security headers. No environment variables are needed. On any other host, upload the contents of `out/`; there, set the same headers and use `404.html` for missing pages.

The site's address is `website` in `src/data/brand.json`. Links in search results and WhatsApp messages use it, so change it if the domain changes.

## Fonts

Bodoni Moda, Montserrat and Inter, all under the [SIL Open Font License 1.1](https://openfontlicense.org), which allows serving them from this site.
