// Single source of truth for site copy that is reused in metadata, JSON-LD and llms.txt.

function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
}

export const site = {
  name: "Growsta",
  url: resolveSiteUrl(),
  title: "Growsta | AI growth team for small businesses: found, booked, coming back",
  description:
    "Growsta is an AI-native growth team for small businesses. It gets you found on Google and in ChatGPT, runs your Google Ads, answers every enquiry in minutes, follows up until the sale and brings customers back. A real person approves every public action.",
  email: "adityavg1005@gmail.com",
  // WhatsApp inbound: digits only for wa.me, pretty form for display.
  whatsapp: "918767057291",
  phone: "+91 87670 57291",
  phoneE164: "+918767057291",
  founder: {
    name: "Aditya Gayakwad",
    linkedin: "https://www.linkedin.com/in/aditya-gayakwad-ba993026a/",
  },
  areaServed: ["India", "United Arab Emirates", "Australia"],
};

// Every call to action opens WhatsApp with a message written for that spot,
// and offers the same message by email for people without WhatsApp.
export type Cta = { whatsapp: string; email: string };

function makeCta(subject: string, message: string): Cta {
  return {
    whatsapp: `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`,
    email: `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`,
  };
}

const details = "\n\nWebsite:\nBusiness type:\nCity:";

export const ctas = {
  audit: makeCta(
    "Free Growsta audit",
    `Hi Aditya, I found Growsta online. Please run a free audit for my business.${details}`,
  ),
  fit: makeCta(
    "Is Growsta a fit for my business?",
    `Hi Aditya, I'd like to check whether Growsta is a fit for my business.${details}`,
  ),
  team: makeCta(
    "Growsta AI team",
    `Hi Aditya, I'd like to see how the Growsta AI team would work for my business.${details}`,
  ),
  pilot: (r: Region) =>
    makeCta(
      "Growsta 30-day search pilot",
      `Hi Aditya, I'm interested in the Growsta 30-day search pilot (${money(r, "pilot")}, ${r.name} pricing). What are the next steps?${details}`,
    ),
  question: makeCta("A question about Growsta", "Hi Aditya, I have a question about Growsta:\n\n"),
  addOn: (r: Region, name: string, key: PriceKey) =>
    makeCta(
      `Growsta ${name} add-on`,
      `Hi Aditya, I'm interested in adding ${name} (+${money(r, key)} per month, ${r.name} pricing) to the Growsta Search plan.${details}`,
    ),
  plan: (r: Region, p: Plan) =>
    makeCta(
      `Growsta ${p.name} plan`,
      `Hi Aditya, I'm interested in the Growsta ${p.name} plan (${money(r, p.id)} ${p.period}, ${r.name} pricing). Can we talk?${details}`,
    ),
};

/* ---------------------------------------------------------------- Regions and prices */

export type RegionId = "in" | "ae" | "au";
export type PriceKey = "pilot" | "search" | "growth" | "full" | "leads" | "frontDesk" | "ads";

export type Region = {
  id: RegionId;
  name: string;
  /** How the region is named inside a sentence, e.g. "in the UAE". */
  inName: string;
  currency: "INR" | "AED" | "AUD";
  /** Prefix shown before amounts, e.g. "₹", "AED ", "A$". */
  symbol: string;
  locale: string;
  taxNote: string;
  prices: Record<PriceKey, number>;
  /** IANA time zones that pre-select this region for a first-time visitor. */
  zones: RegExp;
};

export const regions: Region[] = [
  {
    id: "in",
    name: "India",
    inName: "in India",
    currency: "INR",
    symbol: "₹",
    locale: "en-IN",
    taxNote: "Prices in Indian rupees, excluding 18% GST.",
    prices: { pilot: 9999, search: 14999, growth: 27999, full: 34999, leads: 7999, frontDesk: 9999, ads: 7999 },
    zones: /^Asia\/(Kolkata|Calcutta)$/,
  },
  {
    id: "ae",
    name: "UAE",
    inName: "in the UAE",
    currency: "AED",
    symbol: "AED ",
    locale: "en-AE",
    taxNote: "Prices in UAE dirhams, excluding 5% VAT. Monthly plans are founding rates, locked for 12 months.",
    prices: { pilot: 2900, search: 3900, growth: 6900, full: 8900, leads: 1900, frontDesk: 2500, ads: 1900 },
    zones: /^Asia\/(Dubai|Muscat)$/,
  },
  {
    id: "au",
    name: "Australia",
    inName: "in Australia",
    currency: "AUD",
    symbol: "A$",
    locale: "en-AU",
    taxNote: "Prices in Australian dollars, excluding GST. Monthly plans are founding rates, locked for 12 months.",
    prices: { pilot: 490, search: 990, growth: 1790, full: 2290, leads: 490, frontDesk: 690, ads: 490 },
    zones: /^Australia\//,
  },
];

export const defaultRegion = regions[0];

export function regionById(id: string | null | undefined): Region | undefined {
  return regions.find((r) => r.id === id);
}

/** Amount without the currency, grouped for the region: 27,999 / 6,900 / 1,790. */
export function amount(region: Region, key: PriceKey): string {
  return new Intl.NumberFormat(region.locale, { maximumFractionDigits: 0 }).format(region.prices[key]);
}

/** Amount with the currency, for sentences and messages: ₹27,999 / AED 6,900 / A$1,790. */
export function money(region: Region, key: PriceKey): string {
  return `${region.symbol}${amount(region, key)}`;
}

export type Plan = {
  id: "search" | "growth" | "full";
  name: string;
  period: string;
  blurb: string;
  features: string[];
  featured?: boolean;
  cta: string;
};

export const pilot = {
  name: "30-day search pilot",
  note: "One time. We fix and grow your search presence for 30 days so you can judge the work before any monthly plan.",
};

export const plans: Plan[] = [
  {
    id: "search",
    name: "Search",
    period: "per month",
    blurb: "Get found on Google and named in AI answers.",
    features: [
      "SEO, AEO and GEO run every week",
      "2 to 3 new pages or posts a week",
      "Google Business Profile posts",
      "Rankings tracked against 5 competitors",
      "Monday report and monthly review call",
    ],
    cta: "Start with a free audit",
  },
  {
    id: "growth",
    name: "Growth",
    period: "per month",
    blurb: "Get found, then answer and follow up every enquiry.",
    features: [
      "Everything in Search",
      "Every enquiry captured and answered in minutes",
      "Front desk for booking, timing and price questions",
      "Follow-ups until the enquiry books or says no",
      "One report from search to booking",
    ],
    featured: true,
    cta: "Get a free audit",
  },
  {
    id: "full",
    name: "Full team",
    period: "per month",
    blurb: "Every agent working on one weekly plan.",
    features: [
      "Everything in Growth",
      "Google Ads built, watched and trimmed weekly",
      "Review requests and re-booking reminders (early access)",
      "Chief of staff: one plan across every channel",
      "Ad spend is paid separately, to Google",
    ],
    cta: "Talk to us",
  },
];
export const addOns: { id: PriceKey; name: string; note: string }[] = [
  { id: "leads", name: "Leads", note: "Capture, sort and instantly reply to every enquiry." },
  { id: "frontDesk", name: "Front desk", note: "Answers booking and pricing questions, day and night." },
  { id: "ads", name: "Ads", note: "Google Ads campaigns, wasted spend cut every week." },
];

export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: "What is Growsta?",
    a: "Growsta is an AI-native growth team for small businesses. Software agents cover the whole path to a sale: they get you found on Google and in AI assistants, run your Google Ads, answer every enquiry within minutes, follow up until the customer books, and ask happy customers for reviews and repeat visits. A real person reviews and approves every public action.",
  },
  {
    q: "Do I have to buy the whole team at once?",
    a: "No. Most businesses start with search, because it is the cheapest way to see results. Leads, Front desk and Ads are switched on once the first results show, and each one can be added on its own.",
  },
  {
    q: "Will Growsta talk to my customers?",
    a: "Only if you switch on Leads or Front desk, and only with replies built from the facts, prices and timings you approve. It hands the conversation to your team for anything it should not answer, such as medical or legal advice, complaints or custom quotes.",
  },
  {
    q: "Who pays for the ads?",
    a: "You pay Google directly for ad spend, on your own Google Ads account. Growsta builds the campaigns, blocks searches that waste money and checks spend every week. You set the budget and can pause it at any time.",
  },
  {
    q: "What do SEO, AEO and GEO mean?",
    a: "SEO (search engine optimisation) helps you rank on Google. AEO (answer engine optimisation) makes your site easy for AI assistants to quote as a direct answer. GEO (generative engine optimisation) helps tools like ChatGPT and Gemini recommend your business when someone asks for a provider like you. Growsta does all three together.",
  },
  {
    q: "How is Growsta different from a marketing agency?",
    a: "Growsta is connected to your Google Search Console, Analytics, ads account, enquiry inbox and live website, and it runs on a fixed schedule instead of when someone has time. It re-checks every change after it goes live, keeps old versions so any change can be undone in one step, and measures success by enquiries, bookings and repeat customers, not by reports.",
  },
  {
    q: "Why not just use ChatGPT myself?",
    a: "ChatGPT can write a page, but it cannot see your Search Console data, publish to your site, track your competitors every week or check whether a change worked. Growsta does the whole loop: watch, decide, do, then check and learn. It also blocks claims you are not allowed to make.",
  },
  {
    q: "Do I need any technical knowledge?",
    a: "No. You give access to Google Search Console and your website hosting once. After that you get a short plain-English report every Monday and approve changes with a reply.",
  },
  {
    q: "What access does Growsta need?",
    a: "Google Search Console, Google Analytics if you have it, and editor access to your website or hosting. For the Leads module, access to the inbox or form where enquiries arrive. You can remove access at any time.",
  },
  {
    q: "How soon will I see results?",
    a: "Fixes and new pages usually go live in the first one or two weeks. Search rankings and AI mentions take longer to build, often 6 to 12 weeks, depending on your market and competition. You see what changed in every Monday report.",
  },
  {
    q: "How much does Growsta cost?",
    a: `Prices are set for each region. ${regions
      .map(
        (r) =>
          `${r.inName.charAt(0).toUpperCase()}${r.inName.slice(1)}: the 30-day search pilot is ${money(r, "pilot")}, then Search ${money(r, "search")}, Growth ${money(r, "growth")} or Full team ${money(r, "full")} a month.`,
      )
      .join(" ")} Growth covers search, leads and front desk. Full team adds Google Ads, reviews and re-booking. Leads, Front desk and Ads can also be added to Search one at a time. Prices exclude local tax, and ad spend is paid separately to Google.`,
  },
  {
    q: "Which businesses is Growsta for?",
    a: "Owner-led small and mid-sized businesses where a new customer usually starts with a search, a call or a WhatsApp message: clinics and healthcare, salons, spas and wellness, education and training, real estate, home services and trades, professional services and manufacturers. It fits best if you are 1 to 5 years in, growing through word of mouth, hard to find on Google or in ChatGPT, and have paid an agency before without knowing what it brought in. It is probably not the right fit yet if you already have an in-house marketing team you are happy with, or sell only through marketplaces such as Amazon or Swiggy.",
  },
  {
    q: "Where does Growsta work?",
    a: "Growsta works remotely with businesses in India and the United Arab Emirates, and with selected businesses in Australia.",
  },
];
