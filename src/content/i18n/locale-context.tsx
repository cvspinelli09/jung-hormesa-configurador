'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

import { pt, type Dictionary } from '@/content/i18n/pt';
import { en } from '@/content/i18n/en';

export type Locale = 'pt' | 'en';

const DICTIONARIES: Record<Locale, Dictionary> = { pt, en };
const STORAGE_KEY = 'jh-locale';

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Dictionary;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

/**
 * i18n do Beta v1 — sem roteamento por locale (sem `/en/`), escopo limitado a
 * `/explorar` e `/tecnologias/[slug]` + header. Persistido em localStorage; PT é sempre o
 * default de renderização no servidor/primeira pintura, para não haver mismatch de hydration —
 * a preferência salva é aplicada logo após montar no cliente.
 */
export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('pt');

  useEffect(() => {
    // Sincronização única com um sistema externo (localStorage) na montagem — não pode ser lida
    // durante o render no servidor, então o valor salvo só pode ser aplicado aqui.
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'pt' || stored === 'en') {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLocaleState(stored);
    }
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  }, []);

  const value = useMemo<LocaleContextValue>(
    () => ({ locale, setLocale, t: DICTIONARIES[locale] }),
    [locale, setLocale]
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error('useLocale precisa estar dentro de <LocaleProvider>.');
  }
  return ctx;
}

/** Atalho para o dicionário atual — `const t = useT()`. */
export function useT() {
  return useLocale().t;
}
