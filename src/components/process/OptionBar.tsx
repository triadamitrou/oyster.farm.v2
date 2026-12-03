import Link from "next/link";
import { processOptions } from "@/lib/processOptions";

/** A strip above and below each trial version: which option this is, and the way to the others. */
export default function OptionBar({ index, foot = false }: { index: number; foot?: boolean }) {
  const o = processOptions[index];
  const prev = processOptions[(index + processOptions.length - 1) % processOptions.length];
  const next = processOptions[(index + 1) % processOptions.length];
  return (
    <div className={`bg-night text-ivory ${foot ? "py-10" : "pb-8 pt-28 sm:pt-32"}`}>
      <div className="u-wrap flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="u-cap text-sand">
            Process animation, option {index + 1} of {processOptions.length}
          </p>
          <p className="u-serif mt-2 text-[clamp(1.8rem,3.4vw,2.8rem)]">{o.name}</p>
          {foot ? null : <p className="mt-2 max-w-[56ch] text-ivory/70">{o.line} Scroll down to try it.</p>}
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href={`/process/${prev.slug}/`} className="u-btn u-btn--light">
            &larr; {prev.name}
          </Link>
          <Link href="/process/" className="u-btn u-btn--light">
            All options
          </Link>
          <Link href={`/process/${next.slug}/`} className="u-btn u-btn--light">
            {next.name} &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
