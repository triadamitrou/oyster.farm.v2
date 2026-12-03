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
      {/* The opening: the two founders side by side, each with room for an introduction. */}
      <section className="bg-ivory pb-14 pt-28 sm:pb-20 sm:pt-32">
        <div className="u-wrap">
          <Reveal mode="fade" className="flex items-baseline justify-between border-b border-ink/15 pb-4">
            <p className="u-cap text-bronze">About us, since {site.since}</p>
            <p className="u-serif text-[1.1rem] italic text-mute">
              N<sup>o</sup> 07
            </p>
          </Reveal>
          <div className="mt-6 grid items-end gap-6 sm:mt-8 md:grid-cols-2">
            <h1 className="u-serif text-[clamp(2.6rem,6vw,5rem)] leading-[0.95] tracking-[-0.02em]">
              Lydia <em className="italic text-bronze">and Andy</em>
            </h1>
            <p className="max-w-[42ch] text-[1.08rem] text-ink/75 md:justify-self-end">{house.lede}</p>
          </div>

          <ul className="mx-auto mt-8 grid max-w-[58rem] grid-cols-2 gap-4 sm:mt-10 sm:gap-8">
            {founders.map((f, i) => (
              <li key={f.image}>
                <Photo src={f.image} alt={f.alt} ratio="aspect-[4/5] sm:aspect-square" sizes="(min-width:1024px) 28rem, 48vw" priority={i === 0} />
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
            <Photo
              src="/img/founders-boat.jpg"
              alt="Lydia and Andy heading out across the harbour on the farm boat"
              ratio="aspect-square"
              sizes="(min-width:768px) 28rem, 100vw"
              className="mx-auto mt-12 max-w-[28rem]"
            />
          </div>
        </div>
      </section>

      <ValuesRail />

      <section className="bg-shell py-14 sm:py-36">
        <div className="u-wrap">
          <div className="mx-auto max-w-[44rem] text-center">
            <Photo
              src="/img/kelp-pontoon.jpg"
              alt="The farm boat at the pontoon, loaded with kelp"
              ratio="aspect-[4/5]"
              sizes="(min-width:768px) 24rem, 100vw"
              className="mx-auto max-w-[24rem]"
            />
            <Title cap="How the farm works" title="A natural recycling system" className="mt-12" />
            <p className="mx-auto mt-8 max-w-[50ch] text-[1.08rem] text-ink/75">{house.imta}</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link href="/oysters/" className="u-btn">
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
