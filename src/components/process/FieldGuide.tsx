"use client";

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import type { Step } from "@/lib/site";
import { ProcessHead, StepWords, useProgress } from "./shared";

/**
 * Option 5. The process as a plate from a marine field guide: fine navy
 * linework on the shell-coloured ground, held in place while the page
 * scrolls, and redrawn for each of the six steps.
 *
 *   I    Seed     a young Oyster under a magnifying glass
 *   II   Grow     the shell gaining rings, with the tide moving past
 *   III  Tend     a growing basket draws itself beside a farm photograph
 *   IV   Sort     Oysters slide apart into two sizes under measuring lines
 *   V    Harvest  the shell opens, then gives way to a photograph
 *
 * Every "xxxxx" on the plate is a measurement for the farm to supply.
 * Nothing here states a size, a duration or a count.
 */

// One Oyster shell, drawn with its hinge at the bottom (100, 250).
const SHELL =
  "M100 250C88 246 80 232 74 214C60 200 40 186 34 160C22 140 26 112 36 92C40 66 60 46 82 36C96 22 124 20 140 32C160 38 174 58 176 82C186 104 184 132 172 152C170 180 150 200 130 214C122 232 114 246 100 250Z";
const FLUTES = ["M100 238Q70 200 50 150", "M100 238Q80 160 72 84", "M100 238Q102 140 108 50", "M100 238Q126 160 146 82", "M100 238Q140 200 162 148"];
const dl = (ms: number) => ({ "--dl": `${ms}ms` }) as CSSProperties;

/** A shell placed with its hinge at (x, y) and scaled by s; rings and flutes draw in after the outline. */
function Shell({ x, y, s, rings = 0, flutes = false, at = 0, fill = true }: { x: number; y: number; s: number; rings?: number; flutes?: boolean; at?: number; fill?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) translate(-100 -250)`}>
      {fill ? <path d={SHELL} className="fill-shell" stroke="none" /> : null}
      <path d={SHELL} pathLength={1} vectorEffect="non-scaling-stroke" className="fg-draw" style={dl(at)} />
      {[0.82, 0.64, 0.46, 0.3].slice(0, rings).map((k, i) => (
        <path key={k} d={SHELL} pathLength={1} vectorEffect="non-scaling-stroke" transform={`translate(100 250) scale(${k}) translate(-100 -250)`} className="fg-draw" style={dl(at + 500 + i * 350)} />
      ))}
      {flutes
        ? FLUTES.map((f, i) => <path key={f} d={f} pathLength={1} vectorEffect="non-scaling-stroke" strokeOpacity={0.45} className="fg-draw" style={dl(at + 700 + i * 120)} />)
        : null}
    </g>
  );
}

/** A note on the plate: a thin leader line and a label at its end. */
function Note({ from, to, text, anchor = "start", at = 900 }: { from: [number, number]; to: [number, number]; text: string; anchor?: "start" | "end"; at?: number }) {
  return (
    <g className="fg-in" style={dl(at)}>
      <path d={`M${from[0]} ${from[1]}L${to[0]} ${to[1]}`} strokeWidth={0.8} />
      <circle cx={from[0]} cy={from[1]} r={2.2} className="fill-navy" stroke="none" />
      <text x={to[0] + (anchor === "start" ? 8 : -8)} y={to[1] + 4} textAnchor={anchor} className="fg-label">
        {text}
      </text>
    </g>
  );
}

/** The figure number and title in the corner of the plate. */
function Fig({ n, title }: { n: string; title: string }) {
  return (
    <g className="fg-in" style={dl(200)}>
      <text x={32} y={58} className="u-serif fg-fig">
        Fig. {n}
      </text>
      <text x={32} y={80} className="fg-label">
        {title}
      </text>
    </g>
  );
}

/** A measuring line with a tick at each end. */
function Measure({ x1, y1, x2, y2, at = 900 }: { x1: number; y1: number; x2: number; y2: number; at?: number }) {
  const v = x1 === x2;
  return (
    <g>
      <path d={`M${x1} ${y1}L${x2} ${y2}`} pathLength={1} className="fg-draw" style={dl(at)} />
      <path d={v ? `M${x1 - 6} ${y1}h12M${x2 - 6} ${y2}h12` : `M${x1} ${y1 - 6}v12M${x2} ${y2 - 6}v12`} className="fg-in" style={dl(at + 300)} />
    </g>
  );
}

const WAVE = (y: number) => `M10 ${y}q26 -13 52 0t52 0t52 0t52 0t52 0t52 0t52 0t52 0t52 0t52 0t52 0t52 0`;

export default function FieldGuide({ steps, intro }: { steps: Step[]; intro?: string }) {
  const { ref, active } = useProgress<HTMLElement>(steps.length);
  const on = (i: number) => ({ "data-on": active === i });
  const stage = (i: number, children: ReactNode) => (
    <g className="fg-stage" {...on(i)}>
      {children}
    </g>
  );

  return (
    <section ref={ref} aria-label="Oyster farming, step by step" className="relative bg-shell" style={{ height: `${steps.length * 55 + 100}vh` }}>
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <div className="u-wrap grid w-full items-center gap-5 pt-20 lg:grid-cols-[7fr_5fr] lg:gap-14">
          {/* The plate. Decorative: the words beside it carry the meaning. */}
          <div aria-hidden="true" className="relative mx-auto aspect-[640/520] w-full max-w-[44rem] border border-navy/20 max-lg:max-w-[min(100%,46vh)]">
            <svg viewBox="0 0 640 520" className="fg-plate absolute inset-0 h-full w-full">
              {/* I. Seed: a young Oyster, and the same Oyster under the glass. */}
              {stage(
                0,
                <>
                  <Fig n="I" title="Juvenile Oyster, magnified" />
                  <Shell x={150} y={392} s={0.3} at={200} />
                  <path d="M168 330L300 168M176 388L338 318" className="fg-dash fg-in" strokeWidth={0.8} style={dl(700)} />
                  <g className="fg-lens">
                    <clipPath id="fg-lens-clip">
                      <circle cx={420} cy={220} r={118} />
                    </clipPath>
                    <circle cx={420} cy={220} r={118} className="fill-shell" stroke="none" />
                    <g clipPath="url(#fg-lens-clip)">
                      <Shell x={420} y={338} s={0.92} rings={1} flutes at={900} />
                    </g>
                    <circle cx={420} cy={220} r={118} pathLength={1} strokeWidth={2.2} className="fg-draw" style={dl(500)} />
                    <circle cx={420} cy={220} r={110} strokeWidth={0.6} className="fg-in" style={dl(900)} />
                    <path d="M505 304L572 372" pathLength={1} strokeWidth={6} className="fg-draw" style={dl(1100)} />
                  </g>
                  <g className="fg-ann">
                    <Note from={[138, 398]} to={[80, 440]} text="Seed. Size: xxxxx" at={1000} />
                    <Note from={[470, 150]} to={[520, 86]} text="Shell margin" at={1500} />
                    <Note from={[420, 326]} to={[330, 442]} text="Hinge" anchor="end" at={1700} />
                  </g>
                </>,
              )}

              {/* II. Grow: rings arrive one by one while the tide runs past. */}
              {stage(
                1,
                <>
                  {[150, 262, 372].map((y) => (
                    <path key={y} d={WAVE(y)} className="fg-flow" strokeWidth={0.9} />
                  ))}
                  <Fig n="II" title="Growth, ring by ring" />
                  <Shell x={320} y={452} s={1.45} rings={4} flutes at={200} />
                  <g className="fg-ann">
                    <Note from={[388, 250]} to={[480, 196]} text="Growth rings" at={1600} />
                    <Note from={[92, 262]} to={[60, 318]} text="Tidal flow" at={1300} />
                    <Note from={[252, 424]} to={[204, 486]} text="Permanently submerged" anchor="end" at={1900} />
                    <text x={608} y={496} textAnchor="end" className="fg-label fg-in" style={dl(2100)}>
                      Time to grow: xxxxx
                    </text>
                  </g>
                </>,
              )}

              {/* III. Tend: the basket draws itself on the line; a farm photograph opens beside it. */}
              {stage(
                2,
                <>
                  <Fig n="III" title="The growing basket" />
                  <path d="M24 128q40 -10 80 0t80 0t80 0t70 0" pathLength={1} className="fg-draw" style={dl(200)} />
                  <path d="M124 128V178M236 128V178" pathLength={1} className="fg-draw" style={dl(500)} />
                  <rect x={100} y={178} width={160} height={236} rx={30} pathLength={1} className="fg-draw" style={dl(700)} />
                  {[132, 164, 196, 228].map((x, i) => (
                    <path key={x} d={`M${x} 180V412`} pathLength={1} strokeOpacity={0.5} className="fg-draw" style={dl(1100 + i * 110)} />
                  ))}
                  {[218, 258, 298, 338, 378].map((y, i) => (
                    <path key={y} d={`M100 ${y}q80 16 160 0`} pathLength={1} strokeOpacity={0.5} className="fg-draw" style={dl(1300 + i * 110)} />
                  ))}
                  <circle cx={470} cy={270} r={123} pathLength={1} className="fg-draw" style={dl(600)} />
                  <path d="M262 290L345 276" className="fg-dash fg-in" strokeWidth={0.8} style={dl(1500)} />
                  <g className="fg-ann">
                    <Note from={[180, 414]} to={[150, 452]} text="Checked and turned by hand" at={1900} />
                    <text x={470} y={424} textAnchor="middle" className="fg-label fg-in" style={dl(1700)}>
                      At the farm, Portland Harbour
                    </text>
                  </g>
                </>,
              )}

              {/* IV. Sort: four Oysters slide apart into two sizes, each under its measuring line. */}
              {stage(
                3,
                <>
                  <Fig n="IV" title="Graded by size" />
                  <path d="M40 410H600" pathLength={1} strokeOpacity={0.5} className="fg-draw" style={dl(200)} />
                  <g className="fg-slide" style={{ "--tx": "-44px" } as CSSProperties}>
                    <Shell x={200} y={408} s={0.45} rings={1} at={300} />
                    <Shell x={282} y={408} s={0.55} rings={2} at={450} />
                  </g>
                  <g className="fg-slide" style={{ "--tx": "44px" } as CSSProperties}>
                    <Shell x={372} y={408} s={0.82} rings={3} flutes at={600} />
                    <Shell x={488} y={408} s={0.98} rings={4} flutes at={750} />
                  </g>
                  <path d="M322 120V440" className="fg-dash fg-in" style={dl(1700)} />
                  <Measure x1={120} y1={246} x2={282} y2={246} at={1900} />
                  <Measure x1={356} y1={150} x2={604} y2={150} at={2100} />
                  <g className="fg-in" style={dl(2300)}>
                    <text x={201} y={232} textAnchor="middle" className="fg-label">
                      Small: xxxxx
                    </text>
                    <text x={480} y={136} textAnchor="middle" className="fg-label">
                      Large: xxxxx
                    </text>
                  </g>
                </>,
              )}

              {/* V. Harvest: the upper shell lifts from the hinge to show the Oyster inside. */}
              {stage(
                4,
                <>
                  <Fig n="V" title="The Oyster, opened" />
                  <Shell x={320} y={470} s={1.5} at={200} />
                  <ellipse cx={322} cy={292} rx={68} ry={98} pathLength={1} className="fg-draw fill-sand/45" style={dl(900)} />
                  <ellipse cx={336} cy={318} rx={20} ry={27} pathLength={1} className="fg-draw" style={dl(1200)} />
                  <g className="fg-lid" style={{ transformOrigin: "320px 470px" }}>
                    <Shell x={320} y={470} s={1.5} rings={4} flutes at={200} />
                  </g>
                  <g className="fg-ann">
                    <Note from={[214, 250]} to={[120, 190]} text="Upper shell" anchor="end" at={1800} />
                    <Note from={[420, 340]} to={[478, 400]} text="Lower shell" at={2000} />
                  </g>
                </>,
              )}

              {/* VI. Depuration: the Oysters rest on a tray in a tank while clean seawater moves past them. */}
              {stage(
                5,
                <>
                  <Fig n="VI" title="Purified in clean seawater" />
                  <path d="M110 170V430H530V170" pathLength={1} className="fg-draw" style={dl(200)} />
                  <path d="M110 214q26 -10 52 0t52 0t52 0t52 0t52 0t52 0t52 0t56 0" pathLength={1} strokeOpacity={0.6} className="fg-draw" style={dl(700)} />
                  <path d="M140 392H500" pathLength={1} className="fg-draw" style={dl(1000)} />
                  <path d="M160 392V430M480 392V430" pathLength={1} strokeOpacity={0.5} className="fg-draw" style={dl(1200)} />
                  <Shell x={196} y={390} s={0.42} rings={2} at={1300} />
                  <Shell x={282} y={390} s={0.42} rings={2} at={1450} />
                  <Shell x={368} y={390} s={0.42} rings={2} at={1600} />
                  <Shell x={454} y={390} s={0.42} rings={2} at={1750} />
                  <g className="fg-in" style={dl(2100)}>
                    <path d="M130 250H510" className="fg-flow" />
                    <path d="M130 282H510" className="fg-flow" />
                  </g>
                  <Note from={[150, 250]} to={[92, 150]} text="Clean seawater" at={2300} />
                  <Note from={[150, 392]} to={[92, 452]} text="Time: xxxxx" at={2500} />
                </>,
              )}
            </svg>

            {/* Photographs laid over the plate, each opening from a point as the step is scrolled through. */}
            <div
              className="fg-stage absolute overflow-hidden rounded-full"
              {...on(2)}
              style={{ left: "55%", top: "29.8%", width: "36.9%", aspectRatio: "1", clipPath: "circle(calc(clamp(0, var(--q, 0) * 2.4, 1) * 50%))" }}
            >
              <Image src="/img/oyster-bags.jpg" alt="" fill sizes="(min-width:1024px) 17rem, 40vw" className="object-cover" />
            </div>
            <div
              className="fg-stage absolute inset-[5%] overflow-hidden"
              {...on(4)}
              style={{ clipPath: "circle(calc(clamp(0, (var(--q, 0) - 0.45) * 2.2, 1) * 78%) at 50% 58%)" }}
            >
              <Image src="/img/stock-natural.jpg" alt="" fill sizes="(min-width:1024px) 40rem, 90vw" className="object-cover" />
            </div>
          </div>

          <div>
            <ProcessHead intro={intro} className="max-lg:[&>p:last-child]:hidden" />
            <div aria-hidden="true" className="mt-5 flex gap-2">
              {steps.map((s, i) => (
                <span key={s.n} className={`h-px w-10 transition-colors duration-500 ${i <= active ? "bg-navy" : "bg-ink/20"}`} />
              ))}
            </div>
            <ol className="relative mt-5 min-h-[15rem] lg:min-h-[19rem]">
              {steps.map((s, i) => (
                <li key={s.title} aria-hidden={i !== active} className="absolute inset-x-0 top-0 transition-[opacity,transform] duration-700" style={{ opacity: i === active ? 1 : 0, transform: i === active ? "none" : "translateY(1rem)", pointerEvents: i === active ? "auto" : "none" }}>
                  <StepWords s={s} />
                  {i === steps.length - 1 ? (
                    <Link href="/shop/" tabIndex={i === active ? 0 : -1} className="u-link u-cap mt-5 inline-block text-[0.72rem] text-ink">
                      Shop our Oysters &rarr;
                    </Link>
                  ) : null}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
