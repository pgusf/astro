import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, MapPin, ShieldCheck, FileSpreadsheet } from 'lucide-react';
import { FEATURED_PRODUCTS, COMPANY_INFO } from '../data/astroData';
import { useSite } from '../context/SiteContext';

export default function ProductDetailPage() {
  const { id } = useParams();
  const { addToQuote } = useSite();

  const product =
    FEATURED_PRODUCTS.find((p) => p.id === id) ||
    FEATURED_PRODUCTS[0];

  const related = FEATURED_PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <main className="w-full px-4 py-10 sm:px-6 lg:px-10 xl:px-14">
      <Link
        to="/products"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-astro hover:text-navy"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Precast Catalog
      </Link>

      <div className="mt-6 grid grid-cols-1 gap-8 rounded-3xl border border-navy/10 bg-surface p-6 shadow-sm lg:grid-cols-12 lg:p-8">
        <div className="flex items-center justify-center rounded-2xl bg-surface p-2 lg:col-span-5">
          <img
            src={product.image}
            alt={product.name}
            className="max-h-80 w-full object-contain"
          />
        </div>

        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-navy px-3 py-1 font-mono text-xs font-bold text-sky-300">
                {product.sku}
              </span>
              <span className="rounded-full bg-sky/20 px-3 py-1 text-xs font-bold text-navy">
                {product.status}
              </span>
              <span className="font-mono text-xs font-semibold text-astro">
                Catalog {product.catalogPage}
              </span>
            </div>

            <h1 className="mt-3 font-display text-2xl font-extrabold text-navy sm:text-3xl">
              {product.name}
            </h1>

            <p className="mt-3 font-mono text-sm font-semibold text-navy/80">
              {product.dimensions}
            </p>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-navy/10 bg-canvas p-3.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-astro">
                  <ShieldCheck className="h-4 w-4" /> Engineering Standard
                </div>
                <div className="mt-1 font-mono text-xs font-semibold text-navy">
                  {product.standard}
                </div>
              </div>
              <div className="rounded-xl border border-navy/10 bg-canvas p-3.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-astro">
                  <MapPin className="h-4 w-4" /> Yard Dispatch
                </div>
                <div className="mt-1 text-xs font-semibold text-navy">
                  {product.location}
                </div>
              </div>
            </div>

            <ul className="mt-5 space-y-2 text-xs text-navy/80">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-sky" />
                ASTM A-615 Grade 60 reinforcing steel &amp; factory lifting inserts
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-sky" />
                Suffolk &amp; Nassau County municipal drainage/sanitary compliance
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-sky" />
                Direct crane-boom delivery available ({COMPANY_INFO.hours})
              </li>
            </ul>
          </div>

          <div className="mt-6 flex flex-wrap gap-3 border-t border-navy/10 pt-5">
            <button
              type="button"
              onClick={() => addToQuote(product)}
              className="inline-flex items-center gap-2 rounded-xl bg-astro px-5 py-3 font-display text-sm font-bold text-white transition hover:bg-navy"
            >
              <FileSpreadsheet className="h-4 w-4" /> Request Estimate / Add to Bid
            </button>
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center gap-2 rounded-xl border border-navy/20 px-5 py-3 font-display text-sm font-bold text-navy hover:border-astro hover:text-astro"
            >
              Call Dispatch: {COMPANY_INFO.phone}
            </a>
          </div>
        </div>
      </div>

      <div className="mt-10">
        <h2 className="font-display text-xl font-extrabold text-navy">Related Precast Systems</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {related.map((item) => (
            <Link
              key={item.id}
              to={`/products/${item.id}`}
              className="flex items-center gap-4 rounded-2xl border border-navy/10 bg-surface p-4 transition hover:border-astro/40 hover:shadow-sm"
            >
              <img src={item.image} alt={item.name} className="h-18 w-18 rounded-xl bg-surface object-contain p-1" />
              <div className="min-w-0">
                <div className="font-mono text-[11px] font-bold text-astro">{item.sku}</div>
                <div className="truncate font-display text-sm font-bold text-navy">{item.name}</div>
                <div className="truncate text-xs text-navy/65">{item.standard}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
