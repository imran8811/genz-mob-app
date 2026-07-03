import { api } from './client';
import { Category, Deal, MenuItem, SiteInfo } from '@/types';

// The menu endpoint returns a JSON:API-style resource collection: { data: [...] }.
interface Wrapped<T> {
  data: T;
}

export const catalogApi = {
  site: (signal?: AbortSignal) => api.get<SiteInfo>('/site', false, signal),

  menu: (signal?: AbortSignal) =>
    api.get<Wrapped<Category[]>>('/menu', false, signal).then((r) => r.data),

  deals: (signal?: AbortSignal) =>
    api.get<Wrapped<Deal[]>>('/deals', false, signal).then((r) => r.data),

  item: (slug: string, signal?: AbortSignal) =>
    api.get<Wrapped<MenuItem>>(`/menu/items/${slug}`, false, signal).then((r) => r.data),

  deal: (slug: string, signal?: AbortSignal) =>
    api.get<Wrapped<Deal>>(`/deals/${slug}`, false, signal).then((r) => r.data),
};
