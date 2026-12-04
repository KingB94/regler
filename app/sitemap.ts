import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/business";

// Nötig für den statischen Export (output: "export").
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl;
  return [
    { url: base, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/privat`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/gewerbe`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/karriere`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/impressum`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/datenschutz`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
