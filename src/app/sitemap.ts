import type { MetadataRoute } from "next";

const siteUrl = "https://www.flymacstudios.com";
const collections = ["aerial", "events", "places-nature"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/collections`, changeFrequency: "monthly", priority: 0.8 },
    ...collections.map((slug) => ({
      url: `${siteUrl}/collections/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
