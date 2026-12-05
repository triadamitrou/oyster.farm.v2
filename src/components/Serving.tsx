import Image from "next/image";
import { Title } from "./Bits";
import Float from "./Float";
import { Reveal } from "./Reveal";
import { serving } from "@/lib/site";

/**
 * Three ways to enjoy the Oysters: three photographs with a line each.
 * Shown on the home page and on the Oysters page. `note` prints a red
 * question for the client above the heading, to be removed before launch.
 * `float` lets each photograph and its words ride up or down a little as
 * the page scrolls, each by a different amount.
 */
const DRIFT = [44, 0, 44];

export default function Serving({ note, float = false }: { note?: string; float?: boolean }) {
  return (
    <section className="bg-shell py-14 sm:py-36">
      <div className="u-wrap">
        {note ? (
          <p className="mx-auto mb-8 max-w-[46ch] border border-red-600 px-4 py-3 text-center text-[0.95rem] text-red-600">
            {note}
          </p>
        ) : null}
        <Title cap="At the table" title="Three ways to enjoy" arc className="text-center [&_svg]:mx-auto [&>div]:mx-auto" />
        <div className="mt-10 -mx-[var(--gutter)] flex snap-x snap-mandatory gap-5 overflow-x-auto px-[var(--gutter)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:mt-16 md:grid md:grid-cols-3 md:gap-10 md:overflow-visible md:px-0">
          {serving.map((s, i) => (
            <Reveal key={s.title} mode="rise" delay={i * 140} className={`w-[64vw] shrink-0 snap-start md:w-auto ${i === 1 ? "md:mt-16" : ""}`}>
              <Float amount={float ? DRIFT[i % DRIFT.length] : 0}>
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image src={s.image} alt={s.alt} fill sizes="(min-width:768px) 30vw, 100vw" className="object-cover" />
              </div>
              <h3 className="u-serif mt-6 text-[1.9rem]">{s.title}</h3>
              <p className="mt-2 max-w-[32ch] text-ink/70">{s.body}</p>
              </Float>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
