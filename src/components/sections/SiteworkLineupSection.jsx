import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, FileSpreadsheet, Plus, ShieldCheck } from 'lucide-react';
import { PRODUCT_CATEGORIES, SITEWORK_LINEUP } from '../../data/astroData';
import { useSite } from '../../context/SiteContext';

export default function SiteworkLineupSection() {
  const { addToQuote, openQuoteModal } = useSite();
  const [activeCatIdx, setActiveCatIdx] = useState(0);
  const activeCat = PRODUCT_CATEGORIES[activeCatIdx];

  return (
    <section id="sitework-lineup" className="border-b border-navy/10 bg-canvas">
      {/* Band 1: Interactive 10-Category Foundry Matrix */}
      <div className="w-full border-b border-navy/10 px-4 py-14 sm:px-6 lg:px-10 xl:px-14">
        <div className="flex flex-col justify-between gap-4 border-b border-navy/10 pb-5 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-0.5 w-6 bg-astro" />
              <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-astro">
                Ready-to-Ship Yard Inventory · Deer Park, NY
              </span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-navy sm:text-4xl">
              10 Core Precast Categories
            </h2>
          </div>

          <Link
            to="/products"
            className="inline-flex shrink-0 items-center gap-2 border-2 border-navy bg-surface px-5 py-3 font-display text-xs font-extrabold uppercase tracking-wider text-navy transition hover:bg-navy hover:text-white"
          >
            <span>View All Systems</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 4 Cols: Active Category Foundry Spotlight */}
          <div className="flex flex-col justify-between bg-navy-deep p-6 text-white lg:col-span-4">
            <div>
              <div className="flex items-center justify-between border-b border-white/15 pb-3">
                <span className="font-mono text-xs font-bold text-sky">
                  CATEGORY {String(activeCatIdx + 1).padStart(2, '0')} / 10
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[10.5px] font-semibold uppercase text-sky-200">
                  <ShieldCheck className="h-3.5 w-3.5 text-sky" />
                  HS20-44 · 4,000 PSI
                </span>
              </div>

              <div className="mt-5 flex h-56 items-center justify-center bg-white p-4 sm:h-64">
                <img
                  src={activeCat.image}
                  alt={activeCat.name}
                  className="h-full w-full object-contain transition-transform duration-300"
                />
              </div>

              <div className="mt-5">
                <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-white">
                  {activeCat.name}
                </h3>
                <p className="mt-1 font-mono text-xs font-bold text-sky-300">
                  {activeCat.spec}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-white/70">
                  Cast in precision steel formwork at ASTRO Deer Park, NY with ASTM A-615 Grade 60 reinforcing and crane-boom jobsite delivery.
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-2.5 border-t border-white/15 pt-5">
              <Link
                to={activeCat.href}
                className="inline-flex items-center justify-center gap-1.5 bg-white py-3 font-display text-xs font-extrabold uppercase tracking-wider text-navy-deep transition hover:bg-sky"
              >
                <span>Open System</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <button
                type="button"
                onClick={() =>
                  addToQuote({
                    sku: activeCat.spec,
                    name: activeCat.name,
                    category: 'Core Category',
                  })
                }
                className="inline-flex items-center justify-center gap-1.5 border border-sky/50 bg-sky/15 py-3 font-display text-xs font-extrabold uppercase tracking-wider text-sky-300 transition hover:bg-sky hover:text-navy-deep"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add To Bid</span>
              </button>
            </div>
          </div>

          {/* Right 8 Cols: Clean 5x2 Hairline Matrix */}
          <div className="grid grid-cols-2 border border-navy/15 bg-navy/15 gap-px sm:grid-cols-5 lg:col-span-8">
            {PRODUCT_CATEGORIES.map((cat, idx) => {
              const isSelected = idx === activeCatIdx;
              return (
                <Link
                  key={cat.id}
                  to={cat.href}
                  onMouseEnter={() => setActiveCatIdx(idx)}
                  onFocus={() => setActiveCatIdx(idx)}
                  className={`group relative flex flex-col justify-between bg-surface p-4 transition ${
                    isSelected ? 'bg-white ring-2 ring-inset ring-astro' : 'hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-[11px] font-bold ${
                        isSelected ? 'text-astro' : 'text-navy/45 group-hover:text-astro'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <ArrowRight
                      className={`h-3.5 w-3.5 transition ${
                        isSelected
                          ? 'translate-x-0.5 text-astro'
                          : 'text-navy/25 group-hover:translate-x-0.5 group-hover:text-astro'
                      }`}
                    />
                  </div>

                  <div className="my-3 flex h-28 w-full items-center justify-center bg-white p-1 sm:h-32">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  <div>
                    <div className="font-display text-xs font-extrabold tracking-wide text-navy group-hover:text-astro">
                      {cat.name}
                    </div>
                    <div className="mt-1 font-mono text-[10px] leading-snug text-navy/60">
                      {cat.spec}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Band 2: Complete Sitework Lineup (Catalog P3–P146) */}
      <div className="w-full bg-surface px-4 py-16 sm:px-6 lg:px-10 xl:px-14">
        <div className="flex flex-col justify-between gap-5 border-b border-navy/10 pb-6 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-0.5 w-6 bg-astro" />
              <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-astro">
                Single-Source Civil &amp; Commercial Package · P3–P146
              </span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-navy sm:text-4xl">
              A Complete Lineup for Sitework
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-navy/70">
              Engineered drainage, wastewater, leaching, dome, ring, and slab systems ready for unified civil site plan pricing.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/sitework"
              className="border-2 border-navy bg-surface px-5 py-3 font-display text-xs font-extrabold uppercase tracking-wider text-navy transition hover:bg-navy hover:text-white"
            >
              Open Full Sitework Page
            </Link>
            <button
              type="button"
              onClick={() => openQuoteModal('Full Project Sitework Coordination')}
              className="inline-flex items-center gap-2 bg-astro px-6 py-3.5 font-display text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-navy"
            >
              <FileSpreadsheet className="h-4 w-4" />
              <span>Request Sitework Bid</span>
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SITEWORK_LINEUP.map((pkg, idx) => (
            <div
              key={pkg.title}
              className="group flex flex-col justify-between border border-navy/15 bg-surface transition hover:-translate-y-0.5 hover:border-astro hover:shadow-xl"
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

                <div className="flex h-52 w-full items-center justify-center border-b border-navy/10 bg-white p-4">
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
      </div>
    </section>
  );
}
