import Image from "next/image";
import Link from "next/link";
import { Photo, Title } from "@/components/Bits";
import { Reveal, Words } from "@/components/Reveal";
import ValuesRail from "@/components/ValuesRail";
import { comingSoon, house, lines, serving } from "@/lib/site";

export default function Home() {
  return (
    <>
      {/* 1. The opening: open sea from above, dark, with the name set over it.
          Stock film (Pexels, "Drone Footage of Blue Water", Engin Akyurt), a
          stand-in until the farm films its own water. */}
      <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-night pb-20 text-ivory sm:pb-28">
        <video
          className="absolute inset-0 h-full w-full object-cover opacity-60"
          src="/video/sea.mp4"
          poster="/img/sea-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-night via-night/35 to-night/50" />
        <div className="u-wrap relative">
          <Reveal as="p" mode="fade" className="u-cap text-sand">
            Portland Harbour, Jurassic Coast
          </Reveal>
          <Words
            as="h1"
            text="Harvesting the future"
            className="u-serif mt-6 max-w-[13ch] text-[clamp(3.2rem,9.5vw,9rem)]"
            stagger={80}
          />
          <Reveal mode="rise" delay={600} className="mt-10 flex flex-wrap items-center gap-4">
            <Link href="/oysters/" className="u-btn u-btn--sand">
              Discover our Oysters
            </Link>
            <Link href="/shop/" className="u-btn u-btn--light">
              Shop
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 2. The house, in one sentence. */}
      <section className="bg-ivory py-14 sm:py-40">
        <div className="u-wrap">
          <Reveal as="p" mode="fade" className="u-cap text-bronze">
            The farm
          </Reveal>
          <Words
            as="p"
            text="Oysters and mussels, grown side by side in one sheltered harbour, with nothing added but the tide."
            className="u-serif mt-8 max-w-[22ch] text-[clamp(2rem,4.6vw,4.2rem)] leading-[1.12]"
            stagger={30}
          />
        </div>
      </section>

      {/* 3. Three lines: one row each, alternating. */}
      <section aria-label="What the farm grows" className="bg-ivory pb-14 sm:pb-40">
        <div className="u-wrap">
          <div className="-mx-[var(--gutter)] flex snap-x snap-mandatory gap-5 overflow-x-auto px-[var(--gutter)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:grid md:gap-36 md:overflow-visible md:px-0">
          {lines.filter((l) => l.slug === "oysters").map((l, i) => (
            <article key={l.slug} className="grid w-full shrink-0 snap-start content-start items-center gap-6 md:w-auto md:grid-cols-12 md:gap-14">
              <Photo
                src={l.image}
                alt={l.alt}
                light
                ratio={i === 0 ? "aspect-[5/4] md:aspect-[4/5]" : "aspect-[5/4]"}
                sizes="(min-width:768px) 50vw, 100vw"
                className={`md:col-span-6 ${i % 2 ? "md:order-2 md:col-start-7" : ""}`}
              />
              <div className={`md:col-span-5 ${i % 2 ? "md:order-1 md:col-start-1" : "md:col-start-8"}`}>
                <p className="u-cap text-bronze">
                  {String(i + 1).padStart(2, "0")} &nbsp; {l.kicker}
                </p>
                <h2 className="u-serif mt-5 text-[clamp(2.6rem,5vw,4.4rem)]">{l.name}</h2>
                <p className="u-serif mt-2 text-[1.3rem] italic text-mute">{l.latin}</p>
                <p className="mt-6 max-w-[40ch] text-[1.08rem] text-ink/75">{l.line}</p>
                {/* Only the oysters have a page of their own; mussels are on their way; kelp has no page or shop entry. */}
                {l.slug === "oysters" ? (
                  <Link href="/oysters/" className="u-btn mt-9">
                    The Oysters
                  </Link>
                ) : l.slug === "mussels" ? (
                  <Link href="/coming-soon/" className="u-btn mt-9">
                    Coming spring 2027
                  </Link>
                ) : null}
              </div>
            </article>
          ))}
          </div>
        </div>
      </section>

      {/* 4. Three ways to enjoy them. */}
      <section className="bg-shell py-14 sm:py-36">
        <div className="u-wrap">
          <Title cap="At the table" title="Three ways to enjoy" arc className="text-center [&_svg]:mx-auto [&>div]:mx-auto" />
          <div className="mt-10 -mx-[var(--gutter)] flex snap-x snap-mandatory gap-5 overflow-x-auto px-[var(--gutter)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:mt-16 md:grid md:grid-cols-3 md:gap-10 md:overflow-visible md:px-0">
            {serving.map((s, i) => (
              <Reveal key={s.title} mode="rise" delay={i * 140} className={`w-[64vw] shrink-0 snap-start md:w-auto ${i === 1 ? "md:mt-16" : ""}`}>
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image src={s.image} alt={s.alt} fill sizes="(min-width:768px) 30vw, 100vw" className="object-cover" />
                </div>
                <h3 className="u-serif mt-6 text-[1.9rem]">{s.title}</h3>
                <p className="mt-2 max-w-[32ch] text-ink/70">{s.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Values, in a rail that scrolls sideways. */}
      <ValuesRail />

      {/* 6. Sustainability. */}
      <section className="bg-night py-14 text-ivory sm:py-36">
        <div className="u-wrap grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-12">
          <div>
            <p className="u-cap text-sand">Sustainability</p>
            <h2 className="u-serif mt-5 text-[clamp(2.6rem,5vw,4.4rem)]">
              A natural <span className="italic">recycling system</span>
            </h2>
            <p className="mt-6 max-w-[38ch] text-ivory/75">{house.imta}</p>
            <p className="mt-4 max-w-[38ch] text-ivory/75">No feed, no chemicals, no fertiliser, no fresh water. Only the tide.</p>
            <Link href="/about/" className="u-btn u-btn--light mt-9">
              How the farm works
            </Link>
          </div>
          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            {[
              { src: "/img/oysters-crate.jpg", alt: "Oysters in a crate at the farm, being sorted by hand" },
              { src: "/img/oyster-bags.jpg", alt: "Oyster bags at the farm in Portland Harbour" },
              { src: "/img/oysters-pile.jpg", alt: "A pile of Pacific Oysters from the farm" },
            ].map((f, n) => (
              <Reveal key={f.src} mode="rise" delay={n * 140}>
                <div className="relative aspect-[3/4] overflow-hidden border border-ivory/10">
                  <Image src={f.src} alt={f.alt} fill sizes="(min-width:1024px) 20vw, 30vw" className="object-cover" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. What is coming: three pictures and a way through to the Coming soon page. Kept short on purpose. */}
      <section aria-labelledby="next-title" className="bg-shell py-14 sm:py-32">
        <div className="u-wrap">
          <p className="u-cap text-bronze">The next chapter</p>
          <h2 id="next-title" className="u-serif mt-4 text-[clamp(2.6rem,5vw,4.4rem)]">
            Beyond the <em className="italic text-bronze">horizon.</em>
          </h2>
        </div>
        <ul className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-[var(--gutter)] px-[var(--gutter)] pb-2 [scrollbar-width:none] sm:mt-14 sm:gap-5 md:mx-auto md:grid md:max-w-[90rem] md:grid-cols-3 md:overflow-visible [&::-webkit-scrollbar]:hidden">
          {comingSoon.map((c, i) => (
            <Reveal as="li" key={c.key} mode="rise" delay={i * 140} className="w-[72vw] shrink-0 snap-start md:w-auto">
              <Link href="/coming-soon/" className="group block">
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={next[c.key].image}
                    alt={next[c.key].alt}
                    fill
                    sizes="(min-width:768px) 30vw, 72vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <p className="u-cap mt-4 text-[0.68rem] text-bronze">{c.when}</p>
                <p className="u-serif mt-1 text-[1.7rem] leading-tight">{next[c.key].title}</p>
              </Link>
            </Reveal>
          ))}
        </ul>
        <div className="u-wrap mt-10 text-center sm:mt-14">
          <Link href="/coming-soon/" className="u-link u-cap text-[0.76rem] text-ink">
            Discover what is next &rarr;
          </Link>
        </div>
      </section>
    </>
  );
}

/** The picture and short name for each Coming soon entry on the home page. The mussels and Bristol and Bath pictures are stock. */
const next: Record<string, { title: string; image: string; alt: string }> = {
  mussels: { title: "Mussels", image: "/img/stock-mussels.jpg", alt: "A wide pan of steamed mussels" },
  "bristol-bath": { title: "Bristol and Bath", image: "/img/stock-mignonette.jpg", alt: "A round platter of Oysters with a bowl of mignonette at its centre" },
  experiences: { title: "Tours and experiences", image: "/img/founders-boat.jpg", alt: "Lydia and Andy heading out across the harbour on the farm boat" },
};
