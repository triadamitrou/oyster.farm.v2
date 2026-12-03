"use client";

import { useEffect, useRef, useState } from "react";
import type { Step } from "@/lib/site";

/**
 * How far the page has travelled through a tall section, written to the
 * section as --p (0 to 1), and which step that makes current. With a
 * pinned section the count runs while the inner frame is held; where the
 * section is not pinned (pinQuery given and not matching) it runs as the
 * section passes up the screen. The loop only runs while on screen.
 */
export function useProgress<T extends HTMLElement>(count: number, pinQuery?: string) {
  const ref = useRef<T>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    let visible = false;
    let last = -1;
    const mq = pinQuery ? window.matchMedia(pinQuery) : null;
    const tick = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const pinned = mq ? mq.matches : true;
      const raw = pinned ? -r.top / Math.max(1, r.height - vh) : (vh * 0.7 - r.top) / Math.max(1, r.height);
      const p = Math.min(1, Math.max(0, raw));
      el.style.setProperty("--p", p.toFixed(4));
      const a = Math.min(count - 1, Math.floor(p * count * 0.999));
      // --q: how far through the current step, 0 to 1.
      el.style.setProperty("--q", Math.min(1, Math.max(0, p * count - a)).toFixed(4));
      if (a !== last) {
        last = a;
        setActive(a);
      }
      if (visible) frame = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) frame = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [count, pinQuery]);

  return { ref, active };
}

/** One step's words: numeral, name, the short line, the paragraph, and any question for the farm in red. */
export function StepWords({ s, small = false }: { s: Step; small?: boolean }) {
  return (
    <>
      <p className="flex items-baseline gap-3">
        <span className="u-serif text-[1.15rem] italic text-bronze">{s.n}</span>
        <span className={`u-serif ${small ? "text-[1.5rem]" : "text-[clamp(2rem,4vw,3.2rem)]"}`}>{s.title}</span>
      </p>
      {s.sub ? <p className={`u-serif mt-1 italic text-bronze ${small ? "text-[1.05rem]" : "text-[1.35rem]"}`}>{s.sub}</p> : null}
      <p className={`mt-3 leading-relaxed text-ink/70 ${small ? "text-[0.9rem]" : "max-w-[44ch] text-[1.05rem]"}`}>{s.body}</p>
      {s.note ? <p className={`mt-2 leading-relaxed text-red-600 ${small ? "text-[0.85rem]" : "max-w-[44ch] text-[0.95rem]"}`}>{s.note}</p> : null}
    </>
  );
}

/** The section heading the four versions share. */
export function ProcessHead({ intro, className = "" }: { intro?: string; className?: string }) {
  return (
    <div className={className}>
      <p className="u-cap text-bronze">The process</p>
      <h2 className="u-serif mt-3 text-[clamp(2.2rem,4.4vw,3.8rem)]">Oyster farming</h2>
      {intro ? <p className="mt-4 max-w-[52ch] text-ink/70 max-sm:hidden">{intro}</p> : null}
    </div>
  );
}
