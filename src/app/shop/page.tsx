import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { BasketLink } from "@/components/ShopBits";
import ShopChooser from "@/components/ShopChooser";
import { mailto, shop, wholesale } from "@/lib/site";

export const metadata: Metadata = { title: "Shop", description: "Pacific Oysters from Portland Harbour, for the table and for the trade." };

const steps = [
  { title: "Choose", body: "Pick a size and a quantity, and add it to the basket." },
  { title: "Book a day", body: "Choose a collection day and a time in the basket." },
  { title: "Collect", body: "Pick the order up from Portland Harbour." },
];

/**
 * The page opens on a choice: retail customer or wholesale buyer (see
 * ShopChooser). Retail is click and collect: the product as one wide
 * row, photograph on one side and the way in on the other, with the
 * three steps of an order beneath. Wholesale is a centred column on the
 * dark ground. Only the chosen part shows.
 */
export default function Page() {
  const table = (
      <section id="table" className="scroll-mt-24 bg-ivory pb-14 pt-32 sm:pb-28 sm:pt-40">
        <div className="u-wrap">
          <div className="flex items-end justify-between gap-6 border-b border-ink/15 pb-5">
            <div>
              <p className="u-cap text-bronze">The shop</p>
              <h1 className="u-serif mt-3 text-[clamp(2.4rem,5vw,4rem)]">
                Click and <em className="italic text-bronze">collect</em>
              </h1>
            </div>
            <BasketLink className="pb-2" />
          </div>

          <ul className="mt-8 grid gap-12 sm:mt-14 sm:gap-20">
            {shop.consumer.map((it, i) => (
              <li key={it.key} className="grid items-center gap-7 md:grid-cols-12 md:gap-12">
                <Reveal mode="port" className={`md:col-span-7 ${i % 2 ? "md:order-2" : ""}`}>
                  <Link href={`/shop/${it.key}/`} aria-label={it.name} className={`group relative block aspect-[4/3] overflow-hidden md:aspect-[16/11] ${it.image ? "" : "u-frame"}`}>
                    {it.image ? (
                      <Image
                        src={it.image}
                        alt={it.alt}
                        fill
                        priority={i === 0}
                        sizes="(min-width:768px) 58vw, 100vw"
                        className="object-cover transition-transform duration-[1400ms] group-hover:scale-[1.04]"
                      />
                    ) : null}
                  </Link>
                </Reveal>
                <Reveal mode="rise" delay={120} className="md:col-span-5">
                  <p className="u-cap text-bronze">{it.kicker}</p>
                  <h2 className="u-serif mt-3 text-[clamp(2.2rem,4.2vw,3.6rem)]">{it.name}</h2>
                  <p className="mt-4 max-w-[38ch] text-[1.08rem] text-ink/75">{it.about}</p>
                  <dl className="mt-7 border-t border-ink/15">
                    <div className="flex items-baseline justify-between gap-6 border-b border-ink/15 py-3.5">
                      <dt className="u-cap text-[0.7rem] text-bronze">Packs</dt>
                      <dd className="text-right">
                        {it.packs[0].label.split(" ")[0]} to {it.packs[it.packs.length - 1].label}
                      </dd>
                    </div>
                    {it.grades ? (
                      <div className="flex items-baseline justify-between gap-6 border-b border-ink/15 py-3.5">
                        <dt className="u-cap text-[0.7rem] text-bronze">Sizes</dt>
                        <dd className="text-right">{it.grades.join(", ")}</dd>
                      </div>
                    ) : null}
                    <div className="flex items-baseline justify-between gap-6 border-b border-ink/15 py-3.5">
                      <dt className="u-cap text-[0.7rem] text-bronze">Price</dt>
                      <dd className="text-right tabular-nums">{it.packs[0].price === null ? "From £xxx" : `From £${it.packs[0].price}`}</dd>
                    </div>
                  </dl>
                  <Link href={`/shop/${it.key}/`} className="u-btn mt-8 w-full bg-night !text-ivory sm:w-auto">
                    Choose size and quantity
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>

          {/* How an order works: a real sequence, so it is numbered. */}
          <ol className="mt-14 grid gap-px bg-ink/15 sm:mt-24 sm:grid-cols-3">
            {steps.map((st, i) => (
              <Reveal as="li" key={st.title} mode="rise" delay={i * 120} className="bg-ivory p-6 sm:p-9">
                <p className="u-serif text-[1.3rem] italic text-bronze">{["I", "II", "III"][i]}</p>
                <h3 className="u-serif mt-2 text-[1.8rem]">{st.title}</h3>
                <p className="mt-2 text-ink/70">{st.body}</p>
              </Reveal>
            ))}
          </ol>
          <p className="mt-6 text-[0.92rem] text-mute">{shop.note}</p>
        </div>
      </section>
  );
  const trade = (
      <section id="trade" className="scroll-mt-24 bg-night pb-14 pt-16 text-ivory sm:pb-24 sm:pt-28">
        <div className="u-wrap">
          <div className="mx-auto max-w-[46rem] text-center">
            <p className="u-cap text-sand">Wholesale</p>
            <h1 className="u-serif mt-4 text-[clamp(2.2rem,4.6vw,3.8rem)]">{wholesale.title}</h1>
            <p className="mx-auto mt-5 max-w-[46ch] text-ivory/75">{wholesale.body}</p>
          </div>
          <ul className="mx-auto mt-12 grid max-w-[62rem] gap-px bg-ivory/15 sm:grid-cols-2">
            {wholesale.points.map((pt, i) => (
              <Reveal as="li" key={pt.title} mode="rise" delay={i * 120} className="bg-night p-6 text-center sm:p-9">
                <span className="u-serif block text-[1.7rem]">{pt.title}</span>
                <span className="mt-2 block text-ivory/65">{pt.body}</span>
              </Reveal>
            ))}
          </ul>
          <div className="mt-10 text-center">
            <a href={mailto("Wholesale enquiry")} className="u-btn u-btn--sand">
              Contact us
            </a>
          </div>
        </div>
      </section>
  );
  return <ShopChooser table={table} trade={trade} />;
}
