import { addOns, auditMailto, faqs, plans, site } from "@/lib/site";
import { Arrow, ButtonLink, Check, Container, Dash, Eyebrow, Icon, Logo, SectionHeading } from "@/components/ui";

/* ---------------------------------------------------------------- Header */

export function Header() {
  const links = [
    { href: "#how", label: "How it works" },
    { href: "#what", label: "What you get" },
    { href: "#pricing", label: "Pricing" },
    { href: "#faq", label: "FAQ" },
  ];
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/85 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-6">
        <a href="#top" aria-label="Growsta home">
          <Logo />
        </a>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8 text-[15px] font-medium text-muted">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors hover:text-ink">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ButtonLink href={auditMailto} className="min-h-10 px-5 text-sm">
          Free audit
        </ButtonLink>
      </Container>
    </header>
  );
}

/* ---------------------------------------------------------------- Hero */

function ReportCard() {
  const rows = [
    { tag: "Fixed", text: "9 pages Google could not open", tone: "bg-mint/60 text-forest" },
    { tag: "Live", text: "3 new service pages, checked after publishing", tone: "bg-mint/60 text-forest" },
    { tag: "AI", text: "Now named by Perplexity for “physiotherapist near Andheri”", tone: "bg-saffron/30 text-clay" },
    { tag: "Next", text: "2 pages need your approval", tone: "bg-sand text-ink" },
  ];
  return (
    <figure className="relative" aria-label="Example of a Growsta Monday report">
      <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-forest/5" />
      <div className="rounded-[var(--radius-card)] border border-line bg-card p-6 shadow-[var(--shadow-card)] sm:p-7">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Monday report</p>
            <p className="display mt-1 text-2xl font-medium">Week 6 for your business</p>
          </div>
          <span className="rounded-full bg-forest px-3 py-1 text-xs font-semibold text-paper">On track</span>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3">
          {[
            { k: "Enquiries", v: "+12" },
            { k: "Searches you appear in", v: "+48" },
            { k: "AI mentions", v: "3 of 20" },
          ].map((m) => (
            <div key={m.k} className="rounded-xl bg-paper px-3 py-3">
              <p className="display text-2xl font-semibold text-forest">{m.v}</p>
              <p className="mt-1 text-xs leading-snug text-muted">{m.k}</p>
            </div>
          ))}
        </div>

        <ul className="mt-6 space-y-3">
          {rows.map((r) => (
            <li key={r.text} className="flex items-start gap-3 text-[15px] leading-snug">
              <span className={`mt-0.5 rounded-md px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide ${r.tone}`}>
                {r.tag}
              </span>
              <span>{r.text}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
          <p className="text-sm text-muted">Approve by replying to this email</p>
          <span className="rounded-full border border-forest px-3 py-1 text-sm font-semibold text-forest">Approve</span>
        </div>
      </div>
      <figcaption className="mt-4 text-center text-xs text-muted">
        Illustration of the weekly report format. Not a client result.
      </figcaption>
    </figure>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="grain absolute inset-0 -z-10 opacity-60" />
      <Container className="grid items-center gap-14 pt-14 pb-20 sm:pt-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:pb-28">
        <div>
          <Eyebrow>AI growth team for small businesses</Eyebrow>
          <h1 className="display mt-5 text-[2.75rem] leading-[1.02] font-medium sm:text-6xl lg:text-7xl">
            Get found on Google. <span className="italic text-forest">Get named by ChatGPT.</span> Get the customer.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
            Growsta is a team of AI agents that improves your website every week, answers every enquiry and tells you
            what changed every Monday, in plain English. A real person approves every change before it goes live.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={auditMailto}>
              Get your free audit <Arrow />
            </ButtonLink>
            <ButtonLink href="#how" variant="secondary">
              See how it works
            </ButtonLink>
          </div>
          <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            {["No technical skills needed", "Pilot from ₹9,999", "You keep all the work"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Check /> {t}
              </li>
            ))}
          </ul>
        </div>
        <ReportCard />
      </Container>
    </section>
  );
}

/* ---------------------------------------------------------------- Pains */

export function Pains() {
  const pains = [
    {
      t: "Customers search. They find your competitor.",
      d: "You are good at what you do, but Google shows three other names before yours.",
    },
    {
      t: "ChatGPT recommends someone else.",
      d: "More buyers now ask an AI assistant who to call. If it has never heard of you, you are not in the answer.",
    },
    {
      t: "Agency reports nobody can read.",
      d: "You pay every month and get a PDF of charts. Nobody can say how many customers it brought.",
    },
    {
      t: "Enquiries wait until morning.",
      d: "A lead that waits a few hours has often already booked with whoever replied first.",
    },
  ];
  return (
    <section aria-labelledby="pains-title" className="border-y border-line bg-card">
      <Container className="py-20 sm:py-24">
        <SectionHeading id="pains-title" eyebrow="Sound familiar?" title="Being good is not the same as being found." />
        <div className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2">
          {pains.map((p, i) => (
            <div key={p.t} className="bg-card p-7 sm:p-9">
              <p className="display text-sm font-semibold text-clay">0{i + 1}</p>
              <h3 className="display mt-3 text-2xl leading-snug font-medium">{p.t}</h3>
              <p className="mt-3 leading-relaxed text-muted">{p.d}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ---------------------------------------------------------------- How it works */

export function HowItWorks() {
  const steps = [
    { n: "Watch", icon: "eye", d: "Reads your Google Search Console, Analytics, website and five competitors, every day." },
    { n: "Decide", icon: "target", d: "Picks the few changes most likely to bring enquiries this week, with the evidence for each." },
    { n: "Do", icon: "pen", d: "Fixes pages, writes new ones and updates your Google profile, after you approve." },
    { n: "Check and learn", icon: "chart", d: "Re-checks every change live, keeps what works and undoes what does not." },
  ];
  return (
    <section id="how" aria-labelledby="how-title" className="bg-forest text-paper">
      <Container className="py-20 sm:py-28">
        <SectionHeading
          id="how-title"
          tone="dark"
          eyebrow="How it works"
          title="One loop, every week, for as long as you grow."
          lead="Growsta does not hand you a one-time report. It runs the same four steps on a schedule, like a team that never takes a week off."
        />
        <ol className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.n} className="relative rounded-[var(--radius-card)] border border-paper/15 bg-forest-deep/50 p-7">
              <div className="flex items-center justify-between">
                <span className="grid size-12 place-items-center rounded-full bg-saffron text-ink">
                  <Icon name={s.icon} />
                </span>
                <span className="display text-5xl font-medium text-paper/15">{i + 1}</span>
              </div>
              <h3 className="display mt-6 text-2xl font-medium">{s.n}</h3>
              <p className="mt-3 leading-relaxed text-mint">{s.d}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

/* ---------------------------------------------------------------- Modules */

export function Modules() {
  const modules = [
    {
      icon: "search",
      t: "Get found",
      tag: "SEO",
      d: "Technical fixes, service and area pages, Google Business Profile posts and directory listings.",
      pilot: true,
    },
    {
      icon: "spark",
      t: "AI answers",
      tag: "AEO and GEO",
      d: "Structures your site so ChatGPT, Gemini and Perplexity can quote you, and checks every week whether they do.",
      pilot: true,
    },
    {
      icon: "pen",
      t: "Content",
      tag: "Pages and posts",
      d: "Writes pages and articles only from facts you approved, in your voice, with claims checked first.",
      pilot: true,
    },
    {
      icon: "chart",
      t: "Reporting",
      tag: "Every Monday",
      d: "What changed, what it did, and what is next. One page, plain English, no jargon.",
      pilot: true,
    },
    {
      icon: "inbox",
      t: "Leads",
      tag: "Add-on",
      d: "Captures every enquiry from your site and forms, sorts it, and sends an instant first reply.",
      pilot: false,
    },
    {
      icon: "chat",
      t: "Front desk",
      tag: "Add-on",
      d: "Answers booking, timing and pricing questions day and night, and hands over to your team.",
      pilot: false,
    },
    {
      icon: "target",
      t: "Ads",
      tag: "Add-on",
      d: "Builds Google Ads campaigns, blocks wasted searches and checks spend every week.",
      pilot: false,
    },
    {
      icon: "user",
      t: "Chief of staff",
      tag: "Full team",
      d: "Turns everything above into one weekly plan, so every agent works on the same goal.",
      pilot: false,
    },
  ];
  return (
    <section id="what" aria-labelledby="what-title">
      <Container className="py-20 sm:py-28">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="what-title"
            eyebrow="What you get"
            title="A whole growth team. Switched on one piece at a time."
            lead="Start with search. Add leads, front desk and ads once the first results show."
          />
          <p className="flex items-center gap-2 text-sm font-medium text-forest">
            <span className="size-2.5 rounded-full bg-forest" /> Included in the search pilot
          </p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {modules.map((m) => (
            <article
              key={m.t}
              className={`flex flex-col rounded-[var(--radius-card)] border p-6 transition-shadow hover:shadow-[var(--shadow-card)] ${
                m.pilot ? "border-forest/30 bg-card" : "border-line bg-paper"
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`grid size-11 place-items-center rounded-xl ${
                    m.pilot ? "bg-forest text-paper" : "bg-sand text-ink"
                  }`}
                >
                  <Icon name={m.icon} />
                </span>
                {m.pilot ? <span className="size-2.5 rounded-full bg-forest" aria-label="Included in the pilot" /> : null}
              </div>
              <h3 className="display mt-5 text-xl font-medium">{m.t}</h3>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-clay">{m.tag}</p>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{m.d}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ---------------------------------------------------------------- A week */

export function Week() {
  const days = [
    { time: "Mon 07:00", t: "Reads last week’s Google data", d: "Spots a service page that slipped from position 4 to 11." },
    { time: "Mon 09:00", t: "Checks five competitors", d: "Notices one of them published a new pricing page." },
    { time: "Tue", t: "Drafts three pages", d: "Every claim is checked against the facts you approved." },
    { time: "Wed", t: "You approve with one reply", d: "Nothing public goes live without a yes from you." },
    { time: "Thu", t: "Publishes and re-checks", d: "Each page is opened live, tested, and its old version kept for one-step undo." },
    { time: "Fri", t: "Asks the AI assistants", d: "Puts the questions your buyers ask to ChatGPT, Gemini and Perplexity and records who they name." },
    { time: "Sat, Sun", t: "Answers enquiries", d: "With Leads switched on, every new enquiry gets a reply within minutes." },
    { time: "Mon 08:00", t: "Your report arrives", d: "One page: what changed, what it did, what is next." },
  ];
  return (
    <section aria-labelledby="week-title" className="border-y border-line bg-sand/60">
      <Container className="grid gap-12 py-20 sm:py-28 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="week-title"
            eyebrow="A week with Growsta"
            title="While you run the business, the work keeps moving."
            lead="This is what a normal week looks like once Growsta is connected. You spend about five minutes of it, on Wednesday."
          />
        </div>
        <ol className="relative space-y-0 border-l-2 border-forest/25 pl-8">
          {days.map((d) => (
            <li key={d.time + d.t} className="relative pb-9 last:pb-0">
              <span className="absolute top-1.5 -left-[41px] size-4 rounded-full border-4 border-paper bg-forest" />
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-clay">{d.time}</p>
              <h3 className="display mt-1.5 text-xl font-medium">{d.t}</h3>
              <p className="mt-1.5 leading-relaxed text-muted">{d.d}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

/* ---------------------------------------------------------------- Compare */

export function Compare() {
  const cols = ["Growsta", "Typical agency", "ChatGPT on your own"];
  const rows: { label: string; v: (boolean | string)[] }[] = [
    { label: "Connected to your Google data and live site", v: [true, "Sometimes", false] },
    { label: "Works to a fixed weekly schedule", v: [true, "When there is time", false] },
    { label: "Optimises for AI answers, not only Google", v: [true, "Rarely", false] },
    { label: "Re-checks every change after it goes live", v: [true, "Rarely", false] },
    { label: "One-step undo for any change", v: [true, false, false] },
    { label: "Measured by enquiries and bookings", v: [true, "Often traffic only", false] },
    { label: "You approve everything public", v: [true, "Sometimes", true] },
  ];
  const cell = (x: boolean | string) =>
    x === true ? (
      <span className="inline-flex items-center gap-2 font-medium text-forest">
        <Check /> <span className="sr-only">Yes</span>
      </span>
    ) : x === false ? (
      <span className="inline-flex items-center gap-2">
        <Dash /> <span className="sr-only">No</span>
      </span>
    ) : (
      <span className="text-sm text-muted">{x}</span>
    );
  return (
    <section aria-labelledby="compare-title">
      <Container className="py-20 sm:py-28">
        <SectionHeading
          id="compare-title"
          eyebrow="Why Growsta"
          title="Why not just hire an agency, or use ChatGPT?"
          lead="ChatGPT can write a page. An agency can send a report. Neither runs the whole loop every week against your real numbers."
        />
        <div className="relative mt-12 overflow-x-auto rounded-[var(--radius-card)] border border-line bg-card">
          <table className="w-full min-w-[640px] text-left">
            <caption className="sr-only">Growsta compared with a typical agency and using ChatGPT yourself</caption>
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="p-5 text-sm font-semibold text-muted">
                  What you get
                </th>
                {cols.map((c, i) => (
                  <th
                    key={c}
                    scope="col"
                    className={`p-5 text-sm font-semibold ${i === 0 ? "bg-forest text-paper" : "text-ink"}`}
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.label} className="border-b border-line last:border-0">
                  <th scope="row" className="p-5 text-[15px] font-medium">
                    {r.label}
                  </th>
                  {r.v.map((x, i) => (
                    <td key={i} className={`p-5 ${i === 0 ? "bg-forest/[0.06]" : ""}`}>
                      {cell(x)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </section>
  );
}

/* ---------------------------------------------------------------- Trust */

export function Trust() {
  const items = [
    { icon: "user", t: "A real person approves", d: "Every public change waits for your yes. A named person at Growsta is accountable for the work." },
    { icon: "shield", t: "Claims are checked first", d: "Banned or unproven claims are blocked before a page is ever shown to you." },
    { icon: "undo", t: "Any change can be undone", d: "Old versions are kept, so one step puts a page back exactly as it was." },
    { icon: "eye", t: "Your data stays yours", d: "You keep all pages and content. Remove our access whenever you like." },
  ];
  return (
    <section aria-labelledby="trust-title" className="bg-forest-deep text-paper">
      <Container className="py-20 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <SectionHeading
            id="trust-title"
            tone="dark"
            eyebrow="Safe by design"
            title="AI does the work. You stay in charge."
          />
          <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
            {items.map((i) => (
              <div key={i.t}>
                <span className="text-saffron">
                  <Icon name={i.icon} className="size-7" />
                </span>
                <h3 className="display mt-4 text-xl font-medium">{i.t}</h3>
                <p className="mt-2 leading-relaxed text-mint">{i.d}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ---------------------------------------------------------------- Pricing */

export function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title">
      <Container className="py-20 sm:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Pricing</Eyebrow>
          <h2 id="pricing-title" className="display mt-4 text-4xl leading-[1.08] font-medium sm:text-5xl">
            Start small. Grow when it works.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Prices for India, excluding GST. Serving the UAE? Ask us for pricing in AED.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3 lg:items-stretch">
          {plans.map((p) => (
            <article
              key={p.name}
              className={`flex flex-col rounded-[var(--radius-card)] p-8 ${
                p.featured
                  ? "bg-forest text-paper shadow-[var(--shadow-card)] lg:-my-4 lg:py-12"
                  : "border border-line bg-card"
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">{p.name}</h3>
                {p.featured ? (
                  <span className="rounded-full bg-saffron px-3 py-1 text-xs font-bold text-ink">Recommended</span>
                ) : null}
              </div>
              <p className={`mt-2 text-[15px] ${p.featured ? "text-mint" : "text-muted"}`}>{p.blurb}</p>
              <p className="mt-7 flex items-baseline gap-2">
                <span className="display text-5xl font-medium">{p.price}</span>
                <span className={`text-sm ${p.featured ? "text-mint" : "text-muted"}`}>{p.period}</span>
              </p>
              <ul className="mt-7 flex-1 space-y-3.5">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3 text-[15px] leading-snug">
                    <Check className={p.featured ? "text-saffron" : "text-forest"} />
                    {f}
                  </li>
                ))}
              </ul>
              <ButtonLink href={auditMailto} variant={p.featured ? "onDark" : "secondary"} className="mt-9 w-full">
                {p.cta}
              </ButtonLink>
            </article>
          ))}
        </div>

        <div className="mt-14 rounded-[var(--radius-card)] border border-line bg-card p-7 sm:p-9">
          <h3 className="display text-2xl font-medium">Add to the Search plan</h3>
          <dl className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {addOns.map((a) => (
              <div key={a.name} className="border-t border-line pt-4">
                <dt className="font-semibold">{a.name}</dt>
                <dd className="mt-1 text-sm font-semibold text-clay">{a.price}</dd>
                <dd className="mt-2 text-sm leading-relaxed text-muted">{a.note}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}

/* ---------------------------------------------------------------- Who for */

export function WhoFor() {
  const industries = [
    "Clinics and healthcare",
    "Salons and spas",
    "Education and training",
    "Real estate",
    "Home services",
    "Professional services",
    "Manufacturers",
    "Showrooms and retail",
    "Gyms and wellness",
    "Restaurants and cafés",
  ];
  return (
    <section aria-labelledby="who-title" className="border-y border-line bg-card">
      <Container className="grid gap-12 py-20 sm:py-24 lg:grid-cols-2 lg:gap-20">
        <SectionHeading
          id="who-title"
          eyebrow="Who it is for"
          title="Owner-led businesses that are good, but hard to find."
          lead="Growsta works best for businesses one to five years old, growing through word of mouth, and tired of agencies that never showed what they did. We work with businesses in India and the UAE."
        />
        <ul className="flex flex-wrap content-start gap-3">
          {industries.map((i) => (
            <li key={i} className="rounded-full border border-line bg-paper px-5 py-2.5 text-[15px] font-medium">
              {i}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* ---------------------------------------------------------------- FAQ */

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title">
      <Container className="grid gap-12 py-20 sm:py-28 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="faq-title"
            eyebrow="Questions"
            title="Straight answers."
            lead={
              <>
                Something else on your mind? Email{" "}
                <a href={`mailto:${site.email}`} className="font-semibold text-forest underline underline-offset-4">
                  {site.email}
                </a>
                .
              </>
            }
          />
        </div>
        <div className="divide-y divide-line border-y border-line">
          {faqs.map((f) => (
            <details key={f.q} className="group py-2">
              <summary className="flex cursor-pointer items-center justify-between gap-6 py-4">
                <h3 className="display text-xl font-medium">{f.q}</h3>
                <span className="faq-icon grid size-8 shrink-0 place-items-center rounded-full border border-line text-forest transition-transform">
                  <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M10 4v12M4 10h12" strokeLinecap="round" />
                  </svg>
                </span>
              </summary>
              <p className="pb-5 pr-12 leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ---------------------------------------------------------------- Final CTA + footer */

export function FinalCta() {
  const steps = [
    "Email us your website address",
    "Get a free audit within 3 working days",
    "Start a 30-day pilot if it makes sense",
  ];
  return (
    <section aria-labelledby="cta-title" className="px-5 pb-20 sm:px-8">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-forest text-paper">
        <div className="grid gap-12 p-9 sm:p-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <h2 id="cta-title" className="display text-4xl leading-[1.05] font-medium sm:text-5xl">
              Find out where you stand. <span className="italic text-saffron">Free.</span>
            </h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-mint">
              We check your website, your Google presence and what AI assistants say about you, then show you the
              three changes that matter most. No obligation.
            </p>
            <ButtonLink href={auditMailto} variant="onDark" className="mt-9">
              Get your free audit <Arrow />
            </ButtonLink>
          </div>
          <ol className="space-y-4">
            {steps.map((s, i) => (
              <li key={s} className="flex items-center gap-4 rounded-2xl bg-forest-deep/60 p-5">
                <span className="display grid size-10 shrink-0 place-items-center rounded-full bg-paper text-lg font-semibold text-forest">
                  {i + 1}
                </span>
                <span className="font-medium">{s}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <Container className="flex flex-col gap-8 py-12 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-4 text-sm leading-relaxed text-muted">
            An AI-native growth team for small businesses in India and the UAE. SEO, AEO, GEO, leads, front desk and
            ads, with a human approving every change.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-10 text-sm">
          <div>
            <p className="font-semibold">Product</p>
            <ul className="mt-3 space-y-2 text-muted">
              <li><a className="hover:text-ink" href="#how">How it works</a></li>
              <li><a className="hover:text-ink" href="#pricing">Pricing</a></li>
              <li><a className="hover:text-ink" href="#faq">FAQ</a></li>
              <li><a className="hover:text-ink" href="/llms.txt">llms.txt</a></li>
            </ul>
          </div>
          <div>
            <p className="font-semibold">Contact</p>
            <ul className="mt-3 space-y-2 text-muted">
              <li><a className="hover:text-ink" href={`mailto:${site.email}`}>Email</a></li>
              <li>
                <a className="hover:text-ink" href={site.founder.linkedin} rel="noopener" target="_blank">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>
      </Container>
      <Container className="border-t border-line py-6 text-xs text-muted">
        © 2026 {site.name}. All rights reserved.
      </Container>
    </footer>
  );
}
