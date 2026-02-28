import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    // ─── CUSTOMIZE: Replace with your domain ───
    sitemap: "https://example.com/sitemap.xml",
  };
}
