import { Opening, Title } from "./Bits";
import Showcase from "./Showcase";
import ProcessRail from "./ProcessRail";
import Descent from "./Descent";
import Serving from "./Serving";
import { Reveal } from "./Reveal";
import type { Line } from "@/lib/site";

/** One template for the three lines: the product, then how it is grown. */
export default function LinePage({ l }: { l: Line }) {
  return (
    <>
      {l.showcase ? (
        <Showcase name={l.name} {...l.showcase} />
      ) : (
        <Opening cap={l.kicker} title={l.name} lede={l.line} image={l.image} alt={l.alt} />
      )}

      {/* The species in brief, then the spaces the farm will fill. */}
      {l.species ? (
        <section id="more" className="scroll-mt-20 bg-shell py-14 sm:py-36">
          <div className="u-wrap">
            <div className="grid gap-10 lg:grid-cols-12">
              <Title cap={l.latin} title={l.species.title} arc className="lg:col-span-5" />
              <div className="lg:col-span-6 lg:col-start-7">
                <Reveal mode="rise" className="max-w-[52ch] text-[1.12rem] text-ink/80">
                  {l.species.body}
                </Reveal>
              </div>
            </div>
            <p className="u-cap mt-14 text-bronze">Two sizes</p>
            <div className="mt-5 grid gap-px bg-ink/15 md:grid-cols-2">
              {l.species.sizes.map((c, i) => (
                <Reveal key={c.name} mode="rise" delay={i * 120} className="bg-shell p-8 sm:p-10">
                  <h3 className="u-serif text-[2rem]">{c.name}</h3>
                  {c.body ? <p className="mt-4 text-ink/60">{c.body}</p> : null}
                  <p className="u-cap mt-7 text-bronze">Best for</p>
                  <p className="mt-2 text-ink/60">{c.use}</p>
                </Reveal>
              ))}
            </div>
            {/* What makes ours special: set apart in a navy box after the two sizes, the label on one side and the words on the other. */}
            <Reveal mode="rise" className="mt-10 grid gap-5 bg-night p-8 text-ivory sm:mt-14 sm:p-12 lg:grid-cols-12 lg:items-center lg:gap-10">
              {/* A soft sea turquoise, kept pale so it sits with the navy and cream. */}
              <p className="u-serif text-[clamp(1.9rem,3vw,2.6rem)] leading-[1.1] text-sea lg:col-span-4">
                What makes ours <em className="italic">special</em>
              </p>
              <p className="max-w-[58ch] text-[1.12rem] text-ivory/85 lg:col-span-8">{l.species.special}</p>
            </Reveal>
          </div>
        </section>
      ) : null}

      {/* The process: a rail of small photographs with captions. */}
      <ProcessRail title="Oyster farming" steps={l.steps} intro={l.processIntro} end={l.processEnd} />

      {/* The descent: the water deepens as the page scrolls and each layer of the farm surfaces in turn. */}
      {l.grown ? <Descent {...l.grown} /> : null}

      {l.nutrition ? (
        <section className="bg-ivory py-14 sm:py-36">
          <div className="u-wrap">
            <div className="grid items-end gap-6 md:grid-cols-2">
              <Title cap="Nutrition" title={l.nutrition.title} />
              <p className="max-w-[44ch] text-[1.08rem] text-ink/75 md:justify-self-end">{l.nutrition.lede}</p>
            </div>
            <dl className="mt-12 grid gap-px bg-ink/15 sm:grid-cols-2 lg:grid-cols-3">
              {l.nutrition.items.map((n, i) => (
                <Reveal key={n.name} mode="rise" delay={(i % 3) * 120} className="bg-ivory">
                  {/* The highlight sits on an inner box so its colour fade does not fight the reveal. */}
                  <div className="group h-full p-7 transition-colors duration-300 hover:bg-night sm:p-9">
                    <dt className="u-serif text-[1.9rem] transition-colors duration-300 group-hover:text-sand">{n.name}</dt>
                    <dd className="mt-3 text-ink/70 transition-colors duration-300 group-hover:text-ivory/85">{n.body}</dd>
                  </div>
                </Reveal>
              ))}
            </dl>
            <p className="u-serif mt-12 text-center text-[clamp(1.6rem,3vw,2.4rem)] italic text-bronze">{l.nutrition.close}</p>
          </div>
        </section>
      ) : null}

      {/* Three ways to enjoy them, shared with the home page. */}
      {l.slug === "oysters" ? <Serving /> : null}

      {l.uses ? (
        <section className="bg-shell py-14 sm:py-36">
          <div className="u-wrap">
            <Title cap="Benefits and applications" title="One crop, many industries" />
            <div className="mt-14 grid gap-px bg-ink/15 md:grid-cols-3">
              {l.uses.map((u, i) => (
                <Reveal key={u.title} mode="rise" delay={i * 120} className="bg-shell p-8 sm:p-10">
                  <p className="u-cap text-bronze">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="u-serif mt-4 text-[2rem]">{u.title}</h3>
                  <p className="mt-4 text-ink/70">{u.body}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
