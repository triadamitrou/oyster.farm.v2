import type { Metadata } from "next";
import { Arc } from "@/components/Bits";
import CoastMap from "@/components/CoastMap";
import ExperienceRail from "@/components/ExperienceRail";
import TimelineList from "@/components/TimelineList";
import { Reveal } from "@/components/Reveal";
import Link from "next/link";
import { comingSoon } from "@/lib/site";

export const metadata: Metadata = {
  title: "Coming soon",
  description:
    "Mussels from spring 2027, tours and Oyster experiences from summer 2027, and the farm expanding into Bristol and Bath.",
};

/**
 * One short page, no opening photograph: what is on its way and when.
 * Each row leads with its date, set large, so the timing is the headline.
 */
export default function Page() {
  return (
    <section className="bg-ivory pb-20 pt-36 sm:pb-32 sm:pt-44">
      <div className="u-wrap">
        <Arc className="mx-auto mb-5 w-14 text-bronze" />
        <p className="u-cap text-center text-bronze">Coming soon</p>
        <Reveal
          as="h1"
          mode="rise"
          className="u-serif mx-auto mt-5 max-w-[16ch] text-center text-[clamp(2.6rem,6vw,5rem)]"
        >
          New from the harbour <em className="italic text-bronze">in 2027</em>
        </Reveal>
        <Reveal
          as="p"
          mode="rise"
          delay={120}
          className="mx-auto mt-6 max-w-[56ch] text-center text-[1.08rem] text-ink/75"
        >
          As our farm grows, so do our ambitions. From introducing mussels to
          bringing people closer to the waters we farm, we are excited to share
          what is next for Jurassic Seafarms.
        </Reveal>

        {/* The timeline: one line down the left with a blue dot for each date,
            which grows while its entry is in the middle of the screen. The
            date keeps the first quarter of the width; the rest is the entry. */}
        <TimelineList className="relative mt-12 sm:mt-16">
          <span
            aria-hidden="true"
            className="absolute bottom-2 left-[5px] top-2 w-px bg-ink/20"
          />
          {comingSoon.map((c, i) => (
            <Reveal
              as="li"
              key={c.key}
              mode="rise"
              delay={i * 140}
              className="relative grid gap-3 pb-14 pl-9 last:pb-0 md:grid-cols-[1fr_3fr] md:gap-10 md:pb-20"
            >
              <span
                aria-hidden="true"
                className="tl-dot absolute left-0 top-[0.7rem] h-[11px] w-[11px] rounded-full md:top-[1.05rem]"
              />
              <p className="u-serif text-[clamp(1.7rem,2.8vw,2.4rem)] italic text-bronze">
                {c.when}
              </p>
              <div
                className={`min-w-0 ${c.key === "bristol-bath" ? "grid items-start gap-8 lg:grid-cols-2 lg:gap-12" : ""}`}
              >
                <div className="min-w-0">
                  <h2 className="u-serif text-[clamp(1.9rem,3.4vw,2.8rem)]">
                    {c.title}
                  </h2>
                  <p className="mt-3 max-w-[52ch] text-[1.08rem] text-ink/70">
                    {c.body}
                  </p>
                  {c.points ? (
                    <ul className="mt-5 max-w-[52ch] space-y-2 text-ink/75">
                      {c.points.map((pt) => (
                        <li key={pt} className="flex gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-[0.7em] h-px w-4 shrink-0 bg-bronze"
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
                {/* From coast to city: a drawn map beside the Bristol and Bath entry. */}
                {c.key === "bristol-bath" ? (
                  <CoastMap className="w-full max-w-[26rem]" />
                ) : null}
              </div>
              {/* The photographs sit under the date and the text, starting beside the line and using the full width. */}
              {c.cards ? (
                <div className="-mx-[var(--gutter)] min-w-0 md:col-span-2">
                  <ExperienceRail items={c.cards} label={c.title} />
                </div>
              ) : null}
            </Reveal>
          ))}
        </TimelineList>
        <div className="mx-auto mt-16 max-w-[40rem] text-center sm:mt-24">
          <h2 className="u-serif text-[clamp(2rem,4vw,3.2rem)]">
            Be the first <em className="italic text-bronze">to know</em>
          </h2>
          <p className="mx-auto mt-4 max-w-[46ch] text-[1.08rem] text-ink/75">
            Follow our journey and stay up to date with new products,
            experiences and announcements.
          </p>
          <Link href="/contact/" className="u-btn mt-8">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
