import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Download,
  ExternalLink,
  FileDown,
  Maximize2,
  X,
} from 'lucide-react';
import { CATALOG_CHAPTERS } from '../../data/astroData';

const TOTAL_PAGES = 146;

const pageUrl = (n) => `/images/flipbook/page-${String(n).padStart(3, '0')}.webp`;
const parsePageNum = (pageStr) => parseInt(pageStr.replace(/[^0-9]/g, ''), 10) || 1;

export default function CatalogFlipbookSection() {
  const [currentPage, setCurrentPage] = useState(2);
  const [viewMode, setViewMode] = useState('spread'); // 'spread' | 'single'
  const [jumpInput, setJumpInput] = useState('');
  const [fullscreen, setFullscreen] = useState(false);
  const [flipState, setFlipState] = useState({ dir: null, key: 0, ghostImg: null });

  const leftPage =
    viewMode === 'single'
      ? currentPage
      : currentPage <= 1
        ? 1
        : currentPage % 2 === 0
          ? currentPage
          : currentPage - 1;

  const rightPage =
    viewMode === 'spread' && leftPage >= 2 && leftPage < TOTAL_PAGES ? leftPage + 1 : null;

  const activeChapter =
    [...CATALOG_CHAPTERS]
      .reverse()
      .find((ch) => parsePageNum(ch.page) <= (rightPage || leftPage)) || CATALOG_CHAPTERS[0];

  // Preload adjacent spreads so page turns are instant and crisp
  useEffect(() => {
    const candidates = [leftPage - 2, leftPage - 1, leftPage + 2, leftPage + 3];
    candidates.forEach((p) => {
      if (p >= 1 && p <= TOTAL_PAGES) {
        const img = new Image();
        img.src = pageUrl(p);
      }
    });
  }, [leftPage]);

  const goToPage = (target, forcedDir = null) => {
    const clamped = Math.max(1, Math.min(TOTAL_PAGES, target));
    if (clamped === currentPage) return;
    const dir = forcedDir || (clamped > currentPage ? 'next' : 'prev');
    const ghostPage = dir === 'next' ? rightPage || leftPage : leftPage;
    setFlipState((prev) => ({
      dir,
      key: prev.key + 1,
      ghostImg: pageUrl(ghostPage),
    }));
    setCurrentPage(clamped);
  };

  const stepPrev = () => {
    if (viewMode === 'single') {
      goToPage(currentPage - 1, 'prev');
    } else {
      goToPage(leftPage <= 2 ? 1 : leftPage - 2, 'prev');
    }
  };

  const stepNext = () => {
    if (viewMode === 'single') {
      goToPage(currentPage + 1, 'next');
    } else {
      goToPage(leftPage === 1 ? 2 : leftPage + 2, 'next');
    }
  };

  const handleJump = (e) => {
    e.preventDefault();
    const num = parseInt(jumpInput, 10);
    if (!Number.isNaN(num)) {
      goToPage(num);
      setJumpInput('');
    }
  };

  const thumbStart = Math.max(1, Math.min(TOTAL_PAGES - 9, leftPage - 3));
  const thumbPages = Array.from({ length: 10 }, (_, i) => thumbStart + i);

  return (
    <section id="catalog-flipbook" className="border-b border-navy/20 bg-navy-deep py-12 text-white">
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
        {/* Compact Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-white/15 pb-5 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-0.5 w-6 bg-sky" />
              <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-sky-300">
                ASTRO Masonry &amp; Precast · 146 Engineering Sheets
              </span>
            </div>
            <h2 className="mt-1.5 font-display text-3xl font-extrabold uppercase tracking-tight text-white sm:text-4xl">
              2026 Product Catalog Flipbook
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <div className="flex items-center gap-5 font-mono text-xs">
              <div>
                <span className="text-base font-extrabold text-white">{TOTAL_PAGES}</span>{' '}
                <span className="text-[10px] uppercase tracking-wider text-white/55">Pages</span>
              </div>
              <span className="h-4 w-px bg-white/20" />
              <div>
                <span className="text-base font-extrabold text-sky-300">16</span>{' '}
                <span className="text-[10px] uppercase tracking-wider text-white/55">Chapters</span>
              </div>
              <span className="h-4 w-px bg-white/20" />
              <div>
                <span className="text-base font-extrabold text-white">11×8.5</span>{' '}
                <span className="text-[10px] uppercase tracking-wider text-white/55">HD CAD</span>
              </div>
            </div>

            <a
              href="https://heyzine.com/flip-book/3d0f4b59a2.html"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-white/25 px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-wider text-sky-200 transition hover:border-sky hover:text-white"
            >
              <span>Heyzine Viewer</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Top Horizontal Minimalist Chapter Jump Strip (Frees Full 100% Width for Big Pages) */}
        <div className="mt-5 flex items-center gap-1.5 overflow-x-auto pb-2 [scrollbar-width:thin]">
          <button
            type="button"
            onClick={() => goToPage(1)}
            className={`shrink-0 border px-3 py-1.5 font-mono text-[11px] font-bold uppercase transition ${
              leftPage === 1
                ? 'border-sky bg-sky text-navy-deep'
                : 'border-white/15 bg-white/5 text-white/75 hover:border-sky/50 hover:text-white'
            }`}
          >
            00 Cover
          </button>

          {CATALOG_CHAPTERS.map((ch) => {
            const targetPage = parsePageNum(ch.page);
            const isCurrent = leftPage > 1 && activeChapter.num === ch.num;
            return (
              <button
                key={ch.num}
                type="button"
                onClick={() => goToPage(targetPage)}
                className={`shrink-0 border px-3 py-1.5 font-mono text-[11px] font-bold uppercase transition ${
                  isCurrent
                    ? 'border-sky bg-sky text-navy-deep'
                    : 'border-white/15 bg-white/5 text-white/75 hover:border-sky/50 hover:text-white'
                }`}
              >
                <span className={isCurrent ? 'text-navy-deep/75' : 'text-sky-300'}>{ch.num}</span>{' '}
                {ch.name}{' '}
                <span className={isCurrent ? 'text-navy-deep/70' : 'text-white/45'}>{ch.page}</span>
              </button>
            );
          })}
        </div>

        {/* Full-Width Large Catalog Spread Stage */}
        <div className="mt-3 border border-white/15 bg-[#00152e] p-2 sm:p-4">
          <div className="mb-2.5 flex items-center justify-between px-1 font-mono text-[11px] uppercase tracking-widest text-white/60">
            <span>
              {rightPage
                ? `Spread · Pages ${leftPage}–${rightPage} of ${TOTAL_PAGES}`
                : `Single Sheet · Page ${leftPage} of ${TOTAL_PAGES}`}
            </span>
            <span className="font-bold text-sky-300">
              {activeChapter.num} · {activeChapter.name}
            </span>
          </div>

          {/* 3D Animated Book Container (Full Width) */}
          <div className="relative mx-auto w-full overflow-hidden bg-white shadow-2xl">
            <div
              key={flipState.key}
              className={`animate-spread-reveal grid w-full ${
                rightPage ? 'grid-cols-1 md:grid-cols-2' : 'mx-auto max-w-4xl grid-cols-1'
              }`}
            >
              {/* Left / Single Page */}
              <button
                type="button"
                onClick={stepPrev}
                title="Click left page to flip back"
                className="group relative block w-full cursor-pointer bg-white text-left focus:outline-none"
              >
                <img
                  src={pageUrl(leftPage)}
                  alt={`ASTRO Catalog Page ${leftPage}`}
                  decoding="async"
                  className="aspect-[11/8.5] max-h-[68vh] w-full bg-white object-contain"
                />
                {rightPage && (
                  <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-black/15 via-black/5 to-transparent" />
                )}
              </button>

              {/* Right Page */}
              {rightPage && (
                <button
                  type="button"
                  onClick={stepNext}
                  title="Click right page to flip forward"
                  className="group relative block w-full cursor-pointer border-t border-navy/10 bg-white text-left focus:outline-none md:border-l md:border-t-0"
                >
                  <img
                    src={pageUrl(rightPage)}
                    alt={`ASTRO Catalog Page ${rightPage}`}
                    decoding="async"
                    className="aspect-[11/8.5] max-h-[68vh] w-full bg-white object-contain"
                  />
                  <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-black/12 to-transparent" />
                </button>
              )}
            </div>

            {/* 3D Page-Flip Overlay Sheet */}
            {flipState.dir && flipState.ghostImg && rightPage && (
              <div
                key={`flip-${flipState.key}`}
                onAnimationEnd={() => setFlipState((prev) => ({ ...prev, dir: null }))}
                className={`pointer-events-none absolute top-0 bottom-0 hidden w-1/2 bg-white shadow-2xl md:block ${
                  flipState.dir === 'next'
                    ? 'right-0 animate-flip-next border-l border-navy/15'
                    : 'left-0 animate-flip-prev border-r border-navy/15'
                }`}
              >
                <img
                  src={flipState.ghostImg}
                  alt=""
                  className="h-full w-full object-contain"
                />
                <div
                  className={`pointer-events-none absolute inset-0 ${
                    flipState.dir === 'next'
                      ? 'bg-gradient-to-r from-black/15 via-transparent to-black/5'
                      : 'bg-gradient-to-l from-black/15 via-transparent to-black/5'
                  }`}
                />
              </div>
            )}
          </div>

          {/* Minimalist Control Strip */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3.5">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={stepPrev}
                disabled={leftPage <= 1}
                aria-label="Previous catalog page"
                className="flex h-10 w-10 items-center justify-center border border-white/25 bg-white/5 text-white transition hover:border-sky hover:bg-sky hover:text-navy-deep disabled:opacity-35"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={stepNext}
                disabled={(rightPage || leftPage) >= TOTAL_PAGES}
                aria-label="Next catalog page"
                className="flex h-10 w-10 items-center justify-center border border-white/25 bg-white/5 text-white transition hover:border-sky hover:bg-sky hover:text-navy-deep disabled:opacity-35"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
              <span className="ml-2 font-mono text-xs font-bold text-white/90">
                {rightPage ? `PAGES ${leftPage}–${rightPage}` : `PAGE ${leftPage}`}
                <span className="text-white/40"> / {TOTAL_PAGES}</span>
              </span>
            </div>

            <form onSubmit={handleJump} className="flex items-center gap-1.5">
              <input
                type="number"
                min={1}
                max={TOTAL_PAGES}
                value={jumpInput}
                onChange={(e) => setJumpInput(e.target.value)}
                placeholder="Page #"
                className="w-24 border border-white/25 bg-navy px-3 py-2 font-mono text-xs text-white placeholder:text-white/45 focus:border-sky focus:outline-none"
              />
              <button
                type="submit"
                className="border border-white/25 bg-white/10 px-4 py-2 font-mono text-xs font-bold uppercase text-white transition hover:border-sky hover:bg-sky hover:text-navy-deep"
              >
                Go
              </button>
            </form>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setViewMode((m) => (m === 'spread' ? 'single' : 'spread'))}
                className="inline-flex items-center gap-1.5 border border-white/25 bg-white/5 px-3.5 py-2 font-mono text-xs font-bold uppercase text-white transition hover:border-sky hover:text-sky"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>{viewMode === 'spread' ? '1 Page View' : '2 Page Spread'}</span>
              </button>

              <a
                href={pageUrl(leftPage)}
                download={`astro-catalog-page-${leftPage}.webp`}
                className="inline-flex items-center gap-1.5 border border-white/25 bg-white/5 px-3.5 py-2 font-mono text-xs font-bold uppercase text-white transition hover:border-sky hover:text-sky"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Save Sheet</span>
              </a>

              <a
                href="/catalogs/astro-masonry-product-catalog.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 bg-sky px-4 py-2 font-mono text-xs font-extrabold uppercase text-navy-deep transition hover:bg-white"
              >
                <FileDown className="h-3.5 w-3.5" />
                <span>Full PDF</span>
              </a>

              <button
                type="button"
                onClick={() => setFullscreen(true)}
                aria-label="Fullscreen catalog viewer"
                className="flex h-9 w-9 items-center justify-center border border-white/25 bg-white/5 text-white transition hover:border-sky hover:text-sky"
              >
                <Maximize2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom 10-Page Thumbnail Strip */}
        <div className="mt-3 grid grid-cols-5 gap-2 sm:grid-cols-10">
          {thumbPages.map((pNum) => {
            const isActive = pNum === leftPage || pNum === rightPage;
            return (
              <button
                key={pNum}
                type="button"
                onClick={() => goToPage(pNum)}
                className={`group relative overflow-hidden border bg-white p-0.5 transition ${
                  isActive
                    ? 'border-sky ring-2 ring-sky'
                    : 'border-white/15 opacity-70 hover:border-white/50 hover:opacity-100'
                }`}
              >
                <img
                  src={pageUrl(pNum)}
                  alt={`Page ${pNum}`}
                  loading="lazy"
                  className="aspect-[11/8.5] w-full object-contain"
                />
                <span
                  className={`block py-0.5 text-center font-mono text-[10px] font-bold ${
                    isActive ? 'bg-sky text-navy-deep' : 'bg-navy-deep text-white/75'
                  }`}
                >
                  {pNum}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {fullscreen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-navy-deep/95 p-4 backdrop-blur-xs sm:p-6">
          <div className="mb-3 flex items-center justify-between border-b border-white/15 pb-3">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-sky-300">
              {activeChapter.num} · {activeChapter.name} ·{' '}
              {rightPage ? `Pages ${leftPage}–${rightPage}` : `Page ${leftPage}`} / {TOTAL_PAGES}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={stepPrev}
                disabled={leftPage <= 1}
                className="border border-white/25 px-3 py-1.5 font-mono text-xs font-bold text-white hover:border-sky disabled:opacity-35"
              >
                &larr; Prev
              </button>
              <button
                type="button"
                onClick={stepNext}
                disabled={(rightPage || leftPage) >= TOTAL_PAGES}
                className="border border-white/25 px-3 py-1.5 font-mono text-xs font-bold text-white hover:border-sky disabled:opacity-35"
              >
                Next &rarr;
              </button>
              <button
                type="button"
                onClick={() => setFullscreen(false)}
                aria-label="Close fullscreen"
                className="border border-white/25 p-1.5 text-white hover:border-sky hover:text-sky"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex flex-1 items-center justify-center overflow-hidden">
            <div
              className={`grid max-h-full w-full bg-white shadow-2xl ${
                rightPage ? 'grid-cols-1 md:grid-cols-2' : 'max-w-5xl grid-cols-1'
              }`}
            >
              <img
                src={pageUrl(leftPage)}
                alt={`Catalog Page ${leftPage}`}
                className="max-h-[82vh] w-full object-contain"
              />
              {rightPage && (
                <img
                  src={pageUrl(rightPage)}
                  alt={`Catalog Page ${rightPage}`}
                  className="max-h-[82vh] w-full border-l border-navy/10 object-contain"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
