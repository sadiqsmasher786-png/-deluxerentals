import Providers from "../providers";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { articles, contentPath, tools } from "@/lib/site-data";
import { getMdxArticle, getMdxSlugs, sectionForKind } from "@/lib/mdx";
import { milkiyat } from "@/lib/partners";
import { siteBrand } from "@shared/site-brand";
import { BreadcrumbJsonLd, JsonLd } from "../lib/json-ld";
import { siteUrl } from "../lib/site-config";

const contentSections = ["articles", "guides", "reports", "areas"] as const;

function matchesSection(kind: string, section: string) {
  return sectionForKind(kind) === section;
}

export async function generateStaticParams() {
  const published = await Promise.all((await getMdxSlugs()).map((slug) => getMdxArticle(slug)));
  return published
    .filter((item): item is NonNullable<typeof item> => Boolean(item))
    .map((item) => ({ slug: [sectionForKind(item.kind), item.slug] }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug?: string[] }> }): Promise<Metadata> {
  const segments = (await params).slug ?? [];
  if (segments.length === 1 && segments[0] === "reports") {
    return {
      title: "Pakistan property statistics",
      description: "Illustrative desk figures for prices, rents and yields across Pakistan’s main cities.",
      alternates: { canonical: "/reports" },
      openGraph: {
        type: "website",
        title: "Pakistan property statistics",
        description: "Illustrative desk figures for prices, rents and yields across Pakistan’s main cities.",
        url: "/reports",
      },
    };
  }
  if (segments[0] === "tools" && segments[1]) {
    const tool = tools.find((entry) => entry.slug === segments[1]);
    return tool ? { title: tool.name, description: tool.description, alternates: { canonical: `/tools/${tool.slug}` } } : {};
  }
  if (segments.length !== 2 || !contentSections.includes(segments[0] as (typeof contentSections)[number])) return {};
  const item = await getMdxArticle(segments[1]);
  if (!item || !matchesSection(item.kind, segments[0])) return {};
  const canonical = `/${segments[0]}/${item.slug}`;
  return {
    title: item.title,
    description: item.description,
    alternates: { canonical },
    openGraph: { type: "article", title: item.title, description: item.description, url: canonical, publishedTime: item.date, authors: [item.author] },
  };
}

export default async function Page({ params }: { params: Promise<{ slug?: string[] }> }) {
  const segments = (await params).slug ?? [];
  if (segments.length === 1 && segments[0] === "reports") {
    const statistics = [
      ["Typical Islamabad house ask", "PKR 4.8 cr", "uneven", "established F/G pockets"],
      ["Typical city apartment rent", "PKR 85,000", "+ tenant depth", "varies sharply by building"],
      ["Gross yield, ready stock", "4–7%", "pocket-specific", "before vacancy and dues"],
      ["Useful shortlist size", "3 files", "same pocket", "beats 20 WhatsApp forwards"],
    ];
    return (
      <main className="min-h-screen bg-ivory text-ink">
        <article className="container py-16 md:py-24">
          <nav aria-label="Breadcrumb" className="mb-10 text-sm text-ink/55"><a href="/">Home</a> <span aria-hidden="true">/</span> <span>Reports</span></nav>
          <header className="max-w-3xl"><p className="eyebrow">Research desk</p><h1 className="display-heading mt-5">Pakistan property statistics at a glance.</h1><p className="mt-6 text-lg leading-8 text-ink/65">Illustrative desk figures for how we talk about prices, rents and yields — not an official index.</p></header>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{statistics.map(([label, value, change, detail]) => <section className="admin-card" key={label}><p className="text-xs font-semibold uppercase tracking-[.12em] text-ink/45">{label}</p><p className="font-display mt-5 text-[38px] font-semibold tracking-[-.06em]">{value}</p><p className="mt-3 text-sm font-semibold text-coral">{change}</p><p className="mt-1 text-xs text-ink/45">{detail}</p></section>)}</div>
          <section className="mt-12 rounded-[20px] bg-sand p-7 md:p-10">
            <p className="eyebrow">How to read this</p>
            <h2 className="font-display mt-3 text-[32px] font-semibold tracking-[-.05em]">Context matters more than one headline number.</h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-ink/60">These indicators are a starting point for research, not financial advice. Compare them with current files on <a href={milkiyat.url} target="_blank" rel="noopener noreferrer">{milkiyat.name}</a> and the practical guidance in our articles.</p>
          </section>
        </article>
        <JsonLd data={{ "@context": "https://schema.org", "@type": "Dataset", name: `${siteBrand.name} Pakistan property statistics`, description: "Illustrative property price, rent and yield indicators for Pakistan.", url: `${siteUrl}/reports`, creator: { "@type": "Organization", name: siteBrand.name, url: siteUrl } }} />
      </main>
    );
  }
  const tool = segments[0] === "tools" && segments[1] ? tools.find((entry) => entry.slug === segments[1]) : null;
  if (tool) {
    return (
      <>
        <JsonLd data={{ "@context": "https://schema.org", "@type": "SoftwareApplication", name: tool.name, description: tool.description, applicationCategory: "FinanceApplication", operatingSystem: "Web", offers: { "@type": "Offer", price: "0", priceCurrency: "PKR" } }} />
        <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [{ "@type": "Question", name: `What does the ${tool.name} calculate?`, acceptedAnswer: { "@type": "Answer", text: `${tool.description} It is an educational estimate, not financial advice.` } }, { "@type": "Question", name: "Are these calculator results financial advice?", acceptedAnswer: { "@type": "Answer", text: "No. Use the result as a starting point and verify assumptions with a qualified professional." } }] }} />
        <Providers />
      </>
    );
  }
  const item = segments.length === 2 && contentSections.includes(segments[0] as (typeof contentSections)[number]) ? await getMdxArticle(segments[1]) : null;
  if (item && !matchesSection(item.kind, segments[0])) return <Providers />;
  if (segments.length === 2 && !item && articles.some((article) => article.slug === segments[1])) notFound();
  if (!item) return <Providers />;

  const section = segments[0];
  const canonical = `${siteUrl}${contentPath({ kind: item.kind as "Article" | "Guide" | "Report" | "Area guide", slug: item.slug })}`;
  return (
    <main className="min-h-screen bg-ivory text-ink">
      <article className="container py-16 md:py-24">
        <nav aria-label="Breadcrumb" className="mb-10 text-sm text-ink/55"><a href="/">Home</a> <span aria-hidden="true">/</span> <a href={`/${section}`}>{item.kind}s</a> <span aria-hidden="true">/</span> <span>{item.title}</span></nav>
        <header className="mx-auto max-w-3xl">
          <p className="eyebrow">{item.kind} · {item.category}</p>
          <h1 className="display-heading mt-5">{item.title}</h1>
          <p className="mt-6 text-lg leading-8 text-ink/65">{item.description}</p>
          <p className="mt-6 border-y border-ink/10 py-4 text-sm text-ink/55">By {item.author} · Published {item.date}</p>
        </header>
        <div className="prose-custom mx-auto mt-12 max-w-2xl" dangerouslySetInnerHTML={{ __html: item.html }} />
      </article>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: item.title, description: item.description, author: { "@type": "Person", name: item.author }, datePublished: item.date, dateModified: item.date, mainEntityOfPage: canonical, publisher: { "@type": "Organization", name: siteBrand.name, url: siteUrl } }} />
      <BreadcrumbJsonLd items={[{ name: "Home", url: siteUrl }, { name: item.kind, url: `${siteUrl}/${section}` }, { name: item.title, url: canonical }]} />
    </main>
  );
}
