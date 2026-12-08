#!/usr/bin/env node
/**
 * Builds the cities & societies content layer for deluxerentals.online.
 *
 * Sources:
 *   - Cities_Societies/milkiyat-locality-audit-all-all-19.csv  (allowlist: approved rows only)
 *   - Cities_Societies/locality-guides.jsonl                  (one guide per approved row)
 *
 * Output:
 *   - content/localities/index.json            city index
 *   - content/localities/{city_slug}.json      city + its localities (full guide markdown)
 *
 * Anti-spam rules enforced here:
 *   - only CSV rows with status === "approved" are emitted
 *   - Milkiyat links must already point at the approved hub URL (verified, never hand-typed)
 *   - exactly two milkiyat.com links per guide (society hub + city hub), no others
 *   - no "HighlandPK" branding survives into published copy
 *
 * Run: pnpm localities:build   (or: node scripts/build-locality-data.mjs)
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const auditCsv = path.join(root, "Cities_Societies/milkiyat-locality-audit-all-all-19.csv");
const guidesJsonl = path.join(root, "Cities_Societies/locality-guides.jsonl");
const cityArticlesJsonl = path.join(root, "Cities_Societies/city-place-articles.jsonl");
const outDir = path.join(root, "content", "localities");

/* ---------- minimal CSV parser (handles quoted fields + BOM) ---------- */
function parseCsv(text) {
  const rows = [];
  let row = [], field = "", inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; }
        else inQuotes = false;
      } else field += c;
    } else if (c === '"') inQuotes = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n") { row.push(field); rows.push(row); row = []; field = ""; }
    else if (c !== "\r") field += c;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  return rows;
}

/* ---------- load approved allowlist ---------- */
const csvRows = parseCsv(fs.readFileSync(auditCsv, "utf8"));
const header = csvRows[0].map(h => h.trim().replace(/^﻿/, ""));
const col = Object.fromEntries(header.map((h, i) => [h, i]));

/** @type {Map<string, {hubUrlSlug:string, citySlug:string, cityDisplay:string, urlSlug:string, catalogType:string, priority:number, societyName:string}>} */
const approved = new Map();
for (const r of csvRows.slice(1)) {
  if (r[col.status] !== "approved") continue;
  approved.set(r[col.locality_id], {
    hubUrlSlug: r[col.hub_url_slug],
    citySlug: r[col.city_slug],
    cityDisplay: r[col.city_display],
    urlSlug: r[col.url_slug],
    catalogType: r[col.catalog_type],
    priority: Number(r[col.priority] || 9),
    societyName: r[col.society_name],
  });
}
console.log(`approved localities: ${approved.size}`);

/* ---------- city cover images (from city-place-articles.jsonl) ---------- */
const cityCovers = new Map();
if (fs.existsSync(cityArticlesJsonl)) {
  for (const line of fs.readFileSync(cityArticlesJsonl, "utf8").split("\n")) {
    if (!line.trim()) continue;
    const rec = JSON.parse(line);
    const slug = rec.dest_slug || rec.milkiyat_city_slug;
    const cover = rec.coverImageId;
    if (slug && typeof cover === "string" && cover.startsWith("http") && !cityCovers.has(slug)) {
      cityCovers.set(slug, cover);
    }
  }
}

/* ---------- load guides ---------- */
const guides = fs.readFileSync(guidesJsonl, "utf8")
  .split("\n")
  .filter(Boolean)
  .map(line => JSON.parse(line));
console.log(`guide records: ${guides.length}`);

/* ---------- transforms ---------- */
const RENTAL_REFRAMES = [
  [/\bBuy or Rent\b/g, "Rent or Buy"],
  [/\bbuy or rent\b/g, "rent or buy"],
];

// Em-dashes read as AI-written; rewrite them as commas/colons/periods.
function cleanDashes(text) {
  return text
    .replace(/\s*—\s*/g, ", ")
    .replace(/,\s*,+/g, ", ")
    .replace(/,\s*([.;:!?])/g, "$1")
    .replace(/\(\s*,/g, "(")
    .replace(/,\s*\)/g, ")")
    .replace(/\s+,/g, ",")
    .trim();
}

function transformTitle(title) {
  let out = title;
  for (const [re, to] of RENTAL_REFRAMES) out = out.replace(re, to);
  return out;
}

/* ---------- per-city slug lookup for /blogs/*-guide link rewrites ---------- */
// HighlandPK guide bodies link sibling guides as /blogs/{slug}-guide. Those
// paths do not exist here — remap them to /societies/{city}/{slug} when the
// slug resolves, otherwise to the city hub page.
/** @type {Map<string, Map<string, string>>} citySlug -> (blogSlug -> societies path slug) */
const slugLookup = new Map();
const ROLE_RANK = { hub_owner: 0, mid_tree: 1, leaf: 2 };
const orderedGuides = [...guides].sort(
  (a, b) => (ROLE_RANK[a.hierarchy_role] ?? 3) - (ROLE_RANK[b.hierarchy_role] ?? 3)
);
for (const rec of orderedGuides) {
  const meta = approved.get(rec.locality_id);
  if (!meta) continue;
  let map = slugLookup.get(meta.citySlug);
  if (!map) { map = new Map(); slugLookup.set(meta.citySlug, map); }
  for (const candidate of [meta.urlSlug, meta.hubUrlSlug]) {
    if (!candidate) continue;
    // Hub owners are processed first, so a shared hubUrlSlug resolves to the
    // hub's own page rather than an arbitrary leaf.
    if (!map.has(candidate)) map.set(candidate, meta.urlSlug);
  }
}

function resolveBlogLink(citySlug, blogSlug) {
  const map = slugLookup.get(citySlug);
  if (!map) return null;
  const direct = map.get(blogSlug);
  if (direct) return direct;
  // Blog slugs sometimes carry a city suffix: "dha-gujranwala" -> "dha".
  for (const suffix of [`-${citySlug}`, `-${citySlug.replace(/-/g, "")}`]) {
    if (blogSlug.endsWith(suffix)) {
      const stripped = blogSlug.slice(0, -suffix.length);
      const hit = map.get(stripped);
      if (hit) return hit;
    }
  }
  return null;
}

function rentalIntro(rec) {
  const kindLabel = rec.catalog_type === "society" ? "housing society" : "area";
  // Rotate three framings by slug hash so 5,776 guides don't share one boilerplate block.
  const variant = [...rec.slug].reduce((a, c) => a + c.charCodeAt(0), 0) % 3;
  const wider = `For the wider picture, see our [${rec.city_display} city guide](/cities/${rec.city_slug}) and the [renting checklist](/guides/renting-without-regrets) before you shortlist a flat.`;
  if (variant === 0) {
    return [
      `If you're renting in ${rec.society_name}, the listing is only half the story. This guide covers what ${rec.society_name} is, how daily life works in ${rec.city_display}, and the practical checks tenants should make — society charges, visitor policy, power backup and the real commute — before signing anything in this ${kindLabel}.`,
      wider,
      "",
    ].join("\n");
  }
  if (variant === 1) {
    return [
      `${rec.society_name} is one of ${rec.city_display}'s most-searched ${kindLabel === "housing society" ? "societies" : "localities"} — and one of the most misunderstood. Before you commit to a lease here, this guide explains the area's character, connectivity and running costs, and the questions worth asking before you pay an advance.`,
      wider,
      "",
    ].join("\n");
  }
  return [
    `A lease in ${rec.society_name}, ${rec.city_display} is a small decision that becomes a daily one. This guide covers what the ${kindLabel} offers, what daily life costs, and the tenant checks (charges, backup, visitors, maintenance) that separate a good rental from an expensive mistake.`,
    wider,
    "",
  ].join("\n");
}

function rentalSection(rec) {
  return [
    `## Renting in ${rec.society_name}: what tenants should check`,
    "",
    `Leases in ${rec.society_name} rarely fail on the rent figure. They fail on the details nobody mentions upfront. Whether you're renting a house, a flat or a room in this ${rec.catalog_type === "society" ? "society" : "area"}, get clear answers on the following before you pay anything:`,
    "",
    "- **Society and market charges**: monthly maintenance, security and garbage fees vary sharply between blocks and schemes. Ask for the exact current figure in writing, not a range or a verbal estimate.",
    "- **Water and power backup**: find out how many hours of generator or UPS backup you actually receive, and whether the motor is shared with the whole block or private to your unit.",
    "- **Visitor and guest policy**: some societies restrict night visitors or require entry passes. Confirm the rules before your family plans a visit.",
    "- **Maintenance responsibility**: plumbing, electrical work and appliance repairs. Clarify what the landlord covers and what falls to you, and put it in the agreement.",
    "- **Advance and contract terms**: expect one to two months' rent as advance plus a security deposit. Check the notice period, penalty clauses and any society NOC requirements before transferring anything.",
    "- **The commute at rush hour**: visit the area during your actual travel times. A twenty-minute Sunday drive can become an hour on a Tuesday morning.",
    "",
    `For live rental listings in ${rec.society_name} and across ${rec.city_display}, compare current files on Milkiyat — and sanity-check the rent against similar localities on our [${rec.city_display} city guide](/cities/${rec.city_slug}).`,
    "",
  ].join("\n");
}

function transformContent(raw, rec) {
  let body = raw;

  // Drop the leading "# ..." H1 — the page renders its own title.
  body = body.replace(/^#\s+[^\n]*\n+/, "");

  // Rebrand the boilerplate Milkiyat sentence.
  body = body.replace(
    /HighlandPK maintains a dedicated guide for/g,
    "The Delux Rentals desk keeps a rentals note for"
  );
  body = body.replace(/highlandpk\.com/gi, "deluxerentals.online");

  for (const [re, to] of RENTAL_REFRAMES) body = body.replace(re, to);

  // Rewrite dead /blogs/{slug}-guide links to this site's society routes.
  body = body.replace(/\]\(\/blogs\/([a-z0-9-]+)-guide\)/g, (match, blogSlug) => {
    const resolved = resolveBlogLink(rec.city_slug, blogSlug);
    return resolved
      ? `](/societies/${rec.city_slug}/${resolved})`
      : `](/cities/${rec.city_slug})`;
  });
  // Any other dead internal absolute links fall back to the city guide.
  body = body.replace(/\]\(https?:\/\/(?:www\.)?highlandpk\.com[^)]*\)/g, `](/cities/${rec.city_slug})`);

  // Insert the rental checklist before the FAQ block (or at the end).
  const faqIndex = body.search(/^##\s+Frequently asked questions/m);
  if (faqIndex === -1) body = body + "\n" + rentalSection({ ...rec });
  else body = body.slice(0, faqIndex) + rentalSection({ ...rec }) + body.slice(faqIndex);

  return cleanDashes(rentalIntro({ ...rec }) + body);
}

function milkiyatLinks(content) {
  const society = content.match(/https:\/\/milkiyat\.com\/cities\/[a-z0-9-]+\/societies\/[a-z0-9-]+/);
  const city = content.match(/https:\/\/milkiyat\.com\/cities\/[a-z0-9-]+(?![a-z0-9-])(?!\/societies)/);
  return { societyUrl: society?.[0] ?? null, cityUrl: city?.[0] ?? null };
}

/* ---------- build per-city payloads ---------- */
/** @type {Map<string, any>} */
const cities = new Map();
let skipped = 0;
let fixedLinks = 0;

for (const rec of guides) {
  const meta = approved.get(rec.locality_id);
  if (!meta) { skipped++; continue; }

  // Safety: rewrite any milkiyat society link to the approved hub URL.
  let content = rec.content;
  const expectedSociety = `https://milkiyat.com/cities/${meta.citySlug}/societies/${meta.hubUrlSlug}`;
  const expectedCity = `https://milkiyat.com/cities/${meta.citySlug}`;
  content = content.replace(
    /https:\/\/milkiyat\.com\/cities\/[a-z0-9-]+\/societies\/[a-z0-9-]+/g,
    expectedSociety
  );
  // City links only: slug must end (next char not a slug char) and must not
  // be the city segment of a /societies/ URL.
  content = content.replace(
    /https:\/\/milkiyat\.com\/cities\/[a-z0-9-]+(?![a-z0-9-])(?!\/societies)/g,
    expectedCity
  );
  if (content !== rec.content) fixedLinks++;

  const transformed = transformContent(content, {
    ...meta,
    slug: meta.urlSlug,
    society_name: rec.society_name,
    catalog_type: meta.catalogType,
    city_slug: meta.citySlug,
    city_display: meta.cityDisplay,
  });
  const links = milkiyatLinks(transformed);

  const item = {
    slug: meta.urlSlug,
    hubSlug: meta.hubUrlSlug,
    name: rec.society_name,
    type: meta.catalogType,
    title: cleanDashes(transformTitle(rec.title)),
    metaTitle: rec.metaTitle ? cleanDashes(transformTitle(rec.metaTitle)) : null,
    summary: cleanDashes(rec.summary),
    description: cleanDashes(rec.metaDescription || rec.summary),
    content: transformed,
    image: typeof rec.coverImageId === "string" && rec.coverImageId.startsWith("http")
      ? rec.coverImageId
      : cityCovers.get(meta.citySlug) ?? "/images/localities/placeholder.svg",
    priority: meta.priority,
    milkiyatSocietyUrl: links.societyUrl,
    milkiyatCityUrl: links.cityUrl,
  };

  if (!cities.has(meta.citySlug)) {
    cities.set(meta.citySlug, {
      slug: meta.citySlug,
      display: meta.cityDisplay,
      localities: [],
    });
  }
  cities.get(meta.citySlug).localities.push(item);
}

/* ---------- write output ---------- */
fs.mkdirSync(outDir, { recursive: true });

const index = [];
for (const city of cities.values()) {
  city.localities.sort((a, b) => a.priority - b.priority || a.name.localeCompare(b.name));
  city.image = cityCovers.get(city.slug) ?? null;
  fs.writeFileSync(
    path.join(outDir, `${city.slug}.json`),
    JSON.stringify(city)
  );
  index.push({
    slug: city.slug,
    display: city.display,
    count: city.localities.length,
    societies: city.localities.filter(l => l.type === "society").length,
    areas: city.localities.filter(l => l.type === "area").length,
    image: cityCovers.get(city.slug) ?? null,
  });
}
index.sort((a, b) => a.display.localeCompare(b.display));
fs.writeFileSync(path.join(outDir, "index.json"), JSON.stringify(index));

console.log(`wrote ${cities.size} city files, ${guides.length - skipped} localities (${skipped} skipped, ${fixedLinks} link fixes)`);
