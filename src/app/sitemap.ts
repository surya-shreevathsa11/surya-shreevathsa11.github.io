import type { MetadataRoute } from "next";
import { contentUpdated, identity } from "@/content/site";
import { siteUrl } from "@/lib/site-url";

export const dynamic = "force-static";

// A one-page site: the page itself (with its images) and the résumé PDF.
// The page entry must stay first and match the canonical URL (check-seo).
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteUrl}/`,
      lastModified: contentUpdated,
      changeFrequency: "monthly",
      priority: 1,
      images: [`${siteUrl}/og.png`, `${siteUrl}${identity.photo}`],
    },
    {
      url: `${siteUrl}${identity.resumeHref}`,
      lastModified: contentUpdated,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];
}
