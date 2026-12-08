import { siteBrand } from "../lib/site-brand";
import { tools } from "@/lib/site-data";
import { milkiyat } from "@/lib/partners";

const navLinks = [
  ["Articles", "/articles"],
  ["Guides", "/guides"],
  ["Cities", "/cities"],
  ["Areas", "/areas"],
  ["Reports", "/reports"],
  ["Tools", "/tools"],
] as const;

function Logo() {
  return (
    <a
      href="/"
      className="flex items-center gap-3"
      aria-label={`${siteBrand.name} home`}
    >
      <span className="brand-mark">{siteBrand.mark}</span>
      <span className="font-display text-[20px] font-semibold tracking-[-0.04em]">
        {siteBrand.name}
      </span>
    </a>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container flex h-[76px] items-center justify-between gap-6">
        <Logo />
        <nav
          className="hidden items-center gap-7 md:flex"
          aria-label="Primary navigation"
        >
          {navLinks.map(([label, href]) => (
            <a key={href} href={href} className="nav-link">
              {label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <a href="/search" className="icon-button" aria-label="Search">
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </a>
          <a href="/login" className="nav-link">
            Sign in
          </a>
          <a href="/about" className="button button-dark">
            About us
          </a>
        </div>
        <details className="mobile-menu md:hidden">
          <summary className="icon-button" aria-label="Toggle navigation">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </summary>
          <div className="mobile-menu-panel absolute left-0 right-0 top-[76px] border-b border-ink/10 bg-ivory">
            <div className="container grid gap-1 py-4">
              {[
                ...navLinks,
                ["Search", "/search"],
                ["Sign in", "/login"],
                ["About", "/about"],
              ].map(([label, href]) => (
                <a key={href} href={href} className="mobile-nav-link">
                  {label}
                </a>
              ))}
            </div>
          </div>
        </details>
      </div>
    </header>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: Array<[string, string]>;
}) {
  return (
    <div>
      <p className="eyebrow text-ivory/45">{title}</p>
      <div className="mt-4 grid gap-3">
        {links.map(([label, href]) => {
          const external =
            href.startsWith("http://") || href.startsWith("https://");
          return external ? (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-ivory/70 transition-colors hover:text-white"
            >
              {label}
            </a>
          ) : (
            <a
              key={href}
              href={href}
              className="text-sm text-ivory/70 transition-colors hover:text-white"
            >
              {label}
            </a>
          );
        })}
      </div>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-ink/10 bg-ink text-ivory">
      <div className="container grid gap-12 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-6 text-ivory/60">
            {siteBrand.name} is your rental desk for Pakistan, guides for
            tenants and landlords, society notes, and tools hosted at{" "}
            {siteBrand.domain}.
          </p>
          <a
            href={milkiyat.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex text-sm text-ivory/70 transition-colors hover:text-white"
          >
            Browse live rentals on {milkiyat.name}
          </a>
        </div>
        <FooterColumn
          title="Explore"
          links={[
            ["Articles", "/articles"],
            ["Guides", "/guides"],
            ["Cities & societies", "/cities"],
            ["Society index", "/societies"],
            ["Areas", "/areas"],
            ["Reports", "/reports"],
          ]}
        />
        <FooterColumn
          title="Company"
          links={[
            ["About", "/about"],
            ["Contact", "/contact"],
            ["Milkiyat marketplace", milkiyat.url],
            ["Admin login", "/login"],
          ]}
        />
        <FooterColumn
          title="Tools"
          links={tools.map(tool => [tool.name, `/tools/${tool.slug}`])}
        />
      </div>
      <div className="container flex flex-col justify-between gap-3 border-t border-ivory/10 py-5 text-xs text-ivory/50 md:flex-row">
        <span>
          © 2026 {siteBrand.name}. {siteBrand.domain}
        </span>
        <span>
          <a href="/about" className="transition-colors hover:text-white">
            Privacy
          </a>
          {" · "}
          <a href="/contact" className="transition-colors hover:text-white">
            Terms
          </a>
          {" · "}
          <a href="/about" className="transition-colors hover:text-white">
            Editorial policy
          </a>
        </span>
      </div>
    </footer>
  );
}
