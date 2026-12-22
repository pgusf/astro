import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CUSTOM_CAPABILITIES, FABRICATION_MILESTONES, LIVE_BAYS } from '../../data/astroData';

export default function LiveFloorAndCustomSection() {
  const [mode, setMode] = useState('live');
  const [selectedBayIdx, setSelectedBayIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (mode !== 'live' || paused) return undefined;
    const timer = setInterval(() => {
      setSelectedBayIdx((prev) => (prev + 1) % LIVE_BAYS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [mode, paused]);

  const bay = LIVE_BAYS[selectedBayIdx];
  const isTransparentPng = bay.image.endsWith('.png');

  return (
    <section id="live-floor" className="bg-navy-deep py-20 text-white">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
        {/* Clean Minimalist Header + Mode Switcher */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-300">
              Live Production &amp; Custom Engineering
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {mode === 'live'
                ? 'Production Floor Telemetry'
                : 'Custom Precast Engineering'}
            </h2>
          </div>

          <div className="flex items-center gap-6 border-b border-white/10 lg:border-b-0">
            <button
              type="button"
              onClick={() => setMode('live')}
              className={`pb-2 font-display text-xs font-bold uppercase tracking-widest transition ${
                mode === 'live'
                  ? 'border-b-2 border-sky text-white'
                  : 'text-white/50 hover:text-white'
              }`}
            >
              Live Floor (05)
            </button>
            <button
              type="button"
              onClick={() => setMode('custom')}
              className={`pb-2 font-display text-xs font-bold uppercase tracking-widest transition ${
                mode === 'custom'
                  ? 'border-b-2 border-sky text-white'
                  : 'text-white/50 hover:text-white'
              }`}
            >
              Custom Precast (06)
            </button>
          </div>
        </div>

        {/* Mode 1: Minimalist Live Production Floor */}
        {mode === 'live' && (
          <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left 7 Cols: Bay Tabs + Clean Visual & Telemetry */}
            <div
              className="lg:col-span-7"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              {/* Hairline Bay Selector */}
              <div className="flex flex-wrap gap-6 border-b border-white/15">
                {LIVE_BAYS.map((b, idx) => {
                  const active = idx === selectedBayIdx;
                  return (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setSelectedBayIdx(idx)}
                      className={`-mb-px pb-3 font-mono text-xs font-bold tracking-wider transition ${
                        active
                          ? 'border-b-2 border-sky text-white'
                          : 'text-white/45 hover:text-white/85'
                      }`}
                    >
                      {b.id}
                    </button>
                  );
                })}
              </div>

              {/* Clean Product/Mold Stage + Editorial Telemetry */}
              <div className="mt-8 grid grid-cols-1 items-center gap-8 sm:grid-cols-12">
                <div
                  className={`flex h-64 items-center justify-center p-4 transition-colors duration-300 sm:col-span-5 ${
                    isTransparentPng ? 'bg-navy' : 'bg-white'
                  }`}
                >
                  <img
                    key={bay.id}
                    src={bay.image}
                    alt={bay.title}
                    className="h-full w-full object-contain transition-opacity duration-300"
                  />
                </div>

                <div className="space-y-6 sm:col-span-7">
                  <div>
                    <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-wider text-sky-300">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 bg-sky" />
                        Pouring Live
                      </span>
                      <span className="text-white/30">/</span>
                      <span className="text-white/70">{bay.code}</span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-bold leading-snug text-white">
                      {bay.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/65">
                      {bay.detail}
                    </p>
                  </div>

                  {/* Clean Typographic Metrics (No Boxes) */}
                  <div className="grid grid-cols-3 gap-4 border-y border-white/10 py-4">
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-white/45">
                        Mix
                      </div>
                      <div className="mt-1 font-mono text-xs font-semibold text-white">
                        {bay.mix}
                      </div>
                    </div>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-white/45">
                        Placement
                      </div>
                      <div className="mt-1 font-mono text-xs font-semibold text-white">
                        {bay.placement}
                      </div>
                    </div>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-white/45">
                        Cure
                      </div>
                      <div className="mt-1 font-mono text-xs font-semibold text-sky-300">
                        {bay.progress}% · {bay.threshold}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <div className="h-1 flex-1 bg-white/10">
                      <div
                        className="h-full bg-sky transition-all duration-500"
                        style={{ width: `${bay.progress}%` }}
                      />
                    </div>
                    <Link
                      to="/engineering"
                      className="inline-flex shrink-0 items-center gap-2 font-display text-xs font-bold uppercase tracking-wider text-sky-300 transition hover:text-white"
                    >
                      <span>Batch Tickets</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Right 5 Cols: Quiet Hairline-Divided Milestone Index */}
            <div className="lg:col-span-5 lg:border-l lg:border-white/15 lg:pl-12">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-white/60">
                  Fabrication Milestones
                </h3>
                <span className="font-mono text-[11px] text-sky-300">
                  Pour-to-Ship
                </span>
              </div>

              <div className="divide-y divide-white/10">
                {FABRICATION_MILESTONES.map((m) => (
                  <div key={m.step} className="flex items-start gap-4 py-4 first:pt-2 last:pb-0">
                    <span className="font-mono text-xs font-bold text-sky-300">
                      {m.step}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-3">
                        <h4 className="font-display text-sm font-bold text-white">
                          {m.title}
                        </h4>
                        <span
                          className={`shrink-0 font-mono text-[10px] uppercase tracking-wider ${
                            m.state === 'Active Focus' ? 'text-sky' : 'text-white/45'
                          }`}
                        >
                          {m.state}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-white/60">
                        {m.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Mode 2: Minimalist Custom Precast Grid */}
        {mode === 'custom' && (
          <div className="mt-10">
            <div className="grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
              {CUSTOM_CAPABILITIES.map((cap, idx) => (
                <div key={cap.title} className="border-t border-white/15 pt-5">
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-sky-300">
                    <span>{cap.title}</span>
                    <span className="text-white/35">0{idx + 1}</span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-white">
                    {cap.subtitle}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-white/65">{cap.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex justify-end border-t border-white/10 pt-6">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 bg-sky px-6 py-3 font-display text-xs font-extrabold uppercase tracking-wider text-navy-deep transition hover:bg-white"
              >
                <span>See Custom Project Examples</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
