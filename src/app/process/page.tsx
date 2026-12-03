import type { Metadata } from "next";
import Link from "next/link";
import { processOptions } from "@/lib/processOptions";

export const metadata: Metadata = { title: "Process animation options" };

/** A plain list of the four trial versions of the Oyster farming section. */
export default function Page() {
  return (
    <section className="bg-ivory pb-20 pt-36 sm:pb-32 sm:pt-44">
      <div className="u-wrap">
        <p className="u-cap text-bronze">For review</p>
        <h1 className="u-serif mt-5 max-w-[18ch] text-[clamp(2.6rem,6vw,5rem)]">
          Four ways to show <em className="italic text-bronze">the process</em>
        </h1>
        <p className="mt-6 max-w-[56ch] text-[1.08rem] text-ink/75">
          The same five steps of Oyster farming, each shown with a different animation. Open each one and scroll through it.
        </p>
        <ol className="mt-12 border-t border-ink/15">
          {processOptions.map((o, i) => (
            <li key={o.slug} className="border-b border-ink/15">
              <Link href={`/process/${o.slug}/`} className="group grid items-baseline gap-2 py-8 md:grid-cols-[auto_1fr_auto] md:gap-10">
                <span className="u-serif text-[1.4rem] italic text-bronze">{i + 1}</span>
                <span>
                  <span className="u-serif block text-[clamp(1.9rem,3.4vw,2.8rem)] transition-transform duration-700 group-hover:translate-x-3">{o.name}</span>
                  <span className="mt-2 block max-w-[60ch] text-ink/65">{o.line}</span>
                </span>
                <span aria-hidden="true" className="u-serif text-3xl text-bronze">
                  &rarr;
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
