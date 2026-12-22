import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, MapPin, Plus } from 'lucide-react';
import { FEATURED_PRODUCTS } from '../../data/astroData';
import { useSite } from '../../context/SiteContext';

const CATEGORIES = [
  'All Products',
  'Storm Drain & Sewer',
  'Stormwater Mgmt',
  'Septic & Interceptors',
  'Slabs & Footings',
  'Curbs & Blocks',
];

const FLAGSHIP_IDS = [
  'cb-b01d',
  'lg-1ft',
  'mf-em90',
  'ar-57-db',
  'mh-4800',
  'ar-6-hd',
  'sl-gang',
  'ar-stone-blk',
];

export default function FeaturedProductsSection() {
  const [selectedCategory, setSelectedCategory] = useState('All Products');
  const [activeIdx, setActiveIdx] = useState(0);
  const { addToQuote, quoteItems } = useSite();

  const filtered =
    selectedCategory === 'All Products'
      ? FLAGSHIP_IDS.map((id) => FEATURED_PRODUCTS.find((p) => p.id === id)).filter(Boolean)
      : FEATURED_PRODUCTS.filter((p) => p.category === selectedCategory);

  const safeIdx = activeIdx >= filtered.length ? 0 : activeIdx;
  const activeProduct = filtered[safeIdx] || FEATURED_PRODUCTS[0];
  const isStaged = quoteItems.some((q) => q.sku === activeProduct.sku);

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    setActiveIdx(0);
  };

  return (
    <section className="border-y-2 border-navy/20 bg-astro py-12 text-white">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
        {/* Compact Header + Filter Row */}
        <div className="flex flex-col justify-between gap-4 border-b border-white/20 pb-5 xl:flex-row xl:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-0.5 w-6 bg-sky-300" />
              <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-sky-200">
                Ready-to-Ship &amp; DOT Approved SKUs
              </span>
            </div>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold uppercase tracking-tight text-white sm:text-3xl">
              Featured ASTRO Precast Products
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex flex-wrap gap-1 border border-white/25 bg-navy/35 p-1">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-3 py-1.5 font-display text-[11px] font-extrabold uppercase tracking-wider transition ${
                    selectedCategory === cat
                      ? 'bg-white text-navy'
                      : 'text-white/85 hover:bg-white/15 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <Link
              to="/products"
              className="inline-flex shrink-0 items-center gap-1.5 border border-white bg-transparent px-4 py-2 font-display text-[11px] font-extrabold uppercase tracking-wider text-white transition hover:bg-white hover:text-navy"
            >
              <span>All {FEATURED_PRODUCTS.length} Series</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Compact Active Product Workbench */}
        <div className="mt-6 grid grid-cols-1 border border-navy/25 bg-surface text-navy shadow-xl lg:grid-cols-12">
          {/* Left 5 Cols: Crisp White Product Visual */}
          <div className="relative flex h-60 items-center justify-center border-b border-navy/10 bg-white p-4 sm:h-72 lg:col-span-5 lg:border-b-0 lg:border-r">
            <img
              src={activeProduct.image}
              alt={activeProduct.name}
              className="h-full w-full object-contain"
            />
            <span
              className={`absolute left-4 top-4 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider ${
                activeProduct.status === 'DOT Approved'
                  ? 'bg-navy text-sky-300'
                  : 'bg-sky/25 text-navy-deep'
              }`}
            >
              {activeProduct.status}
            </span>
            <span className="absolute right-4 top-4 border border-navy/15 bg-canvas px-2.5 py-1 font-mono text-[10px] font-bold text-astro">
              Catalog {activeProduct.catalogPage}
            </span>
          </div>

          {/* Right 7 Cols: Structured Spec Sheet + Actions */}
          <div className="flex flex-col justify-between p-6 lg:col-span-7 lg:p-8">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="bg-navy px-2.5 py-1 font-mono text-xs font-extrabold text-sky-300">
                    {activeProduct.sku}
                  </span>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-astro">
                    {activeProduct.category}
                  </span>
                </div>
                <span className="font-mono text-xs font-bold text-navy/50">
                  {String(safeIdx + 1).padStart(2, '0')} / {String(filtered.length).padStart(2, '0')}
                </span>
              </div>

              <h3 className="mt-3 font-display text-2xl font-extrabold uppercase tracking-tight text-navy sm:text-3xl">
                {activeProduct.name}
              </h3>

              {/* 3-Cell Horizontal Spec Table */}
              <div className="mt-5 grid grid-cols-1 border border-navy/15 bg-canvas divide-y divide-navy/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                <div className="p-3.5">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-navy/55">
                    Dimensions
                  </div>
                  <div className="mt-1 font-mono text-xs font-semibold leading-relaxed text-navy">
                    {activeProduct.dimensions}
                  </div>
                </div>
                <div className="p-3.5">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-navy/55">
                    Standard &amp; Load
                  </div>
                  <div className="mt-1 font-mono text-xs font-bold text-astro">
                    {activeProduct.standard}
                  </div>
                </div>
                <div className="p-3.5">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-navy/55">
                    Dispatch Yard
                  </div>
                  <div className="mt-1 flex items-start gap-1.5 text-xs font-semibold text-navy">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-astro" />
                    <span>{activeProduct.location}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Actions + Prev/Next */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-navy/10 pt-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  to={`/products/${activeProduct.id}`}
                  className="inline-flex items-center gap-2 bg-navy px-5 py-3 font-display text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-astro"
                >
                  <span>View Full Spec</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => addToQuote(activeProduct)}
                  className={`inline-flex items-center gap-1.5 border-2 px-5 py-2.5 font-display text-xs font-extrabold uppercase tracking-wider transition ${
                    isStaged
                      ? 'border-navy bg-navy text-sky-300'
                      : 'border-astro bg-surface text-astro hover:bg-astro hover:text-white'
                  }`}
                >
                  {isStaged ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Staged for Quote</span>
                    </>
                  ) : (
                    <>
                      <Plus className="h-3.5 w-3.5" />
                      <span>Request Estimate</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIdx((prev) => (prev - 1 + filtered.length) % filtered.length)
                  }
                  aria-label="Previous product"
                  className="flex h-9 w-9 items-center justify-center border border-navy/20 bg-surface text-navy transition hover:border-astro hover:bg-astro hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIdx((prev) => (prev + 1) % filtered.length)}
                  aria-label="Next product"
                  className="flex h-9 w-9 items-center justify-center border border-navy/20 bg-surface text-navy transition hover:border-astro hover:bg-astro hover:text-white"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Single-Row Compact SKU Selector Bar */}
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
          {filtered.map((product, idx) => {
            const active = idx === safeIdx;
            return (
              <button
                key={product.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`group flex items-center gap-2.5 border p-2 text-left transition ${
                  active
                    ? 'border-white bg-white text-navy shadow-md'
                    : 'border-white/25 bg-navy/35 text-white hover:border-white/60 hover:bg-navy/60'
                }`}
              >
                <div className="flex h-10 w-12 shrink-0 items-center justify-center bg-white p-0.5">
                  <img
                    src={product.image}
                    alt={product.sku}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <div
                    className={`truncate font-mono text-[10px] font-extrabold ${
                      active ? 'text-astro' : 'text-sky-300'
                    }`}
                  >
                    {product.sku}
                  </div>
                  <div
                    className={`truncate font-display text-[11px] font-bold ${
                      active ? 'text-navy' : 'text-white'
                    }`}
                  >
                    {product.name}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
