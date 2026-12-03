"use client";

import type { Step } from "@/lib/site";
import { ProcessHead, StepWords, useProgress } from "./shared";

const SHELL = "M100 225C60 222 28 180 30 120C32 62 62 18 104 16C148 14 174 60 172 122C170 182 140 224 100 225Z";
const about = (s: number) => `translate(100 225) scale(${s}) translate(-100 -225)`;

/**
 * Option 1. One Oyster, drawn in line, held beside the words. It starts
 * as a speck and grows as the page scrolls, gaining a growth ring at each
 * step; at the last step the shell opens.
 */
export default function GrowingOyster({ steps, intro }: { steps: Step[]; intro?: string }) {
  const { ref, active } = useProgress<HTMLElement>(steps.length);
  const open = active === steps.length - 1;

  return (
    <section ref={ref} aria-label="Oyster farming, step by step" className="relative bg-ivory" style={{ height: `${steps.length * 70 + 100}vh` }}>
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <div className="u-wrap grid w-full items-center gap-6 pt-20 lg:grid-cols-2 lg:gap-16">
          <div className="flex h-[30vh] items-end justify-center lg:h-[62vh]">
            <svg
              viewBox="0 0 200 240"
              aria-hidden="true"
              className="h-full w-auto overflow-visible text-ink"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
              style={{ transform: "scale(calc(0.16 + var(--p, 0) * 0.84))", transformOrigin: "50% 100%" }}
            >
              {/* The lower shell and, once open, the Oyster inside it. */}
              <path d={SHELL} />
              <ellipse cx="100" cy="132" rx="44" ry="62" className="fill-sand/50 stroke-bronze transition-opacity duration-700" style={{ opacity: open ? 1 : 0 }} />
              <ellipse cx="108" cy="150" rx="13" ry="17" className="stroke-bronze transition-opacity duration-700" style={{ opacity: open ? 0.8 : 0 }} />
              {/* The upper shell: its rings arrive one step at a time, then it lifts away from the hinge. */}
              <g
                className="transition-[transform,opacity] duration-[1100ms] ease-out"
                style={{ transformOrigin: "100px 225px", transformBox: "view-box", transform: open ? "rotate(-26deg)" : "none", opacity: open ? 0.55 : 1 }}
              >
                <path d={SHELL} className="fill-ivory" />
                {[0.8, 0.62, 0.45, 0.28].map((k, i) => (
                  <path key={k} d={SHELL} transform={about(k)} vectorEffect="non-scaling-stroke" className="stroke-bronze transition-opacity duration-700" style={{ opacity: active > i ? 1 : 0 }} />
                ))}
              </g>
            </svg>
          </div>

          <div>
            <ProcessHead intro={intro} />
            <ol className="relative mt-6 min-h-[17rem] lg:mt-10 lg:min-h-[16rem]">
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
