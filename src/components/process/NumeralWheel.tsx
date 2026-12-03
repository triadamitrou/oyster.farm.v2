"use client";

import type { Step } from "@/lib/site";
import { ProcessHead, StepWords, useProgress } from "./shared";

/**
 * Option 4. A very large Roman numeral rolls over from I to V as the
 * page scrolls, like the wheel of a counter, with the words for each
 * step changing beside it.
 */
export default function NumeralWheel({ steps, intro }: { steps: Step[]; intro?: string }) {
  const { ref, active } = useProgress<HTMLElement>(steps.length);

  return (
    <section ref={ref} aria-label="Oyster farming, step by step" className="relative bg-shell" style={{ height: `${steps.length * 70 + 100}vh` }}>
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <div className="u-wrap grid w-full items-center gap-4 pt-20 lg:grid-cols-[5fr_6fr] lg:gap-16">
          <div aria-hidden="true" className="u-serif h-[1em] overflow-hidden text-[clamp(7rem,24vw,21rem)] italic leading-none text-bronze">
            <div className="transition-transform duration-[1000ms] ease-[cubic-bezier(0.2,0.8,0.2,1)]" style={{ transform: `translateY(${-active}em)` }}>
              {steps.map((s) => (
                <span key={s.n} className="block h-[1em]">
                  {s.n}
                </span>
              ))}
            </div>
          </div>

          <div>
            <ProcessHead intro={intro} />
            {/* Five short bars: the one for the current step is filled. */}
            <div aria-hidden="true" className="mt-6 flex gap-2">
              {steps.map((s, i) => (
                <span key={s.n} className={`h-px w-10 transition-colors duration-500 ${i <= active ? "bg-bronze" : "bg-ink/20"}`} />
              ))}
            </div>
            <ol className="relative mt-6 min-h-[17rem] lg:min-h-[16rem]">
              {steps.map((s, i) => (
                <li key={s.title} aria-hidden={i !== active} className="absolute inset-x-0 top-0 transition-[opacity,transform] duration-700" style={{ opacity: i === active ? 1 : 0, transform: i === active ? "none" : "translateY(1rem)" }}>
                  <StepWords s={s} />
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
