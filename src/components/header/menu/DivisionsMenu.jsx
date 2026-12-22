import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileSpreadsheet } from 'lucide-react';
import { MARKET_SECTORS, SITEWORK_LINEUP } from '../../../data/astroData';
import { useSite } from '../../../context/SiteContext';

export default function DivisionsMenu({ onClose }) {
  const { openQuoteModal } = useSite();
  const [hovered, setHovered] = useState({
    title: MARKET_SECTORS[0].title,
    sub: MARKET_SECTORS[0].catalogRef,
    image: MARKET_SECTORS[0].image,
    href: '/sitework#sectors',
  });

  return (
    <div className="w-full px-4 py-6 sm:px-6 lg:px-10 xl:px-14">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Column 1: 6 Market Sectors with Thumbnails */}
        <div className="lg:col-span-4">
          <div className="mb-3 flex items-center justify-between border-b border-navy/10 pb-2">
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-astro">
              6 Market Sectors
            </span>
            <Link
              to="/sitework#sectors"
              onClick={onClose}
              className="font-mono text-[11px] font-bold uppercase text-navy hover:text-astro"
            >
              View Sectors &rarr;
            </Link>
          </div>

          <div className="divide-y divide-navy/10">
            {MARKET_SECTORS.map((sector) => (
              <Link
                key={sector.code}
                to="/sitework#sectors"
                onClick={onClose}
                onMouseEnter={() =>
                  setHovered({
                    title: sector.title,
                    sub: `${sector.code} · ${sector.catalogRef}`,
                    image: sector.image,
                    href: sector.href,
                  })
                }
                className="group flex items-center justify-between py-2 transition hover:bg-canvas/50 hover:text-astro"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-13 shrink-0 items-center justify-center border border-navy/10 bg-white p-0.5">
                    <img
                      src={sector.image}
                      alt={sector.title}
                      className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="mr-1.5 font-mono text-[10.5px] font-bold text-astro">
                      {sector.code}
                    </span>
                    <span className="truncate font-display text-xs font-extrabold uppercase tracking-wide text-navy group-hover:text-astro">
                      {sector.title}
                    </span>
                  </div>
                </div>
                <ArrowRight className="ml-2 h-3.5 w-3.5 shrink-0 text-navy/30 group-hover:text-astro" />
              </Link>
            ))}
          </div>
        </div>

        {/* Column 2: Complete Sitework Lineup P3–P146 with Thumbnails */}
        <div className="lg:col-span-5 lg:border-l lg:border-navy/10 lg:pl-7">
          <div className="mb-3 flex items-center justify-between border-b border-navy/10 pb-2">
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-astro">
              Sitework Catalog Lineup
            </span>
            <span className="font-mono text-[10.5px] text-navy/55">P3–P146</span>
          </div>

          <div className="divide-y divide-navy/10">
            {SITEWORK_LINEUP.map((pkg) => (
              <Link
                key={pkg.title}
                to="/sitework#lineup"
                onClick={onClose}
                onMouseEnter={() =>
                  setHovered({
                    title: pkg.title,
                    sub: pkg.catalogRange,
                    image: pkg.image,
                    href: pkg.href,
                  })
                }
                className="group flex items-center justify-between py-2 transition hover:bg-canvas/50 hover:text-astro"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-13 shrink-0 items-center justify-center border border-navy/10 bg-white p-0.5">
                    <img
                      src={pkg.image}
                      alt={pkg.title}
                      className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="truncate font-display text-xs font-extrabold uppercase tracking-wide text-navy group-hover:text-astro">
                      {pkg.title}
                    </div>
                    <div className="truncate font-mono text-[10px] text-navy/60">
                      {pkg.catalogRange}
                    </div>
                  </div>
                </div>
                <ArrowRight className="ml-2 h-3.5 w-3.5 shrink-0 text-navy/30 group-hover:text-astro" />
              </Link>
            ))}
          </div>
        </div>

        {/* Column 3: Live Visual Spotlight + CTA */}
        <div className="flex flex-col justify-between bg-navy-deep p-5 text-white lg:col-span-3">
          <div>
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-sky-300">
              Sitework Spotlight
            </span>
            <div className="mt-3 flex h-32 w-full items-center justify-center bg-white p-2">
              <img
                src={hovered.image}
                alt={hovered.title}
                className="h-full w-full object-contain"
              />
            </div>
            <h3 className="mt-3 font-display text-base font-extrabold uppercase tracking-wide text-white">
              {hovered.title}
            </h3>
            <p className="mt-0.5 font-mono text-[11px] text-sky-300">{hovered.sub}</p>
          </div>

          <div className="mt-4 space-y-2">
            <Link
              to="/sitework"
              onClick={onClose}
              className="flex items-center justify-between bg-white px-4 py-2.5 font-display text-[11px] font-extrabold uppercase tracking-wider text-navy-deep transition hover:bg-sky"
            >
              <span>Open Sitework Page</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => {
                onClose();
                openQuoteModal('Full Project Sitework Coordination');
              }}
              className="flex w-full items-center justify-between border border-sky/50 bg-sky/15 px-4 py-2.5 font-display text-[11px] font-extrabold uppercase tracking-wider text-sky-300 transition hover:bg-sky hover:text-navy-deep"
            >
              <span>Request Sitework Bid</span>
              <FileSpreadsheet className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
