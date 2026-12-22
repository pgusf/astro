import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileSpreadsheet } from 'lucide-react';
import { useSite } from '../../context/SiteContext';

const HERO_BG_VIDEOS = [
  {
    code: '01',
    src: '/Animation/anm1.mp4',
    label: 'Leaching Galley Hinged Steel Form',
    href: '/products/lg-3ft',
  },
  {
    code: '02',
    src: '/Animation/anm2.mp4',
    label: 'Gang-Cast Circular Slab & Ring Form',
    href: '/products/sl-gang',
  },
  {
    code: '03',
    src: '/Animation/anm3.mp4',
    label: '4-Way Hinged Catch Basin Mold',
    href: '/products/cb-b01d',
  },
];

export default function HeroSection() {
  const { lang, openQuoteModal } = useSite();
  const [videoIdx, setVideoIdx] = useState(0);

  const activeVid = HERO_BG_VIDEOS[videoIdx];

  return (
    <section className="relative flex min-h-[36rem] items-center overflow-hidden border-b-2 border-navy/15 bg-white lg:min-h-[40rem]">
      {/* Centered & Scaled Right-Side Background Video Layer */}
      <div className="pointer-events-none absolute inset-y-0 right-0 flex w-full items-center justify-center overflow-hidden bg-white lg:w-[64%]">
        <video
          key={activeVid.src}
          src={activeVid.src}
          autoPlay
          muted
          playsInline
          onEnded={() => setVideoIdx((prev) => (prev + 1) % HERO_BG_VIDEOS.length)}
          className="h-full w-full scale-110 object-contain object-center bg-white lg:scale-[1.18]"
        />
      </div>

      {/* Crisp Left-to-Right White Architectural Gradient for Text Readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white via-white/95 via-36% to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white/70 to-transparent"
      />

      {/* Foreground Foundry Content */}
      <div className="relative z-10 flex w-full flex-col justify-between px-4 py-12 sm:px-6 lg:px-10 lg:py-16 xl:px-14">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="h-0.5 w-8 bg-astro" />
            <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-astro">
              {lang === 'ES'
                ? 'Ingeniería en Acero y Concreto · Deer Park, NY'
                : 'Precision Steel Formwork · Deer Park, NY'}
            </span>
          </div>

          <h1 className="mt-5 font-display text-4xl font-extrabold uppercase leading-[0.98] tracking-tight text-navy sm:text-5xl xl:text-[3.875rem]">
            {lang === 'ES' ? (
              <>
                CONCRETO
                <span className="block text-astro">PREFABRICADO.</span>
              </>
            ) : (
              <>
                ENGINEERED
                <span className="block text-astro">PRECAST.</span>
              </>
            )}
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-2.5 font-display text-xl font-extrabold uppercase tracking-wide sm:text-2xl xl:text-[1.75rem]">
            <span className="bg-navy px-4 py-1.5 text-white">
              {lang === 'ES' ? 'PARA TODA' : 'BUILT FOR'}
            </span>
            <span className="border-2 border-astro bg-white px-4 py-1 text-astro">
              {lang === 'ES' ? 'OBRA CIVIL.' : 'HEAVY CIVIL.'}
            </span>
          </div>

          <p className="mt-6 max-w-xl text-sm leading-relaxed text-navy/80 sm:text-base">
            {lang === 'ES'
              ? 'Diseño, fabricación automatizada y entrega con grúa de pozos de captación, tanques sépticos, galerías de lixiviación, anillos, domos y puentes prefabricados.'
              : 'Design, batch-cast manufacturing, and direct crane-boom delivery of catch basins, septic & grease tanks, leaching galleys, domes, rings, slabs, and structural spans.'}
          </p>

          {/* Square Foundry CTAs */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              to="/products"
              className="inline-flex items-center gap-2.5 bg-navy px-6 py-3.5 font-display text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-astro"
            >
              <span>Browse All Products</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => openQuoteModal('Homepage Hero Sitework Bid')}
              className="inline-flex items-center gap-2 border-2 border-astro bg-white px-6 py-3 font-display text-xs font-extrabold uppercase tracking-wider text-astro transition hover:bg-astro hover:text-white"
            >
              <FileSpreadsheet className="h-4 w-4" />
              <span>Request Sitework Bid</span>
            </button>
          </div>
        </div>

        {/* Bottom Bar: 01-04 Spec Metrics + Background Video Switcher */}
        <div className="mt-12 flex flex-col justify-between gap-6 pt-6 lg:flex-row lg:items-end">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:gap-10">
            {[
              { num: '01', title: 'HERITAGE', sub: '1999–2026 NY FOUNDRY' },
              { num: '02', title: 'STRENGTH', sub: '4,000+ PSI HS20-44' },
              { num: '03', title: 'CATALOG', sub: '146-PAGE SPEC BOOK' },
              { num: '04', title: 'DISPATCH', sub: 'NY · FL · CANADA' },
            ].map((item) => (
              <div key={item.num}>
                <div className="font-mono text-xs font-extrabold text-astro">{item.num}</div>
                <div className="mt-1 font-display text-xs font-extrabold uppercase tracking-wider text-navy">
                  {item.title}
                </div>
                <div className="mt-0.5 font-mono text-[10px] font-medium text-navy/65">
                  {item.sub}
                </div>
              </div>
            ))}
          </div>

          {/* Background Video Reel Controls */}
          <div className="flex flex-wrap items-center gap-2 border border-navy/15 bg-white/90 p-2 backdrop-blur-xs">
            <Link
              to={activeVid.href}
              className="px-2 font-mono text-[11px] font-bold uppercase tracking-wider text-navy hover:text-astro"
            >
              {activeVid.code} · {activeVid.label}
            </Link>
            <div className="flex items-center gap-1">
              {HERO_BG_VIDEOS.map((vid, idx) => (
                <button
                  key={vid.code}
                  type="button"
                  onClick={() => setVideoIdx(idx)}
                  className={`px-2.5 py-1 font-mono text-[11px] font-bold transition ${
                    idx === videoIdx
                      ? 'bg-navy text-white'
                      : 'border border-navy/15 bg-canvas text-navy hover:border-astro hover:text-astro'
                  }`}
                >
                  {vid.code}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
