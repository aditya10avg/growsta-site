"use client";

// Which pricing region the visitor sees. The server always renders India; after
// hydration the visitor's saved choice, or a guess from their time zone, takes over.
// useSyncExternalStore keeps every price on the page in step without a provider.
import { useSyncExternalStore } from "react";
import { defaultRegion, regionById, regions, type Region, type RegionId } from "@/lib/site";

const KEY = "growsta-region";
const EVENT = "growsta-region-change";
let memory: RegionId | null = null; // fallback when localStorage is blocked

function detect(): Region {
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
    return regions.find((r) => r.zones.test(zone)) ?? defaultRegion;
  } catch {
    return defaultRegion;
  }
}

function read(): RegionId {
  let saved: string | null = memory;
  try {
    saved = window.localStorage.getItem(KEY) ?? memory;
  } catch {
    /* private mode */
  }
  return regionById(saved)?.id ?? detect().id;
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function setRegion(id: RegionId) {
  memory = id;
  try {
    window.localStorage.setItem(KEY, id);
  } catch {
    /* private mode: memory only */
  }
  window.dispatchEvent(new Event(EVENT));
}

export function useRegion(): Region {
  const id = useSyncExternalStore(subscribe, read, () => defaultRegion.id);
  return regionById(id) ?? defaultRegion;
}

/** The pilot price in the visitor's currency, for use inside server-rendered copy. */
export function PilotPrice() {
  const region = useRegion();
  return <span className="num">{`${region.symbol}${new Intl.NumberFormat(region.locale).format(region.prices.pilot)}`}</span>;
}


/** Segmented control: India / UAE / Australia. The dark pill slides to the chosen region. */
export function RegionSwitch({ className = "" }: { className?: string }) {
  const region = useRegion();
  const index = regions.findIndex((r) => r.id === region.id);
  return (
    <div
      role="group"
      aria-label="Show prices for"
      className={`relative grid grid-cols-3 rounded-full bg-surface p-1 ring-1 ring-line ${className}`}
    >
      <span
        aria-hidden="true"
        className="region-pill absolute inset-y-1 left-1 rounded-full bg-ink shadow-[var(--shadow-soft)]"
        style={{ width: "calc((100% - 0.5rem) / 3)", transform: `translateX(${index * 100}%)` }}
      />
      {regions.map((r) => {
        const on = r.id === region.id;
        return (
          <button
            key={r.id}
            type="button"
            aria-pressed={on}
            onClick={() => setRegion(r.id)}
            className={`press relative min-h-10 whitespace-nowrap rounded-full px-3 text-[14px] font-semibold sm:px-5 ${
              on ? "text-white" : "text-muted hover:text-ink"
            }`}
          >
            {r.name}
            <span className={`ml-1.5 text-[12px] font-medium ${on ? "text-white/65" : "text-muted"}`}>{r.currency}</span>
          </button>
        );
      })}
    </div>
  );
}
