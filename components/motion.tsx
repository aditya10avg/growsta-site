"use client";

// Motion layer, built on the `motion` library (see the motion-framer skill).
// LazyMotion + `m` keeps the bundle small; MotionConfig honours the visitor's
// reduced-motion setting, so transforms are dropped and only fades remain.
import { animate, domAnimation, LazyMotion, m, MotionConfig, useInView, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

const ease = [0.2, 0.7, 0.2, 1] as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user" transition={{ duration: 0.7, ease }}>
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}

/** Fades and lifts its content in once, when it scrolls into view. */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <m.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease, delay }}
    >
      {children}
    </m.div>
  );
}

const group = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const child = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

type ListTag = "ul" | "ol" | "div";

/** A list whose items rise in one after another. Children must be <StaggerItem>s. */
export function Stagger({ as = "div", children, className = "" }: { as?: ListTag; children: ReactNode; className?: string }) {
  const Tag = m[as];
  return (
    <Tag data-reveal className={className} variants={group} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }}>
      {children}
    </Tag>
  );
}

export function StaggerItem({ as = "div", children, className = "" }: { as?: "li" | "div" | "article"; children: ReactNode; className?: string }) {
  const Tag = m[as];
  return (
    <Tag data-reveal className={className} variants={child}>
      {children}
    </Tag>
  );
}

/** Counts up to `to` when visible. The final value is rendered on the server, so crawlers read it. */
export function CountUp({ to, suffix = "", className = "" }: { to: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(to);
  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, to, { duration: 1.4, ease, onUpdate: (v) => setValue(Math.round(v)) });
    return () => controls.stop();
  }, [inView, reduce, to]);
  return (
    <span ref={ref} className={`num ${className}`}>
      {value}
      {suffix}
    </span>
  );
}

/** A vertical line that fills as the visitor scrolls through its parent. */
export function ScrollLine({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  return (
    <div ref={ref} aria-hidden="true" className={`absolute inset-y-0 w-px bg-line ${className}`}>
      <m.div className="h-full w-full origin-top bg-accent" style={{ scaleY }} />
    </div>
  );
}

type Bubble = { from: "them" | "us"; text: string };

/** The sample enquiry: messages arrive one by one with a typing indicator in between. */
export function ChatThread({ bubbles, done }: { bubbles: Bubble[]; done: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const total = bubbles.length + 1; // the final "booked" line counts as one step
  // With reduced motion the whole thread shows at once; no timers run.
  const shown = reduce ? total : step;

  useEffect(() => {
    if (!inView || reduce || step >= total) return;
    const t = setTimeout(() => setStep((s) => s + 1), step === 0 ? 500 : 1300);
    return () => clearTimeout(t);
  }, [inView, reduce, step, total]);

  const typing = inView && shown < bubbles.length;
  const nextFrom = bubbles[shown]?.from;

  return (
    <div ref={ref} className="mt-3 space-y-2 text-[13px] leading-snug">
      {bubbles.slice(0, shown).map((b) => (
        <m.p
          key={b.text}
          aria-hidden="true"
          initial={{ opacity: 0, y: 8, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.35, ease }}
          className={
            b.from === "us"
              ? "ml-auto max-w-[90%] origin-bottom-right rounded-2xl rounded-br-md bg-ink px-3 py-2 text-white"
              : "max-w-[90%] origin-bottom-left rounded-2xl rounded-bl-md bg-paper px-3 py-2 ring-1 ring-line"
          }
        >
          {b.text}
        </m.p>
      ))}
      {typing ? (
        <p
          aria-hidden="true"
          className={`flex w-fit gap-1 rounded-2xl px-3 py-2.5 ${nextFrom === "us" ? "ml-auto bg-ink" : "bg-paper ring-1 ring-line"}`}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`typing-dot size-1.5 rounded-full ${nextFrom === "us" ? "bg-white/70" : "bg-muted/60"}`}
              style={{ animationDelay: `${i * 160}ms` }}
            />
          ))}
        </p>
      ) : null}
      {shown >= total ? (
        <m.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease }}>
          {done}
        </m.div>
      ) : null}
      {/* Full thread for screen readers and crawlers, independent of the animation. */}
      <div className="sr-only">
        {bubbles.map((b) => (
          <p key={b.text}>
            {b.from === "us" ? "Growsta: " : "Customer: "}
            {b.text}
          </p>
        ))}
      </div>
    </div>
  );
}
