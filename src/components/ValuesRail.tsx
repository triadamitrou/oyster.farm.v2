"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { values } from "@/lib/site";

/**
 * The values as tall dark panels in a row that scrolls sideways, each a
 * photograph with its words set in a small plate at the foot. `light`
 * sets the section on cream instead of navy; the panels stay dark.
 * `diagonal` steps each panel a little lower than the one before.
 * The arrows glide the row along by exactly one card with a slow ease,
 * and the row drifts slowly on its own, turning back at each end. The
 * drift waits while the row is touched, focused or off screen,
 * and reduced motion switches it off.
 */
export default function ValuesRail({ light = false, diagonal = false }: { light?: boolean; diagonal?: boolean }) {
  const rail = useRef<HTMLDivElement>(null);
  const anim = useRef(0);
  const hold = useRef(0); // the drift waits until this time
  // A level row runs round in an endless loop; the diagonal row turns back at each end.
  const loop = !diagonal;
  const half = () => {
    const a = rail.current?.querySelectorAll<HTMLElement>("article");
    return a && a.length > values.length ? a[values.length].offsetLeft - a[0].offsetLeft : 0;
  };

  useEffect(() => {
    const el = rail.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const SPEED = 28; // pixels a second
    let dir = 1;
    let pos = el.scrollLeft;
    let last = 0;
    let frame = 0;
    let seen = false;
    let over = false;
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const dt = Math.min(64, now - (last || now));
      last = now;
      if (!seen || over || now < hold.current) {
        pos = el.scrollLeft;
        return;
      }
      const max = el.scrollWidth - el.clientWidth;
      if (max <= 0) return;
      pos += (dir * SPEED * dt) / 1000;
      const lap = loop ? half() : 0;
      if (lap) {
        if (pos >= lap) pos -= lap;
      } else if (pos >= max) {
        pos = max;
        dir = -1;
        hold.current = now + 1200;
      } else if (pos <= 0) {
        pos = 0;
        dir = 1;
        hold.current = now + 1200;
      }
      el.scrollLeft = pos;
    };
    const io = new IntersectionObserver(([e]) => (seen = e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    const enter = () => (over = true);
    const leave = () => (over = false);
    const pause = () => (hold.current = performance.now() + 2500);
    el.addEventListener("focusin", enter);
    el.addEventListener("focusout", leave);
    el.addEventListener("touchstart", pause, { passive: true });
    el.addEventListener("touchmove", pause, { passive: true });
    el.addEventListener("touchend", pause, { passive: true });
    el.addEventListener("wheel", pause, { passive: true });
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      el.removeEventListener("focusin", enter);
      el.removeEventListener("focusout", leave);
      el.removeEventListener("touchstart", pause);
      el.removeEventListener("touchmove", pause);
      el.removeEventListener("touchend", pause);
      el.removeEventListener("wheel", pause);
    };
  }, [loop]);

  const move = (dir: number) => {
    const el = rail.current;
    const card = el?.querySelector<HTMLElement>("article");
    if (!el || !card) return;
    const step = card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0");
    let from = el.scrollLeft;
    const lap = loop ? half() : 0;
    // In the loop, stepping back from the start first hops to the matching spot a lap on.
    if (lap && dir < 0 && from < step) {
      from += lap;
      el.scrollLeft = from;
    }
    const to = Math.max(0, Math.min(el.scrollWidth - el.clientWidth, (Math.round(from / step) + dir) * step));
    if (to === from) return;
    cancelAnimationFrame(anim.current);
    hold.current = performance.now() + 3500;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.scrollLeft = to;
      return;
    }
    const t0 = performance.now();
    const ms = 900;
    const tick = (now: number) => {
      const t = Math.min(1, (now - t0) / ms);
      const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      el.scrollLeft = from + (to - from) * e;
      if (t < 1) anim.current = requestAnimationFrame(tick);
    };
    anim.current = requestAnimationFrame(tick);
  };

  return (
    <section aria-labelledby="values-title" className={`py-24 sm:py-32 ${light ? "bg-ivory text-ink" : "bg-night text-ivory"}`}>
      <div className="u-wrap flex items-end justify-between gap-8">
        <div>
          <p className={`u-cap ${light ? "text-bronze" : "text-sand"}`}>What we hold to</p>
          <h2 id="values-title" className="u-serif mt-4 text-[clamp(2.6rem,5vw,4.4rem)]">
            Our values
          </h2>
        </div>
        <div className="flex gap-3">
          {[-1, 1].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => move(d)}
              aria-label={d < 0 ? "Previous values" : "More values"}
              className={`grid h-12 w-12 place-items-center border text-xl transition-colors ${light ? "border-ink/30 hover:bg-night hover:text-ivory" : "border-ivory/30 hover:bg-ivory hover:text-night"}`}
            >
              {d < 0 ? "←" : "→"}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={rail}
        tabIndex={0}
        aria-label="Our values, scroll sideways"
        className="mt-12 flex items-start gap-4 overflow-x-auto px-[var(--gutter)] pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {(loop ? [...values, ...values] : values).map((v, i) => (
          <article key={`${v.title}-${i}`} aria-hidden={i >= values.length || undefined} style={diagonal ? { marginTop: `calc(${i} * clamp(1.25rem, 3vw, 2.75rem))` } : undefined} className={`relative bg-night h-[52vh] min-h-[20rem] w-[72vw] ${diagonal ? "sm:h-[60vh] sm:min-h-[24rem]" : "sm:h-[70vh] sm:min-h-[26rem]"} shrink-0 overflow-hidden sm:w-[42vw] lg:w-[27vw]`}>
            <Image src={v.image} alt="" fill sizes="(min-width:1024px) 27vw, 78vw" className="object-cover opacity-70" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-night via-transparent to-transparent" />
            {/* The caption boxes alternate: a deeper blue, then cream, so each card reads apart from the next. */}
            <div className={`absolute inset-x-5 bottom-5 p-5 ${(i % values.length) % 2 ? "bg-[#141c31] text-ivory" : "bg-sea text-night"}`}>
              <h3 className="u-serif text-[1.7rem] italic">{v.title}</h3>
              <p className={`mt-2 text-[0.92rem] ${(i % values.length) % 2 ? "text-ivory/80" : "text-night/80"}`}>{v.body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
