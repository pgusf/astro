import CaseStudiesSection from '../components/sections/CaseStudiesSection';
import { CUSTOM_CAPABILITIES } from '../data/astroData';
import { useSite } from '../context/SiteContext';

export default function ProjectsPage() {
  const { openQuoteModal } = useSite();

  return (
    <main>
      <CaseStudiesSection />

      <section id="custom" className="border-t border-navy/10 bg-surface py-14">
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-astro">
                Custom &amp; Specialty Manufacturing
              </span>
              <h2 className="mt-1.5 font-display text-2xl font-extrabold text-navy sm:text-3xl">
                Custom Precast Engineered for Complex Projects
              </h2>
            </div>
            <button
              type="button"
              onClick={() => openQuoteModal('Custom Precast Engineering Inquiry')}
              className="bg-astro px-6 py-3 font-display text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-navy"
            >
              Submit Custom CAD Specs
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {CUSTOM_CAPABILITIES.map((cap, idx) => (
              <div key={cap.title} className="border border-navy/15 bg-canvas/70 p-5">
                <div className="flex items-center justify-between border-b border-navy/10 pb-2">
                  <span className="font-mono text-xs font-bold uppercase text-astro">{cap.title}</span>
                  <span className="font-mono text-xs font-bold text-navy/40">0{idx + 1}</span>
                </div>
                <h3 className="mt-3 font-display text-base font-extrabold text-navy">{cap.subtitle}</h3>
                <p className="mt-2 text-xs leading-relaxed text-navy/75">{cap.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
