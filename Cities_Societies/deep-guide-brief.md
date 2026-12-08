# Deep Guide Writing Brief — deluxerentals.online

You are writing a long-form rental guide for a Pakistani housing society/locality page. Output is a JSON file per locality. The page already exists; you are only writing the content overlay.

## Output format

For each locality assigned, write ONE file:

```
content/deep-guides/{city_slug}/{locality_slug}.json
```

JSON object with exactly these keys:

```json
{
  "title": "...",
  "metaTitle": "...",
  "summary": "...",
  "description": "...",
  "content": "..."
}
```

- `content` is Markdown. Use `##`/`###` headings, `-` bullets, and `**bold**` for labels. No HTML, no images, no frontmatter.
- `title`: the H1-equivalent guide title (used as the page's displayed title context). Make it human and specific, e.g. "Renting in Bahria Town Karachi: phases, costs and daily life".
- `metaTitle`: under 60 chars where possible, includes locality + city + "Guide" or "Rentals".
- `summary`: 1-2 sentences, shown as the page dek.
- `description`: 1-2 sentences for meta description, under ~160 chars.

## Hard content rules

1. **Rental-first.** The reader is a tenant (or prospective tenant). Frame everything around renting: monthly outgoings, society charges, lease terms, NOC/transfer rules that affect tenants, visitor policies, backup power, commute, neighbourhood fit. Do NOT write a buy-side guide. Avoid words like "file", "possession", "balloting", "plot price", "appreciation", "investment returns" unless explicitly contrasting with renting.
2. **~5,000 characters of `content`** (Markdown body, not counting JSON). Acceptable range: 4,500-6,000. Count roughly: aim for 650-850 words.
3. **Human voice.** Write like a knowledgeable Pakistani property journalist: direct, specific, honest about trade-offs. Vary sentence length. No AI-isms: no "In today's fast-paced world", no "whether you're X or Y", no "delve", no "navigate the landscape", no emoji, no exclamation marks.
4. **No em-dashes (—) anywhere.** Also avoid en-dash (–) as punctuation; use commas, colons, periods, or parentheses. Hyphens inside words ("12-month", "mid-range") are fine.
5. **No invented figures.** Never state exact rent prices, plot prices, square-yard rates, or income numbers. Use qualitative ranges: "among the most expensive in {city}", "mid-market for {city}", "noticeably cheaper than {sibling}".
6. **Real local knowledge.** Reference real, verifiable features: named roads (e.g. Khayaban-e-Suharwardy, Ring Road, Canal Road, Main University Road), real adjoining areas, the society's actual phases/blocks if you know them confidently, real institutions only if well-known (e.g. a famous hospital or university campus). If unsure about a fact, stay general rather than invent.
7. **Links — exactly these rules:**
   - Milkiyat links: use ONLY URLs from the task file's `milkiyatSocietyUrl` and `milkiyatCityUrl` fields, plus optionally ONE sibling society URL chosen from `Cities_Societies/deep-guide-link-targets.json` for the same city (pick a genuinely comparable alternative). Max 3 milkiyat.com links total per guide. Anchor text must be natural ("see DHA Islamabad listings on Milkiyat"), never "click here" or keyword-stuffed.
   - Internal links: link 2-4 relevant deluxerentals pages using Markdown links: `/societies/{city}/{other-slug}` for 1-3 sibling localities (use real slugs from the same city's approved list in the link-targets file), `/cities/{city}` for the city guide, `/guides/renting-without-regrets` for the renting checklist, `/tools/` pages only if clearly relevant.
   - Never invent internal slugs. Only link slugs that appear in `deep-guide-link-targets.json`.
8. **Structure** (adapt per locality, don't be robotic — vary section names and order slightly):
   - Opening paragraphs: what this locality is, why a tenant shortlists it (or doesn't).
   - ## sections covering roughly: character/what it is; monthly cost beyond rent (society charges, utilities, backup); lease and society rules; daily life and commute; who it suits / who should look elsewhere; red flags when viewing; FAQ (3-5 questions).
   - End with a short closing paragraph, not a hard sell.
9. **FAQ format:** `**Question?** Answer text.` — bold question, plain answer, 2-4 sentences each.
10. **Uniqueness.** Each guide must stand alone. Do not reuse the same sentence across localities. The exemplar at `content/deep-guides/islamabad/defence-housing-authority-dha-islamabad.json` shows the target quality and structure — match it but do not copy its phrasing.

## Process

1. Read your assigned task file (JSON array of localities) and the link-targets file.
2. Read the exemplar guide for style.
3. Write each JSON file. Validate each is parseable JSON (escape newlines as `\n` inside the content string, or write content as one long string with `\n\n` between paragraphs).
4. After writing all files, run: `node -e 'const fs=require("fs");const d=JSON.parse(fs.readFileSync("YOUR_OUTPUT_DIR_INDEX","utf8"))'` — or simpler, spot-check with `node -e` that each file parses and `content` length is 4500-6000 chars. Fix any that fail.

Report back: list of files written, char counts, and any localities you skipped (with reason).
