import type { MetadataRoute } from "next";
import { contentUpdated } from "@/content/site";
import { siteUrl } from "@/lib/site-url";

export const dynamic = "force-static";


export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteUrl}/`,
      lastModified: contentUpdated,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
