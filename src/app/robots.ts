import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: routing.locales.map((locale) => `/${locale}/preview/`),
    },
    sitemap: "https://fikri-rouzan.is-a.dev/sitemap.xml",
  };
}
