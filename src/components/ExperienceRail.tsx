"use client";

import Image from "next/image";
import { useRef } from "react";

export type Experience = { n: string; label: string; title: string; points: string[]; image: string; alt: string };

/**
 * Tall photographs in a row, one for each thing on offer, each with its
 * points beneath. On a wide screen the cards sit side by side; on smaller
 * screens the row scrolls sideways, with arrows for anyone not swiping.
 */
export default function ExperienceRail({ items, label }: { items: Experience[]; label: string }) {
  const rail = useRef<HTMLOListElement>(null);
  const move = (dir: number) => rail.current?.scrollBy({ left: dir * rail.current.clientWidth * 0.7, behavior: "smooth" });

  return (
    <div className="mt-8">
      <div className="flex justify-end gap-3 px-[var(--gutter)] lg:hidden">
        {[-1, 1].map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => move(d)}
            aria-label={d < 0 ? "Previous experiences" : "More experiences"}
            className="grid h-11 w-11 place-items-center border border-ink/25 text-lg transition-colors hover:bg-night hover:text-ivory"
          >
            {d < 0 ? "←" : "→"}
          </button>
        ))}
      </div>
      <ol
        ref={rail}
        tabIndex={0}
        aria-label={`${label}, scroll sideways`}
        className="mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-[var(--gutter)] px-[var(--gutter)] pb-2 [scrollbar-width:none] sm:gap-5 [&::-webkit-scrollbar]:hidden"
      >
        {items.map((e) => (
          <li key={e.label} className="group w-[72vw] shrink-0 snap-start sm:w-[42vw] lg:w-auto lg:flex-1">
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src={e.image}
                alt={e.alt}
                fill
                sizes="(min-width:1024px) 30vw, (min-width:640px) 42vw, 72vw"
                className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
              />
            </div>
            <p className="u-cap mt-4 text-[0.68rem] text-bronze">
              {e.n} &nbsp; {e.label}
            </p>
            <p className="u-serif mt-2 text-[clamp(1.9rem,3vw,2.5rem)] leading-[1.08]">{e.title}</p>
            <ul className="mt-3 max-w-[38ch] space-y-2 text-[0.95rem] leading-relaxed text-ink/70">
              {e.points.map((pt) => (
                <li key={pt} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[0.75em] h-px w-4 shrink-0 bg-bronze" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
