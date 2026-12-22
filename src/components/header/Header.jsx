import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  CheckCircle2,
  ChevronDown,
  Compass,
  Globe,
  Mail,
  Menu,
  PhoneCall,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { COMPANY_INFO } from '../../data/astroData';
import { useSite } from '../../context/SiteContext';
import ProductsMenu from './menu/ProductsMenu';
import DivisionsMenu from './menu/DivisionsMenu';
import EngineeringMenu from './menu/EngineeringMenu';
import ProjectsMenu from './menu/ProjectsMenu';
import MobileMenu from './menu/MobileMenu';

const MENU_TABS = [
  { id: 'products', label: 'Products', to: '/products' },
  { id: 'divisions', label: 'Sitework', to: '/sitework' },
  { id: 'engineering', label: 'Engineering', to: '/engineering' },
  { id: 'projects', label: 'Projects', to: '/projects' },
];

const TOP_TICKER_ITEMS = [
  { label: 'In-House Design & PE Engineering', icon: Compass },
  { label: 'Custom Project CAD Tender Drawings', icon: Wrench },
  { label: 'ASTM · AASHTO · CSA · PCI Certified', icon: ShieldCheck },
  { label: 'On-Site Technical & Rigging Support', icon: CheckCircle2 },
  { label: 'Suffolk & Nassau County Spec', icon: CheckCircle2 },
];

const TOP_TICKER_HALF = [...TOP_TICKER_ITEMS, ...TOP_TICKER_ITEMS];

export default function Header() {
  const { lang, setLang, quoteItems, openQuoteModal, headerHidden } = useSite();
  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef(null);
  const location = useLocation();
  const [menuRoute, setMenuRoute] = useState(location.pathname + location.hash);

  const currentRoute = location.pathname + location.hash;
  const effectiveActiveMenu = menuRoute === currentRoute ? activeMenu : null;
  const effectiveMobileOpen = menuRoute === currentRoute ? mobileOpen : false;

  useEffect(() => {
    const handleOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setActiveMenu(null);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setActiveMenu(null);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const openMenu = (id) => {
    setMenuRoute(currentRoute);
    setActiveMenu(id);
  };

  const isHidden = headerHidden && !effectiveActiveMenu && !effectiveMobileOpen;

  return (
    <header
      ref={headerRef}
      onMouseLeave={() => setActiveMenu(null)}
      className={`sticky top-0 z-40 w-full border-b-2 border-navy/15 bg-surface transition-transform duration-300 ease-out ${
        isHidden ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      {/* Tier 1: Smooth Continuous Medium-Speed Engineering Ticker */}
      <div className="overflow-hidden border-b border-navy/15 bg-sky text-navy-deep">
        <div className="animate-ticker flex w-max items-center py-2">
          {[...TOP_TICKER_HALF, ...TOP_TICKER_HALF].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={`${item.label}-${idx}`}
                className="flex shrink-0 items-center gap-2 px-8 font-display text-xs font-extrabold tracking-wide whitespace-nowrap"
              >
                <Icon className="h-4 w-4 shrink-0 text-navy-deep" />
                <span>{item.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tier 2: Full-Width Navy Operations & Contact Utility Bar */}
      <div className="bg-navy text-surface">
        <div className="flex w-full items-center justify-between gap-4 px-4 py-2.5 text-xs sm:px-6 lg:px-10 xl:px-14">
          <div className="hidden items-center gap-8 font-display font-bold uppercase tracking-wider lg:flex">
            <Link to="/sitework" className="text-sky-200 transition hover:text-white">
              Sitework Lineup
            </Link>
            <Link to="/engineering#live-floor" className="text-sky-200 transition hover:text-white">
              Live Production Floor
            </Link>
            <Link to="/engineering" className="text-sky-200 transition hover:text-white">
              PE Engineering Desk
            </Link>
          </div>

          <span className="truncate font-mono text-xs font-semibold uppercase tracking-wider text-sky-200 lg:hidden">
            {COMPANY_INFO.address}
          </span>

          <div className="flex items-center gap-6">
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="hidden items-center gap-2 font-mono text-xs font-semibold text-surface transition hover:text-sky-300 md:inline-flex"
            >
              <Mail className="h-4 w-4 text-sky" />
              <span>{COMPANY_INFO.email}</span>
            </a>

            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center gap-2 font-mono text-xs font-bold text-surface transition hover:text-sky-300"
            >
              <PhoneCall className="h-4 w-4 text-sky" />
              <span>{COMPANY_INFO.phone}</span>
            </a>

            <div
              role="group"
              aria-label="Language selector"
              className="inline-flex items-center border border-surface/30 bg-navy-deep p-0.5 font-mono text-[11px] font-bold"
            >
              <Globe className="mx-1.5 h-3.5 w-3.5 text-sky" />
              {['EN', 'ES'].map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`px-2 py-0.5 transition ${
                    lang === code
                      ? 'bg-sky text-navy-deep'
                      : 'text-surface/80 hover:text-white'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Tier 3: Full-Width Main Foundry Navigation Bar */}
      <div className="flex h-[5.25rem] w-full items-center justify-between gap-6 px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="flex items-center gap-8 xl:gap-12">
          <Link to="/" className="group flex shrink-0 items-center">
            <img
              src="/images/astro-logo.png"
              alt="ASTRO — Engineered Precast Concrete"
              className="h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:h-[3.875rem]"
            />
          </Link>

          {/* Desktop Single-Line Uppercase Nav: Click opens dedicated page, Hover reveals clean square dropdown */}
          <nav className="hidden items-center gap-2 xl:gap-4 lg:flex" aria-label="Primary Navigation">
            {MENU_TABS.map((tab) => {
              const isOpen = effectiveActiveMenu === tab.id;
              const isCurrent = location.pathname.startsWith(tab.to);
              return (
                <div
                  key={tab.id}
                  onMouseEnter={() => openMenu(tab.id)}
                  className="relative flex items-center"
                >
                  <Link
                    to={tab.to}
                    onClick={() => setActiveMenu(null)}
                    className={`inline-flex items-center gap-1.5 whitespace-nowrap px-3.5 py-2.5 font-display text-[13.5px] font-extrabold uppercase tracking-wider transition xl:text-sm ${
                      isOpen || isCurrent
                        ? 'bg-navy text-white'
                        : 'text-navy hover:bg-canvas hover:text-astro'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-sky-300' : isCurrent ? 'text-sky-300' : 'text-astro'
                      }`}
                    />
                  </Link>
                </div>
              );
            })}

            <Link
              to="/resources"
              onMouseEnter={() => setActiveMenu(null)}
              className={`whitespace-nowrap px-3.5 py-2.5 font-display text-[13.5px] font-extrabold uppercase tracking-wider transition xl:text-sm ${
                location.pathname === '/resources'
                  ? 'bg-navy text-white'
                  : 'text-navy hover:bg-canvas hover:text-astro'
              }`}
            >
              Resources
            </Link>

            <Link
              to="/products"
              onMouseEnter={() => setActiveMenu(null)}
              className={`whitespace-nowrap px-3.5 py-2.5 font-display text-[13.5px] font-extrabold uppercase tracking-wider transition xl:text-sm ${
                location.pathname === '/products'
                  ? 'bg-canvas text-astro'
                  : 'text-navy hover:bg-canvas hover:text-astro'
              }`}
            >
              A–Z Index
            </Link>
          </nav>
        </div>

        {/* Right Square Foundry Action Boxes */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => openQuoteModal('Sitework Quote & Bid Desk')}
            className="inline-flex items-center gap-2 whitespace-nowrap bg-navy px-5 py-3.5 font-display text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-navy-deep sm:px-7"
          >
            <span>{lang === 'ES' ? 'Cotizar Proyecto' : 'Request Bid'}</span>
            {quoteItems.length > 0 && (
              <span className="bg-sky px-1.5 py-0.5 font-mono text-[11px] font-extrabold text-navy-deep">
                {quoteItems.length}
              </span>
            )}
          </button>

          <Link
            to="/catalogs"
            className="hidden items-center whitespace-nowrap bg-astro px-5 py-3.5 font-display text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-navy sm:inline-flex sm:px-7"
          >
            Download Catalog
          </Link>

          <button
            type="button"
            onClick={() => {
              setMenuRoute(currentRoute);
              setMobileOpen(true);
            }}
            aria-label="Open menu"
            className="inline-flex items-center justify-center border border-navy/20 bg-canvas p-2.5 text-navy transition hover:border-astro hover:text-astro lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Compact Foundry Dropdown Menu */}
      {effectiveActiveMenu && (
        <div className="absolute left-0 right-0 top-full hidden border-b-2 border-navy/20 bg-surface shadow-2xl lg:block">
          {effectiveActiveMenu === 'products' && <ProductsMenu onClose={() => setActiveMenu(null)} />}
          {effectiveActiveMenu === 'divisions' && <DivisionsMenu onClose={() => setActiveMenu(null)} />}
          {effectiveActiveMenu === 'engineering' && <EngineeringMenu onClose={() => setActiveMenu(null)} />}
          {effectiveActiveMenu === 'projects' && <ProjectsMenu onClose={() => setActiveMenu(null)} />}
        </div>
      )}

      <MobileMenu open={effectiveMobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
