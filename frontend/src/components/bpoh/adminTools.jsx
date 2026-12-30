/**
 * Copyright (c) 2026 Mobixa Portfolio authors and/or Raxwo (Pvt) Ltd (rights holder to be confirmed). All rights reserved.
 * Proprietary and confidential. Copying, modification, redistribution and commercial use
 * are prohibited without prior written permission. See the LICENSE file in the project root.
 */
import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api } from '@/lib/client-api';
import { BRAND, NAV } from './portfolioData';
import { LABELS, CONTACT, THEME, mergeSettings } from './siteSettings';

// Content the admin added lives in the database. A section shows it instead of the built-in
// sample content as soon as it has at least one item of its kind.
const Ctx = createContext({ items: [], content: {}, settings: null, error: null, loaded: false, version: 0, reload: () => {} });
export const usePortfolio = () => useContext(Ctx);

export function PortfolioProvider({ children, admin = false }) {
  const [items, setItems] = useState([]);
  const [content, setContent] = useState({});
  const [settings, setSettings] = useState(null);
  const [error, setError] = useState(null);
  const [loaded, setLoaded] = useState(false);
  const [version, setVersion] = useState(0);

  const reload = useCallback(() => {
    return api(admin ? '/api/admin/portfolio/content' : '/api/portfolio').then((d) => {
      setItems(d.items); setContent(d.content ?? {}); setSettings(d.settings ?? null); setError(null); setVersion((v) => v + 1);
    }).catch(err => { setError(err.message); }).finally(() => setLoaded(true));
  }, [admin]);

  useEffect(() => {
    reload();
  }, [reload]);

  return <Ctx.Provider value={{ items, content, settings, error, loaded, version, reload }}>{children}</Ctx.Provider>;
}

export const useKind = (kind) => usePortfolio().items.filter((i) => i.kind === kind);
/** Admin-edited version of a section, or the built-in default when none was saved. */
export const useSection = (name, fallback) => usePortfolio().content[name] ?? fallback;
export function useBrand() {
  const { content, items, settings } = usePortfolio();
  const brand = { ...BRAND, ...content.brand };
  for (const [key, slot] of [['logo','brand-logo-dark'],['logoLight','brand-logo-light'],['icon','brand-favicon']]) {
    const upload = items.find(i => i.kind === 'screen' && i.title === slot && i.device === 'pc')?.imageUrl;
    brand[key] = upload || brand[key] || BRAND[key];
  }
  brand.appUrl = brand.appUrl || BRAND.appUrl;
  brand.email = brand.email || settings?.contactEmail || '';
  return brand;
}
export const useLabels = () => mergeSettings(LABELS, usePortfolio().content.labels);
export const useContact = () => mergeSettings(CONTACT, usePortfolio().content.contact);
export const useThemeSettings = () => mergeSettings(THEME, usePortfolio().content.theme);
export function useNavigation() {
  const labels = useLabels();
  return NAV.map(([id, label]) => [id, labels.navigation[id] || label]);
}
/** Image sources for one screenshot, uploaded one first, then the file in /public/portfolio/screens. */
export function useShotSrcs(shot, device) {
  const up = usePortfolio().items.find((i) => i.kind === 'screen' && i.title === shot && i.device === device);
  return [...(up ? [up.imageUrl] : []), `/portfolio/screens/${shot}-${device}.png`, `/portfolio/screens/${shot}.png`];
}
