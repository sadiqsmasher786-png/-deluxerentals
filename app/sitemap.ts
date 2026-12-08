import type { MetadataRoute } from "next";
import { articles, contentPath, tools } from "@/lib/site-data";
import { getMdxArticle, getMdxSlugs, sectionForKind } from "@/lib/mdx";
import {
  getCity,
  hasDeepGuide,
  listCities,
  localityPath,
} from "./lib/localities";
import { siteUrl } from "./lib/site-config";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const slugs = await getMdxSlugs();
  const mdxItems = (
    await Promise.all(slugs.map(slug => getMdxArticle(slug)))
  ).filter((item): item is NonNullable<typeof item> => Boolean(item));
  const mdxPaths = new Set(
    mdxItems.map(item => `/${sectionForKind(item.kind)}/${item.slug}`)
  );

  const staticRoutes: Array<{ path: string; priority: number }> = [
    { path: "", priority: 1 },
    { path: "articles", priority: 0.8 },
    { path: "guides", priority: 0.8 },
    { path: "areas", priority: 0.8 },
    { path: "reports", priority: 0.7 },
    { path: "tools", priority: 0.7 },
    { path: "about", priority: 0.5 },
    { path: "contact", priority: 0.4 },
  ];

  const mdxRoutes = mdxItems.map(item => ({
    url: `${siteUrl}/${sectionForKind(item.kind)}/${item.slug}`,
    lastModified: new Date(item.date),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const fallbackRoutes = articles
    .map(item => ({ item, path: contentPath(item) }))
    .filter(({ path }) => !mdxPaths.has(path))
    .map(({ item, path }) => ({
      url: `${siteUrl}${path}`,
      lastModified: new Date(item.date),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));

  const toolRoutes = tools.map(tool => ({
    url: `${siteUrl}/tools/${tool.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const cities = await listCities();
  const cityData = await Promise.all(
    cities.map(async city => ({ index: city, data: await getCity(city.slug) }))
  );
  const cityRoutes = cityData.flatMap(({ index, data }) => [
    {
      url: `${siteUrl}/cities/${index.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    ...(data?.localities ?? []).map(locality => ({
      url: `${siteUrl}${localityPath(index.slug, locality.slug)}`,
      changeFrequency: "monthly" as const,
      priority: hasDeepGuide(index.slug, locality.slug) ? 0.7 : 0.6,
    })),
  ]);

  return [
    ...staticRoutes.map(({ path, priority }) => ({
      url: `${siteUrl}/${path}`,
      changeFrequency: "weekly" as const,
      priority,
    })),
    { url: `${siteUrl}/cities`, changeFrequency: "weekly" as const, priority: 0.8 },
    { url: `${siteUrl}/societies`, changeFrequency: "weekly" as const, priority: 0.7 },
    ...mdxRoutes,
    ...fallbackRoutes,
    ...toolRoutes,
    ...cityRoutes,
  ];
}
