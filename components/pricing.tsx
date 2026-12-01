"use client";

import { AnimatePresence, m } from "motion/react";
import { addOns, amount, ctas, pilot, plans, type PriceKey, type Region } from "@/lib/site";
import { Check, CtaButtons, WhatsAppIcon } from "@/components/ui";
import { Stagger, StaggerItem } from "@/components/motion";
import { RegionSwitch, useRegion } from "@/components/region";

const ease = [0.2, 0.7, 0.2, 1] as const;

/** A price that slides when the region changes. The currency sits smaller, before the amount. */
function Price({ region, k, size = "lg", plus = false }: { region: Region; k: PriceKey; size?: "lg" | "md" | "sm"; plus?: boolean }) {
  const amountCls = {
    lg: "text-[2.5rem] sm:text-[2.75rem] font-semibold tracking-[-0.035em]",
    md: "text-[1.375rem] font-semibold tracking-[-0.02em]",
    sm: "text-[14px] font-semibold",
  }[size];
  const symbolCls = size === "lg" ? "mr-1 text-[1.125rem] font-semibold align-[0.9em]" : size === "md" ? "mr-0.5 text-[0.95rem] font-semibold" : "";
  const symbol = size === "sm" ? region.symbol : region.symbol.trim();
  return (
    <span className="relative inline-grid overflow-hidden align-baseline">
      <AnimatePresence mode="popLayout" initial={false}>
        <m.span
          key={region.id}
          className="num col-start-1 row-start-1 whitespace-nowrap"
          initial={{ opacity: 0, y: "60%" }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "-60%" }}
          transition={{ duration: 0.38, ease }}
        >
          {plus ? "+" : ""}
          <span className={symbolCls}>{symbol}</span>
          <span className={amountCls}>{amount(region, k)}</span>
        </m.span>
      </AnimatePresence>
    </span>
  );
}

export function PricingPlans() {
  const region = useRegion();
  return (
    <>
      <div className="mt-10 flex flex-col items-center gap-3">
        <RegionSwitch />
        <p aria-live="polite" className="text-center text-[14px] text-muted">
          {region.taxNote}
        </p>
      </div>

      <div className="mx-auto mt-10 flex max-w-5xl flex-col gap-5 rounded-[var(--radius-md)] bg-accent-soft p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
        <div>
          <p className="text-[13px] font-semibold text-accent-deep">Not sure yet?</p>
          <p className="t-h3 mt-1 flex flex-wrap items-baseline gap-x-2 text-[1.375rem]">
            {pilot.name}: <Price region={region} k="pilot" size="md" />
          </p>
          <p className="mt-1 max-w-2xl text-[15px] text-muted">{pilot.note}</p>
        </div>
        <CtaButtons cta={ctas.pilot(region)} label="Ask about the pilot" className="shrink-0 sm:items-end" />
      </div>

      <Stagger className="mx-auto mt-6 grid max-w-5xl gap-4 lg:grid-cols-3">
        {plans.map((p) => (
          <StaggerItem
            as="article"
            key={p.id}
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
            <p className="mt-8 flex flex-wrap items-baseline gap-x-2">
              <Price region={region} k={p.id} />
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
              cta={ctas.plan(region, p)}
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
          {addOns.map((a) => {
            const cta = ctas.addOn(region, a.name, a.id);
            return (
              <div key={a.id}>
                <dt className="font-semibold">{a.name}</dt>
                <dd className="mt-1 text-accent">
                  <Price region={region} k={a.id} size="sm" plus />
                  <span className="text-[14px] font-semibold"> / month</span>
                </dd>
                <dd className="mt-2 text-[14px] leading-relaxed text-muted">{a.note}</dd>
                <dd className="mt-3">
                  <a
                    href={cta.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="draw inline-flex items-center gap-1.5 text-[14px] font-semibold text-ink"
                  >
                    <WhatsAppIcon className="size-4 text-accent" /> Ask about {a.name}
                  </a>
                  <a href={cta.email} className="draw ml-3 text-[13px] text-muted hover:text-ink">
                    or email
                  </a>
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </>
  );
}
