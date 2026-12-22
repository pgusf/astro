import { createContext, useContext, useEffect, useRef, useState } from 'react';

const SiteContext = createContext(null);

export function SiteProvider({ children }) {
  const [lang, setLang] = useState('EN');
  const [quoteItems, setQuoteItems] = useState([]);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [activeQuoteContext, setActiveQuoteContext] = useState('');
  const [headerHidden, setHeaderHidden] = useState(false);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastScrollYRef.current;

      if (y <= 140) {
        setHeaderHidden(false);
      } else if (delta > 6 && y > 260) {
        setHeaderHidden(true);
      } else if (delta < -6) {
        setHeaderHidden(false);
      }

      lastScrollYRef.current = y;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const addToQuote = (item) => {
    setQuoteItems((prev) => {
      if (prev.some((existing) => existing.sku === item.sku)) return prev;
      return [...prev, item];
    });
    setActiveQuoteContext(item.name || item.sku);
    setQuoteModalOpen(true);
  };

  const removeFromQuote = (sku) => {
    setQuoteItems((prev) => prev.filter((item) => item.sku !== sku));
  };

  const openQuoteModal = (contextLabel = '') => {
    setActiveQuoteContext(contextLabel);
    setQuoteModalOpen(true);
  };

  const closeQuoteModal = () => setQuoteModalOpen(false);

  return (
    <SiteContext.Provider
      value={{
        lang,
        setLang,
        quoteItems,
        addToQuote,
        removeFromQuote,
        quoteModalOpen,
        openQuoteModal,
        closeQuoteModal,
        activeQuoteContext,
        headerHidden,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside SiteProvider');
  return ctx;
}
