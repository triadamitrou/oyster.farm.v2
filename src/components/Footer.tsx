import Link from "next/link";
import { mailto, nav, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-night pb-8 pt-12 text-ivory sm:pb-10 sm:pt-24">
      <div className="u-wrap grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[1.3fr_1fr_1fr_1fr] lg:gap-16">
        <div className="col-span-2 lg:col-span-1">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/img/logo-stacked-dark.png"
            alt="Jurassic Seafarms, finest quality Oysters, Jurassic Coast, Dorset"
            width={624}
            height={700}
            className="h-auto w-[7rem] sm:w-[12rem]"
          />
        </div>
        <div>
          <p className="u-cap text-sand">The farm</p>
          <ul className="mt-4 space-y-2 text-ivory/80 sm:mt-6 sm:space-y-3">
            <li>
              <Link href="/oysters/" className="hover:text-ivory">
                Pacific Oysters
              </Link>
            </li>
            <li>
              <Link href="/shop/" className="hover:text-ivory">
                Shop
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="u-cap text-sand">Discover</p>
          <ul className="mt-4 space-y-2 text-ivory/80 sm:mt-6 sm:space-y-3">
            {nav.slice(1).map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-ivory">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="col-span-2 lg:col-span-1">
          <p className="u-cap text-sand">Write to us</p>
          <a href={mailto()} className="u-link mt-6 inline-block">
            {site.email}
          </a>
          <p className="mt-6 text-ivory/70">{site.farm}</p>
        </div>
      </div>
      <div className="u-wrap mt-10 flex flex-col sm:mt-24 justify-between gap-3 border-t border-ivory/10 pt-8 text-[0.78rem] text-ivory/45 sm:flex-row">
        <span>
          &copy; {site.company.name}. Registered in {site.company.registeredIn}, company number {site.company.number}. Registered
          office: {site.registered.join(", ")}.
        </span>
        <span className="shrink-0 sm:text-right">
          <span className="u-cap block text-[0.62rem] text-ivory/45">{site.tagline}</span>
          <a href="https://www.solase.co.uk/" target="_blank" rel="noopener noreferrer" aria-label="Website designed by Solase Studios, opens in a new tab" className="mt-2 inline-block hover:text-ivory">
            Website designed by <span className="underline underline-offset-4">Solase Studios</span>
          </a>
        </span>
      </div>
    </footer>
  );
}
