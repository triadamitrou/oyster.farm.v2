import type { Metadata } from "next";
import { Arc } from "@/components/Bits";
import { Reveal } from "@/components/Reveal";
import { comingSoon, mailto, site } from "@/lib/site";

export const metadata: Metadata = { title: "Coming soon", description: "Mussels from March 2027, drop boxes in Bath and Bristol from spring 2027, and Oyster tastings and farm tours to follow." };

/**
 * One short page, no opening photograph: what is on its way and when.
 * Each row leads with its date, set large, so the timing is the headline.
 */
export default function Page() {
  return (
    <section className="bg-ivory pb-20 pt-36 sm:pb-32 sm:pt-44">
      <div className="u-wrap">
        <Arc className="mb-5 w-14 text-bronze" />
        <p className="u-cap text-bronze">Coming soon</p>
        <Reveal as="h1" mode="rise" className="u-serif mt-5 max-w-[16ch] text-[clamp(2.6rem,6vw,5rem)]">
          New from the harbour <em className="italic text-bronze">in 2027</em>
        </Reveal>

        <ul className="mt-12 border-t border-ink/15 sm:mt-16">
          {comingSoon.map((c, i) => (
            <Reveal as="li" key={c.key} mode="rise" delay={i * 140} className="grid gap-4 border-b border-ink/15 py-10 md:grid-cols-[1fr_2fr] md:gap-10 md:py-14">
              <p className="u-serif text-[clamp(2.2rem,4.4vw,3.6rem)] italic text-bronze">{c.when}</p>
              <div>
                <h2 className="u-serif text-[clamp(1.9rem,3.4vw,2.8rem)]">{c.title}</h2>
                <p className="mt-3 max-w-[52ch] text-[1.08rem] text-ink/70">{c.body}</p>
              </div>
            </Reveal>
          ))}
        </ul>

        <p className="mt-10 text-ink/70">
          To hear first, write to{" "}
          <a href={mailto("Coming soon: keep me posted")} className="u-link text-ink">
            {site.email}
          </a>
        </p>
      </div>
    </section>
  );
}
