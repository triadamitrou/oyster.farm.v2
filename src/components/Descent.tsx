"use client";

import { useEffect, useRef } from "react";

type Layer = { depth: string; title: string; body: string };

/**
 * The descent. The farm is a stack in the water: bags at the surface,
 * ropes beneath. The section pins while the page scrolls; the sea behind
 * it deepens from the blue of the surface to the night of the harbour
 * floor, a marker sinks down a thin gauge, and each layer surfaces in
 * turn.
 *
 * Progress is written to a CSS variable from one rAF loop that only runs
 * while the section is on screen; nothing here re-renders.
 */
export default function Descent({ title, body, layers }: { title: string; body?: string; layers: Layer[] }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const steps = Array.from(el.querySelectorAll<HTMLElement>("[data-step]"));
    let frame = 0;
    let last = -1;
    const tick = () => {
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
      if (Math.abs(p - last) > 0.001) {
        el.style.setProperty("--p", p.toFixed(4));
        const active = Math.min(steps.length - 1, Math.floor(p * steps.length * 0.999));
        steps.forEach((s, i) => (s.dataset.on = String(i === active)));
        last = p;
      }
      frame = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      if (e.isIntersecting) frame = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      ref={ref}
      aria-labelledby="descent-title"
      className="relative text-ivory"
      style={{ height: `${layers.length * 60 + 40}vh`, ["--p" as string]: 0 }}
    >
      <div
        className="sticky top-0 flex h-[100svh] items-center overflow-hidden"
        style={{
          background:
            "color-mix(in oklab, color-mix(in oklab, var(--color-slate), var(--color-navy) calc(min(var(--p) * 2, 1) * 100%)), var(--color-night) calc(max(var(--p) * 2 - 1, 0) * 100%))",
        }}
      >
        {/* Light from the surface, fading on the way down. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1/2"
          style={{ background: "linear-gradient(to bottom, rgba(244,240,232,0.22), transparent)", opacity: "calc(1 - var(--p) * 1.4)" }}
        />

        <div className="u-wrap relative grid w-full gap-8 pt-16 lg:grid-cols-[minmax(0,5fr)_auto_minmax(0,6fr)] lg:gap-16 lg:pt-0">
          <div>
            <p className="u-cap text-sand">Our environmental impact</p>
            <h2 id="descent-title" className="u-serif mt-4 text-[clamp(2.2rem,4.6vw,4rem)]">
              {title}
            </h2>
            {body ? <p className="mt-5 max-w-[42ch] text-ivory/65 max-sm:line-clamp-3">{body}</p> : null}
          </div>

          {/* The gauge: a line from surface to depth, with a marker sinking down it. */}
          <div aria-hidden="true" className="relative hidden w-px self-stretch bg-ivory/25 lg:block">
            <span className="absolute left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-sand" style={{ top: "calc(var(--p) * (100% - 0.75rem))" }} />
          </div>

          <ol className="relative min-h-[15rem] sm:min-h-[14rem]">
            {layers.map((c, i) => (
              <li
                key={c.depth}
                data-step
                data-on={i === 0}
                className="absolute inset-0 transition-all duration-700 data-[on=false]:pointer-events-none data-[on=false]:translate-y-6 data-[on=false]:opacity-0"
                style={{ transitionTimingFunction: "var(--ease-out-expo)" }}
              >
                <p className="u-cap text-sand">{c.depth}</p>
                <h3 className="u-serif mt-3 text-[clamp(2.4rem,6vw,5rem)] italic">{c.title}</h3>
                <p className="mt-4 max-w-[40ch] text-[1.05rem] text-ivory/80">{c.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
