import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { SiteFooter, SiteHeader } from "../../../components/site-chrome";
import { BreadcrumbJsonLd, JsonLd } from "../../../lib/json-ld";
import { siteUrl } from "../../../lib/site-config";
import { markdownToHtml } from "@/lib/mdx";
import {
  extractFaqItems,
  getCity,
  getLocality,
  listCities,
  localityPath,
} from "../../../lib/localities";
import { siteBrand } from "@shared/site-brand";

export const dynamicParams = true;

export function generateStaticParams() {
  return listCities().then(async cities => {
    const perCity = await Promise.all(
      cities.map(async entry => {
        const data = await getCity(entry.slug);
        return (data?.localities ?? []).map(locality => ({
          city: entry.slug,
          slug: locality.slug,
        }));
      })
    );
    return perCity.flat();
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string; slug: string }>;
}): Promise<Metadata> {
  const { city: citySlug, slug } = await params;
  const found = await getLocality(citySlug, slug);
  if (!found) return {};
  const { city, locality } = found;
  const title = locality.metaTitle || locality.title;
  const description = locality.description || locality.summary;
  const canonical = `${localityPath(city.slug, locality.slug)}`;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "article",
      title,
      description,
      url: canonical,
      images: locality.image.startsWith("http") ? [locality.image] : undefined,
    },
  };
}

export default async function LocalityPage({
  params,
}: {
  params: Promise<{ city: string; slug: string }>;
}) {
  const { city: citySlug, slug } = await params;
  const found = await getLocality(citySlug, slug);
  if (!found) notFound();
  const { city, locality } = found;

  const html = await markdownToHtml(locality.content);
  const faqItems = extractFaqItems(locality.content);
  const canonical = `${siteUrl}${localityPath(city.slug, locality.slug)}`;
  const related = city.localities
    .filter(entry => entry.slug !== locality.slug)
    .slice(0, 9);
  const kindLabel =
    locality.type === "society" ? "Housing society" : "Locality";

  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-ivory text-ink">
        <article className="container py-14 md:py-20">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-ink/55">
            <a href="/">Home</a> <span aria-hidden="true">/</span>{" "}
            <a href="/cities">Cities</a> <span aria-hidden="true">/</span>{" "}
            <a href={`/cities/${city.slug}`}>{city.display}</a>{" "}
            <span aria-hidden="true">/</span> <span>{locality.name}</span>
          </nav>

          <header className="mx-auto max-w-3xl">
            <p className="eyebrow">
              {kindLabel} guide · {city.display}
            </p>
            <h1 className="display-heading mt-5">{locality.title}</h1>
            <p className="mt-6 text-lg leading-8 text-ink/65">
              {locality.summary}
            </p>
            <p className="mt-6 border-y border-ink/10 py-4 text-sm text-ink/55">
              By {siteBrand.editorialTeam} · Delux Rentals locality desk
            </p>
          </header>

          {locality.image.startsWith("http") && (
            <div className="relative mx-auto mt-10 h-[280px] w-full max-w-3xl overflow-hidden rounded-[20px] md:h-[420px]">
              <Image
                src={locality.image}
                alt={locality.name}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
              />
            </div>
          )}

          <div
            className="prose-custom mx-auto mt-12 max-w-2xl"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </article>

        <section className="container pb-20">
          <div className="mx-auto max-w-2xl border-t border-ink/10 pt-12">
            <p className="eyebrow">Keep exploring</p>
            <h2 className="font-display mt-3 text-[30px] font-semibold tracking-[-0.04em]">
              More {city.display} localities.
            </h2>
            <div className="mt-8 grid gap-x-10 gap-y-5 sm:grid-cols-2">
              {related.map(entry => (
                <a
                  key={entry.slug}
                  href={localityPath(city.slug, entry.slug)}
                  className="group block border-b border-ink/10 pb-4"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/45">
                    {entry.type === "society" ? "Housing society" : "Area"}
                  </p>
                  <h3 className="font-display mt-1 text-[18px] font-semibold leading-[1.2] tracking-[-0.02em] transition-colors group-hover:text-coral">
                    {entry.name}
                  </h3>
                </a>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href={`/cities/${city.slug}`} className="button button-outline">
                All {city.display} localities
              </a>
              <a href="/guides/renting-without-regrets" className="button button-outline">
                Renting checklist
              </a>
            </div>
          </div>
        </section>

        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Article",
            headline: locality.title,
            description: locality.description || locality.summary,
            author: {
              "@type": "Organization",
              name: siteBrand.name,
              url: siteUrl,
            },
            publisher: {
              "@type": "Organization",
              name: siteBrand.name,
              url: siteUrl,
            },
            image: locality.image.startsWith("http")
              ? locality.image
              : undefined,
            mainEntityOfPage: canonical,
          }}
        />
        {faqItems.length > 0 && (
          <JsonLd
            data={{
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqItems.map(item => ({
                "@type": "Question",
                name: item.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: item.answer,
                },
              })),
            }}
          />
        )}
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Place",
            name: `${locality.name}, ${city.display}`,
            description: locality.summary,
            url: canonical,
            address: {
              "@type": "PostalAddress",
              addressLocality: city.display,
              addressCountry: "PK",
            },
          }}
        />
        <BreadcrumbJsonLd
          items={[
            { name: "Home", url: siteUrl },
            { name: "Cities", url: `${siteUrl}/cities` },
            { name: city.display, url: `${siteUrl}/cities/${city.slug}` },
            { name: locality.name, url: canonical },
          ]}
        />
      </main>
      <SiteFooter />
    </>
  );
}
