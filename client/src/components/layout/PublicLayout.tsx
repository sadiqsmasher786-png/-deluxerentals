import { useState } from "react";
import { Link, useLocation } from "wouter";
import { ArrowUpRight, ChevronRight, Menu, Search, X } from "lucide-react";
import { primaryNav } from "@/config/navigation";
import { siteBrand } from "@shared/site-brand";
import { milkiyat } from "@/lib/partners";
import { tools } from "@/lib/site-data";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3 group" aria-label={`${siteBrand.name} home`}>
      <span className="brand-mark">{siteBrand.mark}</span>
      <span className="font-display text-[20px] font-semibold tracking-[-0.04em]">{siteBrand.name}</span>
    </Link>
  );
}

function PublicHeader() {
  const [open, setOpen] = useState(false);
  useLocation();
  return (
    <header className={`site-header ${open ? "menu-open" : ""}`}>
      <div className="container flex h-[76px] items-center justify-between gap-6">
        <Logo />
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {primaryNav.map(([label, href]) => (
            <Link key={href} href={href} className="nav-link">
              {label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <Link href="/search" className="icon-button" aria-label="Search">
            <Search size={19} />
          </Link>
          <Link href="/login" className="nav-link">
            Sign in
          </Link>
          <Link href="/about" className="button button-dark">
            About us <ArrowUpRight size={16} />
          </Link>
        </div>
        <button
          className="icon-button mobile-menu-toggle md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open && (
        <div className="mobile-menu mobile-menu-panel md:hidden">
          <div className="container grid gap-3 py-5">
            {primaryNav.map(([label, href]) => (
              <Link onClick={() => setOpen(false)} key={href} href={href} className="mobile-nav-link">
                {label}
                <ChevronRight size={17} />
              </Link>
            ))}
            <Link onClick={() => setOpen(false)} href="/search" className="mobile-nav-link">
              Search
              <ChevronRight size={17} />
            </Link>
            <Link onClick={() => setOpen(false)} href="/login" className="mobile-nav-link">
              Sign in
              <ChevronRight size={17} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

function FooterColumn({ title, links }: { title: string; links: string[][] }) {
  return (
    <div>
      <p className="eyebrow text-ivory/45">{title}</p>
      <div className="mt-4 grid gap-3">
        {links.map(([label, href]) => {
          const external = href.startsWith("http://") || href.startsWith("https://");
          const className = "text-sm text-ivory/70 transition-colors hover:text-white";
          return external ? (
            <a key={href} href={href} target="_blank" rel="noopener noreferrer" className={className}>
              {label}
            </a>
          ) : (
            <Link key={href} href={href} className={className}>
              {label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-ink text-ivory">
      <div className="container grid gap-12 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-6 text-ivory/60">
            {siteBrand.name} is your rental desk for Pakistan — guides for tenants and landlords,
            society notes, and tools hosted at {siteBrand.domain}.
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
            ["Admin login", "/admin"],
          ]}
        />
        <FooterColumn title="Tools" links={tools.map(tool => [tool.name, `/tools/${tool.slug}`])} />
      </div>
      <div className="container flex flex-col justify-between gap-3 border-t border-ivory/10 py-5 text-xs text-ivory/50 md:flex-row">
        <span>© 2026 {siteBrand.name}. {siteBrand.domain}</span>
        <span>Privacy · Terms · Editorial policy</span>
      </div>
    </footer>
  );
}

export function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-ivory text-ink">
      <PublicHeader />
      {children}
      <Footer />
    </div>
  );
}
