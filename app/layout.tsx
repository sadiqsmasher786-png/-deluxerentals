import "./globals.css";
import type { Metadata } from "next";
import { JsonLd } from "./lib/json-ld";
import { siteUrl } from "./lib/site-config";

// Safe URL fallback ensure karne ke liye helper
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
    default: "Estate Insights | Property research, guides and tools",
    template: "%s | Estate Insights",
  },
  description: "Independent Pakistan property research, neighbourhood guides and free calculators for buyers, renters and overseas families.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Estate Insights",
    title: "Estate Insights | Property research, guides and tools",
    description: "Independent Pakistan property research, neighbourhood guides and free calculators for buyers, renters and overseas families.",
    url: safeSiteUrl,
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="bg-background text-foreground antialiased">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6">
          {children}
        </div>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "Estate Insights",
            url: safeSiteUrl,
            description: "Independent Pakistan property research and decision tools.",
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
            name: "Estate Insights",
            url: safeSiteUrl,
            description: "Editorial research desk for Pakistan property decisions, published alongside the Milkiyat marketplace.",
          }}
        />
      </body>
    </html>
  );
}