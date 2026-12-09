import Image from "next/image";
import Link from "next/link";
import { Photo } from "@/components/Bits";
import { Reveal, Words } from "@/components/Reveal";
import ValuesRail from "@/components/ValuesRail";
import Serving from "@/components/Serving";
import { comingSoon, house, lines } from "@/lib/site";

const oysters = lines.find((l) => l.slug === "oysters")!;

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

      {/* 2. The Oysters: the one thing the farm grows, with a way through to their page. */}
      <section aria-labelledby="oysters-title" className="grid bg-ivory md:grid-cols-2">
          {/* The photograph fills its half edge to edge, top to bottom. It is shot on white, so the half is white too. */}
          <div className="relative aspect-square bg-white md:aspect-auto md:min-h-[42rem]">
            <Image src="/img/oysters-stack.jpg" alt="Three Pacific Oysters stacked one on another" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="self-center px-[var(--gutter)] py-14 md:px-[clamp(2.5rem,6vw,6rem)] md:py-28">
            <Reveal as="p" mode="fade" className="u-cap text-bronze">
              Our Oysters
            </Reveal>
            <h2 id="oysters-title" className="u-serif mt-5 text-[clamp(2.6rem,5vw,4.4rem)]">
              {oysters.name}
            </h2>
            <p className="u-serif mt-2 text-[1.3rem] italic text-mute">{oysters.latin}</p>
            <p className="u-serif mt-6 max-w-[26ch] text-[clamp(1.4rem,2.2vw,1.8rem)] leading-snug">{oysters.line}</p>
            <p className="mt-5 max-w-[42ch] text-[1.08rem] text-ink/75">{oysters.intro}</p>
            <Link href="/oysters/" className="u-btn mt-9">
              The Oysters
            </Link>
          </div>
      </section>

      {/* 4. Three ways to enjoy them. Also on the Oysters page; the red note asks whether it stays here. */}
      <Serving float note="(Comment: this section is now also on the Oysters page. Should it stay on the home page as well?)" />

      {/* 5. Values, in a rail that scrolls sideways. */}
      <ValuesRail />

      {/* 6. Sustainability: words only, the heading on one side and the explanation on the other. */}
      <section className="bg-night py-14 text-ivory sm:py-36">
        <div className="u-wrap grid gap-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="u-cap text-sand">Sustainability</p>
            <h2 className="u-serif mt-5 text-[clamp(2.6rem,5vw,4.4rem)]">
              A natural <span className="italic text-sea">recycling system</span>
            </h2>
          </div>
          <div className="lg:pt-12">
            <p className="max-w-[46ch] text-[1.08rem] text-ivory/75">{house.imta}</p>
            <p className="mt-4 max-w-[46ch] text-[1.08rem] text-ivory/75">No feed, no chemicals, no fertiliser, no fresh water. Only the tide.</p>
            <Link href="/about/" className="u-btn u-btn--light mt-9">
              How the farm works
            </Link>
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
          {comingSoon.filter((c) => c.key in next).map((c, i) => (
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
            Discover more of what is coming next &rarr;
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
