import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page is written to out/ as plain HTML. There is no server.
  output: "export",
  trailingSlash: true,
  // tools/make-images.py already makes the sizes; components/fade-image.tsx picks between them.
  images: { unoptimized: true },
  turbopack: {
    // The parent folder has other projects; keep Turbopack rooted here.
    root: path.join(__dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
