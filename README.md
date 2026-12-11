# Delux Rentals

**deluxerentals.online** — Pakistan property rental guides, society block notes, and practical tools for tenants and landlords. The public site is Next.js. When a piece needs live inventory, it cites [Milkiyat](https://milkiyat.com/).

## Repository layout

```text
app/                      Next.js App Router, metadata, sitemap, robots
  lib/                    Site URL, brand, and JSON-LD helpers
client/src/               Public UI (pages, layout, editorial components)
  components/layout/      Header, footer, public shell
  components/content/     Cards reused across listings
  config/                 Navigation and site brand
  lib/                    Content catalog, MDX, partners
  pages/                  Route screens
server/                   Express + tRPC + Prisma access
shared/                   Shared types, brand, constants
content/articles/         Canonical long-form MDX (SSR source)
prisma/                   Schema for Neon PostgreSQL
scripts/                  Operator CLI (admin create)
services/editorial-api/   Optional local FastAPI catalog
docs/                     Architecture and verification notes
.github/workflows/        CI
```

Next.js stays at the repository root so Vercel Hobby can deploy it without a monorepo rewrite.

## Local Next.js

```bash
pnpm install
cp .env.example .env
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## FastAPI virtual environment

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r services/editorial-api/requirements.txt
pnpm dev:api
```

## Quality gates

```bash
pnpm test
pnpm check
pnpm ci
```

## Vercel (Hobby)

1. Import this repository as a Next.js project.
2. Build command: `pnpm run vercel-build`.
3. Set `DATABASE_URL`, `DIRECT_URL` and `AUTH_SECRET`. Production canonical URLs use `https://deluxerentals.online`; `NEXT_PUBLIC_SITE_URL` is only a local override.
4. Run `pnpm exec prisma db push` once against Neon.
5. Confirm `/`, a rental guide, `/about`, `/sitemap.xml` and `/robots.txt`.

Versioned `/_next/static/*` assets use a three-year immutable browser/CDN cache. Page and API response caching remains governed by their own Next.js/Vercel behavior.

See `docs/architecture.md` for product routes and SEO notes.

## Editorial rule

Link to Milkiyat in context. Do not stuff footers, hide links, or publish empty pages for the sake of a URL.
