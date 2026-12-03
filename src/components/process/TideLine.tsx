"use client";

import type { Step } from "@/lib/site";
import { ProcessHead, StepWords, useProgress } from "./shared";

/**
 * Option 2. A tide line is drawn across the page as it scrolls, and each
 * step rises into place as the line reaches its marker. On a wide screen
 * the section is held and the line runs left to right; on smaller
 * screens the line runs down the left and the steps are stacked.
 */
export default function TideLine({ steps, intro }: { steps: Step[]; intro?: string }) {
  const { ref, active } = useProgress<HTMLElement>(steps.length, "(min-width: 1024px)");

  return (
    <section ref={ref} aria-label="Oyster farming, step by step" className="relative bg-ivory py-16 lg:h-[380vh] lg:py-0">
      <div className="lg:sticky lg:top-0 lg:flex lg:h-[100svh] lg:items-center">
        <div className="u-wrap w-full lg:pt-16">
          <ProcessHead intro={intro} />

          {/* Wide screens: the wave, with a marker above each column. */}
          <div aria-hidden="true" className="relative mt-10 hidden h-10 lg:block">
            <svg viewBox="0 0 1000 40" preserveAspectRatio="none" className="absolute inset-0 h-full w-full text-bronze" fill="none">
              <path d="M0 20Q50 2 100 20T200 20T300 20T400 20T500 20T600 20T700 20T800 20T900 20T1000 20" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
              <path
                d="M0 20Q50 2 100 20T200 20T300 20T400 20T500 20T600 20T700 20T800 20T900 20T1000 20"
                stroke="currentColor"
                strokeWidth="1.6"
                vectorEffect="non-scaling-stroke"
                pathLength={1}
                strokeDasharray="1"
                style={{ strokeDashoffset: "calc(1 - (0.1 + var(--p, 0) * 0.9))" }}
              />
            </svg>
            {steps.map((s, i) => (
              <span
                key={s.n}
                className={`absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rotate-45 transition-colors duration-500 ${i <= active ? "bg-bronze" : "bg-shell ring-1 ring-ink/25"}`}
                style={{ left: `${((i + 0.5) * 100) / steps.length}%` }}
              />
            ))}
          </div>

          <ol className="relative mt-10 grid gap-10 pl-8 lg:mt-8 lg:grid-cols-6 lg:gap-6 lg:pl-0">
            {/* Smaller screens: the line runs down the left and fills as the page moves. */}
            <span aria-hidden="true" className="absolute bottom-0 left-[5px] top-0 w-px bg-ink/15 lg:hidden" />
            <span aria-hidden="true" className="absolute bottom-0 left-[5px] top-0 w-px origin-top bg-bronze lg:hidden" style={{ transform: "scaleY(var(--p, 0))" }} />
            {steps.map((s, i) => (
              <li key={s.title} className="relative transition-[opacity,transform] duration-700" style={{ opacity: i <= active ? 1 : 0.15, transform: i <= active ? "none" : "translateY(1.25rem)" }}>
                <span aria-hidden="true" className={`absolute -left-8 top-3 h-[11px] w-[11px] rotate-45 transition-colors duration-500 lg:hidden ${i <= active ? "bg-bronze" : "bg-shell ring-1 ring-ink/25"}`} />
                <StepWords s={s} small />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
