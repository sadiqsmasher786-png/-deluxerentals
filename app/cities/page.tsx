import type { Metadata } from "next";
import Image from "next/image";
import { SiteFooter, SiteHeader } from "../components/site-chrome";
import { BreadcrumbJsonLd, JsonLd } from "../lib/json-ld";
import { siteUrl } from "../lib/site-config";
import { listCities } from "../lib/localities";
import { siteBrand } from "@shared/site-brand";

export const metadata: Metadata = {
  title: "Pakistan cities and housing societies",
  description:
    "City-by-city guides to Pakistan's housing societies and localities, what each area is like to rent in, and how to compare options before you sign.",
  alternates: { canonical: "/cities" },
  openGraph: {
    type: "website",
    title: "Pakistan cities and housing societies",
    description:
      "City-by-city guides to Pakistan's housing societies and localities for renters.",
    url: "/cities",
  },
};

export default async function CitiesPage() {
  const cities = await listCities();
  const total = cities.reduce((sum, city) => sum + city.count, 0);

  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-ivory text-ink">
        <div className="container py-14 md:py-20">
          <div className="max-w-2xl">
            <nav aria-label="Breadcrumb" className="mb-8 text-sm text-ink/55">
              <a href="/">Home</a> <span aria-hidden="true">/</span>{" "}
              <span>Cities</span>
            </nav>
            <p className="eyebrow">Cities &amp; societies</p>
            <h1 className="display-heading mt-5">
              Pakistan cities and housing societies, one city at a time.
            </h1>
            <p className="mt-5 text-[16px] leading-7 text-ink/60">
              Locality-by-locality notes on what it is actually like to rent in{" "}
              {cities.length} Pakistani cities, {total.toLocaleString()} areas
              and housing societies covered, with practical checks for tenants.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {cities.map(city => (
              <a
                key={city.slug}
                href={`/cities/${city.slug}`}
                className="admin-card admin-card--flush group block overflow-hidden transition-shadow hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand">
                  {city.image ? (
                    <Image
                      src={city.image}
                      alt={`${city.display}, Pakistan`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-ink/5">
                      <span className="font-display text-5xl font-semibold text-ink/15">
                        {city.display.charAt(0)}
                      </span>
                    </div>
                  )}
                  <span className="absolute bottom-3 left-3 rounded-full bg-ink/80 px-3 py-1 text-[11px] font-semibold text-ivory backdrop-blur-sm">
                    {city.count.toLocaleString()} localities
                  </span>
                </div>
                <div className="flex items-start justify-between gap-4 p-5">
                  <div>
                    <h2 className="font-display text-[24px] font-semibold tracking-[-0.03em] transition-colors group-hover:text-coral">
                      {city.display}
                    </h2>
                    <p className="mt-1.5 text-sm leading-6 text-ink/55">
                      {city.societies} societies · {city.areas} areas
                    </p>
                  </div>
                  <span className="circle-arrow shrink-0" aria-hidden="true">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M7 17 17 7M8 7h9v9" />
                    </svg>
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
              {
                "@type": "ListItem",
                position: 2,
                name: "Cities",
                item: `${siteUrl}/cities`,
              },
            ],
          }}
        />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: `${siteBrand.name} city guides`,
            numberOfItems: cities.length,
            itemListElement: cities.map((city, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: city.display,
              url: `${siteUrl}/cities/${city.slug}`,
            })),
          }}
        />
      </main>
      <SiteFooter />
    </>
  );
}
