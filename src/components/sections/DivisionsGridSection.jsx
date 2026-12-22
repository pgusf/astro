import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Plus } from 'lucide-react';
import { MARKET_SECTORS } from '../../data/astroData';
import { useSite } from '../../context/SiteContext';

export default function DivisionsGridSection() {
  const [smoothProgress, setSmoothProgress] = useState(0);
  const pinWrapperRef = useRef(null);
  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const { addToQuote, headerHidden } = useSite();

  // Scroll-driven horizontal pin progress with smooth lerp interpolation
  useEffect(() => {
    const updateTarget = () => {
      const wrapper = pinWrapperRef.current;
      if (!wrapper) return;
      const rect = wrapper.getBoundingClientRect();
      const scrollable = wrapper.offsetHeight - window.innerHeight;
      if (scrollable <= 0) {
        targetProgressRef.current = 0;
        return;
      }
      const raw = -rect.top / scrollable;
      targetProgressRef.current = Math.max(0, Math.min(1, raw));
    };

    let rafId;
    const animate = () => {
      const diff = targetProgressRef.current - currentProgressRef.current;
      if (Math.abs(diff) > 0.0004) {
        currentProgressRef.current += diff * 0.14;
        setSmoothProgress(currentProgressRef.current);
      }
      rafId = requestAnimationFrame(animate);
    };

    updateTarget();
    window.addEventListener('scroll', updateTarget, { passive: true });
    window.addEventListener('resize', updateTarget);
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('scroll', updateTarget);
      window.removeEventListener('resize', updateTarget);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const totalSectors = MARKET_SECTORS.length;
  const floatIndex = smoothProgress * (totalSectors - 1);
  const activeIdx = Math.min(totalSectors - 1, Math.max(0, Math.round(floatIndex)));
  const activeSector = MARKET_SECTORS[activeIdx];

  const scrollToSector = (idx) => {
    const wrapper = pinWrapperRef.current;
    if (!wrapper) return;
    const clamped = Math.max(0, Math.min(totalSectors - 1, idx));
    const scrollable = wrapper.offsetHeight - window.innerHeight;
    const wrapperTop = window.scrollY + wrapper.getBoundingClientRect().top;
    const targetY = wrapperTop + (clamped / (totalSectors - 1)) * scrollable;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  return (
    <section id="divisions" className="relative bg-canvas">
      <div ref={pinWrapperRef} className="relative h-[440vh]">
        <div
          className={`sticky top-0 flex h-screen flex-col justify-between overflow-hidden bg-gradient-to-br from-[#001833] via-navy-deep to-navy text-white transition-[padding] duration-300 ease-out ${
            headerHidden ? 'pt-4 sm:pt-6' : 'pt-[9.25rem] lg:pt-[9.75rem]'
          }`}
        >
          {/* Subtle Blueprint Grid Overlay */}
          <div className="pointer-events-none absolute inset-0 blueprint-grid-dark opacity-70" />

          {/* Clean Top Section Bar (No Hidden Tabs) */}
          <div className="relative z-20 flex w-full flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-6 lg:px-10 xl:px-14">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-bold text-sky">
                FIG. {activeSector.code}
              </span>
              <span className="hidden h-3.5 w-px bg-white/20 sm:inline-block" />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-200/80">
                Precast Market Sectors · Scroll to Explore
              </span>
            </div>

            <Link
              to="/sitework"
              className="inline-flex items-center gap-2 border border-sky/40 bg-white/5 px-4 py-2 font-display text-[11px] font-extrabold uppercase tracking-wider text-sky-300 transition hover:bg-sky hover:text-navy-deep"
            >
              <span>All Sitework Divisions</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Main Horizontal Animated Split Canvas */}
          <div className="relative z-10 grid flex-1 grid-cols-1 items-center gap-6 px-4 py-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-10 xl:px-14">
            {/* Left 7 Cols: Animated Horizontal Product Track + Outlined Blueprint Typography */}
            <div className="relative flex h-full min-h-[300px] flex-col justify-between lg:col-span-7">
              <div className="relative flex flex-1 items-center justify-center overflow-hidden">
                {MARKET_SECTORS.map((sector, idx) => {
                  const offset = idx - floatIndex;
                  if (Math.abs(offset) > 1.45) return null;

                  const translateX = offset * 115;
                  const rotateDeg = offset * -7;
                  const scale = Math.max(0.72, 1 - Math.abs(offset) * 0.2);
                  const opacity = Math.max(0, 1 - Math.abs(offset) * 1.1);

                  return (
                    <div
                      key={sector.code}
                      className="absolute inset-0 flex items-center justify-center will-change-transform"
                      style={{
                        transform: `translate3d(${translateX}%, 0, 0)`,
                        opacity,
                      }}
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 flex select-none items-center justify-center font-display text-[5.5rem] font-black uppercase leading-none tracking-tighter sm:text-[8.75rem] xl:text-[11.875rem]"
                        style={{
                          color: 'transparent',
                          WebkitTextStroke: '1.5px rgba(119, 212, 255, 0.24)',
                          transform: `translate3d(${offset * -24}%, 0, 0)`,
                        }}
                      >
                        {sector.bgWord}
                      </span>

                      <div
                        className="relative z-10 shrink-0 border border-sky/40 bg-white p-3 shadow-2xl sm:p-4"
                        style={{
                          transform: `rotate(${rotateDeg}deg) scale(${scale})`,
                        }}
                      >
                        <span className="pointer-events-none absolute -left-2 -top-2 h-5 w-5 border-l-2 border-t-2 border-sky" />
                        <span className="pointer-events-none absolute -bottom-2 -right-2 h-5 w-5 border-b-2 border-r-2 border-sky" />
                        <img
                          src={sector.image}
                          alt={sector.title}
                          className="h-52 w-72 object-contain sm:h-64 sm:w-[26.25rem] lg:h-72 lg:w-[30rem] xl:h-80 xl:w-[33.75rem]"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Blueprint Dimension Ruler */}
              <div className="relative mt-2 border-t border-sky/60 pt-3">
                <div className="grid grid-cols-3 gap-4">
                  <div className="relative">
                    <span className="absolute -top-[17px] left-0 h-2 w-2 rounded-full bg-sky" />
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-sky-200/70">
                      Size Range
                    </div>
                    <div className="mt-0.5 font-display text-xs font-extrabold uppercase text-white sm:text-sm">
                      {activeSector.sizeRange}
                    </div>
                  </div>
                  <div className="relative">
                    <span className="absolute -top-[17px] left-0 h-2 w-2 rounded-full bg-sky" />
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-sky-200/70">
                      Concrete Spec
                    </div>
                    <div className="mt-0.5 font-display text-xs font-extrabold uppercase text-white sm:text-sm">
                      {activeSector.concreteSpec}
                    </div>
                  </div>
                  <div className="relative">
                    <span className="absolute -top-[17px] left-0 h-2 w-2 rounded-full bg-sky" />
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-sky-200/70">
                      Catalog Ref
                    </div>
                    <div className="mt-0.5 font-display text-xs font-extrabold uppercase text-sky-300 sm:text-sm">
                      {activeSector.catalogRef}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right 5 Cols: Active Sector Specs, CTAs & Slider Controls */}
            <div className="flex flex-col justify-center lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-10">
              <div className="font-mono text-xs font-bold tracking-widest">
                <span className="text-sky">0{activeIdx + 1}</span>
                <span className="text-white/40"> / 0{totalSectors}</span>
              </div>

              <h2 className="mt-2 font-display text-3xl font-extrabold uppercase leading-[1.02] tracking-tight text-white sm:text-4xl xl:text-5xl">
                {activeSector.title}
              </h2>

              <p className="mt-4 max-w-lg text-sm leading-relaxed text-sky-200/85 sm:text-base">
                {activeSector.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {activeSector.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[11px] font-semibold text-sky-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  to={activeSector.href}
                  className="inline-flex items-center gap-2 bg-white px-5 py-3 font-display text-xs font-extrabold uppercase tracking-wider text-navy-deep transition hover:bg-sky"
                >
                  <span>View Details</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    addToQuote({
                      sku: activeSector.catalogRef,
                      name: activeSector.title,
                      category: 'Market Sector',
                    })
                  }
                  className="inline-flex items-center gap-2 border border-white/25 bg-white/5 px-5 py-3 font-display text-xs font-extrabold uppercase tracking-wider text-white transition hover:border-sky hover:text-sky"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add To Quote</span>
                </button>
              </div>

              <div className="mt-8 border-t border-white/15 pt-4">
                <div className="mb-3 h-1 w-full bg-white/10">
                  <div
                    className="h-full bg-sky transition-[width] duration-75"
                    style={{ width: `${Math.max(8, smoothProgress * 100)}%` }}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    {MARKET_SECTORS.map((sec, idx) => (
                      <button
                        key={sec.code}
                        type="button"
                        onClick={() => scrollToSector(idx)}
                        title={sec.title}
                        className={`px-2.5 py-1.5 font-mono text-xs font-bold transition ${
                          idx === activeIdx
                            ? 'bg-sky text-navy-deep'
                            : 'border border-white/15 bg-white/5 text-sky-200 hover:border-sky/50 hover:text-white'
                        }`}
                      >
                        {sec.code}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => scrollToSector(activeIdx - 1)}
                      disabled={activeIdx === 0}
                      aria-label="Previous division"
                      className="flex h-8 w-8 items-center justify-center border border-white/20 bg-white/5 text-white transition hover:border-sky hover:bg-sky hover:text-navy-deep disabled:opacity-35"
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollToSector(activeIdx + 1)}
                      disabled={activeIdx === totalSectors - 1}
                      aria-label="Next division"
                      className="flex h-8 w-8 items-center justify-center border border-white/20 bg-white/5 text-white transition hover:border-sky hover:bg-sky hover:text-navy-deep disabled:opacity-35"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
