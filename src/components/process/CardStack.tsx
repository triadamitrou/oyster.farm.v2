import Image from "next/image";
import type { Step } from "@/lib/site";
import { ProcessHead, StepWords } from "./shared";

/**
 * Option 3. Each step is a large card. As the page scrolls the next card
 * slides up and settles on top of the last, a little off square, like
 * prints laid on a table, with the numeral large in the corner.
 */
export default function CardStack({ steps, intro }: { steps: Step[]; intro?: string }) {
  return (
    <section aria-label="Oyster farming, step by step" className="bg-shell pb-[30vh] pt-16 sm:pt-24">
      <div className="u-wrap">
        <ProcessHead intro={intro} />
        <ol className="mt-12">
          {steps.map((s, i) => (
            <li key={s.title} className="sticky mb-[38vh] last:mb-0" style={{ top: `calc(6rem + ${i * 0.9}rem)` }}>
              <div
                className="relative grid overflow-hidden border border-ink/10 bg-ivory shadow-[0_24px_60px_-30px_rgba(20,32,46,0.45)] md:grid-cols-2"
                style={{ transform: `rotate(${i % 2 ? 0.7 : -0.7}deg)` }}
              >
                <div className={`relative aspect-[5/3] md:aspect-auto md:min-h-[26rem] ${s.image ? "" : "u-frame--light"}`}>
                  {s.image ? <Image src={s.image} alt="" fill sizes="(min-width:768px) 45vw, 90vw" className="object-cover" /> : null}
                </div>
                <div className="relative p-7 sm:p-10 md:py-14">
                  <span aria-hidden="true" className="u-serif pointer-events-none absolute right-5 top-1 text-[clamp(4.5rem,11vw,9rem)] italic leading-none text-bronze/15">
                    {s.n}
                  </span>
                  <div className="relative">
                    <StepWords s={s} />
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
