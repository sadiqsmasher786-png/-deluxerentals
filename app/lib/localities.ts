import fs from "node:fs/promises";
import path from "node:path";

export type LocalityIndexEntry = {
  slug: string;
  display: string;
  count: number;
  societies: number;
  areas: number;
  image: string | null;
};

export type Locality = {
  slug: string;
  hubSlug: string;
  name: string;
  type: "society" | "area" | string;
  title: string;
  metaTitle: string | null;
  summary: string;
  description: string;
  content: string;
  image: string;
  priority: number;
  milkiyatSocietyUrl: string | null;
  milkiyatCityUrl: string | null;
};

export type CityData = {
  slug: string;
  display: string;
  image?: string | null;
  localities: Locality[];
};

const localitiesDir = path.join(process.cwd(), "content", "localities");
const deepGuidesDir = path.join(process.cwd(), "content", "deep-guides");

type DeepGuide = Partial<
  Pick<Locality, "title" | "metaTitle" | "summary" | "description" | "content" | "image">
>;

const deepGuideCache = new Map<string, Promise<DeepGuide | null>>();

function getDeepGuide(citySlug: string, localitySlug: string) {
  const key = `${citySlug}/${localitySlug}`;
  let cached = deepGuideCache.get(key);
  if (!cached) {
    cached = fs
      .readFile(
        path.join(deepGuidesDir, citySlug, `${localitySlug}.json`),
        "utf8"
      )
      .then(raw => JSON.parse(raw) as DeepGuide)
      .catch(() => null);
    deepGuideCache.set(key, cached);
  }
  return cached;
}

const cityCache = new Map<string, Promise<CityData | null>>();
let indexCache: Promise<LocalityIndexEntry[]> | null = null;

export function listCities(): Promise<LocalityIndexEntry[]> {
  indexCache ??= fs
    .readFile(path.join(localitiesDir, "index.json"), "utf8")
    .then(raw => JSON.parse(raw) as LocalityIndexEntry[]);
  return indexCache;
}

export function getCity(slug: string): Promise<CityData | null> {
  const key = slug.trim().toLowerCase();
  if (!/^[a-z0-9-]+$/.test(key)) return Promise.resolve(null);
  let cached = cityCache.get(key);
  if (!cached) {
    cached = fs
      .readFile(path.join(localitiesDir, `${key}.json`), "utf8")
      .then(raw => JSON.parse(raw) as CityData)
      .catch(() => null);
    cityCache.set(key, cached);
  }
  return cached;
}

export async function getLocality(
  citySlug: string,
  localitySlug: string
): Promise<{ city: CityData; locality: Locality } | null> {
  if (!/^[a-z0-9-]+$/.test(localitySlug)) return null;
  const city = await getCity(citySlug);
  if (!city) return null;
  const locality = city.localities.find(entry => entry.slug === localitySlug);
  if (!locality) return null;
  const deep = await getDeepGuide(citySlug, localitySlug);
  return { city, locality: deep ? { ...locality, ...deep } : locality };
}

export function localityPath(citySlug: string, localitySlug: string) {
  return `/societies/${citySlug}/${localitySlug}`;
}
