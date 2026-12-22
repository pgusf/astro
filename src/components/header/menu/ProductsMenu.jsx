import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { AZ_QUICK_LINKS, PRODUCT_CATEGORIES } from '../../../data/astroData';

export default function ProductsMenu({ onClose }) {
  const [hoveredCat, setHoveredCat] = useState(PRODUCT_CATEGORIES[0]);

  return (
    <div className="w-full px-4 py-6 sm:px-6 lg:px-10 xl:px-14">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Column 1: 10 Core Categories with Product Thumbnails */}
        <div className="lg:col-span-6">
          <div className="mb-3 flex items-center justify-between border-b border-navy/10 pb-2">
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-astro">
              10 Core Categories
            </span>
            <Link
              to="/products"
              onClick={onClose}
              className="font-mono text-[11px] font-bold uppercase text-navy hover:text-astro"
            >
              All SKUs &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-x-5 gap-y-1">
            {PRODUCT_CATEGORIES.map((cat) => {
              const active = hoveredCat.id === cat.id;
              return (
                <Link
                  key={cat.id}
                  to={cat.href}
                  onClick={onClose}
                  onMouseEnter={() => setHoveredCat(cat)}
                  className={`group flex items-center justify-between border-b border-navy/10 py-2 pr-1 transition ${
                    active ? 'bg-canvas/70' : 'hover:bg-canvas/50'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-11 w-14 shrink-0 items-center justify-center border border-navy/10 bg-white p-0.5">
                      <img
                        src={cat.image}
                        alt={cat.name}
                        className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-105"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="truncate font-display text-xs font-extrabold uppercase tracking-wide text-navy group-hover:text-astro">
                        {cat.name}
                      </div>
                      <div className="truncate font-mono text-[10px] text-navy/60">
                        {cat.spec}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="ml-2 h-3.5 w-3.5 shrink-0 text-navy/30 transition group-hover:translate-x-0.5 group-hover:text-astro" />
                </Link>
              );
            })}
          </div>
        </div>

        {/* Column 2: High-Demand A–Z Shortcuts */}
        <div className="lg:col-span-3 lg:border-l lg:border-navy/10 lg:pl-7">
          <div className="mb-3 flex items-center justify-between border-b border-navy/10 pb-2">
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-astro">
              Popular A–Z Systems
            </span>
            <span className="font-mono text-[10.5px] text-navy/55">33 Total</span>
          </div>

          <div className="divide-y divide-navy/10">
            {AZ_QUICK_LINKS.slice(0, 7).map((item) => (
              <Link
                key={item.label}
                to={item.href}
                onClick={onClose}
                className="flex items-center justify-between py-2.5 text-xs font-semibold text-navy transition hover:text-astro"
              >
                <span className="truncate">
                  <span className="mr-2 font-mono text-[10.5px] font-bold text-astro">
                    {item.letter}
                  </span>
                  {item.label}
                </span>
                <ArrowRight className="h-3 w-3 shrink-0 opacity-40" />
              </Link>
            ))}
          </div>
        </div>

        {/* Column 3: Live Visual Product Spotlight + Directory CTA */}
        <div className="flex flex-col justify-between bg-navy-deep p-5 text-white lg:col-span-3">
          <div>
            <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-widest text-sky-300">
              <span>Selected System</span>
              <span>HS20-44</span>
            </div>

            <div className="mt-3 flex h-32 w-full items-center justify-center bg-white p-2">
              <img
                src={hoveredCat.image}
                alt={hoveredCat.name}
                className="h-full w-full object-contain"
              />
            </div>

            <h3 className="mt-3 font-display text-base font-extrabold uppercase tracking-wide text-white">
              {hoveredCat.name}
            </h3>
            <p className="mt-0.5 font-mono text-[11px] text-sky-300">
              {hoveredCat.spec}
            </p>
          </div>

          <div className="mt-4 space-y-2">
            <Link
              to={hoveredCat.href}
              onClick={onClose}
              className="flex items-center justify-between border border-white/25 bg-white/10 px-4 py-2.5 font-display text-[11px] font-extrabold uppercase tracking-wider text-white transition hover:bg-white hover:text-navy-deep"
            >
              <span>View {hoveredCat.name}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              to="/products"
              onClick={onClose}
              className="flex items-center justify-between bg-sky px-4 py-2.5 font-display text-[11px] font-extrabold uppercase tracking-wider text-navy-deep transition hover:bg-white"
            >
              <span>Open Full Products Page</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
