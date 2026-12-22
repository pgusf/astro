import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Check, FileSpreadsheet, Layers } from 'lucide-react';
import { ENGINEERING_DESK_PILLARS } from '../../data/astroData';
import { useSite } from '../../context/SiteContext';

export default function EngineeringDeskSection() {
  const { openQuoteModal } = useSite();

  return (
    <section className="border-t-2 border-navy/15 bg-surface py-16">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Left 7 Cols: Engineering Pillars & Sitework Bid Desk */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-0.5 w-6 bg-astro" />
                <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-astro">
                  Engineering &amp; PE Submittals
                </span>
              </div>
              <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-navy sm:text-4xl">
                Technical Library, Standards &amp; Engineering Desk
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-navy/75">
                Download standard precast submittal packets immediately with zero email gate, or let our licensed civil engineering desk draft custom shop drawings, rebar details, and PE calculations to your project dimensions.
              </p>

              {/* Hairline-Divided 3-Column Foundry Grid */}
              <div className="mt-7 grid grid-cols-1 gap-px border border-navy/15 bg-navy/15 sm:grid-cols-3">
                {ENGINEERING_DESK_PILLARS.map((pillar, idx) => (
                  <div
                    key={pillar.badge}
                    className="group flex flex-col justify-between bg-surface p-5 transition hover:bg-canvas"
                  >
                    <div>
                      <div className="flex items-center justify-between border-b border-navy/10 pb-2.5">
                        <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-astro">
                          {pillar.badge}
                        </span>
                        <span className="font-mono text-[11px] font-bold text-navy/35">
                          0{idx + 1}
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-base font-extrabold uppercase leading-snug text-navy group-hover:text-astro">
                        {pillar.title}
                      </h3>
                      <ul className="mt-4 space-y-2">
                        {pillar.bullets.map((b) => (
                          <li
                            key={b}
                            className="flex items-start gap-2 text-xs leading-snug text-navy/75"
                          >
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-astro" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      to={pillar.href}
                      className="mt-5 inline-flex items-center gap-1.5 border-t border-navy/10 pt-3 font-display text-xs font-extrabold uppercase tracking-wider text-navy transition hover:text-astro"
                    >
                      <span>Open Desk</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            {/* Unified Sitework Coordination Strip */}
            <div className="mt-6 flex flex-col justify-between gap-4 bg-navy-deep p-6 text-white sm:flex-row sm:items-center">
              <div className="border-l-2 border-sky pl-4">
                <div className="font-mono text-[10.5px] font-bold uppercase tracking-widest text-sky-300">
                  Single-Source Civil Estimating
                </div>
                <div className="mt-1 font-display text-lg font-extrabold uppercase tracking-tight">
                  Full Project Sitework Coordination
                </div>
                <p className="mt-1 text-xs text-sky-200/85">
                  Send your Civil Site Plan once — get unified pricing for catch basins, septic systems, rings, and slabs.
                </p>
              </div>
              <button
                type="button"
                onClick={() => openQuoteModal('Full Civil Site Plan Bid')}
                className="inline-flex shrink-0 items-center gap-2 bg-sky px-5 py-3.5 font-display text-xs font-extrabold uppercase tracking-wider text-navy-deep transition hover:bg-white"
              >
                <FileSpreadsheet className="h-4 w-4" />
                <span>Request Sitework Bid</span>
              </button>
            </div>
          </div>

          {/* Right 5 Cols: Dark-Navy 2026 Catalog & CAD Submittal Panel */}
          <div className="flex flex-col justify-between bg-navy p-6 text-white lg:col-span-5 lg:p-8">
            <div>
              <div className="flex items-center justify-between border-b border-white/15 pb-3.5">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-sky-300">
                  <BookOpen className="h-4 w-4 text-sky" />
                  2026 Product Catalog · 146 Pages
                </span>
                <span className="border border-sky/40 bg-sky/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-sky-300">
                  16 CHAPTERS
                </span>
              </div>

              <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-center">
                <Link
                  to="/catalogs"
                  className="group relative w-52 shrink-0 border border-white/20 bg-white p-1.5 shadow-2xl"
                >
                  <img
                    src="/images/flipbook/page-001.webp"
                    alt="ASTRO 2026 Product Catalog Front Cover"
                    className="h-auto w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </Link>

                <div className="space-y-3">
                  <span className="font-mono text-[10.5px] font-bold uppercase tracking-widest text-sky-300">
                    PE Submittal Library
                  </span>
                  <h3 className="font-display text-xl font-extrabold uppercase leading-tight text-white">
                    Interactive Catalog &amp; CAD Library
                  </h3>
                  <p className="text-xs leading-relaxed text-sky-200/85">
                    Browse all 16 precast chapters from Catch Basins (p. 3) to Gravity Blocks (p. 146) or request custom DWG / STEP / PDF submittal packs.
                  </p>
                </div>
              </div>

              {/* Technical Spec Badges */}
              <div className="mt-6 grid grid-cols-3 border border-white/15 bg-navy-deep/70 divide-x divide-white/15">
                <div className="p-3">
                  <div className="font-mono text-[10px] uppercase text-sky-200/70">Formats</div>
                  <div className="mt-0.5 font-mono text-xs font-bold text-white">DWG · STEP · PDF</div>
                </div>
                <div className="p-3">
                  <div className="font-mono text-[10px] uppercase text-sky-200/70">Turnaround</div>
                  <div className="mt-0.5 font-mono text-xs font-bold text-sky-300">24-Hr PE Desk</div>
                </div>
                <div className="p-3">
                  <div className="font-mono text-[10px] uppercase text-sky-200/70">Standards</div>
                  <div className="mt-0.5 font-mono text-xs font-bold text-white">ASTM · HS20-44</div>
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-2.5 border-t border-white/15 pt-5 sm:grid-cols-2">
              <Link
                to="/catalogs"
                className="inline-flex items-center justify-center gap-2 bg-sky px-4 py-3.5 font-display text-xs font-extrabold uppercase tracking-wider text-navy-deep transition hover:bg-white"
              >
                <Layers className="h-4 w-4" />
                <span>Open 146-Page Catalog</span>
              </Link>
              <Link
                to="/engineering"
                className="inline-flex items-center justify-center gap-2 border border-white/30 bg-white/5 px-4 py-3.5 font-display text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-white hover:text-navy-deep"
              >
                <span>Request Shop Drawing</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
