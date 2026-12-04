import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/business";

// Nötig für den statischen Export (output: "export").
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
