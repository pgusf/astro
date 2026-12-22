import { Check, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ENGINEERING_DESK_PILLARS } from '../data/astroData';

export default function ResourcesPage() {
  return (
    <main className="w-full px-4 py-12 sm:px-6 lg:px-10 xl:px-14">
      <div className="max-w-3xl">
        <span className="font-mono text-xs font-bold uppercase tracking-widest text-astro">
          Technical Engineering Support
        </span>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-navy sm:text-4xl">
          Technical Library, Standards &amp; Field Support
        </h1>
        <p className="mt-2 text-sm text-navy/75">
          Backed by experienced plant engineers, ASTM/AASHTO submittal libraries, and field installation advisors for heavy civil infrastructure.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {ENGINEERING_DESK_PILLARS.map((pillar) => (
          <div
            key={pillar.badge}
            className="flex flex-col justify-between border border-navy/15 bg-surface p-6 shadow-2xs"
          >
            <div>
              <span className="inline-block border-l-2 border-astro bg-canvas px-3 py-1 font-mono text-xs font-bold uppercase text-astro">
                {pillar.badge}
              </span>
              <h2 className="mt-3 font-display text-xl font-extrabold text-navy">
                {pillar.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-navy/75">{pillar.desc}</p>

              <ul className="mt-5 space-y-2 border-t border-navy/10 pt-4">
                {pillar.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-xs font-medium text-navy/85">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-astro" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              to={pillar.href}
              className="mt-6 inline-flex items-center justify-center gap-2 bg-navy py-3 font-display text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-astro"
            >
              {pillar.cta} <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}
