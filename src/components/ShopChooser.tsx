"use client";

import { useEffect, useState, type ReactNode } from "react";

type Way = "table" | "trade";

const ways: { key: Way; cap: string; title: string; body: string; go: string }[] = [
  { key: "table", cap: "For your table", title: "Retail customer", body: "Oysters for home, by click and collect from Portland Harbour.", go: "Shop Oysters" },
  { key: "trade", cap: "For your business", title: "Wholesale buyer", body: "Regular supply for restaurants, fishmongers and shops.", go: "Wholesale" },
];

/**
 * The way in to the shop: two panels, one for people buying for the
 * table and one for trade buyers. Choosing one shows that part of the
 * shop only, with small links to change. A link to /shop/#trade or
 * /shop/#table goes straight to that part; a plain link to /shop/
 * always shows the choice.
 */
export default function ShopChooser({ table, trade }: { table: ReactNode; trade: ReactNode }) {
  const [way, setWay] = useState<Way | null>(null);

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash === "trade" || hash === "table") setWay(hash);
    // A plain link to the shop (the header button, the menu) always comes back to the choice.
    const back = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.("a");
      const href = a?.getAttribute("href");
      if (href === "/shop" || href === "/shop/") setWay(null);
    };
    document.addEventListener("click", back);
    return () => document.removeEventListener("click", back);
  }, []);

  const choose = (w: Way | null) => {
    setWay(w);
    window.history.replaceState(null, "", w ? `#${w}` : window.location.pathname);
    window.scrollTo(0, 0);
  };

  if (way === null) {
    return (
      <section aria-labelledby="shop-way-title" className="bg-ivory pb-14 pt-32 sm:pb-28 sm:pt-40">
        <div className="u-wrap">
          {/* The small label is the page's heading; there is no large title above the two panels. */}
          <h1 id="shop-way-title" className="u-cap text-bronze">
            The shop
          </h1>
          <div className="mt-6 grid gap-5 sm:mt-8 md:grid-cols-2">
            {ways.map((w) => (
              <button
                key={w.key}
                type="button"
                onClick={() => choose(w.key)}
                className={`group flex min-h-[18rem] flex-col items-start justify-between p-8 text-left transition-colors sm:min-h-[24rem] sm:p-12 ${
                  w.key === "table" ? "bg-shell hover:bg-sand/40" : "bg-night text-ivory hover:bg-navy"
                }`}
              >
                <span>
                  <span className={`u-cap block ${w.key === "table" ? "text-bronze" : "text-sand"}`}>{w.cap}</span>
                  <span className="u-serif mt-4 block text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.08]">{w.title}</span>
                  <span className={`mt-4 block max-w-[32ch] text-[1.05rem] ${w.key === "table" ? "text-ink/70" : "text-ivory/75"}`}>{w.body}</span>
                </span>
                <span className="u-cap mt-10 inline-flex items-center gap-3 border-b border-current pb-1">
                  {w.go}
                  <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1.5">
                    &rarr;
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const other = ways.find((w) => w.key !== way)!;
  return (
    <>
      {/* The header is dark on cream, so the navy wholesale part starts below a cream band the height of the header. */}
      {way === "trade" ? <div aria-hidden="true" className="h-[4.5rem] bg-ivory sm:h-20" /> : null}
      {way === "table" ? table : trade}
      <div className={way === "table" ? "bg-ivory pb-14 text-ink" : "bg-night pb-14 text-ivory"}>
        <div className="u-wrap flex flex-wrap items-center justify-between gap-4 border-t border-current/15 pt-6">
          <button type="button" onClick={() => choose(null)} className="u-cap text-[0.72rem] underline-offset-4 hover:underline">
            &larr; Back to the shop
          </button>
          <button type="button" onClick={() => choose(other.key)} className="u-cap text-[0.72rem] underline-offset-4 hover:underline">
            {other.title} &rarr;
          </button>
        </div>
      </div>
    </>
  );
}
