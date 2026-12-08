import { milkiyat } from "./partners";

export type ContentKind = "Article" | "Guide" | "Report" | "Area guide";

export type ContentItem = {
  slug: string;
  kind: ContentKind;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  image: string;
  featured?: boolean;
  body: string[];
};

export const articles: ContentItem[] = [
  {
    slug: "where-property-prices-are-heading-next",
    kind: "Article",
    title: "Where Pakistan property prices are heading next, and what buyers should actually watch",
    excerpt: "A 2026 field note on Islamabad, Lahore and Karachi: the signals that still matter, and the WhatsApp sentences that do not.",
    category: "Market data",
    readTime: "11 min read",
    date: "Sep 12, 2026",
    author: "Ayesha Khan",
    image: "https://res.cloudinary.com/lzpw4doj/image/upload/v1796435693/highlandpk/localities/karachi/dha-karachi/cover.jpg",
    featured: true,
    body: [
      "If you have spent any time in a Pakistani property group this year, you have already heard the same three sentences. Rates are going up after the budget. This society is the next DHA. Book now or you will never get in at this price.",
      "None of those sentences is a market. A market is what happens when a real buyer, with a real transfer budget, tries to close a real file. The gap between those two things is where people overpay.",
      "Ready, documented inventory in established neighbourhoods is still finding serious buyers. Off-plan inventory is slower unless the developer already has a reputation that survives a two-year delay. Overseas demand is selective: people want something they can explain to a parent, a bank, and a future tenant.",
      `If you want a feel for that, stop collecting screenshots and start comparing live files the way a careful broker does. A buyer-first marketplace such as [${milkiyat.name}](${milkiyat.url}) is useful here because you can look at current Islamabad, Lahore and Karachi inventory in one place instead of reconstructing the market from five agent groups.`,
      "Watch transfer friction, tenant depth, infrastructure you can already use, and the condition a phone camera was hoping you would miss. Then use the [rental yield calculator](/tools/rental-yield-calculator) if income is part of the decision.",
    ],
  },
  {
    slug: "how-to-read-a-pakistan-property-listing",
    kind: "Article",
    title: "How to read a Pakistan property listing without getting played",
    excerpt: "Photos, urgent-sale captions and recycled WhatsApp ads, a slower way to tell a real file from bait.",
    category: "Buying",
    readTime: "8 min read",
    date: "Sep 04, 2026",
    author: "Ayesha Khan",
    image: "https://res.cloudinary.com/lzpw4doj/image/upload/v1796435864/highlandpk/localities/lahore/canal-road/cover.jpg",
    body: [
      "Most people in Pakistan do not start a property search on a calm website. They start in a group. Someone forwards a marble staircase. By the evening you have eleven listings and no idea which three are the same house.",
      "A useful listing answers four things quickly: where it is, what size it is, what condition you are buying, and how the transfer is supposed to happen. If any of those four is missing, you have bait.",
      `Compare three files in the same pocket before you fall in love with a caption. [${milkiyat.name}](${milkiyat.url}) is built for that kind of comparison, current homes, plots and rentals, with agents who have gone through onboarding.`,
      `If you want the longer version of why listing quality matters, read how [Milkiyat explains its marketplace](${milkiyat.aboutUrl}). The point is whether someone will put a name and a process behind the file.`,
    ],
  },
  {
    slug: "first-time-buyer-playbook",
    kind: "Guide",
    title: "The first-time buyer playbook for Pakistan: from shortlist to keys",
    excerpt: "Budget, documents, society transfer and the checks first-time buyers skip because the sofa looked good in the photos.",
    category: "Buying",
    readTime: "12 min read",
    date: "Sep 08, 2026",
    author: "Omar Farooq",
    image: "https://res.cloudinary.com/lzpw4doj/image/upload/v1796435640/highlandpk/localities/islamabad/faisal-hills/cover.jpg",
    body: [
      "The first home you buy in Pakistan is rarely one decision. It is a stack of smaller ones, most of which arrive while someone is waiting for you to just send the token.",
      "Start with the monthly number, not the society name. Include society charges, backup power, and a repair reserve that is not “we will see.” Use the [affordability calculator](/tools/affordability-calculator) to get a range, then shop inside it.",
      `When you are ready to look at what is actually on the market, browse current homes on [${milkiyat.name}](${milkiyat.url}). A shortlist built from live listings is easier to defend than a shortlist built from forwards.`,
      "Ask who is on the record you will transfer, what the society requires, and which taxes sit on your side of the table. If the answer is “standard process, don’t worry,” that is not an answer.",
    ],
  },
  {
    slug: "buying-from-abroad-as-an-overseas-pakistani",
    kind: "Guide",
    title: "Buying Pakistani property from abroad without flying home twice",
    excerpt: "How overseas buyers can shortlist remotely, handle a token like adults, and still get a pair of eyes on the street.",
    category: "Buying",
    readTime: "10 min read",
    date: "Sep 01, 2026",
    author: "Omar Farooq",
    image: "https://res.cloudinary.com/lzpw4doj/image/upload/v1796435707/highlandpk/localities/karachi/defence/cover.jpg",
    body: [
      "The most expensive sentence in an overseas purchase is “my cousin will handle it.” Sometimes the cousin is excellent. Sometimes the cousin is optimistic, busy, and standing in a different city from the house.",
      `Do not start with twenty forwarded PDFs. Start with live listings you can sort and compare. [${milkiyat.name}](${milkiyat.url}) is one of the cleaner ways to do that from abroad.`,
      "Pay for eyes on the street. Give them a boring brief: stand there at 5:30 p.m., open every wet area, and refuse to be rushed. Hire a local property lawyer before the token, not after the surprise.",
      "If a trip is impossible, buy only in a pocket you already know with your feet, or wait. The regret is heavier than the flight.",
    ],
  },
  {
    slug: "rental-yields-by-neighbourhood",
    kind: "Report",
    title: "Rental yields in Pakistan: a 2026 neighbourhood snapshot",
    excerpt: "How to read gross yield in Islamabad, Lahore and Karachi without treating a WhatsApp number as an investor’s return.",
    category: "Investing",
    readTime: "9 min read",
    date: "Aug 29, 2026",
    author: "Research desk",
    image: "https://res.cloudinary.com/lzpw4doj/image/upload/v1796435995/highlandpk/localities/karachi/bahria-golf-city/cover.jpg",
    body: [
      "Gross yield is a useful first filter. It is also the number most likely to make a mediocre file look clever. In Pakistan, vacancy, society charges and year-one repairs are not a rounding error.",
      "Islamabad’s older F and G sectors often trade ease for a quieter yield. Lahore still rewards phase maturity more than slogans. Karachi landlords who ignore the commute are doing charity for their own optimism.",
      `When you compare two neighbourhoods, compare live inventory, not memory. [${milkiyat.name}](${milkiyat.url}) is a practical place to look at current rent and sale files in the same cities. Then pressure-test the maths with the [rental yield calculator](/tools/rental-yield-calculator).`,
    ],
  },
  {
    slug: "park-view-city-islamabad-block-list",
    kind: "Guide",
    title: "Park View City Islamabad block list, complete list and block-wise guide",
    excerpt:
      "Lettered blocks A–J, Overseas, Golf Estate and Hills Estate, what each area is known for and how to compare plots without society-wide guesswork.",
    category: "Area guides",
    readTime: "14 min read",
    date: "Sep 17, 2026",
    author: "Editorial team",
    image: "/images/articles/park-view-city-islamabad-blocks.jpg",
    body: [
      "Park View City is not one uniform market. Block names change plot sizes, possession readiness, surrounding construction and price, so a society-wide “rate” is usually the wrong question.",
      "Most buyers encounter eight lettered residential blocks (A, B, C, D, E, F, H, J) plus Overseas Block, Golf Estate and Hills Estate. Downtown Commercial and The Walk are commercial precincts, not standard residential blocks.",
      `When you have two or three blocks on your shortlist, compare live plots in the same marla size on [${milkiyat.name}](${milkiyat.url}) before anyone asks for a token. Block logic first, live inventory second, management records last.`,
      "Confirm plot number on the latest layout, possession and dues, then walk the sector if you can. A listing title and the management map should tell the same story.",
    ],
  },
  {
    slug: "living-in-islamabad-f-sectors",
    kind: "Area guide",
    title: "Living in Islamabad’s F-sectors: a local guide for buyers and renters",
    excerpt: "What F-6, F-7, F-8 and F-10 feel like once the weekend visit is over, and which premium is actually doing a job.",
    category: "Area guides",
    readTime: "9 min read",
    date: "Aug 21, 2026",
    author: "Editorial team",
    image: "https://res.cloudinary.com/lzpw4doj/image/upload/v1796435635/highlandpk/localities/islamabad/margalla-hills/cover.jpg",
    body: [
      "Islamabad’s F-sectors get talked about as if they were one neighbourhood with better trees. They are not. Spend a week living the errands and you can feel the difference between a Saturday stroll in F-6 and a Tuesday school run in F-10.",
      "F-6 and F-7 sell convenience you will use, and traffic you will discuss. F-8 sits in a more practical register. F-10 offers newer houses and longer small trips.",
      `For current homes and rentals in these pockets, start with live listings on [${milkiyat.name}](${milkiyat.url}) and then go stand in the street. A listing can tell you the size. A walk tells you whether you will still like the size in July.`,
    ],
  },
  {
    slug: "renting-without-regrets",
    kind: "Article",
    title: "Renting in Pakistan without regrets: five checks before you move in",
    excerpt: "Advance rent, inventory, utilities and the building questions that save a year of friction.",
    category: "Renting",
    readTime: "6 min read",
    date: "Aug 14, 2026",
    author: "Mina Siddiqui",
    image: "https://res.cloudinary.com/lzpw4doj/image/upload/v1796435828/highlandpk/localities/peshawar/hayatabad-phase-1/cover.jpg",
    body: [
      "A Pakistani rental can look simple on a phone call. Two months advance. One month security. Then you arrive with a truck and discover the water motor is a personality.",
      "Add up the month you will actually live, photograph the inventory in daylight, and ask who fixes what on a Friday. Visit at the ugly hour. Put verbal promises in the agreement.",
      `If you are still comparing options, look at current rentals on [${milkiyat.name}](${milkiyat.url}) and shortlist two or three in the same pocket. Viewing similar homes in one afternoon will tell you more than a week of isolated messages.`,
    ],
  },
];

export const categories = [
  { name: "Buying", color: "coral" },
  { name: "Investing", color: "green" },
  { name: "Renting", color: "sand" },
  { name: "Market data", color: "blue" },
  { name: "Area guides", color: "purple" },
].map((category) => ({
  ...category,
  count: articles.filter((item) => item.category === category.name).length,
}));

export const tools = [
  { slug: "rental-yield-calculator", name: "Rental yield calculator", label: "Investment", description: "Estimate gross rental yield and compare a property's income potential.", icon: "↗" },
  { slug: "affordability-calculator", name: "Affordability calculator", label: "Buying", description: "Turn a monthly payment comfort zone into a realistic purchase range.", icon: "⌂" },
  { slug: "mortgage-calculator", name: "Mortgage calculator", label: "Buying", description: "Understand principal, interest and the shape of a monthly payment.", icon: "▣" },
  { slug: "roi-calculator", name: "Property ROI calculator", label: "Investing", description: "Model appreciation, income and costs over your investment horizon.", icon: "◎" },
];

export const toolFormulaDefaults = [
  { toolSlug: "rental-yield-calculator", key: "annual_rent_periods", label: "Annual rent periods", value: "12", type: "number" as const, description: "Number of rent periods used to annualise monthly rent." },
  { toolSlug: "affordability-calculator", key: "affordability_ratio", label: "Affordability ratio", value: "0.8", type: "number" as const, description: "Percentage of the entered property value used for the estimate." },
  { toolSlug: "mortgage-calculator", key: "default_interest_rate", label: "Default interest rate", value: "5.5", type: "number" as const, description: "Initial interest rate shown in the calculator." },
  { toolSlug: "mortgage-calculator", key: "default_term_years", label: "Default mortgage term", value: "25", type: "number" as const, description: "Initial mortgage term in years." },
  { toolSlug: "roi-calculator", key: "projection_years", label: "ROI projection years", value: "5", type: "number" as const, description: "Number of years used for the property growth projection." },
];

export const allContent = articles;

export function contentPath(item: Pick<ContentItem, "kind" | "slug">) {
  const section =
    item.kind === "Article" ? "articles" : item.kind === "Guide" ? "guides" : item.kind === "Report" ? "reports" : "areas";
  return `/${section}/${item.slug}`;
}

export function getContent(slug: string) {
  return allContent.find((item) => item.slug === slug);
}

export function searchContent(query: string) {
  const term = query.trim().toLowerCase();
  if (!term) return allContent;
  return allContent.filter((item) => `${item.title} ${item.excerpt} ${item.category}`.toLowerCase().includes(term));
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-PK", { maximumFractionDigits: 0 }).format(value);
}
