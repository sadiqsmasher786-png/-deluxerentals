# City Rental Guide Writing Brief — deluxerentals.online

You are writing a city-level rental guide for a Pakistani city page (`/cities/{city}`). This sits ABOVE the individual society/locality guides: it is the overview a tenant reads before drilling into specific areas. Output is one JSON file per city.

## Output format

For each assigned city, write ONE file:

```
content/city-guides/{city_slug}.json
```

JSON object with exactly these keys:

```json
{
  "dek": "...",
  "content": "..."
}
```

- `dek`: 1-2 sentences shown under the page H1. Human, specific, rental-first.
- `content`: Markdown body, ~2,200-3,200 characters (roughly 350-500 words). Use `##` headings, `-` bullets, `**bold**` labels. No HTML, no images.

## What the guide must cover (adapt per city, vary section names)

1. **Opening**: what renting in this city actually looks like — market character, who the typical tenant is, what makes this city's rental scene distinct.
2. **Where rents sit / which belts to consider**: name real, verifiable areas and societies in this city and honestly tier them (premium / mid / budget). You may reference the deep-guide localities that exist for this city (see `Cities_Societies/deep-guide-selection.json`) — link 3-5 of them internally as `/societies/{city}/{slug}` where genuinely useful ("for a deeper look at DHA, see our DHA guide"). Only link slugs that exist in that file.
3. **Lease and society-charge norms in this city**: typical advance (1-3 months is common), agreement practices, society NOC/maintenance charges, anything city-specific (e.g., cantonment cities have different rules, Gwadar has its own market).
4. **Commute and daily life**: the real transport picture — which corridors matter, where jobs/schools cluster, car dependence.
5. **Red flags or practical warnings** specific to renting in this city.
6. **FAQ**: 3-4 questions in `**Question?** Answer.` format (bold question ending in ?, answer follows on the same paragraph or next paragraph).

## Hard rules

- **Rental-first.** Never write buy-side content: no "file status", "possession", "balloting", "plot price", "appreciation", "investment returns", "best buy". "Plots" as a housing type ("houses on plots") is fine.
- **Human voice.** Pakistani property-journalism tone: direct, specific, honest about trade-offs. No AI-isms, no emoji, no exclamation marks, no "whether you're X or Y", no "delve"/"navigate"/"landscape"/"in today's".
- **No em-dashes or en-dashes.** Use commas, colons, periods, parentheses. Hyphens inside words are fine.
- **No invented figures.** No exact rents, prices, square-yard rates, or statistics. Qualitative only: "premium belt", "mid-market", "noticeably cheaper than".
- **Real local knowledge.** Name real roads, areas, institutions only if confident. Cities like Gwadar, Parachinar, Murree, Bahawalpur, Sialkot, Mardan, Sargodha, Quetta have smaller rental markets — write honestly about thin markets, limited stock, car dependence. Do not pretend every city has a DHA.
- **Links:**
  - Milkiyat: exactly ONE link to `https://milkiyat.com/cities/{city_slug}` with natural anchor text (e.g. "live {City} listings on Milkiyat"). Never link milkiyat society pages from city guides.
  - Internal: 3-5 `/societies/{city}/{slug}` links to deep-guide localities from `deep-guide-selection.json`, plus optionally `/guides/renting-without-regrets` and `/cities/{city}` is NOT needed (you're on it).
  - Every internal slug MUST exist in `deep-guide-selection.json` for that city.
- **Unique per city.** No two city guides may share sentences. Do not reuse phrasing across cities.

## Process

1. Read your task file (list of city slugs + display names).
2. For each city, check `deep-guide-selection.json` for that city's localities to link, and `Cities_Societies/deep-guide-link-targets.json` if you need more slug options.
3. Write the JSON via a Node script using JSON.stringify (avoids escaping bugs).
4. Verify each file parses and `content` is 2,000-3,500 chars. Fix failures.

Report: files written, char counts, skips.
