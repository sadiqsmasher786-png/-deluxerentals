import Providers from "../providers";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { articles, contentPath, tools } from "@/lib/site-data";
import { getMdxArticle, getMdxSlugs, sectionForKind } from "@/lib/mdx";
import { milkiyat } from "@/lib/partners";
import { siteBrand } from "@shared/site-brand";
import { BreadcrumbJsonLd, JsonLd } from "../lib/json-ld";
import { siteUrl } from "../lib/site-config";
import { SiteFooter, SiteHeader } from "../components/site-chrome";

const contentSections = ["articles", "guides", "reports", "areas"] as const;
const spaSections = ["articles", "guides", "areas", "tools"] as const;
const spaPages = [
  "about",
  "contact",
  "search",
  "login",
  "admin",
  "404",
] as const;

const listingMetadata: Record<string, { title: string; description: string }> =
  {
    articles: {
      title: "Pakistan property articles",
      description:
        "Reporting and explainers on buying, renting, investing and the forces shaping Pakistan’s property markets.",
    },
    guides: {
      title: "Pakistan property guides",
      description:
        "Step-by-step guides for the big property decisions — from first-home checklists to buying from abroad.",
    },
    areas: {
      title: "Pakistan area guides",
      description:
        "Street-level notes on Islamabad, Lahore and Karachi neighbourhoods for buyers and renters.",
    },
    tools: {
      title: "Free property calculators",
      description:
        "Transparent calculators for rental yield, affordability, mortgages and ROI — with the assumptions left visible.",
    },
  };

const pageMetadata: Record<string, { title: string; description: string }> = {
  "": {
    title: siteBrand.titleDefault,
    description: siteBrand.description,
  },
  about: {
    title: `About ${siteBrand.name}`,
    description: `${siteBrand.name} publishes independent rental guides, society block notes and property calculators for tenants and landlords in Pakistan.`,
  },
  contact: {
    title: "Contact",
    description: `Reach the ${siteBrand.name} editorial team — we read every note, especially the specific ones.`,
  },
  search: {
    title: "Search",
    description: `Search ${siteBrand.name} articles, guides, area notes and tools.`,
  },
};

function matchesSection(kind: string, section: string) {
  return sectionForKind(kind) === section;
}

function isContentSection(
  segment: string
): segment is (typeof contentSections)[number] {
  return (contentSections as readonly string[]).includes(segment);
}

async function getPublishedArticles() {
  const slugs = await getMdxSlugs();
  const items = await Promise.all(slugs.map(slug => getMdxArticle(slug)));
  return items.filter((item): item is NonNullable<typeof item> =>
    Boolean(item)
  );
}

function readingTime(html: string) {
  const words = html
    .replace(/<[^>]+>/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}

export async function generateStaticParams() {
  const published = await getPublishedArticles();
  return published.map(item => ({
    slug: [sectionForKind(item.kind), item.slug],
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}): Promise<Metadata> {
  const segments = (await params).slug ?? [];

  if (segments.length === 0) {
    return {
      title: { absolute: siteBrand.titleDefault },
      description: siteBrand.description,
      alternates: { canonical: "/" },
      openGraph: {
        type: "website",
        siteName: siteBrand.name,
        title: siteBrand.titleDefault,
        description: siteBrand.description,
        url: "/",
      },
    };
  }

  if (segments.length === 1 && segments[0] === "reports") {
    return {
      title: "Pakistan property statistics",
      description:
        "Illustrative desk figures for prices, rents and yields across Pakistan’s main cities.",
      alternates: { canonical: "/reports" },
      openGraph: {
        type: "website",
        title: "Pakistan property statistics",
        description:
          "Illustrative desk figures for prices, rents and yields across Pakistan’s main cities.",
        url: "/reports",
      },
    };
  }

  if (
    segments.length === 1 &&
    isContentSection(segments[0]) &&
    segments[0] !== "reports"
  ) {
    const meta = listingMetadata[segments[0]];
    if (meta) {
      return {
        title: meta.title,
        description: meta.description,
        alternates: { canonical: `/${segments[0]}` },
        openGraph: {
          type: "website",
          title: meta.title,
          description: meta.description,
          url: `/${segments[0]}`,
        },
      };
    }
  }

  if (segments.length === 1 && segments[0] in pageMetadata) {
    const meta = pageMetadata[segments[0]];
    const noindex =
      segments[0] === "search"
        ? { robots: { index: false, follow: true } }
        : {};
    return {
      title: meta.title,
      description: meta.description,
      alternates: { canonical: `/${segments[0]}` },
      openGraph: {
        type: "website",
        title: meta.title,
        description: meta.description,
        url: `/${segments[0]}`,
      },
      ...noindex,
    };
  }

  if (segments[0] === "tools" && segments.length === 1) {
    const meta = listingMetadata.tools;
    return {
      title: meta.title,
      description: meta.description,
      alternates: { canonical: "/tools" },
      openGraph: {
        type: "website",
        title: meta.title,
        description: meta.description,
        url: "/tools",
      },
    };
  }

  if (segments[0] === "tools" && segments.length === 2) {
    const tool = tools.find(entry => entry.slug === segments[1]);
    if (!tool) return {};
    return {
      title: tool.name,
      description: tool.description,
      alternates: { canonical: `/tools/${tool.slug}` },
      openGraph: {
        type: "website",
        title: tool.name,
        description: tool.description,
        url: `/tools/${tool.slug}`,
      },
    };
  }

  if (segments.length === 2 && isContentSection(segments[0])) {
    const item = await getMdxArticle(segments[1]);
    if (!item || !matchesSection(item.kind, segments[0])) return {};
    const canonical = `/${segments[0]}/${item.slug}`;
    return {
      title: item.title,
      description: item.description,
      alternates: { canonical },
      openGraph: {
        type: "article",
        title: item.title,
        description: item.description,
        url: canonical,
        publishedTime: item.date,
        authors: [item.author],
      },
    };
  }

  return {};
}

function ReportsPage() {
  const statistics = [
    [
      "Typical Islamabad house ask",
      "PKR 4.8 cr",
      "uneven",
      "established F/G pockets",
    ],
    [
      "Typical city apartment rent",
      "PKR 85,000",
      "+ tenant depth",
      "varies sharply by building",
    ],
    [
      "Gross yield, ready stock",
      "4–7%",
      "pocket-specific",
      "before vacancy and dues",
    ],
    [
      "Useful shortlist size",
      "3 files",
      "same pocket",
      "beats 20 WhatsApp forwards",
    ],
  ];
  return (
    <main className="min-h-screen bg-ivory text-ink">
      <article className="container py-16 md:py-24">
        <nav aria-label="Breadcrumb" className="mb-10 text-sm text-ink/55">
          <a href="/">Home</a> <span aria-hidden="true">/</span>{" "}
          <span>Reports</span>
        </nav>
        <header className="max-w-3xl">
          <p className="eyebrow">Research desk</p>
          <h1 className="display-heading mt-5">
            Pakistan property statistics at a glance.
          </h1>
          <p className="mt-6 text-lg leading-8 text-ink/65">
            Illustrative desk figures for how we talk about prices, rents and
            yields — not an official index.
          </p>
        </header>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {statistics.map(([label, value, change, detail]) => (
            <section className="admin-card" key={label}>
              <p className="text-xs font-semibold uppercase tracking-[.12em] text-ink/45">
                {label}
              </p>
              <p className="font-display mt-5 text-[38px] font-semibold tracking-[-.06em]">
                {value}
              </p>
              <p className="mt-3 text-sm font-semibold text-coral">{change}</p>
              <p className="mt-1 text-xs text-ink/45">{detail}</p>
            </section>
          ))}
        </div>
        <section className="mt-12 rounded-[20px] bg-sand p-7 md:p-10">
          <p className="eyebrow">How to read this</p>
          <h2 className="font-display mt-3 text-[32px] font-semibold tracking-[-.05em]">
            Context matters more than one headline number.
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-ink/60">
            These indicators are a starting point for research, not financial
            advice. Compare them with current files on{" "}
            <a href={milkiyat.url} target="_blank" rel="noopener noreferrer">
              {milkiyat.name}
            </a>{" "}
            and the practical guidance in our articles.
          </p>
        </section>
      </article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Dataset",
          name: `${siteBrand.name} Pakistan property statistics`,
          description:
            "Illustrative property price, rent and yield indicators for Pakistan.",
          url: `${siteUrl}/reports`,
          creator: {
            "@type": "Organization",
            name: siteBrand.name,
            url: siteUrl,
          },
        }}
      />
    </main>
  );
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const segments = (await params).slug ?? [];

  if (segments.length === 1 && segments[0] === "reports") {
    return (
      <>
        <SiteHeader />
        <ReportsPage />
        <SiteFooter />
      </>
    );
  }

  const tool =
    segments[0] === "tools" && segments.length === 2
      ? tools.find(entry => entry.slug === segments[1])
      : null;
  if (segments[0] === "tools" && segments.length === 2 && !tool) notFound();
  if (tool) {
    return (
      <>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: tool.name,
            description: tool.description,
            applicationCategory: "FinanceApplication",
            operatingSystem: "Web",
            offers: { "@type": "Offer", price: "0", priceCurrency: "PKR" },
          }}
        />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: `What does the ${tool.name} calculate?`,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: `${tool.description} It is an educational estimate, not financial advice.`,
                },
              },
              {
                "@type": "Question",
                name: "Are these calculator results financial advice?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. Use the result as a starting point and verify assumptions with a qualified professional.",
                },
              },
            ],
          }}
        />
        <Providers />
      </>
    );
  }

  const item =
    segments.length === 2 && isContentSection(segments[0])
      ? await getMdxArticle(segments[1])
      : null;
  if (item && !matchesSection(item.kind, segments[0])) return <Providers />;
  if (
    segments.length === 2 &&
    !item &&
    articles.some(article => article.slug === segments[1])
  )
    notFound();
  if (!item) {
    const knownSpa =
      segments.length === 0 ||
      (segments.length === 1 &&
        ((spaSections as readonly string[]).includes(segments[0]) ||
          (spaPages as readonly string[]).includes(segments[0])));
    if (!knownSpa) notFound();
    return <Providers />;
  }

  const section = segments[0];
  const canonical = `${siteUrl}${contentPath({ kind: item.kind as "Article" | "Guide" | "Report" | "Area guide", slug: item.slug })}`;
  const allArticles = await getPublishedArticles();
  const related = [
    ...allArticles.filter(
      entry =>
        entry.slug !== item.slug && sectionForKind(entry.kind) === section
    ),
    ...allArticles.filter(
      entry =>
        entry.slug !== item.slug && sectionForKind(entry.kind) !== section
    ),
  ].slice(0, 3);

  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-ivory text-ink">
        <article className="container py-16 md:py-24">
          <nav aria-label="Breadcrumb" className="mb-10 text-sm text-ink/55">
            <a href="/">Home</a> <span aria-hidden="true">/</span>{" "}
            <a href={`/${section}`}>{item.kind}s</a>{" "}
            <span aria-hidden="true">/</span> <span>{item.title}</span>
          </nav>
          <header className="mx-auto max-w-3xl">
            <p className="eyebrow">
              {item.kind} · {item.category}
            </p>
            <h1 className="display-heading mt-5">{item.title}</h1>
            <p className="mt-6 text-lg leading-8 text-ink/65">
              {item.description}
            </p>
            <p className="mt-6 border-y border-ink/10 py-4 text-sm text-ink/55">
              By {item.author} · Published {item.date} ·{" "}
              {readingTime(item.html)}
            </p>
          </header>
          <div
            className="prose-custom mx-auto mt-12 max-w-2xl"
            dangerouslySetInnerHTML={{ __html: item.html }}
          />
        </article>
        {related.length > 0 && (
          <section className="container pb-20">
            <div className="mx-auto max-w-2xl border-t border-ink/10 pt-12">
              <p className="eyebrow">Keep reading</p>
              <h2 className="font-display mt-3 text-[32px] font-semibold tracking-[-0.05em]">
                Related notes from the desk.
              </h2>
              <div className="mt-8 grid gap-6">
                {related.map(entry => (
                  <a
                    key={entry.slug}
                    href={`/${sectionForKind(entry.kind)}/${entry.slug}`}
                    className="group block border-b border-ink/10 pb-6"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/45">
                      {entry.kind} · {entry.category}
                    </p>
                    <h3 className="font-display mt-2 text-[22px] font-semibold leading-[1.15] tracking-[-0.03em] transition-colors group-hover:text-coral">
                      {entry.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-ink/55">
                      {entry.description}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Article",
            headline: item.title,
            description: item.description,
            author: { "@type": "Person", name: item.author },
            datePublished: item.date,
            dateModified: item.date,
            mainEntityOfPage: canonical,
            publisher: {
              "@type": "Organization",
              name: siteBrand.name,
              url: siteUrl,
            },
          }}
        />
        <BreadcrumbJsonLd
          items={[
            { name: "Home", url: siteUrl },
            { name: item.kind, url: `${siteUrl}/${section}` },
            { name: item.title, url: canonical },
          ]}
        />
      </main>
      <SiteFooter />
    </>
  );
}
