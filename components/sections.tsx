import { addOns, ctas, faqs, pilot, plans, site } from "@/lib/site";
import { ButtonLink, Check, Container, Cross, CtaButtons, Dash, Eyebrow, Icon, Logo, SectionHeading, WhatsAppIcon } from "@/components/ui";
import { ChatThread, CountUp, Reveal, ScrollLine, Stagger, StaggerItem } from "@/components/motion";

/* ---------------------------------------------------------------- Header */

export function Header() {
  const links = [
    { href: "#who", label: "Who it's for" },
    { href: "#how", label: "How it works" },
    { href: "#team", label: "The team" },
    { href: "#pricing", label: "Pricing" },
    { href: "#faq", label: "FAQ" },
  ];
  return (
    <header className="glass sticky top-0 z-40 border-b border-line/60">
      <Container className="flex h-16 items-center justify-between gap-6">
        <a href="#top" aria-label="Growsta home" className="press">
          <Logo animated />
        </a>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-7 text-[14px] font-medium text-muted">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors hover:text-ink">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ButtonLink href={ctas.audit.whatsapp} external className="min-h-10 px-5 text-[14px]">
          <WhatsAppIcon className="size-4 text-signal" />
          Get a free audit
        </ButtonLink>
      </Container>
    </header>
  );
}

/* ---------------------------------------------------------------- Hero */

function Workspace() {
  const agents = [
    { name: "Get found", state: "Running", on: true },
    { name: "Ads", state: "Running", on: true },
    { name: "Leads", state: "Running", on: true },
    { name: "Front desk", state: "Running", on: true },
    { name: "Follow-up", state: "Running", on: true },
    { name: "Reviews", state: "Early access", on: false },
  ];
  const actions = [
    { tag: "Search", t: "Publish “Physiotherapy in Andheri West” page", d: "12 claims checked against your approved facts" },
    { tag: "Ads", t: "Block 14 searches that spent ₹4,000 with no enquiry", d: "Budget moved to the two ad groups that booked" },
    { tag: "Follow-up", t: "Send a reminder to 6 people who asked about price", d: "Written from your price list, not invented" },
  ];
  const stats = [
    { k: "New enquiries", n: 23, suffix: "" },
    { k: "Replied in 5 min", n: 23, suffix: " of 23" },
    { k: "Booked", n: 9, suffix: "" },
  ];
  return (
    <div
      className="enter-frame overflow-hidden rounded-[var(--radius-lg)] border border-line bg-paper text-left shadow-[var(--shadow-float)]"
      role="img"
      aria-label="Sample Growsta workspace showing this week's agents, actions waiting for approval and enquiry results. Sample data, not a client result."
    >
      {/* window bar */}
      <div className="flex items-center gap-4 border-b border-line bg-surface/70 px-4 py-3">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-3 rounded-full bg-[#e3e4e8]" />
          <span className="size-3 rounded-full bg-[#e3e4e8]" />
          <span className="size-3 rounded-full bg-[#e3e4e8]" />
        </div>
        <p className="flex-1 text-center text-[12px] font-medium text-muted">Monday report · week of 1 December</p>
        <span className="rounded-full bg-paper px-2.5 py-0.5 text-[11px] font-semibold text-muted ring-1 ring-line">
          Sample data
        </span>
      </div>

      <div className="grid md:grid-cols-[200px_1fr] lg:grid-cols-[210px_1fr_260px]">
        {/* agents */}
        <aside className="hidden border-r border-line p-4 md:block">
          <p className="px-2 text-[11px] font-semibold text-muted">Your team</p>
          <ul className="mt-2 space-y-0.5">
            {agents.map((a) => (
              <li key={a.name} className="flex items-center justify-between rounded-lg px-2 py-2 text-[13px] font-medium">
                <span>{a.name}</span>
                <span
                  className={`size-2 rounded-full ${a.on ? "live-dot bg-accent" : "bg-line"}`}
                  title={a.state}
                />
              </li>
            ))}
          </ul>
        </aside>

        {/* approvals */}
        <div className="p-5 sm:p-6">
          <div className="flex items-baseline justify-between gap-4">
            <p className="t-h3 text-[17px]">Waiting for your approval</p>
            <p className="text-[12px] text-muted">3 actions</p>
          </div>
          <Stagger as="ul" className="mt-4 space-y-2.5">
            {actions.map((a) => (
              <StaggerItem as="li" key={a.t} className="flex items-start gap-3 rounded-[var(--radius-sm)] border border-line p-3.5">
                <span className="mt-0.5 shrink-0 rounded-md bg-accent-soft px-2 py-0.5 text-[11px] font-semibold text-accent-deep">
                  {a.tag}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[14px] leading-snug font-medium">{a.t}</p>
                  <p className="mt-0.5 text-[12px] text-muted">{a.d}</p>
                </div>
                <span className="hidden shrink-0 rounded-full bg-ink px-3 py-1 text-[12px] font-semibold text-white sm:inline">
                  Approve
                </span>
              </StaggerItem>
            ))}
          </Stagger>
          <dl className="mt-5 grid grid-cols-3 gap-2.5">
            {stats.map((s) => (
              <div key={s.k} className="rounded-[var(--radius-sm)] bg-surface p-3">
                <dt className="text-[11px] text-muted">{s.k}</dt>
                <dd className="mt-1 text-[18px] font-semibold tracking-[-0.02em]">
                  <CountUp to={s.n} suffix={s.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* enquiry thread */}
        <div className="hidden border-l border-line bg-surface/50 p-5 lg:block">
          <p className="text-[11px] font-semibold text-muted">New enquiry · Tue 21:14</p>
          <ChatThread
            bubbles={[
              { from: "them", text: "Hi, do you have a slot this week for knee pain? What does it cost?" },
              { from: "us", text: "Yes. First visit is ₹800. Thursday 6 PM or Friday 11 AM?" },
              { from: "them", text: "Thursday 6 works." },
            ]}
            done={
              <p className="mt-2 flex items-center gap-2 text-[12px] font-semibold text-accent-deep">
                <Check className="size-4 text-accent" /> Booked · replied in 2 min
              </p>
            }
          />
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-gradient-to-b from-surface to-paper">
      <Container className="pt-16 pb-20 text-center sm:pt-24 lg:pb-28">
        <p className="enter t-small inline-flex items-center gap-2 rounded-full bg-paper px-3.5 py-1.5 text-[13px] font-medium text-muted ring-1 ring-line">
          <span className="size-1.5 rounded-full bg-accent" />
          Free audit in 3 working days · pilot from {pilot.price}
        </p>
        <h1
          className="enter t-display mx-auto mt-7 max-w-4xl text-[2.6rem] sm:text-6xl lg:text-[4.75rem]"
          style={{ ["--d" as string]: "60ms" }}
        >
          The AI growth team for small businesses
        </h1>
        <p
          className="enter mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl"
          style={{ ["--d" as string]: "120ms" }}
        >
          Get found on Google and in ChatGPT, answer every enquiry in minutes, follow up until the sale and bring
          customers back. A real person approves everything public.
        </p>
        <div
          className="enter mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:items-start"
          style={{ ["--d" as string]: "180ms" }}
        >
          <CtaButtons cta={ctas.audit} label="Get a free audit on WhatsApp" align="center" />
          <ButtonLink href="#who" variant="secondary">
            See who it&apos;s for
          </ButtonLink>
        </div>
        <div className="mx-auto mt-14 max-w-5xl sm:mt-16" style={{ ["--d" as string]: "260ms" }}>
          <Workspace />
        </div>
      </Container>
    </section>
  );
}

/* ---------------------------------------------------------------- Pains */

export function Pains() {
  const pains = [
    { icon: "search", stage: "Search", t: "They find your competitor.", d: "Google and ChatGPT name someone else first." },
    { icon: "target", stage: "Ads", t: "Ads pay for the wrong clicks.", d: "Nobody checks which clicks became customers." },
    { icon: "inbox", stage: "Enquiry", t: "Enquiries wait until morning.", d: "By then they booked whoever replied first." },
    { icon: "chat", stage: "Follow-up", t: "Nobody follows up.", d: "“How much?” and then silence, forever." },
    { icon: "heart", stage: "Repeat", t: "Customers never come back.", d: "No review ask, no reminder, no return visit." },
    { icon: "chart", stage: "Reporting", t: "Nobody knows what worked.", d: "Five vendors, and no answer to “where did this customer come from?”" },
  ];
  return (
    <section aria-labelledby="pains-title" className="bg-paper">
      <Container className="py-24 sm:py-32">
        <Reveal>
          <SectionHeading id="pains-title" eyebrow="Sound familiar?" title="Customers slip away at every step." />
        </Reveal>
        <Stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pains.map((p, i) => (
            <StaggerItem key={p.t} className="lift group relative overflow-hidden rounded-[var(--radius-md)] bg-surface p-7 sm:p-8">
              <div className="flex items-center justify-between">
                <span className="grid size-12 place-items-center rounded-2xl bg-paper text-accent ring-1 ring-line transition-transform duration-300 group-hover:scale-110">
                  <Icon name={p.icon} className="size-6" />
                </span>
                <span className="rounded-full bg-paper px-2.5 py-1 text-[12px] font-semibold text-muted ring-1 ring-line">
                  <span className="num">0{i + 1}</span> · {p.stage}
                </span>
              </div>
              <h3 className="t-h3 mt-7 text-[1.25rem]">{p.t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.d}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}

/* ---------------------------------------------------------------- Who it's for (ICP) */

export function WhoFor() {
  const fit = [
    "You own or run the business and make the marketing calls yourself.",
    "Customers find you by searching, calling or messaging, not only by walking past.",
    "You are 1 to 5 years in and growing mostly through word of mouth.",
    "You are good at the work, but hard to find on Google or in ChatGPT.",
    "You have paid an agency before and could not tell what it brought in.",
    "Enquiries go unanswered at night, on weekends or when the team is busy.",
  ];
  const notFit = [
    "You already have an in-house marketing team you are happy with.",
    "You sell only through marketplaces such as Amazon, Swiggy or Zomato.",
    "You need a large ads programme across many countries at once.",
  ];
  const industries = [
    {
      icon: "heart",
      t: "Clinics and healthcare",
      d: "Patients search at night. Get named first, reply in minutes, and have every claim checked before it goes live.",
    },
    {
      icon: "sparkle",
      t: "Salons, spas and wellness",
      d: "Bookings come from Google Maps and WhatsApp. Fill quiet slots and bring regulars back with reminders.",
    },
    {
      icon: "book",
      t: "Education and training",
      d: "Students and parents compare a lot. Show up for course searches, answer fee questions, follow up until they enrol.",
    },
    {
      icon: "home",
      t: "Real estate",
      d: "Each enquiry is worth a lot. Reply first, follow up for weeks, and pass serious buyers to your team.",
    },
    {
      icon: "pen",
      t: "Home services and trades",
      d: "Jobs go to whoever answers first. Rank in the areas you serve and reply while you are on site.",
    },
    {
      icon: "factory",
      t: "Professional services and manufacturers",
      d: "Buyers now ask ChatGPT for a shortlist. Clear service pages and answers put you on it.",
    },
  ];
  return (
    <section id="who" aria-labelledby="who-title" className="bg-surface">
      <Container className="py-24 sm:py-32">
        <Reveal>
          <SectionHeading
            id="who-title"
            eyebrow="Who it's for"
            title="Built for owner-led businesses that live on enquiries."
            lead="If a new customer usually starts with a search, a call or a WhatsApp message, Growsta is built for you. We work with businesses in India and the UAE."
          />
        </Reveal>

        <Reveal className="mt-14 grid gap-4 lg:grid-cols-[1.35fr_1fr]">
          <div className="rounded-[var(--radius-lg)] bg-paper p-8 ring-1 ring-line sm:p-10">
            <h3 className="t-h3 text-[1.375rem]">It is for you if</h3>
            <ul className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {fit.map((f) => (
                <li key={f} className="flex gap-3 text-[15px] leading-snug">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent text-white">
                    <svg aria-hidden="true" viewBox="0 0 20 20" className="size-3" fill="none" stroke="currentColor" strokeWidth="3">
                      <path d="M4.5 10.5l3.5 3.5 7.5-8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[var(--radius-lg)] bg-paper/60 p-8 ring-1 ring-line sm:p-10">
            <h3 className="t-h3 text-[1.375rem]">Probably not yet if</h3>
            <ul className="mt-6 space-y-4">
              {notFit.map((f) => (
                <li key={f} className="flex gap-3 text-[15px] leading-snug text-muted">
                  <Cross className="mt-px size-5 text-muted" />
                  {f}
                </li>
              ))}
            </ul>
            <p className="mt-8 border-t border-line pt-6 text-[15px] leading-relaxed">
              Not sure? The free audit tells you honestly whether Growsta would pay for itself.
            </p>
            <CtaButtons cta={ctas.fit} label="Check my fit on WhatsApp" variant="secondary" className="mt-5" />
          </div>
        </Reveal>

        <h3 className="t-h3 mt-20 text-[1.5rem] sm:text-[1.75rem]">Why it works in your trade</h3>
        <Stagger as="ul" className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((i) => (
            <StaggerItem as="li" key={i.t} className="lift group rounded-[var(--radius-md)] bg-paper p-7 ring-1 ring-line">
              <span className="grid size-12 place-items-center rounded-2xl bg-accent-soft text-accent transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                <Icon name={i.icon} className="size-6" />
              </span>
              <p className="t-h3 mt-5 text-[1.125rem]">{i.t}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{i.d}</p>
            </StaggerItem>
          ))}
        </Stagger>
        <p className="mt-6 text-[14px] text-muted">
          Also a fit for gyms, showrooms, restaurants and cafés, and other businesses that depend on local or online
          enquiries.
        </p>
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
    <section id="how" aria-labelledby="how-title" className="overflow-hidden bg-night text-white">
      <Container className="py-24 sm:py-32">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_480px]">
          <Reveal>
            <SectionHeading
              id="how-title"
              tone="dark"
              eyebrow="How it works"
              title="One loop, every week, for as long as you grow."
              lead="Growsta does not hand you a one-time report. It runs the same four steps on a schedule, like a team that never takes a week off."
            />
          </Reveal>
          <Reveal delay={0.15} className="mx-auto w-full max-w-[480px]">
            <LoopDiagram labels={steps.map((s) => s.n)} />
          </Reveal>
        </div>
        <Stagger as="ol" className="mt-16 grid gap-px overflow-hidden rounded-[var(--radius-lg)] bg-night-line md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <StaggerItem as="li" key={s.n} className="group bg-night-2 p-8 transition-colors duration-300 hover:bg-[#1d2321]">
              <div className="flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-full bg-white/10 text-signal transition-transform duration-300 group-hover:scale-110">
                  <Icon name={s.icon} className="size-5" />
                </span>
                <span className="num text-[13px] font-semibold text-night-muted">0{i + 1}</span>
              </div>
              <h3 className="t-h3 mt-8 text-[1.375rem]">{s.n}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-night-muted">{s.d}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}

function LoopDiagram({ labels }: { labels: string[] }) {
  // Four nodes on a ring at 12, 3, 6 and 9 o'clock; a signal dot orbits through them.
  const pos = [
    { x: 200, y: 40, anchor: "middle" as const, dy: -34 },
    { x: 360, y: 200, anchor: "start" as const, dy: 6 },
    { x: 200, y: 360, anchor: "middle" as const, dy: 50 },
    { x: 40, y: 200, anchor: "end" as const, dy: 6 },
  ];
  return (
    <svg viewBox="-190 -50 780 500" className="w-full" role="img" aria-label="The weekly loop: Watch, Decide, Do, Check and learn, then repeat.">
      <defs>
        <radialGradient id="loop-glow">
          <stop offset="0%" stopColor="#63d3a6" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#63d3a6" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="200" cy="200" r="190" fill="url(#loop-glow)" />
      <circle cx="200" cy="200" r="160" fill="none" stroke="#2a302e" strokeWidth="2" />
      <circle cx="200" cy="200" r="160" fill="none" stroke="#63d3a6" strokeWidth="2" strokeDasharray="4 10" opacity="0.5" />
      {pos.map((p, i) => (
        <g key={labels[i]}>
          <circle cx={p.x} cy={p.y} r="22" fill="#171b1a" stroke="#63d3a6" strokeWidth="2" />
          <text x={p.x} y={p.y + 5} textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="600">
            {i + 1}
          </text>
          <text
            x={p.anchor === "start" ? p.x + 34 : p.anchor === "end" ? p.x - 34 : p.x}
            y={p.y + p.dy}
            textAnchor={p.anchor}
            fill="#a3aaa7"
            fontSize="24"
            fontWeight="600"
          >
            {labels[i]}
          </text>
        </g>
      ))}
      <g className="orbit">
        <circle cx="313" cy="87" r="13" fill="#63d3a6" opacity="0.2" />
        <circle cx="313" cy="87" r="6.5" fill="#63d3a6" />
      </g>
      <text x="200" y="192" textAnchor="middle" fill="#ffffff" fontSize="38" fontWeight="700" letterSpacing="-1.2">
        Every week
      </text>
      <text x="200" y="222" textAnchor="middle" fill="#a3aaa7" fontSize="20">
        on a fixed schedule
      </text>
    </svg>
  );
}

/* ---------------------------------------------------------------- The team */

export function Modules() {
  const stages = [
    {
      icon: "search",
      stage: "Get found",
      agent: "Search agent",
      d: "Puts you in front of people already looking for what you sell.",
      does: ["SEO fixes, service and area pages", "Named in ChatGPT, Gemini and Perplexity (AEO, GEO)", "Google Business Profile posts and directories"],
      status: "In every plan",
    },
    {
      icon: "target",
      stage: "Bring in demand",
      agent: "Ads agent",
      d: "Turns ad spend into enquiries, not just clicks.",
      does: ["Google Ads campaigns built for you", "Wasted searches blocked every week", "Spend and pacing checked against bookings"],
      status: "Full team or add-on",
    },
    {
      icon: "inbox",
      stage: "Answer every lead",
      agent: "Leads and Front desk",
      d: "Replies in minutes, day and night, so no enquiry goes cold.",
      does: ["Every enquiry captured and sorted", "Instant first reply from approved facts", "Booking, timing and price questions answered"],
      status: "Growth or add-on",
    },
    {
      icon: "chat",
      stage: "Win the sale",
      agent: "Follow-up agent",
      d: "Keeps talking to people who asked but did not book.",
      does: ["Follow-ups on quiet enquiries", "Hands hot leads to your team with context", "Tracks which enquiries became customers"],
      status: "Growth plan",
    },
    {
      icon: "undo",
      stage: "Bring them back",
      agent: "Reviews and re-booking",
      d: "Turns one visit into a review, a repeat and a referral.",
      does: ["Google review requests after each visit", "Reminders before appointments", "Re-booking nudges when it is time again"],
      status: "Early access",
    },
  ];
  return (
    <section id="team" aria-labelledby="team-title" className="bg-paper">
      <Container className="py-24 sm:py-32">
        <Reveal>
          <SectionHeading
            id="team-title"
            eyebrow="The team"
            title="One AI team for the whole path to a sale."
            lead="Each agent owns one step and passes the customer to the next. Start with search and switch the rest on as results show."
          />
        </Reveal>
        <div aria-hidden="true" className="relative mt-14 hidden h-10 lg:block">
          <div className="absolute inset-x-[10%] top-1/2 h-px -translate-y-1/2 bg-line" />
          <div className="absolute inset-x-[10%] top-1/2 -translate-y-1/2">
            <span className="flow-dot absolute top-0 -mt-[7px] -ml-[7px] block size-3.5 rounded-full bg-accent shadow-[0_0_0_6px_rgb(11_107_79/0.15)]" />
          </div>
          <div className="absolute inset-x-[calc(10%-6px)] top-1/2 flex -translate-y-1/2 justify-between">
            {stages.map((s) => (
              <span key={s.stage} className="size-3 rounded-full border-2 border-accent bg-paper" />
            ))}
          </div>
        </div>
        <Stagger as="ol" className="mt-6 grid gap-4 md:grid-cols-2 lg:mt-4 lg:grid-cols-5">
          {stages.map((s, i) => (
            <StaggerItem as="li" key={s.stage} className="lift group flex flex-col rounded-[var(--radius-md)] bg-surface p-6">
              <div className="flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-2xl bg-paper text-accent ring-1 ring-line transition-transform duration-300 group-hover:scale-110">
                  <Icon name={s.icon} className="size-5" />
                </span>
                <span className="num text-[13px] font-semibold text-muted">0{i + 1}</span>
              </div>
              <h3 className="t-h3 mt-6 text-[1.125rem]">{s.stage}</h3>
              <p className="mt-1 text-[13px] font-medium text-accent">{s.agent}</p>
              <p className="mt-3 text-[14px] leading-relaxed text-muted">{s.d}</p>
              <ul className="mt-5 flex-1 space-y-2.5 border-t border-line pt-5">
                {s.does.map((x) => (
                  <li key={x} className="flex gap-2 text-[13px] leading-snug">
                    <Check className="mt-px size-4 text-accent" />
                    {x}
                  </li>
                ))}
              </ul>
              <p className="mt-6 rounded-full bg-paper px-3 py-1.5 text-center text-[12px] font-semibold ring-1 ring-line">
                {s.status}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-4 grid gap-6 rounded-[var(--radius-md)] bg-night p-8 text-white sm:p-10 lg:grid-cols-[auto_1fr_auto] lg:items-center">
          <span className="grid size-12 place-items-center rounded-full bg-white/10 text-signal">
            <Icon name="user" />
          </span>
          <div>
            <h3 className="t-h3 text-[1.375rem]">Chief of staff, across every step</h3>
            <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-night-muted">
              Reads search, ads, enquiries and bookings together, writes one weekly plan with the evidence for each
              action, and sends you a one-page Monday report: what changed, what it brought in, what is next.
            </p>
          </div>
          <div className="flex flex-col gap-3 lg:items-end">
            <p className="text-[14px] font-semibold text-signal">Monday report in every plan</p>
            <CtaButtons cta={ctas.team} label="See it for my business" variant="onDark" className="lg:items-end" />
          </div>
        </Reveal>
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
  ];
  return (
    <section aria-labelledby="week-title" className="bg-surface">
      <Container className="grid gap-14 py-24 sm:py-32 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="week-title"
            eyebrow="A week with Growsta"
            title="While you run the business, the work keeps moving."
            lead="This is a normal week with the full team switched on. You spend a few minutes of it, approving and reading one report."
          />
        </div>
        <div className="relative overflow-hidden rounded-[var(--radius-lg)] bg-paper ring-1 ring-line">
          <ScrollLine className="left-[29px] my-8 sm:left-[33px]" />
          <Stagger as="ol">
            {days.map((d) => (
              <StaggerItem
                as="li"
                key={d.time + d.t}
                className="relative grid gap-1 border-b border-line py-6 pr-6 pl-14 last:border-0 sm:grid-cols-[130px_1fr] sm:gap-6 sm:pl-16"
              >
                <span aria-hidden="true" className="absolute top-[30px] left-6 size-3 rounded-full border-2 border-accent bg-paper sm:left-7" />
                <p className="num pt-0.5 text-[13px] font-semibold text-accent">{d.time}</p>
                <div>
                  <h3 className="t-h3 text-[1.0625rem]">{d.t}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-muted">{d.d}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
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
  ];
  const cell = (x: boolean | string) =>
    x === true ? (
      <span className="inline-flex items-center gap-2 font-medium text-accent">
        <Check /> <span className="sr-only">Yes</span>
      </span>
    ) : x === false ? (
      <span className="inline-flex items-center gap-2">
        <Dash /> <span className="sr-only">No</span>
      </span>
    ) : (
      <span className="text-[14px] text-muted">{x}</span>
    );
  return (
    <section aria-labelledby="compare-title" className="bg-paper">
      <Container className="py-24 sm:py-32">
        <SectionHeading
          id="compare-title"
          eyebrow="Why Growsta"
          title="Why not just hire an agency, or use ChatGPT?"
          lead="ChatGPT can write a page. An agency can run your SEO or your ads. Neither answers your enquiries at midnight or follows them to a sale."
        />
        <Reveal className="relative mt-14 overflow-x-auto rounded-[var(--radius-lg)] ring-1 ring-line">
          <table className="w-full min-w-[680px] text-left">
            <caption className="sr-only">Growsta compared with a typical agency and using ChatGPT yourself</caption>
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="p-5 text-[13px] font-semibold text-muted">
                  What you get
                </th>
                {cols.map((c, i) => (
                  <th
                    key={c}
                    scope="col"
                    className={`p-5 text-[14px] font-semibold ${i === 0 ? "bg-accent-soft text-accent-deep" : "text-ink"}`}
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
                    <td key={i} className={`p-5 ${i === 0 ? "bg-accent-soft/50" : ""}`}>
                      {cell(x)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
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
    <section aria-labelledby="trust-title" className="bg-surface">
      <Container className="grid gap-14 py-24 sm:py-32 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="trust-title"
            eyebrow="Safe by design"
            title="AI does the work. You stay in charge."
            lead="Nothing reaches your customers or your website without rules you set and a yes from you."
          />
        </div>
        <Stagger className="grid gap-4 sm:grid-cols-2">
          {items.map((i) => (
            <StaggerItem key={i.t} className="lift group rounded-[var(--radius-md)] bg-paper p-7 ring-1 ring-line last:sm:col-span-2">
              <span className="grid size-12 place-items-center rounded-2xl bg-accent-soft text-accent transition-transform duration-300 group-hover:scale-110">
                <Icon name={i.icon} className="size-6" />
              </span>
              <h3 className="t-h3 mt-5 text-[1.0625rem]">{i.t}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-muted">{i.d}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}

/* ---------------------------------------------------------------- Pricing */

export function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="bg-paper">
      <Container className="py-24 sm:py-32">
        <SectionHeading
          id="pricing-title"
          align="center"
          eyebrow="Pricing"
          title="Start with one agent. Add the team when it works."
          lead="Prices for India, excluding GST. Serving the UAE? Ask us for pricing in AED."
        />

        <div className="mx-auto mt-14 flex max-w-5xl flex-col gap-5 rounded-[var(--radius-md)] bg-accent-soft p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div>
            <p className="text-[13px] font-semibold text-accent-deep">Not sure yet?</p>
            <p className="t-h3 mt-1 text-[1.375rem]">
              {pilot.name}: <span className="num">{pilot.price}</span>
            </p>
            <p className="mt-1 max-w-2xl text-[15px] text-muted">{pilot.note}</p>
          </div>
          <CtaButtons cta={ctas.pilot} label="Ask about the pilot" className="shrink-0 sm:items-end" />
        </div>

        <Stagger className="mx-auto mt-6 grid max-w-5xl gap-4 lg:grid-cols-3">
          {plans.map((p) => (
            <StaggerItem
              as="article"
              key={p.name}
              className={`lift flex flex-col rounded-[var(--radius-lg)] p-8 ${
                p.featured ? "bg-night text-white shadow-[var(--shadow-float)]" : "bg-surface"
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="t-h3 text-[1.125rem]">{p.name}</h3>
                {p.featured ? (
                  <span className="rounded-full bg-signal px-3 py-1 text-[12px] font-semibold text-night">Recommended</span>
                ) : null}
              </div>
              <p className={`mt-2 text-[15px] ${p.featured ? "text-night-muted" : "text-muted"}`}>{p.blurb}</p>
              <p className="mt-8 flex items-baseline gap-2">
                <span className="num text-[2.75rem] font-semibold tracking-[-0.035em]">{p.price}</span>
                <span className={`text-[14px] ${p.featured ? "text-night-muted" : "text-muted"}`}>{p.period}</span>
              </p>
              <ul className={`mt-8 flex-1 space-y-3.5 border-t pt-7 ${p.featured ? "border-night-line" : "border-line"}`}>
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3 text-[15px] leading-snug">
                    <Check className={p.featured ? "text-signal" : "text-accent"} />
                    {f}
                  </li>
                ))}
              </ul>
              <CtaButtons
                cta={ctas.plan(p.name, p.price, p.period)}
                label={p.cta}
                variant={p.featured ? "onDark" : "primary"}
                className="mt-9"
                full
              />
            </StaggerItem>
          ))}
        </Stagger>

        <div className="mx-auto mt-6 max-w-5xl rounded-[var(--radius-lg)] p-8 ring-1 ring-line sm:p-10">
          <h3 className="t-h3 text-[1.25rem]">Or add one agent at a time to Search</h3>
          <dl className="mt-7 grid gap-8 sm:grid-cols-3">
            {addOns.map((a) => (
              <div key={a.name}>
                <dt className="font-semibold">{a.name}</dt>
                <dd className="num mt-1 text-[14px] font-semibold text-accent">{a.price}</dd>
                <dd className="mt-2 text-[14px] leading-relaxed text-muted">{a.note}</dd>
                <dd className="mt-3">
                  <a
                    href={ctas.addOn(a.name, a.price).whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="draw inline-flex items-center gap-1.5 text-[14px] font-semibold text-ink"
                  >
                    <WhatsAppIcon className="size-4 text-accent" /> Ask about {a.name}
                  </a>
                  <a href={ctas.addOn(a.name, a.price).email} className="draw ml-3 text-[13px] text-muted hover:text-ink">
                    or email
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}

/* ---------------------------------------------------------------- FAQ */

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-surface">
      <Container className="grid gap-14 py-24 sm:py-32 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="faq-title"
            eyebrow="Questions"
            title="Straight answers."
            lead={
              <>
                Something else on your mind? Message us on{" "}
                <a href={ctas.question.whatsapp} target="_blank" rel="noopener noreferrer" className="draw font-semibold text-ink">
                  WhatsApp
                </a>{" "}
                or email{" "}
                <a href={ctas.question.email} className="draw font-semibold text-ink">
                  {site.email}
                </a>
                .
              </>
            }
          />
        </div>
        <div className="overflow-hidden rounded-[var(--radius-lg)] bg-paper ring-1 ring-line">
          {faqs.map((f) => (
            <details key={f.q} className="group border-b border-line px-6 last:border-0 sm:px-7">
              <summary className="flex cursor-pointer items-center justify-between gap-6 py-5">
                <h3 className="t-h3 text-[1.0625rem]">{f.q}</h3>
                <span className="faq-icon grid size-8 shrink-0 place-items-center rounded-full bg-surface text-ink transition-transform duration-200">
                  <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M10 4v12M4 10h12" strokeLinecap="round" />
                  </svg>
                </span>
              </summary>
              <p className="pb-6 pr-10 text-[15px] leading-relaxed text-muted">{f.a}</p>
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
    "Message us your website on WhatsApp",
    "Get a free audit within 3 working days",
    "Start a 30-day pilot if it makes sense",
  ];
  return (
    <section aria-labelledby="cta-title" className="bg-paper px-5 py-24 sm:px-8 sm:py-32">
      <Reveal className="relative mx-auto max-w-[1160px] overflow-hidden rounded-[2rem] bg-night text-white">
        <svg aria-hidden="true" viewBox="0 0 32 32" className="pointer-events-none absolute -right-16 -bottom-20 size-[420px] opacity-[0.06]">
          <rect x="7" y="18" width="4.5" height="5" rx="1.6" fill="#ffffff" />
          <rect x="13.75" y="14.5" width="4.5" height="8.5" rx="1.6" fill="#ffffff" />
          <rect x="20.5" y="12" width="4.5" height="11" rx="1.6" fill="#ffffff" />
          <path d="M22.75 3.9Q23.4 6.85 26.35 7.5Q23.4 8.15 22.75 11.1Q22.1 8.15 19.15 7.5Q22.1 6.85 22.75 3.9Z" fill="#63d3a6" />
        </svg>
        <div className="relative grid gap-12 p-9 sm:p-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:p-16">
          <div>
            <Eyebrow tone="dark">Free audit</Eyebrow>
            <h2 id="cta-title" className="t-h2 mt-3 text-[2.25rem] sm:text-5xl">
              Find out where your business stands.
            </h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-night-muted">
              We check your website, Google presence, ads and what AI assistants say about you, and we test how fast
              an enquiry gets a reply. Then we show you the three changes that matter most. No obligation.
            </p>
            <CtaButtons cta={ctas.audit} label="Get a free audit on WhatsApp" variant="onDark" className="mt-9" />
          </div>
          <Stagger as="ol" className="space-y-3">
            {steps.map((s, i) => (
              <StaggerItem as="li" key={s} className="flex items-center gap-4 rounded-[var(--radius-md)] bg-night-2 p-5 ring-1 ring-night-line">
                <span className="num grid size-9 shrink-0 place-items-center rounded-full bg-white/10 text-[15px] font-semibold text-signal">
                  {i + 1}
                </span>
                <span className="text-[15px] font-medium">{s}</span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Reveal>
    </section>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      href={ctas.question.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with Growsta on WhatsApp, ${site.phone}`}
      className="float-in press fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#1f7a4d] px-4 py-3 text-[14px] font-semibold text-white shadow-[var(--shadow-float)] hover:bg-[#186640] sm:right-7 sm:bottom-7"
    >
      <WhatsAppIcon className="size-5" />
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line bg-paper">
      <Container className="flex flex-col gap-10 py-14 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-4 text-[14px] leading-relaxed text-muted">
            An AI-native growth team for owner-led businesses in India and the UAE. It gets you found, brings in demand,
            answers every enquiry, wins the sale and brings customers back, with a human approving every change.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-12 text-[14px]">
          <div>
            <p className="font-semibold">Product</p>
            <ul className="mt-3 space-y-2.5 text-muted">
              <li><a className="draw hover:text-ink" href="#who">Who it&apos;s for</a></li>
              <li><a className="draw hover:text-ink" href="#how">How it works</a></li>
              <li><a className="draw hover:text-ink" href="#team">The team</a></li>
              <li><a className="draw hover:text-ink" href="#pricing">Pricing</a></li>
              <li><a className="draw hover:text-ink" href="#faq">FAQ</a></li>
              <li><a className="draw hover:text-ink" href="/llms.txt">llms.txt</a></li>
            </ul>
          </div>
          <div>
            <p className="font-semibold">Contact</p>
            <ul className="mt-3 space-y-2.5 text-muted">
              <li>
                <a className="draw hover:text-ink" href={ctas.question.whatsapp} target="_blank" rel="noopener noreferrer">
                  WhatsApp {site.phone}
                </a>
              </li>
              <li><a className="draw break-all hover:text-ink" href={ctas.question.email}>{site.email}</a></li>
              <li>
                <a className="draw hover:text-ink" href={site.founder.linkedin} rel="noopener" target="_blank">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>
      </Container>
      <Container className="border-t border-line py-6 text-[13px] text-muted">
        © 2026 {site.name}. All rights reserved.
      </Container>
    </footer>
  );
}
