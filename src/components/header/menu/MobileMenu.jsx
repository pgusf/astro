import { Link } from 'react-router-dom';
import { X, ArrowRight, PhoneCall, Mail } from 'lucide-react';
import { COMPANY_INFO, PRODUCT_CATEGORIES, MARKET_SECTORS } from '../../../data/astroData';
import { useSite } from '../../../context/SiteContext';

export default function MobileMenu({ open, onClose }) {
  const { openQuoteModal } = useSite();

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div className="fixed inset-0 bg-navy-deep/70 backdrop-blur-xs" onClick={onClose} />
      <div className="fixed inset-y-0 right-0 flex w-full max-w-sm flex-col bg-surface shadow-2xl">
        <div className="flex items-center justify-between border-b border-navy/15 px-5 py-4">
          <img src="/images/astro-logo.png" alt="ASTRO" className="h-10 w-auto object-contain" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="border border-navy/20 p-2 text-navy hover:bg-canvas"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5">
          <nav className="divide-y divide-navy/10 border border-navy/15">
            {[
              { label: 'Home', to: '/' },
              { label: 'Precast Products & A–Z', to: '/products' },
              { label: 'Sitework Divisions & Lineup', to: '/sitework' },
              { label: 'Engineering & Live Floor', to: '/engineering' },
              { label: 'Projects & Custom Precast', to: '/projects' },
              { label: '148-Page Catalogs', to: '/catalogs' },
              { label: 'Technical Library & Resources', to: '/resources' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={onClose}
                className="flex items-center justify-between bg-surface px-4 py-3 font-display text-xs font-extrabold uppercase tracking-wider text-navy hover:bg-canvas hover:text-astro"
              >
                {item.label}
                <ArrowRight className="h-4 w-4 text-astro" />
              </Link>
            ))}
          </nav>

          <div>
            <p className="mb-2 font-mono text-[11px] font-bold uppercase tracking-wider text-astro">
              Quick Product Categories
            </p>
            <div className="grid grid-cols-2 gap-2">
              {PRODUCT_CATEGORIES.slice(0, 6).map((cat) => (
                <Link
                  key={cat.id}
                  to={cat.href}
                  onClick={onClose}
                  className="border border-navy/15 bg-canvas/50 px-3 py-2 font-display text-[11px] font-extrabold text-navy hover:border-astro"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 font-mono text-[11px] font-bold uppercase tracking-wider text-astro">
              Sitework Sectors
            </p>
            <div className="divide-y divide-navy/10 border border-navy/10">
              {MARKET_SECTORS.map((sec) => (
                <Link
                  key={sec.code}
                  to="/sitework#sectors"
                  onClick={onClose}
                  className="block px-3 py-2 text-xs font-semibold text-navy/85 hover:bg-canvas hover:text-astro"
                >
                  <span className="mr-2 font-mono font-bold text-astro">{sec.code}</span>
                  {sec.title}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-3 border-t border-navy/15 bg-canvas p-5">
          <button
            type="button"
            onClick={() => {
              onClose();
              openQuoteModal('Mobile Menu Quote Request');
            }}
            className="w-full bg-astro py-3 font-display text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-navy"
          >
            Request Sitework Bid
          </button>
          <div className="flex items-center justify-between text-xs font-medium text-navy/80">
            <a href={COMPANY_INFO.phoneHref} className="inline-flex items-center gap-1.5 hover:text-astro">
              <PhoneCall className="h-3.5 w-3.5 text-astro" /> {COMPANY_INFO.phone}
            </a>
            <a href={`mailto:${COMPANY_INFO.email}`} className="inline-flex items-center gap-1.5 hover:text-astro">
              <Mail className="h-3.5 w-3.5 text-astro" /> Email Desk
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
