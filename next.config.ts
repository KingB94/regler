import type { NextConfig } from "next";

// Statischer Export: `npm run build` schreibt die fertige Seite nach
// out/, die Cloudflare Workers ausliefert (siehe wrangler.jsonc).
// Ohne Server gibt es keine Bildoptimierung; die Fotos in public/images
// sind deshalb schon auf max. 1600 px verkleinert.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
