import { Link } from 'react-router-dom';
import { ArrowRight, Check, FileSpreadsheet, Plus } from 'lucide-react';
import { MARKET_SECTORS, PRODUCT_CATEGORIES, SITEWORK_LINEUP } from '../data/astroData';
import { useSite } from '../context/SiteContext';

export default function SiteworkPage() {
  const { addToQuote, openQuoteModal } = useSite();

  return (
    <main className="bg-canvas">
      {/* Foundry Hero Header */}
      <section className="border-b border-navy/15 bg-navy-deep py-14 text-white">
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-0.5 w-6 bg-sky" />
                <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-sky-300">
                  Residential · Commercial · Municipal · Sitework
                </span>
              </div>
              <h1 className="mt-3 font-display text-3xl font-extrabold uppercase tracking-tight sm:text-5xl">
                Sitework Divisions &amp; Catalog Lineup
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-sky-200/80 sm:text-base">
                Complete single-source precast civil packages engineered to Suffolk &amp; Nassau County, ASTM, and AASHTO HS20-44 standards—from catch basins and leaching galleys to septic tanks, domes, and rings.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="#sectors"
                className="border border-white/25 px-5 py-3 font-display text-xs font-extrabold uppercase tracking-wider text-white transition hover:border-sky hover:text-sky"
              >
                6 Market Sectors
              </a>
              <a
                href="#lineup"
                className="border border-white/25 px-5 py-3 font-display text-xs font-extrabold uppercase tracking-wider text-white transition hover:border-sky hover:text-sky"
              >
                P3–P146 Lineup
              </a>
              <button
                type="button"
                onClick={() => openQuoteModal('Full Sitework Package Bid')}
                className="inline-flex items-center gap-2 bg-sky px-6 py-3 font-display text-xs font-extrabold uppercase tracking-wider text-navy-deep transition hover:bg-white"
              >
                <FileSpreadsheet className="h-4 w-4" />
                <span>Request Sitework Bid</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Market Sectors & Divisions */}
      <section id="sectors" className="w-full px-4 py-14 sm:px-6 lg:px-10 xl:px-14">
        <div className="border-b border-navy/15 pb-5">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-astro">
            01–06 Core Divisions
          </span>
          <h2 className="mt-1.5 font-display text-2xl font-extrabold uppercase tracking-tight text-navy sm:text-3xl">
            Market Sectors &amp; Structural Systems
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {MARKET_SECTORS.map((sector) => (
            <div
              key={sector.code}
              className="group flex flex-col justify-between border border-navy/15 bg-surface transition hover:border-astro hover:shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between border-b border-navy/10 bg-navy px-4 py-2.5 text-white">
                  <span className="font-mono text-xs font-bold text-sky-300">
                    SECTOR {sector.code}
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-white/75">
                    {sector.catalogRef}
                  </span>
                </div>

                <div className="flex h-52 w-full items-center justify-center border-b border-navy/10 bg-white p-4">
                  <img
                    src={sector.image}
                    alt={sector.title}
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="p-5">
                  <h3 className="font-display text-xl font-extrabold uppercase tracking-tight text-navy group-hover:text-astro">
                    {sector.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-navy/75">{sector.description}</p>

                  <div className="mt-4 grid grid-cols-2 border border-navy/10 bg-canvas divide-x divide-navy/10">
                    <div className="p-2.5">
                      <div className="font-mono text-[9.5px] uppercase text-navy/55">Size Range</div>
                      <div className="mt-0.5 font-mono text-[11px] font-bold text-navy">
                        {sector.sizeRange}
                      </div>
                    </div>
                    <div className="p-2.5">
                      <div className="font-mono text-[9.5px] uppercase text-navy/55">Spec</div>
                      <div className="mt-0.5 font-mono text-[11px] font-bold text-astro">
                        {sector.concreteSpec}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {sector.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-navy/10 bg-canvas px-2.5 py-1 font-mono text-[10.5px] font-semibold text-navy/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 border-t border-navy/15">
                <Link
                  to={sector.href}
                  className="inline-flex items-center justify-center gap-1.5 border-r border-navy/15 bg-surface py-3 font-display text-xs font-extrabold uppercase tracking-wider text-navy transition hover:bg-canvas hover:text-astro"
                >
                  <span>Explore</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    addToQuote({
                      sku: sector.catalogRef,
                      name: sector.title,
                      category: 'Market Sector',
                    })
                  }
                  className="inline-flex items-center justify-center gap-1.5 bg-astro py-3 font-display text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-navy"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add To Quote</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Complete Sitework Catalog Lineup (P3–P146) */}
      <section id="lineup" className="border-t border-navy/15 bg-surface py-14">
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="border-b border-navy/15 pb-5">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-astro">
              Catalog P3–P146 Packages
            </span>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold uppercase tracking-tight text-navy sm:text-3xl">
              Complete Sitework Lineup
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SITEWORK_LINEUP.map((pkg, idx) => (
              <div
                key={pkg.title}
                className="group flex flex-col justify-between border border-navy/15 bg-surface transition hover:border-astro hover:shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-navy/15 bg-navy px-4 py-2.5 text-white">
                    <span className="font-mono text-[11px] font-bold tracking-wider text-sky-300">
                      {pkg.catalogRange}
                    </span>
                    <span className="font-mono text-[11px] font-extrabold text-white/60">
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="flex h-48 w-full items-center justify-center border-b border-navy/10 bg-white p-4">
                    <img
                      src={pkg.image}
                      alt={pkg.title}
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  <div className="p-5">
                    <h3 className="font-display text-xl font-extrabold uppercase tracking-tight text-navy group-hover:text-astro">
                      {pkg.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-navy/75">{pkg.summary}</p>

                    <ul className="mt-4 space-y-1.5 border-l-2 border-astro bg-canvas p-3">
                      {pkg.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-center gap-2 font-mono text-[11px] font-semibold text-navy/85"
                        >
                          <Check className="h-3.5 w-3.5 shrink-0 text-astro" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="grid grid-cols-2 border-t border-navy/15">
                  <Link
                    to={pkg.href}
                    className="border-r border-navy/15 bg-surface py-3 text-center font-display text-xs font-extrabold uppercase tracking-wider text-navy transition hover:bg-canvas hover:text-astro"
                  >
                    View Details
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      addToQuote({
                        sku: pkg.catalogRange,
                        name: pkg.title,
                        category: 'Sitework Package',
                      })
                    }
                    className="inline-flex items-center justify-center gap-1.5 bg-astro py-3 font-display text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-navy"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Quote Stage</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* 10 Ready-to-Ship Quick Links */}
          <div className="mt-12 border-t border-navy/15 pt-10">
            <h3 className="font-display text-lg font-extrabold uppercase tracking-tight text-navy">
              10 Ready-to-Ship Sitework Categories
            </h3>
            <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {PRODUCT_CATEGORIES.map((cat, idx) => (
                <Link
                  key={cat.id}
                  to={cat.href}
                  className="group border border-navy/15 bg-surface transition hover:border-astro hover:shadow-md"
                >
                  <div className="flex items-center justify-between border-b border-navy/10 bg-canvas px-3 py-2">
                    <span className="font-mono text-[10px] font-bold text-astro">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-navy/40 group-hover:text-astro" />
                  </div>
                  <div className="flex h-32 items-center justify-center bg-white p-2">
                    <img src={cat.image} alt={cat.name} className="h-full w-full object-contain" />
                  </div>
                  <div className="border-t border-navy/10 p-3 text-center">
                    <div className="font-display text-xs font-extrabold text-navy">{cat.name}</div>
                    <div className="mt-0.5 font-mono text-[10px] text-navy/65">{cat.spec}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
