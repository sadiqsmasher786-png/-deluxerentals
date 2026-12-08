import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "../components/site-chrome";
import { BreadcrumbJsonLd } from "../lib/json-ld";
import { siteUrl } from "../lib/site-config";
import { getCity, listCities, localityPath } from "../lib/localities";

export const metadata: Metadata = {
  title: "Housing societies and localities in Pakistan",
  description:
    "Browse society and locality rental guides across Pakistan, what each area is like, what it costs to rent, and what tenants should check.",
  alternates: { canonical: "/societies" },
};

export default async function SocietiesPage() {
  const cities = await listCities();
  const sections = await Promise.all(
    cities.map(async city => ({ index: city, data: await getCity(city.slug) }))
  );

  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-ivory text-ink">
        <div className="container py-14 md:py-20">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-ink/55">
            <a href="/">Home</a> <span aria-hidden="true">/</span>{" "}
            <span>Societies</span>
          </nav>
          <div className="max-w-2xl">
            <p className="eyebrow">Society guides</p>
            <h1 className="display-heading mt-5">
              Housing societies and localities across Pakistan.
            </h1>
            <p className="mt-5 text-[16px] leading-7 text-ink/60">
              Every guide below is written for renters, what the society or
              area is, how daily life works, and what to verify before you sign
              a lease.
            </p>
          </div>

          {sections.map(({ index, data }) =>
            data ? (
              <section key={index.slug} className="mt-14">
                <h2 className="font-display text-[26px] font-semibold tracking-[-0.04em]">
                  <a href={`/cities/${data.slug}`} className="hover:text-coral">
                    {data.display}
                  </a>
                  <span className="ml-3 text-sm font-normal text-ink/45">
                    {data.localities.length} localities
                  </span>
                </h2>
                <div className="mt-5 grid gap-x-10 gap-y-4 md:grid-cols-2 lg:grid-cols-3">
                  {data.localities.map(locality => (
                    <a
                      key={locality.slug}
                      href={localityPath(data.slug, locality.slug)}
                      className="text-sm leading-6 text-ink/70 transition-colors hover:text-coral"
                    >
                      {locality.name}
                    </a>
                  ))}
                </div>
              </section>
            ) : null
          )}
        </div>
        <BreadcrumbJsonLd
          items={[
            { name: "Home", url: siteUrl },
            { name: "Societies", url: `${siteUrl}/societies` },
          ]}
        />
      </main>
      <SiteFooter />
    </>
  );
}
