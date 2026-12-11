import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { SiteFooter, SiteHeader } from "../../components/site-chrome";
import { BreadcrumbJsonLd, JsonLd } from "../../lib/json-ld";
import { siteUrl } from "../../lib/site-config";
import {
  extractFaqItems,
  getCity,
  getCityGuide,
  listCities,
  localityPath,
  type Locality,
} from "../../lib/localities";
import { markdownToHtml } from "@/lib/mdx";
import { milkiyat } from "@/lib/partners";
import { siteBrand } from "@shared/site-brand";

export function generateStaticParams() {
  return listCities().then(cities =>
    cities.map(city => ({ city: city.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city: slug } = await params;
  const city = await getCity(slug);
  if (!city) return {};
  const guide = await getCityGuide(slug);
  const title = `Renting in ${city.display}: societies & areas guide`;
  const description =
    guide?.dek ??
    `Locality-by-locality notes on renting in ${city.display}, ${city.localities.length} housing societies and areas, what each is like, and what tenants should check.`;
  return {
    title,
    description,
    alternates: { canonical: `/cities/${city.slug}` },
    openGraph: {
      type: "website",
      title,
      description,
      url: `/cities/${city.slug}`,
    },
  };
}

function LocalityCard({ locality, citySlug }: { locality: Locality; citySlug: string }) {
  return (
    <a
      href={localityPath(citySlug, locality.slug)}
      className="group block border-b border-ink/10 pb-5"
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/45">
        {locality.type === "society" ? "Housing society" : "Area"}
      </p>
      <h3 className="font-display mt-1.5 text-[19px] font-semibold leading-[1.2] tracking-[-0.02em] transition-colors group-hover:text-coral">
        {locality.name}
      </h3>
      <p className="mt-1.5 line-clamp-2 text-sm leading-6 text-ink/55">
        {locality.summary}
      </p>
    </a>
  );
}

export default async function CityPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city: slug } = await params;
  const city = await getCity(slug);
  if (!city) notFound();
  const guide = await getCityGuide(slug);
  const guideHtml = guide ? await markdownToHtml(guide.content) : null;
  const faqItems = guide ? extractFaqItems(guide.content) : [];

  const societies = city.localities.filter(l => l.type === "society");
  const areas = city.localities.filter(l => l.type !== "society");
  const featured = city.localities.slice(0, 12);
  const cityMilkiyatUrl =
    city.localities.find(l => l.milkiyatCityUrl)?.milkiyatCityUrl ??
    `${milkiyat.url}cities/${city.slug}`;

  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-ivory text-ink">
        <div className="container py-14 md:py-20">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-ink/55">
            <a href="/">Home</a> <span aria-hidden="true">/</span>{" "}
            <a href="/cities">Cities</a> <span aria-hidden="true">/</span>{" "}
            <span>{city.display}</span>
          </nav>

          {city.image && (
            <div className="relative mb-10 h-[220px] w-full overflow-hidden rounded-[20px] md:h-[320px]">
              <Image
                src={city.image}
                alt={`${city.display}, Pakistan`}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 1280px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6">
                <p className="font-display text-[34px] font-semibold tracking-[-0.04em] text-ivory md:text-[44px]">
                  {city.display}
                </p>
                <p className="mt-1 text-sm font-medium text-ivory/75">
                  {city.localities.length.toLocaleString()} localities, renting
                  guides for every society and area
                </p>
              </div>
            </div>
          )}

          <div className="max-w-3xl">
            <p className="eyebrow">City guide · {city.display}</p>
            <h1 className="display-heading mt-5">
              Renting in {city.display}: {city.localities.length.toLocaleString()}{" "}
              localities explained.
            </h1>
            <p className="mt-5 text-[16px] leading-7 text-ink/60">
              {guide?.dek ?? (
                <>
                  {city.display} has {societies.length} housing societies and{" "}
                  {areas.length} recognised localities in our coverage. Each
                  guide below covers what the area is, how daily life works,
                  and what tenants should verify before signing, society
                  charges, visitor policy, utilities backup and the commute.
                </>
              )}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="/guides/renting-without-regrets" className="button button-outline">
                Renting checklist
              </a>
              <a href="/tools/rental-yield-calculator" className="button button-outline">
                Rental yield calculator
              </a>
            </div>
          </div>

          {guideHtml && (
            <div
              className="prose-custom mt-12 max-w-2xl"
              dangerouslySetInnerHTML={{ __html: guideHtml }}
            />
          )}

          <section className="mt-14 rounded-[20px] bg-sand p-7 md:p-10">
            <p className="eyebrow">Compare live listings</p>
            <h2 className="font-display mt-3 text-[26px] font-semibold tracking-[-0.04em]">
              See what {city.display} rentals actually look like right now.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-ink/60">
              Society guides tell you what an area is like, {" "}
              <a
                href={cityMilkiyatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-ink underline underline-offset-4"
              >
                Milkiyat&apos;s {city.display} listings page
              </a>{" "}
              shows the live files: current rentals, prices and availability
              across {city.display} societies.
            </p>
          </section>

          {featured.length > 0 && (
            <section className="mt-14">
              <p className="eyebrow">Start here</p>
              <h2 className="font-display mt-3 text-[30px] font-semibold tracking-[-0.04em]">
                Most-searched {city.display} localities.
              </h2>
              <div className="mt-8 grid gap-x-10 gap-y-7 md:grid-cols-2 lg:grid-cols-3">
                {featured.map(locality => (
                  <LocalityCard
                    key={locality.slug}
                    locality={locality}
                    citySlug={city.slug}
                  />
                ))}
              </div>
            </section>
          )}

          {societies.length > 0 && (
            <section className="mt-16">
              <p className="eyebrow">Housing societies</p>
              <h2 className="font-display mt-3 text-[30px] font-semibold tracking-[-0.04em]">
                {societies.length} societies in {city.display}.
              </h2>
              <div className="mt-8 grid gap-x-10 gap-y-7 md:grid-cols-2 lg:grid-cols-3">
                {societies.map(locality => (
                  <LocalityCard
                    key={locality.slug}
                    locality={locality}
                    citySlug={city.slug}
                  />
                ))}
              </div>
            </section>
          )}

          {areas.length > 0 && (
            <section className="mt-16">
              <p className="eyebrow">Localities &amp; areas</p>
              <h2 className="font-display mt-3 text-[30px] font-semibold tracking-[-0.04em]">
                {areas.length} areas and localities.
              </h2>
              <div className="mt-8 grid gap-x-10 gap-y-7 md:grid-cols-2 lg:grid-cols-3">
                {areas.map(locality => (
                  <LocalityCard
                    key={locality.slug}
                    locality={locality}
                    citySlug={city.slug}
                  />
                ))}
              </div>
            </section>
          )}
        </div>

        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Place",
            name: city.display,
            description: `Housing societies and localities in ${city.display}, Pakistan.`,
            url: `${siteUrl}/cities/${city.slug}`,
            containedInPlace: {
              "@type": "Country",
              name: "Pakistan",
            },
          }}
        />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: `Societies and areas in ${city.display}`,
            numberOfItems: city.localities.length,
            itemListElement: city.localities.map((locality, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: locality.name,
              url: `${siteUrl}${localityPath(city.slug, locality.slug)}`,
            })),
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
        <BreadcrumbJsonLd
          items={[
            { name: "Home", url: siteUrl },
            { name: "Cities", url: `${siteUrl}/cities` },
            { name: city.display, url: `${siteUrl}/cities/${city.slug}` },
          ]}
        />
      </main>
      <SiteFooter />
    </>
  );
}
