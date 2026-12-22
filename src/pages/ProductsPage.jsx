import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, PlusCircle, CheckCircle2, MapPin, ArrowRight } from 'lucide-react';
import { FEATURED_PRODUCTS, AZ_QUICK_LINKS, PRODUCT_CATEGORIES } from '../data/astroData';
import { useSite } from '../context/SiteContext';

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'All';
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState(initialCat);
  const { addToQuote, quoteItems } = useSite();

  const categories = ['All', 'Storm Drain & Sewer', 'Stormwater Mgmt', 'Septic & Interceptors', 'Slabs & Footings', 'Curbs & Blocks'];

  const filtered = useMemo(() => {
    return FEATURED_PRODUCTS.filter((p) => {
      const catMatch =
        category === 'All' ||
        p.category.toLowerCase().includes(category.toLowerCase()) ||
        category.toLowerCase().includes(p.category.toLowerCase().split(' ')[0]);
      const q = query.trim().toLowerCase();
      const textMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.dimensions.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [category, query]);

  return (
    <main className="w-full px-4 py-10 sm:px-6 lg:px-10 xl:px-14">
      <div className="border border-navy/15 bg-navy-deep p-7 text-white sm:p-10">
        <span className="font-mono text-xs font-bold uppercase tracking-widest text-sky-300">
          ASTRO Precast Product Systems
        </span>
        <h1 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">
          Complete Precast Concrete Catalog &amp; A–Z Index
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-sky-200/85">
          Filter ready-to-ship septic tanks, grease traps, catch basins, leaching galleys, domes, rings, slabs, and curb stops cast to ASTM &amp; AASHTO HS20-44 specifications.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-sky-300" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search SKU (e.g. AR 1 LG, AR 36 CB, 2000G)..."
              className="w-full border border-white/20 bg-navy py-3 pl-10 pr-4 text-sm text-white placeholder:text-sky-200/50 focus:border-sky focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setSearchParams(cat === 'All' ? {} : { category: cat });
                }}
                className={`px-3.5 py-2 font-display text-xs font-extrabold uppercase tracking-wider transition ${
                  category === cat
                    ? 'bg-sky text-navy-deep'
                    : 'border border-white/20 bg-white/5 text-sky-200 hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Category Strip */}
      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-5">
        {PRODUCT_CATEGORIES.map((c) => (
          <Link
            key={c.id}
            to={c.href}
            className="flex items-center gap-2.5 border border-navy/15 bg-surface p-2.5 transition hover:border-astro"
          >
            <img src={c.image} alt={c.name} className="h-12 w-12 shrink-0 bg-surface object-contain p-0.5" />
            <div className="min-w-0">
              <div className="truncate font-display text-[11px] font-extrabold text-navy">{c.name}</div>
              <div className="truncate font-mono text-[10px] text-astro">{c.spec}</div>
            </div>
          </Link>
        ))}
      </div>

      {/* Product Grid */}
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((product) => {
          const isStaged = quoteItems.some((q) => q.sku === product.sku);
          return (
            <div
              key={product.id}
              className="flex flex-col justify-between border border-navy/15 bg-surface transition hover:border-astro hover:shadow-lg"
            >
              <div>
                <div className="relative flex h-52 items-center justify-center border-b border-navy/10 bg-surface p-2">
                  <img src={product.image} alt={product.name} className="h-full w-full object-contain" />
                  <span className="absolute left-3 top-3 bg-navy px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-sky-300">
                    {product.status}
                  </span>
                  <span className="absolute right-3 top-3 border border-navy/15 bg-canvas px-2 py-0.5 font-mono text-[10px] font-bold text-astro">
                    {product.catalogPage}
                  </span>
                </div>
                <div className="p-5">
                  <div className="font-mono text-xs font-bold text-astro">{product.sku}</div>
                  <h2 className="mt-1 font-display text-base font-extrabold text-navy">{product.name}</h2>
                  <p className="mt-2 font-mono text-xs text-navy/75">{product.dimensions}</p>
                  <p className="mt-1 text-xs font-semibold text-astro">{product.standard}</p>
                  <div className="mt-3 flex items-center gap-1.5 text-[11px] text-navy/60">
                    <MapPin className="h-3.5 w-3.5 text-astro" /> {product.location}
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 border-t border-navy/15">
                <Link
                  to={`/products/${product.id}`}
                  className="border-r border-navy/15 bg-surface py-3 text-center font-display text-xs font-extrabold uppercase tracking-wider text-navy hover:bg-canvas hover:text-astro"
                >
                  Details
                </Link>
                <button
                  type="button"
                  onClick={() => addToQuote(product)}
                  className={`inline-flex items-center justify-center gap-1 py-3 font-display text-xs font-extrabold uppercase tracking-wider ${
                    isStaged ? 'bg-navy text-sky-300' : 'bg-astro text-white hover:bg-navy'
                  }`}
                >
                  {isStaged ? <CheckCircle2 className="h-3.5 w-3.5" /> : <PlusCircle className="h-3.5 w-3.5" />}
                  {isStaged ? 'Staged' : 'Estimate'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* A-Z Quick Links Reference */}
      <div className="mt-12 border border-navy/15 bg-surface p-6">
        <div className="mb-4 flex items-center justify-between border-b border-navy/10 pb-3">
          <h2 className="font-display text-xl font-extrabold uppercase text-navy">Precast Products A–Z (33 Quick Links)</h2>
          <span className="font-mono text-xs font-bold text-astro">Catalog Cross-Index</span>
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {AZ_QUICK_LINKS.map((item) => (
            <Link
              key={item.label}
              to={item.href}
              className="flex items-center justify-between border border-navy/10 bg-canvas/60 px-3.5 py-2.5 text-xs font-semibold text-navy transition hover:border-astro hover:bg-surface hover:text-astro"
            >
              <span>
                <span className="mr-2 font-mono font-bold text-astro">{item.letter}</span>
                {item.label}
              </span>
              <ArrowRight className="h-3.5 w-3.5 opacity-60" />
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
