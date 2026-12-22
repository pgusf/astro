import { Link } from 'react-router-dom';
import { ArrowUp, Mail, PhoneCall, MapPin } from 'lucide-react';
import { COMPANY_INFO } from '../../data/astroData';

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="border-t border-navy/15 bg-navy text-surface">
      <div className="w-full px-4 py-12 sm:px-6 lg:px-10 xl:px-14">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <div className="inline-flex items-center gap-3 rounded-xl bg-white/95 px-3 py-2">
              <img
                src="/images/astro-logo.png"
                alt="ASTRO Precast Concrete"
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-sky-200/85">
              Engineered precast concrete infrastructure, precision steel formwork, and automated production controls—built by {COMPANY_INFO.name} for Long Island &amp; regional projects.
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {COMPANY_INFO.regions.map((region) => (
                <span
                  key={region}
                  className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[10px] font-semibold text-sky-300"
                >
                  {region}
                </span>
              ))}
            </div>
          </div>

          {/* ASTRO Catalog */}
          <div className="lg:col-span-2">
            <h4 className="font-display text-xs font-extrabold uppercase tracking-wider text-sky-300">
              ASTRO Catalog
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-sky-200/85">
              <li><Link to="/products/cb-b01d" className="hover:text-white">Catch Basins (AR 36 CB)</Link></li>
              <li><Link to="/products/lg-1ft" className="hover:text-white">Leaching Galleys (1&apos;–4&apos;)</Link></li>
              <li><Link to="/products/mf-em90" className="hover:text-white">Septic &amp; Grease Tanks</Link></li>
              <li><Link to="/products/ar-6-hd" className="hover:text-white">Low &amp; High Domes (6&apos;–12&apos;)</Link></li>
              <li><Link to="/products/mh-4800" className="hover:text-white">Solid, Sanitary &amp; Storm Rings</Link></li>
              <li><Link to="/products/sl-gang" className="hover:text-white">Slabs, Footings &amp; Collars</Link></li>
            </ul>
          </div>

          {/* Engineering & Hub */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-xs font-extrabold uppercase tracking-wider text-sky-300">
              Engineering &amp; Operations
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-sky-200/85">
              <li><Link to="/engineering#live-floor" className="hover:text-white">Live Production Floor</Link></li>
              <li><Link to="/catalogs" className="hover:text-white">Catalogs &amp; 148-Page Flipbook</Link></li>
              <li><Link to="/engineering" className="hover:text-white">Design &amp; CAD Support</Link></li>
              <li><Link to="/resources" className="hover:text-white">Resource Library</Link></li>
              <li><Link to="/projects" className="hover:text-white">Project Case Studies</Link></li>
              <li><Link to="/products" className="hover:text-white">Precast Products A–Z</Link></li>
            </ul>
          </div>

          {/* NY HQ & Dispatch */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between">
              <h4 className="font-display text-xs font-extrabold uppercase tracking-wider text-sky-300">
                NY HQ &amp; Dispatch
              </h4>
              <span className="font-mono text-[10px] text-sky-200">{COMPANY_INFO.hours}</span>
            </div>
            <div className="mt-3 space-y-2.5 text-xs text-sky-200/90">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky" />
                <span>{COMPANY_INFO.address}</span>
              </div>
              <a
                href={COMPANY_INFO.phoneHref}
                className="flex items-center gap-2 hover:text-white"
              >
                <PhoneCall className="h-3.5 w-3.5 shrink-0 text-sky" />
                <span>Tel: {COMPANY_INFO.phone} · Fax: {COMPANY_INFO.fax}</span>
              </a>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center gap-2 hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-sky" />
                <span>{COMPANY_INFO.email}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-sky-200/80">
          <div className="flex flex-wrap items-center gap-3">
            <span>{COMPANY_INFO.copyright}</span>
            <span className="hidden text-white/30 sm:inline">|</span>
            <span className="font-mono text-[11px] text-sky-300">{COMPANY_INFO.standards}</span>
          </div>

          <button
            type="button"
            onClick={scrollTop}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-3 py-1.5 font-mono text-[11px] font-bold text-white transition hover:bg-white/15"
          >
            <ArrowUp className="h-3.5 w-3.5" /> Top
          </button>
        </div>
      </div>
    </footer>
  );
}
