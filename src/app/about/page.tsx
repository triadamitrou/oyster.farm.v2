import type { Metadata } from "next";
import Link from "next/link";
import { Arc, Photo, Title } from "@/components/Bits";
import { Reveal, Words } from "@/components/Reveal";
import ValuesRail from "@/components/ValuesRail";
import { founders, house, site } from "@/lib/site";

export const metadata: Metadata = { title: "About us", description: house.lede };

export default function Page() {
  return (
    <>
      {/* The opening: the two of them together on the boat, with a few words beside. */}
      <section className="bg-night pb-14 pt-28 text-ivory sm:pb-20 sm:pt-32">
        <div className="u-wrap">
          <div className="mx-auto grid max-w-[70rem] items-center gap-8 bg-navy p-4 sm:p-6 md:grid-cols-2 md:gap-12">
            <Photo
              src="/img/founders-boat.jpg"
              alt="Lydia and Andy heading out across the harbour on the farm boat"
              ratio="aspect-square md:aspect-[4/5]"
              sizes="(min-width:768px) 34rem, 100vw"
              priority
            />
            <div className="px-2 pb-6 md:px-0 md:pb-0 md:pr-8">
              <Reveal mode="fade">
                <p className="u-cap text-sand">The people behind the farm</p>
              </Reveal>
              <h1 className="u-serif mt-4 text-[clamp(2.6rem,5.4vw,4.6rem)] leading-[0.98] tracking-[-0.02em]">
                A labour of <em className="italic text-sand">love.</em>
              </h1>
              <p className="mt-6 max-w-[40ch] text-[1.08rem] text-ivory/75">
                Behind every Oyster are the people who brave the tides, work with the seasons and care for the waters
                they farm.
              </p>
              <a href="#founders" className="u-link mt-7 inline-block text-ivory">
                Meet Lydia and Andy ↓
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* The two founders, one photograph each, with room for an introduction. */}
      <section id="founders" className="scroll-mt-24 bg-ivory pb-14 pt-14 sm:pb-24 sm:pt-20">
        <div className="u-wrap">
          <Reveal mode="fade" className="flex items-baseline justify-between border-b border-ink/15 pb-4">
            <p className="u-cap text-bronze">Lydia and Andy, since {site.since}</p>
          </Reveal>
          <ul className="mx-auto mt-8 grid max-w-[58rem] grid-cols-2 gap-4 sm:mt-10 sm:gap-8">
            {founders.map((f) => (
              <li key={f.image}>
                <Photo src={f.image} alt={f.alt} ratio="aspect-[4/5] sm:aspect-square" sizes="(min-width:1024px) 28rem, 48vw" />
                <h2 className="u-serif mt-5 text-[clamp(1.6rem,3vw,2.6rem)]">{f.name}</h2>
                <p className="mt-2 max-w-[46ch] text-ink/70">{f.intro}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* After the wide opening the page narrows: words and pictures held
          in one column down the middle of the screen. */}
      <section className="bg-ivory py-14 sm:py-36">
        <div className="u-wrap">
          <div className="mx-auto max-w-[44rem] text-center">
            <Arc className="mx-auto mb-6 w-14 text-bronze" />
            <Words
              as="h2"
              text="Part of the change, not the problem."
              className="u-serif text-[clamp(2.4rem,5vw,4.2rem)] italic"
            />
            <Reveal mode="rise" className="mx-auto mt-8 max-w-[50ch] text-[1.08rem] text-ink/75">
              {house.turn}
            </Reveal>
          </div>
        </div>
      </section>

      <ValuesRail />

      <section className="bg-navy py-14 text-ivory sm:py-36">
        <div className="u-wrap">
          <div className="mx-auto max-w-[44rem] text-center">
            <Photo
              src="/img/kelp-pontoon.jpg"
              alt="The farm boat at the pontoon, loaded with kelp"
              ratio="aspect-[4/5]"
              sizes="(min-width:768px) 24rem, 100vw"
              className="mx-auto max-w-[24rem]"
            />
            <Title cap="How the farm works" title="A natural recycling system" className="mt-12 [&_.u-cap]:text-sand" />
            <p className="mx-auto mt-8 max-w-[50ch] text-[1.08rem] text-ivory/75">{house.imta}</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link href="/oysters/" className="u-btn u-btn--light">
                The Oysters
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* The farm's own statement on the UN goals, taken from its current website.
          Shown in red with a note for the client: it is to move into Our values. */}
      <section className="bg-ivory py-14 sm:py-32">
        <div className="u-wrap">
          <div className="mx-auto max-w-[44rem] text-center">
            <Arc className="mx-auto mb-6 w-14 text-bronze" />
            <p className="mx-auto mb-8 max-w-[46ch] border border-red-600 px-4 py-3 text-[0.95rem] text-red-600">
              (Comment: this text should be in the Our values section above.)
            </p>
            <p className="u-cap text-red-600">Sustainability</p>
            <Words as="h2" text={house.goals.title} className="u-serif mt-5 text-[clamp(2rem,4.2vw,3.4rem)] text-red-600" />
            {house.goals.body.map((p, i) => (
              <Reveal key={p} mode="rise" delay={i * 100} className="mx-auto mt-6 max-w-[54ch] text-[1.08rem] text-red-600">
                {p}
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
