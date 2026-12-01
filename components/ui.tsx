import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1160px] px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }) {
  return (
    <p className={`t-small text-[13px] font-semibold ${tone === "dark" ? "text-signal" : "text-accent"}`}>{children}</p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  tone = "light",
  id,
  align = "left",
  className = "",
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  tone?: "light" | "dark";
  id?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={`${align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} ${className}`}>
      {eyebrow ? <Eyebrow tone={tone}>{eyebrow}</Eyebrow> : null}
      <h2
        id={id}
        className={`t-h2 mt-3 text-[2.125rem] sm:text-[2.75rem] lg:text-[3.25rem] ${tone === "dark" ? "text-white" : "text-ink"}`}
      >
        {title}
      </h2>
      {lead ? (
        <p
          className={`mt-5 text-[1.0625rem] leading-relaxed sm:text-lg ${tone === "dark" ? "text-night-muted" : "text-muted"} ${align === "center" ? "mx-auto max-w-2xl" : "max-w-2xl"}`}
        >
          {lead}
        </p>
      ) : null}
    </div>
  );
}

export function Arrow({ className = "size-4" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  external = false,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "onDark" | "ghostDark";
  className?: string;
  external?: boolean;
}) {
  const styles = {
    primary: "bg-ink text-white hover:bg-[#2a2b30]",
    secondary: "bg-surface text-ink hover:bg-line",
    onDark: "bg-white text-night hover:bg-accent-soft",
    ghostDark: "bg-white/10 text-white hover:bg-white/20",
  }[variant];
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`press group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold ${styles} ${className}`}
    >
      {children}
    </a>
  );
}

export function Check({ className = "text-accent" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className={`size-5 shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4.5 10.5l3.5 3.5 7.5-8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Cross({ className = "text-muted" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className={`size-5 shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M6 6l8 8M14 6l-8 8" strokeLinecap="round" />
    </svg>
  );
}

export function Dash() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5 shrink-0 text-muted/60" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5 10h10" strokeLinecap="round" />
    </svg>
  );
}

// Line icons on a 24px grid; stroke inherits colour.
const iconPaths: Record<string, ReactNode> = {
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16 16l4.5 4.5" />
    </>
  ),
  pen: (
    <>
      <path d="M4 20l4-1 11-11-3-3L5 16l-1 4z" />
      <path d="M14 7l3 3" />
    </>
  ),
  inbox: (
    <>
      <path d="M3 13l3-8h12l3 8v6H3z" />
      <path d="M3 13h5l1 3h6l1-3h5" />
    </>
  ),
  chat: <path d="M4 5h16v11H9l-5 4V5z" />,
  target: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="12" cy="12" r="0.8" />
    </>
  ),
  chart: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
  shield: (
    <>
      <path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6l8-3z" />
      <path d="M8.5 12l2.5 2.5 4.5-5" />
    </>
  ),
  undo: (
    <>
      <path d="M8 6L4 10l4 4" />
      <path d="M4 10h10a5 5 0 010 10H9" />
    </>
  ),
  eye: (
    <>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c1-4.5 4.5-7 8-7s7 2.5 8 7" />
    </>
  ),
  star: <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z" />,
  bell: (
    <>
      <path d="M6 16V11a6 6 0 0112 0v5l2 2H4z" />
      <path d="M10 20a2 2 0 004 0" />
    </>
  ),
  heart: <path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z" />,
  book: (
    <>
      <path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2V5z" />
      <path d="M4 19a2 2 0 012-2h13" />
    </>
  ),
  home: (
    <>
      <path d="M4 11l8-7 8 7v9H4z" />
      <path d="M10 20v-5h4v5" />
    </>
  ),
  briefcase: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5h6v2M3 12h18" />
    </>
  ),
  factory: (
    <>
      <path d="M3 20V10l5 3V10l5 3V6h5l1 14z" />
      <path d="M3 20h18" />
    </>
  ),
  sparkle: <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />,
};

export function Icon({ name, className = "size-6" }: { name: string; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {iconPaths[name]}
    </svg>
  );
}

/* ---------------------------------------------------------------- Brand */

// The mark: a G drawn as one stroke, with a growth spark in its opening ("G" + "sta(r)").
// 40-unit grid, same geometry in app/icon.svg, lib/brand-image.tsx and public/brand/.
export const mark = {
  g: "M25.8 16.42A9.4 9.4 0 1 0 27.6 21.95H19.4",
  star: "M29.3 6.45Q30.02 9.83 33.4 10.55Q30.02 11.27 29.3 14.65Q28.58 11.27 25.2 10.55Q28.58 9.83 29.3 6.45Z",
  stroke: 4.4,
};

/**
 * The tile mark. `animated` plays the build once: tile settles, the G draws,
 * the spark pops and glints. Hovering the logo makes the spark turn.
 */
export function LogoMark({
  className = "size-8",
  animated = false,
  tile = true,
}: {
  className?: string;
  animated?: boolean;
  tile?: boolean;
}) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" className={`overflow-visible ${animated ? "mark-animated" : ""} ${className}`}>
      {tile ? <rect className="mark-tile" width="40" height="40" rx="11" fill="#0b6b4f" /> : null}
      <path
        className="mark-g"
        d={mark.g}
        pathLength={1}
        fill="none"
        stroke={tile ? "#ffffff" : "currentColor"}
        strokeWidth={mark.stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle className="mark-glint" cx="29.3" cy="10.55" r="4.1" fill="none" stroke="#63d3a6" strokeWidth="1" />
      <path className="mark-star" d={mark.star} fill={tile ? "#63d3a6" : "var(--color-accent)"} />
    </svg>
  );
}

export function Logo({
  tone = "light",
  animated = false,
  size = "md",
}: {
  tone?: "light" | "dark";
  animated?: boolean;
  size?: "md" | "lg";
}) {
  const letters = ["G", "r", "o", "w", "s", "t", "a"];
  return (
    <span className={`group/logo inline-flex items-center ${size === "lg" ? "gap-3.5" : "gap-2.5"} ${tone === "dark" ? "text-white" : "text-ink"}`}>
      <LogoMark animated={animated} className={size === "lg" ? "size-14" : "size-8"} />
      <span
        className={`${animated ? "word-animated" : ""} font-semibold tracking-[-0.035em] ${size === "lg" ? "text-[2.25rem]" : "text-[1.25rem]"}`}
        aria-label="Growsta"
      >
        {letters.map((l, i) => (
          <span
            key={i}
            aria-hidden="true"
            className={`word-letter inline-block ${i >= 4 ? (tone === "dark" ? "text-signal" : "text-accent") : ""}`}
            style={{ animationDelay: `${560 + i * 38}ms` }}
          >
            {l}
          </span>
        ))}
      </span>
    </span>
  );
}
/* ---------------------------------------------------------------- Calls to action */

export function WhatsAppIcon({ className = "size-[18px]" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill="currentColor">
      <path d="M12 2.2a9.7 9.7 0 0 0-8.4 14.6L2.3 21.7l5-1.3A9.7 9.7 0 1 0 12 2.2zm0 17.7a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.9zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6a2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .1-1.2c0-.2-.2-.2-.4-.3z" />
    </svg>
  );
}

/** WhatsApp button with a written-for-this-spot message, plus an email fallback link. */
export function CtaButtons({
  cta,
  label,
  variant = "primary",
  align = "start",
  className = "",
  fallback = true,
  full = false,
}: {
  cta: { whatsapp: string; email: string };
  label: ReactNode;
  variant?: "primary" | "secondary" | "onDark";
  align?: "start" | "center";
  className?: string;
  fallback?: boolean;
  full?: boolean;
}) {
  const dark = variant === "onDark";
  return (
    <div className={`flex flex-col gap-2.5 ${align === "center" ? "items-center" : "items-start"} ${full ? "w-full" : ""} ${className}`}>
      <ButtonLink href={cta.whatsapp} variant={variant} external className={full ? "w-full" : ""}>
        <WhatsAppIcon className={`size-[18px] ${dark ? "text-accent" : variant === "primary" ? "text-signal" : "text-accent"}`} />
        {label}
      </ButtonLink>
      {fallback ? (
        <a
          href={cta.email}
          className={`draw text-[13px] font-medium ${dark ? "text-night-muted hover:text-white" : "text-muted hover:text-ink"} ${full ? "self-center" : ""}`}
        >
          No WhatsApp? Email us instead
        </a>
      ) : null}
    </div>
  );
}
