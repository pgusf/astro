import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CATALOG_CHAPTERS, ENGINEERING_DESK_PILLARS, LIVE_BAYS } from '../../../data/astroData';

export default function EngineeringMenu({ onClose }) {
  const [hoveredPreview, setHoveredPreview] = useState({
    label: '2026 Product Catalog',
    sub: '148 Pages · 16 Chapters',
    image: '/images/flipbook/page-001.webp',
    href: '/catalogs',
  });

  return (
    <div className="w-full px-4 py-6 sm:px-6 lg:px-10 xl:px-14">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Column 1: Live Production Bays with Thumbnails */}
        <div className="lg:col-span-5">
          <div className="mb-3 flex items-center justify-between border-b border-navy/10 pb-2">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-widest text-astro">
              <span className="h-1.5 w-1.5 animate-pulse bg-astro" />
              Live Production Floor (5 Bays)
            </span>
            <Link
              to="/engineering#live-floor"
              onClick={onClose}
              className="font-mono text-[11px] font-bold uppercase text-navy hover:text-astro"
            >
              Open Live Floor &rarr;
            </Link>
          </div>

          <div className="divide-y divide-navy/10">
            {LIVE_BAYS.map((bay) => (
              <Link
                key={bay.id}
                to="/engineering#live-floor"
                onClick={onClose}
                onMouseEnter={() =>
                  setHoveredPreview({
                    label: bay.title,
                    sub: `${bay.id} · ${bay.progress}% Cured · ${bay.code}`,
                    image: bay.image,
                    href: '/engineering#live-floor',
                  })
                }
                className="group flex items-center justify-between py-2 transition hover:bg-canvas/50 hover:text-astro"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-13 shrink-0 items-center justify-center border border-navy/10 bg-white p-0.5">
                    <img
                      src={bay.image}
                      alt={bay.title}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="truncate font-display text-xs font-extrabold uppercase tracking-wide text-navy group-hover:text-astro">
                      {bay.title}
                    </div>
                    <div className="font-mono text-[10px] text-navy/60">
                      {bay.id} · {bay.mix} · {bay.progress}%
                    </div>
                  </div>
                </div>
                <ArrowRight className="ml-2 h-3.5 w-3.5 shrink-0 text-navy/30 group-hover:text-astro" />
              </Link>
            ))}
          </div>
        </div>

        {/* Column 2: Engineering Desk & Catalog Chapters */}
        <div className="lg:col-span-4 lg:border-l lg:border-navy/10 lg:pl-7">
          <div className="mb-3 flex items-center justify-between border-b border-navy/10 pb-2">
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-astro">
              Standards &amp; 148-Page Catalog
            </span>
            <Link
              to="/catalogs"
              onClick={onClose}
              className="font-mono text-[11px] font-bold uppercase text-navy hover:text-astro"
            >
              Catalog &rarr;
            </Link>
          </div>

          <div className="divide-y divide-navy/10">
            {ENGINEERING_DESK_PILLARS.map((pillar) => (
              <Link
                key={pillar.badge}
                to={pillar.href}
                onClick={onClose}
                onMouseEnter={() =>
                  setHoveredPreview({
                    label: pillar.title,
                    sub: pillar.badge,
                    image: '/images/flipbook/page-001.webp',
                    href: pillar.href,
                  })
                }
                className="group flex items-center justify-between py-2.5 transition hover:text-astro"
              >
                <div className="min-w-0 pr-2">
                  <div className="font-mono text-[10px] font-bold uppercase text-astro">
                    {pillar.badge}
                  </div>
                  <div className="truncate font-display text-xs font-extrabold uppercase text-navy group-hover:text-astro">
                    {pillar.title}
                  </div>
                </div>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-navy/30 group-hover:text-astro" />
              </Link>
            ))}
          </div>

          <div className="mt-3 grid grid-cols-2 gap-x-4 border-t border-navy/10 pt-3">
            {CATALOG_CHAPTERS.slice(0, 6).map((ch) => (
              <Link
                key={ch.num}
                to="/catalogs"
                onClick={onClose}
                className="flex items-center justify-between py-1 text-[11px] font-semibold text-navy hover:text-astro"
              >
                <span className="truncate">
                  <span className="mr-1 font-mono text-[10px] font-bold text-astro">{ch.num}</span>
                  {ch.name}
                </span>
                <span className="font-mono text-[10px] text-navy/50">{ch.page}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Column 3: Visual Engineering & Catalog Spotlight */}
        <div className="flex flex-col justify-between bg-navy-deep p-5 text-white lg:col-span-3">
          <div>
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-sky-300">
              Engineering Preview
            </span>
            <div className="mt-3 flex h-32 w-full items-center justify-center bg-white p-2">
              <img
                src={hoveredPreview.image}
                alt={hoveredPreview.label}
                className="h-full w-full object-contain"
              />
            </div>
            <h3 className="mt-3 font-display text-base font-extrabold uppercase tracking-wide text-white">
              {hoveredPreview.label}
            </h3>
            <p className="mt-0.5 font-mono text-[11px] text-sky-300">{hoveredPreview.sub}</p>
          </div>

          <div className="mt-4 space-y-2">
            <Link
              to="/engineering"
              onClick={onClose}
              className="flex items-center justify-between bg-sky px-4 py-2.5 font-display text-[11px] font-extrabold uppercase tracking-wider text-navy-deep transition hover:bg-white"
            >
              <span>Open Engineering Page</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              to="/catalogs"
              onClick={onClose}
              className="flex items-center justify-between border border-white/25 bg-white/10 px-4 py-2.5 font-display text-[11px] font-extrabold uppercase tracking-wider text-white transition hover:bg-white hover:text-navy-deep"
            >
              <span>Open 148-Page Catalog</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
