import { addOns, faqs, pilot, plans, regions, site } from "@/lib/site";
import {
  Compare,
  Faq,
  FinalCta,
  FloatingWhatsApp,
  Footer,
  Header,
  Hero,
  HowItWorks,
  Modules,
  Pains,
  Pricing,
  Trust,
  Week,
  WhoFor,
} from "@/components/sections";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#org`,
      name: site.name,
      url: site.url,
      logo: `${site.url}/icon.svg`,
      email: site.email,
      telephone: site.phoneE164,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: site.phoneE164,
        email: site.email,
        availableLanguage: ["English"],
      },
      founder: { "@type": "Person", name: site.founder.name, sameAs: [site.founder.linkedin] },
      areaServed: site.areaServed.map((name) => ({ "@type": "Country", name })),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      description: site.description,
      publisher: { "@id": `${site.url}/#org` },
      inLanguage: "en-IN",
    },
    {
      "@type": "Service",
      "@id": `${site.url}/#service`,
      name: "Growsta AI growth team",
      serviceType: "AI growth team for small businesses: SEO, AEO, GEO, Google Ads, lead response, front desk, follow-ups, reviews and re-booking",
      description: site.description,
      provider: { "@id": `${site.url}/#org` },
      areaServed: site.areaServed.map((name) => ({ "@type": "Country", name })),
      audience: { "@type": "BusinessAudience", audienceType: "Owner-led small and mid-sized businesses that depend on enquiries and bookings: clinics and healthcare, salons and wellness, education, real estate, home services, professional services and manufacturers" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Growsta plans",
        itemListElement: regions.map((r) => ({
          "@type": "OfferCatalog",
          name: `Growsta plans (${r.name}, ${r.currency})`,
          itemListElement: [
            { name: pilot.name, description: pilot.note, key: "pilot" as const },
            ...plans.map((p) => ({ name: `${p.name} plan`, description: p.blurb, key: p.id })),
            ...addOns.map((a) => ({ name: `${a.name} add-on`, description: a.note, key: a.id })),
          ].map((o) => ({
            "@type": "Offer",
            name: o.name,
            description: o.description,
            price: String(r.prices[o.key]),
            priceCurrency: r.currency,
            eligibleRegion: { "@type": "Country", name: r.id === "ae" ? "United Arab Emirates" : r.name },
          })),
        })),
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${site.url}/#faq`,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Header />
      <main id="main" className="flex-1">
        <Hero />
        <Pains />
        <WhoFor />
        <HowItWorks />
        <Modules />
        <Week />
        <Compare />
        <Trust />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
