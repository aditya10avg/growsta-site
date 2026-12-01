// Single source of truth for site copy that is reused in metadata, JSON-LD and llms.txt.

function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
}

export const site = {
  name: "Growsta",
  url: resolveSiteUrl(),
  title: "Growsta | AI growth team for small businesses (SEO, AEO and GEO)",
  description:
    "Growsta is an AI-native growth team for small businesses. It gets you found on Google and named in ChatGPT, Gemini and Perplexity answers, answers every enquiry, and reports results every Monday. A real person approves every change.",
  email: "adityavg1005@gmail.com",
  founder: {
    name: "Aditya Gayakwad",
    linkedin: "https://www.linkedin.com/in/aditya-gayakwad-ba993026a/",
  },
  areaServed: ["India", "United Arab Emirates", "Australia"],
};

export const auditMailto = `mailto:${site.email}?subject=${encodeURIComponent(
  "Free Growsta audit",
)}&body=${encodeURIComponent(
  "Hi Aditya,\n\nPlease run a free audit for my business.\n\nWebsite:\nBusiness type:\nCity:\nPhone or WhatsApp:\n\nThanks",
)}`;

export type Plan = {
  name: string;
  price: string;
  period: string;
  blurb: string;
  features: string[];
  featured?: boolean;
  cta: string;
};

export const plans: Plan[] = [
  {
    name: "Search pilot",
    price: "₹9,999",
    period: "one time, 30 days",
    blurb: "Try it on your own website before you commit to anything.",
    features: [
      "Full audit of your site, Google profile and competitors",
      "Technical fixes and page improvements",
      "AI-answer check: ChatGPT, Gemini and Perplexity",
      "Weekly report in plain English",
      "You keep all the work",
    ],
    cta: "Start with a free audit",
  },
  {
    name: "Search",
    price: "₹14,999",
    period: "per month",
    blurb: "Get found on Google and in AI answers, every week.",
    features: [
      "SEO, AEO and GEO run every week",
      "2 to 3 new pages or posts a week",
      "Rankings tracked against 5 competitors",
      "Google Business Profile posts",
      "Monday report and monthly review call",
    ],
    featured: true,
    cta: "Get a free audit",
  },
  {
    name: "Full team",
    price: "₹34,999",
    period: "per month",
    blurb: "Search, leads, front desk and ads working together.",
    features: [
      "Everything in Search",
      "Every enquiry answered within minutes",
      "Front desk that handles booking questions",
      "Google Ads built, watched and trimmed",
      "Ad spend is paid separately, to Google",
    ],
    cta: "Talk to us",
  },
];

export const addOns = [
  { name: "Leads", price: "+₹7,999 / month", note: "Capture, sort and instantly reply to every enquiry." },
  { name: "Front desk", price: "+₹9,999 / month", note: "Answers booking and pricing questions, day and night." },
  { name: "Ads", price: "+₹7,999 / month", note: "Google Ads campaigns, wasted spend cut every week." },
  { name: "Growth bundle", price: "₹27,999 / month", note: "Search plus Leads plus Front desk." },
];

export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: "What is Growsta?",
    a: "Growsta is an AI-native growth team for small businesses. Software agents improve your website for Google, get your business named in AI assistants like ChatGPT, Gemini and Perplexity, answer new enquiries and report results every week. A real person reviews and approves every public change.",
  },
  {
    q: "What do SEO, AEO and GEO mean?",
    a: "SEO (search engine optimisation) helps you rank on Google. AEO (answer engine optimisation) makes your site easy for AI assistants to quote as a direct answer. GEO (generative engine optimisation) helps tools like ChatGPT and Gemini recommend your business when someone asks for a provider like you. Growsta does all three together.",
  },
  {
    q: "How is Growsta different from an SEO agency?",
    a: "Growsta is connected to your Google Search Console, Analytics and live website, and it runs on a fixed schedule instead of when someone has time. It re-checks every change after it goes live, keeps old versions so any change can be undone in one step, and measures success by enquiries and bookings, not by reports.",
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
    a: "In India, the 30-day search pilot is ₹9,999 and the Search plan is ₹14,999 a month. Leads, Front desk and Ads can be added, and the Full team plan is ₹34,999 a month. Ad spend is paid separately to Google. Ask us for UAE pricing in AED.",
  },
  {
    q: "Which businesses is Growsta for?",
    a: "Owner-led small and mid-sized businesses that depend on local or online enquiries: clinics and healthcare, salons and spas, education and training, real estate, home services, professional services, manufacturers and showrooms. It works best for businesses that are growing but hard to find in search.",
  },
  {
    q: "Where does Growsta work?",
    a: "Growsta works remotely with businesses in India and the United Arab Emirates, and with selected businesses in Australia.",
  },
];
