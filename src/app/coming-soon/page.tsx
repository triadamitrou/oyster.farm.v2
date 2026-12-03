import type { Metadata } from "next";
import { Arc } from "@/components/Bits";
import ExperienceRail from "@/components/ExperienceRail";
import { Reveal } from "@/components/Reveal";
import Link from "next/link";
import { comingSoon } from "@/lib/site";

export const metadata: Metadata = { title: "Coming soon", description: "Mussels from spring 2027, tours and Oyster experiences from summer 2027, and the farm expanding into Bristol and Bath." };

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
        <Reveal as="p" mode="rise" delay={120} className="mt-6 max-w-[56ch] text-[1.08rem] text-ink/75">
          As our farm grows, so do our ambitions. From introducing mussels to bringing people closer to the waters we farm, we are
          excited to share what is next for Jurassic Seafarms.
        </Reveal>

        <ul className="mt-12 border-t border-ink/15 sm:mt-16">
          {comingSoon.map((c, i) => (
            <Reveal as="li" key={c.key} mode="rise" delay={i * 140} className="grid gap-4 border-b border-ink/15 py-10 md:grid-cols-[1fr_2fr] md:gap-10 md:py-14">
              <p className="u-serif text-[clamp(2.2rem,4.4vw,3.6rem)] italic text-bronze">{c.when}</p>
              <div>
                <h2 className="u-serif text-[clamp(1.9rem,3.4vw,2.8rem)]">{c.title}</h2>
                <p className="mt-3 max-w-[52ch] text-[1.08rem] text-ink/70">{c.body}</p>
                {c.points ? (
                  <ul className="mt-5 max-w-[52ch] space-y-2 text-ink/75">
                    {c.points.map((pt) => (
                      <li key={pt} className="flex gap-3">
                        <span aria-hidden="true" className="mt-[0.7em] h-px w-4 shrink-0 bg-bronze" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
              {/* The photographs break out to the full width of the page, under the date and text. */}
              {c.cards ? (
                <div className="-mx-[var(--gutter)] md:col-span-2">
                  <ExperienceRail items={c.cards} label={c.title} />
                </div>
              ) : null}
            </Reveal>
          ))}
        </ul>

        <div className="mx-auto mt-16 max-w-[40rem] text-center sm:mt-24">
          <h2 className="u-serif text-[clamp(2rem,4vw,3.2rem)]">
            Be the first <em className="italic text-bronze">to know</em>
          </h2>
          <p className="mx-auto mt-4 max-w-[46ch] text-[1.08rem] text-ink/75">
            Follow our journey and stay up to date with new products, experiences and announcements.
          </p>
          <Link href="/contact/" className="u-btn mt-8">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
