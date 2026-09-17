import "./globals.css";
import type { Metadata } from "next";
import { JsonLd } from "./lib/json-ld";
import { siteBrand } from "./lib/site-brand";
import { siteUrl } from "./lib/site-config";

const safeSiteUrl = siteUrl && siteUrl.trim() !== "" ? siteUrl : "http://localhost:3000";

function getValidMetadataBase(): URL {
  try {
    return new URL(safeSiteUrl);
  } catch {
    return new URL("http://localhost:3000");
  }
}

export const metadata: Metadata = {
  metadataBase: getValidMetadataBase(),
  title: {
    default: siteBrand.titleDefault,
    template: siteBrand.titleTemplate,
  },
  description: siteBrand.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: siteBrand.name,
    title: siteBrand.titleDefault,
    description: siteBrand.description,
    url: safeSiteUrl,
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="bg-background text-foreground antialiased">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6">{children}</div>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: siteBrand.name,
            url: safeSiteUrl,
            description: siteBrand.description,
            potentialAction: {
              "@type": "SearchAction",
              target: `${safeSiteUrl}/search?query={search_term_string}`,
              "query-input": "required name=search_term_string",
            },
          }}
        />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            name: siteBrand.name,
            url: safeSiteUrl,
            description: `${siteBrand.name} — rental guides and property tools at ${siteBrand.domain}.`,
          }}
        />
      </body>
    </html>
  );
}
