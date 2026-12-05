import type { Metadata } from "next";
import Link from "next/link";
import { Arc, Photo, Title } from "@/components/Bits";
import { Reveal, Words } from "@/components/Reveal";
import ValuesRail from "@/components/ValuesRail";
import { founders, house } from "@/lib/site";

export const metadata: Metadata = { title: "About us", description: house.lede };

/** Dates on the opening timeline. Only 2022 is known; the rest is for the farm to supply. */
const timeline: { year: string; text: string; note?: boolean }[] = [
  { year: "xxxxx", text: "Milestone", note: true },
  { year: "2022", text: "Lydia and Andy take over Jurassic Seafarms." },
  { year: "xxxxx", text: "Milestone", note: true },
  { year: "xxxxx", text: "Milestone", note: true },
];

export default function Page() {
  return (
    <>
      {/* The opening: the story of the farm on the left, with a way down to the
          founders; a photograph and a short timeline on the right. */}
      <section className="bg-night pb-14 pt-32 text-ivory sm:pb-24 sm:pt-40">
        <div className="u-wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <Reveal mode="fade">
              <p className="u-cap text-sand">About us</p>
            </Reveal>
            <h1 className="u-serif mt-4 text-[clamp(2.6rem,5.4vw,4.6rem)] leading-[0.98] tracking-[-0.02em]">
              Our <em className="italic text-sand">story</em>
            </h1>
            <p className="mt-7 max-w-[48ch] text-[1.08rem] text-ivory/75">{house.lede}</p>
            <p className="mt-4 max-w-[48ch] text-[1.08rem] text-ivory/75">{house.turn}</p>
            <p className="mt-4 max-w-[48ch] text-[0.95rem] text-red-400">
              (The story of the farm, in Lydia and Andy&apos;s own words, to go here: two or three short paragraphs.)
            </p>
            <div className="mt-10 max-w-[30rem] rounded-3xl bg-navy p-7 text-ivory sm:p-9">
              <p className="text-[1.08rem] text-ivory/85">
                Behind every Oyster are the people who brave the tides, work with the seasons and care for the waters
                they farm.
              </p>
              <a href="#founders" className="u-btn u-btn--light mt-7">
                Meet Lydia and Andy
              </a>
            </div>
          </div>

          <div>
            <Photo
              src="/img/founders-boat.jpg"
              alt="Lydia and Andy heading out across the harbour on the farm boat"
              ratio="aspect-[4/5]"
              sizes="(min-width:1024px) 30rem, 100vw"
              priority
              className="max-w-[30rem] [&>div]:overflow-hidden [&>div]:rounded-3xl"
            />
            {/* The timeline: only 2022 is known; the rest is for the farm to fill. */}
            <ol className="mt-10 max-w-[30rem] border-t border-ivory/20">
              {timeline.map((t, i) => (
                <li key={i} className="grid grid-cols-[5.5rem_1fr] items-baseline gap-4 border-b border-ivory/20 py-4">
                  <span className="u-serif text-[1.5rem] italic text-sand">{t.year}</span>
                  <span className={t.note ? "text-red-400" : "text-ivory/80"}>{t.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* The two founders: a rounded portrait each, with the words beside it. */}
      <section id="founders" className="scroll-mt-24 bg-shell py-14 sm:py-24">
        <div className="u-wrap">
          <p className="u-cap border-b border-ink/15 pb-4 text-bronze">Lydia and Andy</p>
          <ul className="mt-8 grid gap-10 sm:mt-12 lg:grid-cols-2 lg:gap-14">
            {founders.map((f) => (
              <li key={f.image} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-center gap-5 sm:gap-8">
                <Photo src={f.image} alt={f.alt} ratio="aspect-[4/5]" sizes="(min-width:1024px) 16rem, 40vw" className="[&>div]:overflow-hidden [&>div]:rounded-3xl" />
                <div>
                  <h2 className="u-serif text-[clamp(1.7rem,3vw,2.6rem)]">{f.name}</h2>
                  <p className="mt-3 max-w-[38ch] text-ink/70">{f.intro}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* One line that carries the page from the people to what they hold to. */}
      <section className="bg-night py-12 text-ivory sm:py-20">
        <div className="u-wrap text-center">
          <Words as="h2" text="Part of the change, not the problem." className="u-serif text-[clamp(2.2rem,5vw,4.2rem)] italic" />
        </div>
      </section>

      <ValuesRail light diagonal />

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
