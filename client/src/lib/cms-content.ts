import { siteBrand } from "@shared/site-brand";
import { articles, type ContentItem } from "./site-data";

export type CmsPublicContent = {
  slug: string;
  kind: "article" | "guide" | "report" | "area" | "tool";
  title: string;
  excerpt: string | null;
  content: string | null;
  featuredImage: string | null;
  publishedAt: Date | string | null;
  updatedAt: Date | string;
};

export function toContentItem(item: CmsPublicContent): ContentItem {
  return {
    slug: item.slug,
    kind:
      item.kind === "article"
        ? "Article"
        : item.kind === "guide"
          ? "Guide"
          : item.kind === "report"
            ? "Report"
            : item.kind === "area"
              ? "Area guide"
              : "Article",
    title: item.title,
    excerpt: item.excerpt ?? "",
    category: item.kind === "guide" ? "Guides" : item.kind === "article" ? "Articles" : "Property",
    readTime: "5 min read",
    date: new Date(item.publishedAt ?? item.updatedAt).toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    }),
    author: siteBrand.editorialTeam,
    image: item.featuredImage ?? articles[0].image,
    body: item.content ? item.content.split(/\n\s*\n/).filter(Boolean) : [],
  };
}

export function mergePublishedContent(items: ContentItem[], cmsItems?: CmsPublicContent[]) {
  if (!cmsItems) return items;
  const cms = cmsItems.map(toContentItem);
  const cmsSlugs = new Set(cms.map(item => item.slug));
  return [...cms, ...items.filter(item => !cmsSlugs.has(item.slug))];
}
