import type { Metadata } from "next";
import Link from "next/link";
import { Photo, Title } from "@/components/Bits";
import { Reveal, Words } from "@/components/Reveal";
import ValuesRail from "@/components/ValuesRail";
import { founders, house, site } from "@/lib/site";

export const metadata: Metadata = { title: "About us", description: house.lede };

export default function Page() {
  return (
    <>
      {/* The opening: the two founders side by side, each with room for an introduction. */}
      <section className="bg-ivory pb-14 pt-32 sm:pb-24 sm:pt-40">
        <div className="u-wrap">
          <Reveal mode="fade" className="flex items-baseline justify-between border-b border-ink/15 pb-4">
            <p className="u-cap text-bronze">About us, since {site.since}</p>
            <p className="u-serif text-[1.1rem] italic text-mute">
              N<sup>o</sup> 07
            </p>
          </Reveal>
          <div className="mt-8 grid items-end gap-6 sm:mt-12 md:grid-cols-2">
            <h1 className="u-serif text-[clamp(3rem,8vw,7rem)] leading-[0.95] tracking-[-0.02em]">
              Lydia <em className="italic text-bronze">and Andy</em>
            </h1>
            <p className="max-w-[42ch] text-[1.08rem] text-ink/75 md:justify-self-end">{house.lede}</p>
          </div>

          <ul className="mt-10 grid grid-cols-2 gap-4 sm:mt-14 sm:gap-8">
            {founders.map((f, i) => (
              <li key={f.image}>
                <Photo src={f.image} alt={f.alt} ratio="aspect-[4/5]" sizes="(min-width:640px) 45vw, 48vw" priority={i === 0} />
                <h2 className="u-serif mt-5 text-[clamp(1.6rem,3vw,2.6rem)]">{f.name}</h2>
                <p className="mt-2 max-w-[46ch] text-ink/70">{f.intro}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-ivory py-14 sm:py-40">
        <div className="u-wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Words
              as="h2"
              text="Part of the change, not the problem."
              className="u-serif text-[clamp(2.6rem,5.6vw,5rem)] italic"
            />
            <Reveal mode="rise" className="mt-8 max-w-[48ch] text-[1.08rem] text-ink/75">
              {house.turn}
            </Reveal>
          </div>
          <Photo
            src="/img/founders-boat.jpg"
            alt="Lydia and Andy heading out across the harbour on the farm boat"
            ratio="aspect-square"
            sizes="(min-width:1024px) 40vw, 100vw"
            className="lg:col-span-5 lg:col-start-8"
          />
        </div>
      </section>

      <section className="bg-shell py-14 sm:py-36">
        <div className="u-wrap grid items-center gap-12 md:grid-cols-2">
          <Photo src="/img/kelp-pontoon.jpg" alt="The farm boat at the pontoon, loaded with kelp" ratio="aspect-[4/5]" />
          <div>
            <Title cap="How the farm works" title="A natural recycling system" arc />
            <p className="mt-8 max-w-[46ch] text-[1.08rem] text-ink/75">{house.imta}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/oysters/" className="u-btn">
                The oysters
              </Link>
              <Link href="/kelp/" className="u-btn">
                The kelp
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ValuesRail />
    </>
  );
}
