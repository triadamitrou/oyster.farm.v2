import type { Metadata } from "next";
import Link from "next/link";
import { Arc } from "@/components/Bits";
import { Reveal } from "@/components/Reveal";
import { mailto, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Work & Contact Us",
  description: "Write to Jurassic Seafarms in Portland Harbour, volunteer on the farm, or follow it on Instagram and Facebook.",
};

/** The two marks, drawn as simple line glyphs so they sit with the rest of the page. */
function Mark({ name }: { name: string }) {
  return name === "Instagram" ? (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="1.4">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.3" cy="6.7" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-9 w-9" fill="currentColor">
      <path d="M13.6 21v-8h2.7l.4-3.2h-3.1V7.9c0-.9.3-1.5 1.6-1.5h1.700V3.500c-.3 0-1.300-.1-2.400-.1-2.400 0-4 1.400-4 4.100v2.300H7.800V13h2.700v8z" />
    </svg>
  );
}

/**
 * Contact and Work with us in one page. No opening photograph. The email
 * address is the headline, with the two places to follow the farm beside
 * it. Then working with the farm: volunteers, and a way through to
 * wholesale. Below, a Google map of the farm
 * and collection point. The map is searched by place name: when the farm
 * gives an exact address or pin, put it in site.mapQuery.
 */
export default function Page() {
  return (
    <>
      <section className="bg-ivory pb-16 pt-36 sm:pb-24 sm:pt-44">
        <div className="u-wrap">
          <Arc className="mb-5 w-14 text-bronze" />
          <p className="u-cap text-bronze">Work &amp; Contact Us</p>
          <Reveal as="h1" mode="rise" className="u-serif mt-5 text-[clamp(2.6rem,6vw,5rem)]">
            Get in <em className="italic text-bronze">touch</em>
          </Reveal>

          <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12">
            <Reveal mode="rise" delay={120} className="lg:col-span-5">
              <a href={mailto()} className="u-link u-serif text-[clamp(1.15rem,4.4vw,2.2rem)] lg:text-[clamp(1.5rem,2.4vw,2.2rem)]">
                {site.email}
              </a>
              <p className="u-cap mt-10 text-bronze">The farm</p>
              <p className="mt-3 text-[1.08rem] text-ink/75">{site.farm}</p>
              <p className="u-cap mt-8 text-bronze">Collection</p>
              <p className="mt-3 max-w-[32ch] text-[1.08rem] text-ink/75">Orders are collected from Portland Harbour, by arrangement with the farm.</p>
            </Reveal>

            <div className="lg:col-span-6 lg:col-start-7">
              <p className="u-cap text-bronze">Follow the farm</p>
              <h2 className="u-serif mt-4 text-[clamp(2rem,3.6vw,3rem)]">
                Life on <em className="italic text-bronze">the water</em>
              </h2>
              <ul className="mt-8 grid grid-cols-2 gap-4 sm:gap-6">
                {site.social.map((s, i) => {
                  const inner = (
                    <>
                      <Mark name={s.name} />
                      <span className="u-serif mt-5 block text-[1.35rem] sm:text-[1.7rem]">{s.name}</span>
                      <span className="u-cap mt-2 block text-[0.62rem] text-ink/55">{s.handle || "xxxxx"}</span>
                    </>
                  );
                  const tile = "flex h-full flex-col items-center border border-ink/20 px-4 py-9 text-center transition-colors duration-500 sm:py-12";
                  return (
                    <Reveal as="li" key={s.name} mode="rise" delay={i * 120}>
                      {s.href ? (
                        <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.name}, opens in a new tab`} className={`${tile} hover:border-bronze hover:text-bronze`}>
                          {inner}
                        </a>
                      ) : (
                        <div className={tile}>{inner}</div>
                      )}
                    </Reveal>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Work with us: the farm accepts volunteers; trade buyers are pointed to the shop. */}
      <section id="work" aria-labelledby="work-title" className="scroll-mt-20 bg-shell py-14 sm:py-28">
        <div className="u-wrap grid gap-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="u-cap text-bronze">Work with us</p>
            <h2 id="work-title" className="u-serif mt-4 text-[clamp(2.2rem,4.6vw,3.8rem)]">
              We welcome <em className="italic text-bronze">volunteers</em>
            </h2>
          </div>
          <div className="lg:pt-10">
            <Reveal mode="rise" delay={120} className="max-w-[46ch] text-[1.12rem] text-ink/75">
              Jurassic Seafarms accepts volunteers on the farm in {site.farm}. To lend a hand, write to us and say a little
              about yourself.
            </Reveal>
            <Reveal mode="fade" delay={240} className="mt-8">
              <a href={mailto("Volunteering")} className="u-btn bg-night !text-ivory">
                Volunteer
              </a>
            </Reveal>
            <p className="mt-10 max-w-[46ch] border-t border-ink/15 pt-6 text-[0.92rem] text-mute">
              Buying for a restaurant or shop?{" "}
              <Link href="/shop/#trade" className="u-link text-ink">
                Wholesale
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="map-title" className="bg-night py-14 text-ivory sm:py-24">
        <div className="u-wrap">
          <div className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
            <div>
              <p className="u-cap text-sand">Find the farm</p>
              <h2 id="map-title" className="u-serif mt-4 text-[clamp(2.2rem,4.6vw,3.6rem)]">
                The farm and <em className="italic">collection point</em>
              </h2>
              <p className="mt-5 text-[1.08rem] text-ivory/75">{site.farm}</p>
            </div>
            <div className="relative aspect-[4/3] w-full max-w-[30rem] overflow-hidden rounded-3xl border border-ivory/15 md:justify-self-end">
              <iframe
                title={`Map showing ${site.farm}`}
                src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&z=12&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
