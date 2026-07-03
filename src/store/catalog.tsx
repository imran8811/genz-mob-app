import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { catalogApi } from '@/api/catalog';
import { Category, Deal, SiteInfo } from '@/types';

interface CatalogState {
  site: SiteInfo | null;
  categories: Category[];
  deals: Deal[];
  loading: boolean;
  error: string | null;
  currencySymbol: string;
  deliveryFee: number;
  refresh: () => Promise<void>;
}

const CatalogContext = createContext<CatalogState | null>(null);

export function CatalogProvider({ children }: { children: React.ReactNode }) {
  const [site, setSite] = useState<SiteInfo | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [deals, setDeals] = useState<Deal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [s, cats, dls] = await Promise.all([
        catalogApi.site(),
        catalogApi.menu(),
        catalogApi.deals(),
      ]);
      setSite(s);
      setCategories(cats);
      setDeals(dls);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load the menu.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const value = useMemo<CatalogState>(
    () => ({
      site,
      categories,
      deals,
      loading,
      error,
      currencySymbol: site?.currency.symbol ?? 'Rs',
      deliveryFee: site?.delivery_fee ?? 0,
      refresh: load,
    }),
    [site, categories, deals, loading, error, load],
  );

  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}

export function useCatalog(): CatalogState {
  const ctx = useContext(CatalogContext);
  if (!ctx) throw new Error('useCatalog must be used within CatalogProvider');
  return ctx;
}
