import { useState } from 'react';
import { X, Trash2, CheckCircle2, Send } from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { COMPANY_INFO } from '../../data/astroData';

export default function QuoteModal() {
  const {
    quoteModalOpen,
    closeQuoteModal,
    quoteItems,
    removeFromQuote,
    activeQuoteContext,
  } = useSite();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '', notes: '' });

  if (!quoteModalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      closeQuoteModal();
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-navy-deep/70 backdrop-blur-xs" onClick={closeQuoteModal} />
      <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl border border-navy/15 bg-surface shadow-2xl">
        <div className="flex items-center justify-between bg-navy px-6 py-4 text-white">
          <div>
            <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-sky-300">
              ASTRO Dispatch &amp; Estimating Desk
            </div>
            <h3 className="font-display text-lg font-extrabold">
              Request Precast Estimate / Sitework Bid
            </h3>
          </div>
          <button
            type="button"
            onClick={closeQuoteModal}
            aria-label="Close modal"
            className="rounded-lg border border-white/20 p-1.5 text-white hover:bg-white/10"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[75vh] overflow-y-auto p-6">
          {submitted ? (
            <div className="py-10 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-astro" />
              <h4 className="mt-3 font-display text-xl font-extrabold text-navy">
                Quote Request Prepared
              </h4>
              <p className="mt-1.5 text-sm text-navy/75">
                Our Deer Park estimating desk ({COMPANY_INFO.phone}) will review your specifications.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {activeQuoteContext && (
                <div className="rounded-xl border border-astro/25 bg-astro/5 px-3.5 py-2.5 text-xs font-semibold text-navy">
                  Context: <span className="text-astro">{activeQuoteContext}</span>
                </div>
              )}

              {quoteItems.length > 0 && (
                <div className="rounded-xl border border-navy/10 bg-canvas p-3">
                  <div className="mb-2 font-mono text-[11px] font-bold uppercase text-astro">
                    Staged Quote Items ({quoteItems.length})
                  </div>
                  <div className="space-y-1.5">
                    {quoteItems.map((item) => (
                      <div
                        key={item.sku}
                        className="flex items-center justify-between rounded-lg bg-surface px-3 py-1.5 text-xs"
                      >
                        <span className="truncate font-semibold text-navy">
                          <span className="mr-1.5 font-mono text-astro">{item.sku}</span>
                          {item.name}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeFromQuote(item.sku)}
                          className="ml-2 text-navy/45 hover:text-red-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  required
                  type="text"
                  placeholder="Your Name *"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="rounded-xl border border-navy/15 bg-canvas px-3.5 py-2.5 text-xs text-navy focus:border-astro focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Company / Municipality"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  className="rounded-xl border border-navy/15 bg-canvas px-3.5 py-2.5 text-xs text-navy focus:border-astro focus:outline-none"
                />
                <input
                  required
                  type="email"
                  placeholder="Work Email *"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="rounded-xl border border-navy/15 bg-canvas px-3.5 py-2.5 text-xs text-navy focus:border-astro focus:outline-none"
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="rounded-xl border border-navy/15 bg-canvas px-3.5 py-2.5 text-xs text-navy focus:border-astro focus:outline-none"
                />
              </div>

              <textarea
                rows={3}
                placeholder="Project location (Nassau/Suffolk/Regional), required quantities, pipe knockouts, or delivery timeline..."
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className="w-full rounded-xl border border-navy/15 bg-canvas px-3.5 py-2.5 text-xs text-navy focus:border-astro focus:outline-none"
              />

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-astro py-3 font-display text-sm font-bold text-white transition hover:bg-navy"
              >
                <Send className="h-4 w-4" /> Submit Estimate Request
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
