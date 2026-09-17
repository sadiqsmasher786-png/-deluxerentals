import type { MetadataRoute } from "next";
import { articles, contentPath, tools } from "@/lib/site-data";
import { siteUrl } from "./lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "articles", "guides", "reports", "areas", "about", "contact"];
  const contentRoutes = articles.map((item) => ({
    url: `${siteUrl}${contentPath(item)}`,
    lastModified: new Date(item.date),
    changeFrequency: "monthly" as const,
  }));
  const toolRoutes = tools.map((tool) => ({ url: `${siteUrl}/tools/${tool.slug}`, changeFrequency: "monthly" as const }));

  return [
    ...staticRoutes.map((route) => ({ url: `${siteUrl}/${route}`, changeFrequency: "weekly" as const })),
    ...contentRoutes,
    ...toolRoutes,
  ];
}
