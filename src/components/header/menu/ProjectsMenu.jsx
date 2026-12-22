import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CASE_STUDIES, COMPANY_INFO, CUSTOM_CAPABILITIES } from '../../../data/astroData';

const CUSTOM_IMAGES = [
  '/images/astro/astro-yard-hero.webp',
  '/images/astro/mold-front.jpg',
  '/images/astro/precast-slab.webp',
  '/images/astro/septic-tank.webp',
  '/images/astro/stone-block.png',
  '/images/astro/distribution-box.webp',
];

export default function ProjectsMenu({ onClose }) {
  const [hovered, setHovered] = useState({
    title: CASE_STUDIES[0].title,
    sub: `${CASE_STUDIES[0].category} · ${CASE_STUDIES[0].badge}`,
    image: CASE_STUDIES[0].image,
    href: '/projects',
  });

  return (
    <div className="w-full px-4 py-6 sm:px-6 lg:px-10 xl:px-14">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Column 1: Infrastructure Case Studies with Thumbnails */}
        <div className="lg:col-span-5">
          <div className="mb-3 flex items-center justify-between border-b border-navy/10 pb-2">
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-astro">
              Infrastructure Case Studies
            </span>
            <Link
              to="/projects"
              onClick={onClose}
              className="font-mono text-[11px] font-bold uppercase text-navy hover:text-astro"
            >
              All Projects &rarr;
            </Link>
          </div>

          <div className="divide-y divide-navy/10">
            {CASE_STUDIES.map((cs) => (
              <Link
                key={cs.id}
                to="/projects"
                onClick={onClose}
                onMouseEnter={() =>
                  setHovered({
                    title: cs.title,
                    sub: `${cs.category} · ${cs.badge}`,
                    image: cs.image,
                    href: '/projects',
                  })
                }
                className="group flex items-center justify-between py-2 transition hover:bg-canvas/50 hover:text-astro"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-13 shrink-0 items-center justify-center border border-navy/10 bg-white p-0.5">
                    <img
                      src={cs.image}
                      alt={cs.title}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="min-w-0 pr-2">
                    <div className="truncate font-display text-xs font-extrabold uppercase tracking-wide text-navy group-hover:text-astro">
                      {cs.title}
                    </div>
                    <div className="truncate font-mono text-[10px] text-navy/60">
                      {cs.category} · {cs.badge}
                    </div>
                  </div>
                </div>
                <ArrowRight className="ml-2 h-3.5 w-3.5 shrink-0 text-navy/30 group-hover:text-astro" />
              </Link>
            ))}
          </div>
        </div>

        {/* Column 2: Custom & Specialty Precast with Thumbnails */}
        <div className="lg:col-span-4 lg:border-l lg:border-navy/10 lg:pl-7">
          <div className="mb-3 flex items-center justify-between border-b border-navy/10 pb-2">
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-astro">
              Custom &amp; Specialty Precast
            </span>
            <Link
              to="/projects#custom"
              onClick={onClose}
              className="font-mono text-[11px] font-bold uppercase text-navy hover:text-astro"
            >
              Capabilities &rarr;
            </Link>
          </div>

          <div className="divide-y divide-navy/10">
            {CUSTOM_CAPABILITIES.map((cap, idx) => {
              const img = CUSTOM_IMAGES[idx % CUSTOM_IMAGES.length];
              return (
                <Link
                  key={cap.title}
                  to="/projects#custom"
                  onClick={onClose}
                  onMouseEnter={() =>
                    setHovered({
                      title: cap.subtitle,
                      sub: cap.title,
                      image: img,
                      href: '/projects#custom',
                    })
                  }
                  className="group flex items-center justify-between py-2 transition hover:bg-canvas/50 hover:text-astro"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-13 shrink-0 items-center justify-center border border-navy/10 bg-white p-0.5">
                      <img src={img} alt={cap.title} className="h-full w-full object-contain" />
                    </div>
                    <div className="min-w-0 pr-2">
                      <div className="font-display text-xs font-extrabold uppercase tracking-wide text-navy group-hover:text-astro">
                        {cap.title}
                      </div>
                      <div className="truncate font-mono text-[10px] text-navy/60">
                        {cap.subtitle}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="ml-2 h-3.5 w-3.5 shrink-0 text-navy/30 group-hover:text-astro" />
                </Link>
              );
            })}
          </div>
        </div>

        {/* Column 3: Live Visual Spotlight + CTA */}
        <div className="flex flex-col justify-between bg-navy-deep p-5 text-white lg:col-span-3">
          <div>
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-sky-300">
              Project Spotlight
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
            <p className="mt-2 font-mono text-[10px] text-white/55">
              {COMPANY_INFO.regions.join(' · ')}
            </p>
          </div>

          <Link
            to="/projects"
            onClick={onClose}
            className="mt-4 inline-flex items-center justify-between bg-sky px-4 py-2.5 font-display text-[11px] font-extrabold uppercase tracking-wider text-navy-deep transition hover:bg-white"
          >
            <span>Open Projects Page</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
