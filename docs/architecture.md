# Delux Rentals (deluxerentals.online)

## Product architecture

This build is **Delux Rentals** at **deluxerentals.online** — an editorial-first Pakistan property rental desk with buying and society guides where renters and landlords need them. The public experience is organized around a calm reading surface, a content taxonomy, reusable content cards, and browser-side decision tools. Live inventory citations point to [Milkiyat](https://milkiyat.com/). An optional FastAPI catalog in `services/editorial-api/` is local-only; Vercel serves the Next.js site.

### Public routes

| Route | Purpose |
|---|---|
| `/` | Editorial home, featured story, metrics, tools and newsletter |
| `/articles`, `/guides` | Content listing views |
| `/articles/[slug]`, `/guides/[slug]` | Reusable SEO content detail view |
| `/cities`, `/cities/[city]` | City hub pages (19 cities) |
| `/societies`, `/societies/[city]/[slug]` | Housing-society/locality rental guides (5,776 pages) |
| `/tools`, `/tools/[slug]` | Calculator index and client-side calculator pages |
| `/search` | Search across the seeded content library |
| `/about`, `/contact` | Trust and contact pages |
| `/admin` | Auth-gated workspace shell with editorial overview |

### Data model target

The project uses Next.js, Prisma, and Neon PostgreSQL. Admin credentials are stored as bcrypt hashes in `admin_users`, and opaque hashed session tokens are stored in `admin_sessions`.

### Authentication

`/admin` is wrapped in the app shell and uses the `adminProcedure` pattern. Admin pages redirect unauthenticated visitors to `/login`.

### SEO architecture

Public articles and guides are server-rendered from `content/articles/*.mdx` through the Next catch-all route. City and society pages are server-rendered from generated JSON in `content/localities/` (gitignored — rebuild with `pnpm localities:build`, which also runs automatically before `next build`). Reports are a read-only statistics view; calculators remain public utilities with formula values managed from the admin Tool settings panel. Article and calculator routes expose route-level `metadata`, canonical URLs, Open Graph fields and JSON-LD for `WebSite`, `Article`, `BreadcrumbList`, `FAQPage` and `SoftwareApplication`. `app/sitemap.ts` and `app/robots.ts` generate discovery files from the current content and tools. Production canonical URLs always use `https://deluxerentals.online`; `NEXT_PUBLIC_SITE_URL` can override the origin in local development.

### Static asset caching

Versioned Next.js build assets under `/_next/static/` receive
`Cache-Control: public, max-age=94608000, s-maxage=94608000, immutable`
(three years) because their URLs change when their content changes. This policy
does not apply to page or API responses; those retain their route-specific
Next.js/Vercel caching behavior.

### Cities & societies content pipeline

`scripts/build-locality-data.mjs` (`pnpm localities:build`) reads
`Cities_Societies/milkiyat-locality-audit-all-all-19.csv` (approved rows only —
the allowlist) and `Cities_Societies/locality-guides.jsonl`, then writes
`content/localities/index.json` + `{city}.json`. It enforces the Milkiyat
anti-spam rules: only approved rows are emitted, society links always use the
approved `hub_url_slug`, each guide carries exactly two milkiyat.com links
(society hub + city hub), and HighlandPK branding is rewritten to Delux
Rentals. Guides get a rental-focused intro and "Rent or Buy" title framing.

Routes: `/cities` (index), `/cities/[city]` (hub with the single Milkiyat city
card), `/societies` (full index), `/societies/[city]/[slug]` (guide detail —
Milkiyat links stay inline in the body only, no extra card). Readers live in
`app/lib/localities.ts`; markdown renders through `markdownToHtml()` in
`client/src/lib/mdx.ts`.

### Media

Use the scaffold storage helper for production uploads and persist URL + file key + alt text only. The preview uses remote Unsplash images as temporary editorial placeholders; replace these URLs with Cloudinary or the project's secure storage URLs before launch.

## Deploy checklist

1. Connect the repository/project to Vercel or use the managed WebDev publishing flow when available.
2. Add `DATABASE_URL`, `DIRECT_URL`, and `AUTH_SECRET` in the deployment environment.
3. Run `pnpm exec prisma db push` against the production database.
4. Promote the owner account to `admin` in the users table.
5. Verify production metadata, `/robots.txt` and `/sitemap.xml` use `https://deluxerentals.online`.
6. Replace sample images with licensed Cloudinary/storage assets.
7. Verify `/admin`, a published content detail page, `/tools/rental-yield-calculator`, `/search`, `/robots.txt` and `/sitemap.xml` on the production URL.
8. Submit the sitemap in Google Search Console and monitor Core Web Vitals.
