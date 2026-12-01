import { addOns, auditMailto, faqs, pilot, plans, site } from "@/lib/site";
import { Arrow, ButtonLink, Check, Container, Dash, Eyebrow, Icon, Logo, SectionHeading } from "@/components/ui";

/* ---------------------------------------------------------------- Header */

export function Header() {
  const links = [
    { href: "#how", label: "How it works" },
    { href: "#team", label: "The team" },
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

function JourneyCard() {
  const steps = [
    { time: "Tue 21:14", agent: "Get found", text: "Searches “physiotherapist near Andheri”. Your new page shows up.", tone: "bg-mint/60 text-forest" },
    { time: "Tue 21:16", agent: "Leads", text: "Sends an enquiry from your site. Gets a reply in 2 minutes.", tone: "bg-mint/60 text-forest" },
    { time: "Tue 21:19", agent: "Front desk", text: "Asks about price and timing. Books Thursday at 6 PM.", tone: "bg-saffron/30 text-clay" },
    { time: "Thu 17:00", agent: "Reminder", text: "Gets a reminder an hour before. Shows up.", tone: "bg-sand text-ink" },
    { time: "Fri 10:00", agent: "Reviews", text: "Is asked for a Google review. Leaves five stars.", tone: "bg-sand text-ink" },
  ];
  return (
    <figure className="relative" aria-label="Example of one customer's path through Growsta">
      <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-forest/5" />
      <div className="rounded-[var(--radius-card)] border border-line bg-card p-6 shadow-[var(--shadow-card)] sm:p-7">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">One new customer</p>
            <p className="display mt-1 text-2xl font-medium">From search to review</p>
          </div>
          <span className="rounded-full bg-forest px-3 py-1 text-xs font-semibold text-paper">Booked</span>
        </div>
        <ol className="relative mt-6 space-y-4 border-l-2 border-line pl-6">
          {steps.map((s) => (
            <li key={s.time} className="relative">
              <span className="absolute top-1.5 -left-[31px] size-3 rounded-full border-2 border-card bg-forest" />
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-muted">{s.time}</span>
                <span className={`rounded-md px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide ${s.tone}`}>
                  {s.agent}
                </span>
              </div>
              <p className="mt-1 text-[15px] leading-snug">{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
          <p className="text-sm text-muted">Your team only stepped in once</p>
          <span className="rounded-full border border-forest px-3 py-1 text-sm font-semibold text-forest">Monday report</span>
        </div>
      </div>
      <figcaption className="mt-4 text-center text-xs text-muted">
        Illustration of how the agents hand a customer along. Not a client result.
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
            Get found. Get the enquiry. <span className="italic text-forest">Get the customer back.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
            Growsta is a team of AI agents that brings you customers from the first search to the repeat visit. It gets
            you found on Google and in ChatGPT, runs your ads, answers every enquiry in minutes and follows up until the
            sale. A real person approves everything public.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={auditMailto}>
              Get your free audit <Arrow />
            </ButtonLink>
            <ButtonLink href="#team" variant="secondary">
              Meet the team
            </ButtonLink>
          </div>
          <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            {["No technical skills needed", "Start small, add agents later", "You keep all the work"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Check /> {t}
              </li>
            ))}
          </ul>
        </div>
        <JourneyCard />
      </Container>
    </section>
  );
}
/* ---------------------------------------------------------------- Pains */

export function Pains() {
  const pains = [
    {
      t: "Customers search. They find your competitor.",
      d: "Google and ChatGPT show other names before yours, so the buyer never hears of you.",
    },
    {
      t: "Ads spend money on the wrong searches.",
      d: "Nobody checks which clicks became customers, so the same waste repeats every month.",
    },
    {
      t: "Enquiries wait until morning.",
      d: "A lead that waits a few hours has often already booked with whoever replied first.",
    },
    {
      t: "Nobody follows up.",
      d: "People who asked about price and went quiet are never contacted again.",
    },
    {
      t: "Happy customers never come back.",
      d: "No review request, no reminder, no reason to return. Every month starts from zero.",
    },
    {
      t: "Five vendors, no clear answer.",
      d: "An SEO agency, an ads freelancer and a receptionist, and nobody can say what brought the last customer.",
    },
  ];
  return (
    <section aria-labelledby="pains-title" className="border-y border-line bg-card">
      <Container className="py-20 sm:py-24">
        <SectionHeading id="pains-title" eyebrow="Sound familiar?" title="Customers slip away at every step." />
        <div className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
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
    { n: "Watch", icon: "eye", d: "Reads your Google data, website, ads, enquiries and bookings, plus five competitors, every day." },
    { n: "Decide", icon: "target", d: "Picks the few actions most likely to bring customers this week, with the evidence for each." },
    { n: "Do", icon: "pen", d: "Publishes pages, adjusts ads, replies to leads and follows up, within the rules you approved." },
    { n: "Check and learn", icon: "chart", d: "Matches every action to enquiries and sales, keeps what works and undoes what does not." },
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
  const stages = [
    {
      n: "01",
      icon: "search",
      stage: "Get found",
      agent: "Search agent",
      d: "Puts you in front of people already looking for what you sell.",
      does: ["SEO fixes, service and area pages", "Named in ChatGPT, Gemini and Perplexity (AEO, GEO)", "Google Business Profile posts and directories"],
      status: "In every plan",
    },
    {
      n: "02",
      icon: "target",
      stage: "Bring in demand",
      agent: "Ads agent",
      d: "Turns ad spend into enquiries, not just clicks.",
      does: ["Google Ads campaigns built for you", "Wasted searches blocked every week", "Spend and pacing checked against bookings"],
      status: "Full team or add-on",
    },
    {
      n: "03",
      icon: "inbox",
      stage: "Answer every lead",
      agent: "Leads and Front desk",
      d: "Replies in minutes, day and night, so no enquiry goes cold.",
      does: ["Every enquiry captured and sorted", "Instant first reply from approved facts", "Booking, timing and price questions answered"],
      status: "Growth or add-on",
    },
    {
      n: "04",
      icon: "chat",
      stage: "Win the sale",
      agent: "Follow-up agent",
      d: "Keeps talking to people who asked but did not book.",
      does: ["Follow-ups on quiet enquiries", "Hands hot leads to your team with context", "Tracks which enquiries became customers"],
      status: "Growth plan",
    },
    {
      n: "05",
      icon: "undo",
      stage: "Bring them back",
      agent: "Reviews and re-booking",
      d: "Turns one visit into a review, a repeat and a referral.",
      does: ["Google review requests after each visit", "Reminders before appointments", "Re-booking nudges when it is time again"],
      status: "Early access",
    },
  ];
  return (
    <section id="team" aria-labelledby="team-title">
      <Container className="py-20 sm:py-28">
        <SectionHeading
          id="team-title"
          eyebrow="The team"
          title="One AI team for the whole path to a sale."
          lead="Each agent owns one step. They pass every customer along to the next, so nothing falls between vendors. Start with search and switch the rest on as results show."
        />
        <ol className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {stages.map((s) => (
            <li key={s.stage} className="flex flex-col rounded-[var(--radius-card)] border border-line bg-card p-6">
              <div className="flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-xl bg-forest text-paper">
                  <Icon name={s.icon} />
                </span>
                <span className="display text-3xl font-medium text-forest/20">{s.n}</span>
              </div>
              <h3 className="display mt-5 text-xl font-medium">{s.stage}</h3>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-clay">{s.agent}</p>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{s.d}</p>
              <ul className="mt-4 flex-1 space-y-2 border-t border-line pt-4">
                {s.does.map((x) => (
                  <li key={x} className="flex gap-2 text-sm leading-snug">
                    <Check className="mt-px size-4 text-forest" />
                    {x}
                  </li>
                ))}
              </ul>
              <p className="mt-5 rounded-full bg-paper px-3 py-1.5 text-center text-xs font-semibold text-ink">{s.status}</p>
            </li>
          ))}
        </ol>
        <div className="mt-6 grid gap-6 rounded-[var(--radius-card)] bg-forest p-7 text-paper sm:p-9 lg:grid-cols-[auto_1fr_auto] lg:items-center">
          <span className="grid size-12 place-items-center rounded-full bg-saffron text-ink">
            <Icon name="user" />
          </span>
          <div>
            <h3 className="display text-2xl font-medium">Chief of staff, across every step</h3>
            <p className="mt-2 leading-relaxed text-mint">
              Reads search, ads, enquiries and bookings together, writes one weekly plan with the evidence for each
              action, and sends you a one-page Monday report: what changed, what it brought in, what is next.
            </p>
          </div>
          <p className="text-sm font-semibold text-saffron">Monday report in every plan</p>
        </div>
      </Container>
    </section>
  );
}
/* ---------------------------------------------------------------- A week */

export function Week() {
  const days = [
    { time: "Mon 07:00", t: "Reads last week across every channel", d: "A service page slipped on Google, and one ad group spent ₹4,000 with no enquiries." },
    { time: "Mon 08:00", t: "Your report arrives", d: "One page: what changed, what it brought in, and the plan for this week." },
    { time: "Mon 09:00", t: "Pauses the wasteful ads", d: "Blocks the searches that never became customers and moves budget to the ones that did." },
    { time: "Tue", t: "Drafts new pages", d: "Every claim is checked against the facts you approved. You approve with one reply." },
    { time: "Every day", t: "Answers every enquiry in minutes", d: "Night and weekend enquiries get a reply and a booking slot, not a wait until morning." },
    { time: "Wed", t: "Follows up the quiet ones", d: "People who asked about price last week get a short, polite follow-up." },
    { time: "Fri", t: "Asks the AI assistants", d: "Checks who ChatGPT, Gemini and Perplexity name for your buyers’ questions." },
    { time: "After each visit", t: "Asks for a review", d: "Happy customers get a review link, and a reminder when it is time to book again." },
  ];  return (
    <section aria-labelledby="week-title" className="border-y border-line bg-sand/60">
      <Container className="grid gap-12 py-20 sm:py-28 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="week-title"
            eyebrow="A week with Growsta"
            title="While you run the business, the work keeps moving."
            lead="This is a normal week with the full team switched on. You spend a few minutes of it, approving and reading one report."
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
    { label: "Search, AI answers, ads and leads in one team", v: [true, "Separate vendors", false] },
    { label: "Replies to enquiries in minutes, day and night", v: [true, false, false] },
    { label: "Follows up until the customer books", v: [true, false, false] },
    { label: "Optimises for AI answers, not only Google", v: [true, "Rarely", false] },
    { label: "Re-checks every change and can undo it", v: [true, "Rarely", false] },
    { label: "Measured by bookings and repeat customers", v: [true, "Often traffic only", false] },
    { label: "You approve everything public", v: [true, "Sometimes", true] },
  ];  const cell = (x: boolean | string) =>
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
          lead="ChatGPT can write a page. An agency can run your SEO or your ads. Neither answers your enquiries at midnight or follows them to a sale."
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
    { icon: "chat", t: "Talks only from approved facts", d: "Replies to customers use your prices, timings and rules, and hand anything sensitive to your team." },
    { icon: "eye", t: "Your data stays yours", d: "You keep all pages, campaigns and content. Remove our access whenever you like." },
  ];
  return (
    <section aria-labelledby="trust-title" className="bg-forest-deep text-paper">
      <Container className="py-20 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.6fr_1.4fr] lg:gap-16">
          <SectionHeading
            id="trust-title"
            tone="dark"
            eyebrow="Safe by design"
            title="AI does the work. You stay in charge."
          />
          <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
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
            Start with one agent. Add the team when it works.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Prices for India, excluding GST. Serving the UAE? Ask us for pricing in AED.
          </p>
        </div>

        <div className="mt-12 flex flex-col gap-4 rounded-[var(--radius-card)] border border-forest/30 bg-card p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-clay">Not sure yet?</p>
            <p className="display mt-1 text-2xl font-medium">
              {pilot.name}: <span className="text-forest">{pilot.price}</span>
            </p>
            <p className="mt-1 max-w-2xl text-[15px] text-muted">{pilot.note}</p>
          </div>
          <ButtonLink href={auditMailto} variant="secondary" className="shrink-0">
            Ask about the pilot
          </ButtonLink>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3 lg:items-stretch">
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
          <h3 className="display text-2xl font-medium">Or add one agent at a time to Search</h3>
          <dl className="mt-6 grid gap-6 sm:grid-cols-3">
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
          lead="Growsta works best for businesses that live on enquiries and bookings: one to five years old, growing through word of mouth, and tired of juggling an agency, a freelancer and a missed-call list. We work with businesses in India and the UAE."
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
              We check your website, Google presence, ads and what AI assistants say about you, and we test how fast
              an enquiry gets a reply. Then we show you the three changes that matter most. No obligation.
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
            An AI-native growth team for small businesses in India and the UAE. It gets you found, brings in demand,
            answers every enquiry, wins the sale and brings customers back, with a human approving every change.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-10 text-sm">
          <div>
            <p className="font-semibold">Product</p>
            <ul className="mt-3 space-y-2 text-muted">
              <li><a className="hover:text-ink" href="#how">How it works</a></li>
              <li><a className="hover:text-ink" href="#team">The team</a></li>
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
