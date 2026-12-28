# Growsta landing page

Marketing Landing Page for Growsta, an AI-native growth team for small businesses. Next.js 16 (App Router), Tailwind CSS 4, fully static.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

## Deploy on Vercel


1. In Vercel, choose **Add New > Project** and import this GitHub repo. The defaults (Next.js, `npm run build`) are correct.
2. Optional: set `NEXT_PUBLIC_SITE_URL` to your final domain, for example `https://growsta.in`. Without it, the site uses Vercel's production domain for canonical URLs, the sitemap and social images.
3. After the first deploy, add the domain in Search Console and submit `/sitemap.xml`.

## Where to edit

| What | File |
|---|---|
| Prices, plans, add-ons, FAQ, contact email | `lib/site.ts` |
| Page sections and copy | `components/sections.tsx` |
| Colours, fonts, radius | `app/globals.css` (`@theme`) |
| Title, description, social tags | `app/layout.tsx` |
| Text for AI assistants | `public/llms.txt` |

The FAQ and prices in `lib/site.ts` feed the visible page and the JSON-LD (`FAQPage`, `Service`, `OfferCatalog`). Update `public/llms.txt` by hand when prices change.

## SEO and AEO in this build

- One H1, semantic sections, every section headed.
- Metadata: canonical, Open Graph, Twitter card, generated 1200x630 social image (`app/opengraph-image.tsx`).
- JSON-LD: Organization, WebSite, Service with an offer catalogue, FAQPage.
- `robots.txt` allows all crawlers and names the main AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended and others) explicitly.
- `sitemap.xml`, `manifest.webmanifest`, `llms.txt`.
- No client JavaScript of our own: the FAQ uses native `<details>`.
- Security headers in `next.config.ts`.
