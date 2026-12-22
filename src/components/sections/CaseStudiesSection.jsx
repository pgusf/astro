import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { ASSOCIATION_LOGOS, CASE_STUDIES } from '../../data/astroData';
import { useSite } from '../../context/SiteContext';

const FILTERS = ['All', 'Spans & Crossings', 'Retaining Walls', 'Pipe & Drainage', 'Treatment Systems'];

const ROW_1 = ASSOCIATION_LOGOS.slice(0, 10);
const ROW_2 = ASSOCIATION_LOGOS.slice(9, 19);
const ROW_3 = ASSOCIATION_LOGOS.slice(18, 28);

function ConcretePlaqueRow({ items, direction = 'left' }) {
  return (
    <div className="overflow-hidden py-1.5">
      <div
        className={`flex w-max gap-5 ${
          direction === 'right' ? 'animate-marquee-right' : 'animate-marquee-left'
        }`}
      >
        {[...items, ...items].map((logo, idx) => (
          <div
            key={`${logo.id}-${idx}`}
            className="precast-concrete-slab relative flex w-60 shrink-0 flex-col justify-between border border-[#9aa4b2] p-4 sm:w-72"
          >
            {/* Precast Slab Recessed Anchor Pin Holes */}
            <span className="pointer-events-none absolute left-2.5 top-2.5 h-1.5 w-1.5 rounded-full bg-[#7f8a98] shadow-[inset_0_1px_1px_rgba(0,0,0,0.45)]" />
            <span className="pointer-events-none absolute right-2.5 top-2.5 h-1.5 w-1.5 rounded-full bg-[#7f8a98] shadow-[inset_0_1px_1px_rgba(0,0,0,0.45)]" />
            <span className="pointer-events-none absolute bottom-2.5 left-2.5 h-1.5 w-1.5 rounded-full bg-[#7f8a98] shadow-[inset_0_1px_1px_rgba(0,0,0,0.45)]" />
            <span className="pointer-events-none absolute bottom-2.5 right-2.5 h-1.5 w-1.5 rounded-full bg-[#7f8a98] shadow-[inset_0_1px_1px_rgba(0,0,0,0.45)]" />

            <div className="flex h-24 w-full items-center justify-center px-3 py-1 sm:h-28">
              <img
                src={logo.src}
                alt={logo.alt}
                loading="lazy"
                draggable={false}
                className="h-full w-full object-contain mix-blend-multiply contrast-110"
              />
            </div>

            <div className="mt-3 border-t border-navy/20 pt-2">
              <span className="block truncate font-mono text-[10px] font-bold uppercase tracking-widest text-navy/75">
                {logo.title}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function CaseStudiesSection() {
  const [filter, setFilter] = useState('All');
  const { openQuoteModal } = useSite();

  const items =
    filter === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((cs) => cs.category === filter);

  return (
    <section className="w-full bg-canvas">
      {/* Part 1: Featured Precast Project Case Studies */}
      <div className="w-full px-4 py-16 sm:px-6 lg:px-10 xl:px-14">
        <div className="flex flex-col justify-between gap-5 border-b border-navy/15 pb-6 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-0.5 w-6 bg-astro" />
              <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-astro">
                Proven Infrastructure Delivery
              </span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-navy sm:text-4xl">
              Featured Precast Project Case Studies
            </h2>
          </div>

          <Link
            to="/projects"
            className="inline-flex shrink-0 items-center gap-2 border-2 border-navy bg-surface px-5 py-3 font-display text-xs font-extrabold uppercase tracking-wider text-navy transition hover:bg-navy hover:text-white"
          >
            <span>All Projects</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Square Filter Tabs */}
        <div className="mt-6 inline-flex flex-wrap gap-1 border border-navy/15 bg-surface p-1">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`px-4 py-2.5 font-display text-xs font-extrabold uppercase tracking-wider transition ${
                filter === f
                  ? 'bg-navy text-white'
                  : 'text-navy/75 hover:bg-canvas hover:text-astro'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Case Study Cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((cs, idx) => {
            const isOutdoorPhoto = cs.image.includes('yard-hero');
            const isTransparentPng = cs.image.endsWith('.png');
            return (
              <article
                key={cs.id}
                className="group flex flex-col justify-between border border-navy/15 bg-surface transition hover:-translate-y-0.5 hover:border-astro hover:shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-navy/15 bg-navy px-4 py-2.5 text-white">
                    <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-sky-300">
                      {cs.category}
                    </span>
                    <span className="font-mono text-[10.5px] font-semibold text-white/75">
                      0{idx + 1} · {cs.badge}
                    </span>
                  </div>

                  <div
                    className={`flex h-52 w-full items-center justify-center overflow-hidden border-b border-navy/10 ${
                      isOutdoorPhoto
                        ? 'bg-navy-deep'
                        : isTransparentPng
                          ? 'bg-navy-deep p-4'
                          : 'bg-white p-4'
                    }`}
                  >
                    <img
                      src={cs.image}
                      alt={cs.title}
                      className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
                        isOutdoorPhoto ? 'object-cover' : 'object-contain'
                      }`}
                    />
                  </div>

                  <div className="p-5">
                    <div className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-astro">
                      {cs.region}
                    </div>
                    <h3 className="mt-1.5 font-display text-lg font-extrabold uppercase tracking-tight text-navy group-hover:text-astro">
                      {cs.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-navy/75">{cs.summary}</p>

                    <ul className="mt-4 space-y-1.5 border-l-2 border-astro bg-canvas p-3">
                      {cs.specs.map((spec) => (
                        <li
                          key={spec}
                          className="flex items-center gap-2 font-mono text-[11px] font-semibold text-navy/85"
                        >
                          <Check className="h-3.5 w-3.5 shrink-0 text-astro" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="border-t border-navy/15">
                  <button
                    type="button"
                    onClick={() => openQuoteModal(`Similar to: ${cs.title}`)}
                    className="flex w-full items-center justify-between bg-surface px-5 py-3.5 font-display text-xs font-extrabold uppercase tracking-wider text-navy transition hover:bg-navy hover:text-white"
                  >
                    <span>Quote Similar Project</span>
                    <ArrowRight className="h-4 w-4 text-astro group-hover:translate-x-0.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Part 2: Trusted By Industry Leaders — 3-Row Opposing Precast Plaque Wall */}
      <div className="precast-concrete-wall overflow-hidden border-t-2 border-navy/15 pt-14 pb-10">
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="flex items-center justify-between border-b border-navy/15 pb-3 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-navy/60">
            <span>
              <span className="text-astro">[06]</span> &#9656; Industry Standards &amp; Associations
            </span>
            <span className="hidden sm:inline">NY · Florida · Canada Dispatch</span>
          </div>

          <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left 6 Cols: Bold Stacked Foundry Headline */}
            <div className="lg:col-span-6">
              <h3 className="font-display text-4xl font-black uppercase leading-[0.94] tracking-tight text-navy sm:text-5xl xl:text-[4.125rem]">
                <span className="block">Trusted</span>
                <span className="block">By</span>
                <span className="block text-astro">Industry</span>
                <span className="block">Leaders</span>
              </h3>
            </div>

            {/* Right 6 Cols: 28+ Stat & Compliance Summary */}
            <div className="border-t-2 border-astro pt-5 lg:col-span-6">
              <div className="font-display text-6xl font-black tracking-tighter text-astro sm:text-7xl">
                28+
              </div>
              <div className="mt-1 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-navy">
                Precast Associations &amp; DOT Agencies
              </div>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-navy/75">
                ASTRO Precast structures are engineered, batch-cast, and certified to meet rigorous ASTM, AASHTO HS20-44, ACI, PCI, and county drainage specifications—delivering structural reliability for municipalities, contractors, and heavy civil agencies.
              </p>
              <Link
                to="/resources"
                className="mt-6 inline-flex items-center gap-3 border-2 border-navy bg-surface px-5 py-3 font-display text-xs font-extrabold uppercase tracking-wider text-navy transition hover:bg-navy hover:text-white"
              >
                <span>View All Certifications</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Full-Bleed Tilted 3-Row Opposite-Scrolling Precast Concrete Plaques */}
        <div className="mt-12 -rotate-2 scale-[1.03] select-none space-y-3 py-4">
          <ConcretePlaqueRow items={ROW_1} direction="left" />
          <ConcretePlaqueRow items={ROW_2} direction="right" />
          <ConcretePlaqueRow items={ROW_3} direction="left" />
        </div>
      </div>
    </section>
  );
}
