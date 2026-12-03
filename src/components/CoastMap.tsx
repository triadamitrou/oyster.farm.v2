/**
 * From coast to city: a small drawn map of the south-west, with dashed
 * routes running from Portland Harbour up to Bristol and Bath. The
 * outline is a simplified sketch plotted from real coordinates, so the
 * three places sit where they should. Decorative: the words beside it
 * carry the meaning. The routes draw themselves when the timeline entry
 * around the map is marked data-on.
 */
const SOUTH =
  "M27 580L22 554L30 520L44 494L55 490L98 460L145 451L183 443L229 447L273 468L300 494L312 509L311 531L322 516L316 498L314 490L333 481L368 485L420 503L450 498L450 473L469 443L505 447L548 443L600 425";
const CHANNEL =
  "M0 232L35 232L74 245L128 232L164 219L155 183L169 172L202 133L226 112L245 107L256 82L265 64L300 21L314 0L284 0L254 52L205 82L169 90L117 125L117 150L90 155L55 159L0 150Z";
const ROUTES = [
  { id: "cm-r1", d: "M318 503Q226 330 275 129", colour: "stroke-navy", delay: 200 },
  { id: "cm-r2", d: "M318 503Q396 340 338 159", colour: "stroke-bronze", delay: 900 },
];
const PLACES = [
  { x: 275, y: 129, name: "Bristol", lx: 259, ly: 124, anchor: "end" as const },
  { x: 338, y: 159, name: "Bath", lx: 354, ly: 165, anchor: "start" as const },
  { x: 318, y: 503, name: "Portland Harbour", lx: 336, ly: 540, anchor: "start" as const },
];

export default function CoastMap({ className = "" }: { className?: string }) {
  return (
    <figure className={className}>
      <svg viewBox="0 0 600 580" aria-hidden="true" className="cm block w-full border border-ink/15 bg-shell" fill="none">
        <defs>
          {ROUTES.map((r) => (
            <mask key={r.id} id={r.id} maskUnits="userSpaceOnUse" x="0" y="0" width="600" height="580">
              <path d={r.d} stroke="#fff" strokeWidth="12" pathLength={1} className="cm-draw" style={{ transitionDelay: `${r.delay}ms` }} />
            </mask>
          ))}
        </defs>

        {/* The sea: the Bristol Channel to the north-west, the English Channel to the south. */}
        <path d={CHANNEL} className="fill-slate/25" />
        <path d={`${SOUTH}L600 580L27 580Z`} className="fill-slate/25" />
        <path d={CHANNEL} className="stroke-ink/25" strokeWidth="1.2" strokeLinejoin="round" />
        <path d={SOUTH} className="stroke-ink/25" strokeWidth="1.2" strokeLinejoin="round" />

        <text x="18" y="200" className="u-serif cm-sea">
          Bristol Channel
        </text>
        <text x="96" y="538" className="u-serif cm-sea">
          English Channel
        </text>
        <text x="440" y="392" textAnchor="middle" className="cm-county">
          Dorset
        </text>

        {/* North. */}
        <g className="stroke-navy" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M556 82V40M548 50l8 -10l8 10" />
        </g>
        <text x="556" y="30" textAnchor="middle" className="cm-n">
          N
        </text>

        {/* The routes, dashed, shown through a mask that draws along them. */}
        {ROUTES.map((r) => (
          <path key={r.id} d={r.d} mask={`url(#${r.id})`} className={r.colour} strokeWidth="4.5" strokeDasharray="10 11" strokeLinecap="round" />
        ))}

        {PLACES.map((p, i) => (
          <g key={p.name} className="cm-place" style={{ transitionDelay: `${i === 2 ? 0 : 3200 + i * 700}ms` }}>
            <circle cx={p.x} cy={p.y} r="13" className="fill-navy/15" />
            <circle cx={p.x} cy={p.y} r="6" className="fill-navy" />
            <text x={p.lx} y={p.ly} textAnchor={p.anchor} className="cm-name">
              {p.name}
            </text>
          </g>
        ))}
      </svg>
      <figcaption className="sr-only">
        A sketch map of the south-west of England, with routes drawn from Portland Harbour in Dorset to Bristol and Bath.
      </figcaption>
    </figure>
  );
}
