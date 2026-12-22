import React, { createContext, useContext, useCallback, useMemo, useEffect } from 'react';
import { oPt } from '../data/i18nPt';

type Locale = 'pt';

interface I18nContextType {
  locale: Locale;
  t: (key: string, replacements?: Record<string, string | number>) => string;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

const fnGetNestedTranslation = (oObj: unknown, sKey: string): string | undefined => {
  return sKey.split('.').reduce<unknown>((o, i) => (o && typeof o === 'object' ? (o as Record<string, unknown>)[i] : undefined), oObj) as string | undefined;
};

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children: oChildren }) => {
  useEffect(() => {
    document.documentElement.lang = 'pt-BR';
  }, []);

  const fnT = useCallback((sKey: string, oReplacements?: Record<string, string | number>): string => {
    let sTranslation = fnGetNestedTranslation(oPt, sKey) || sKey;
    if (oReplacements) {
      Object.keys(oReplacements).forEach(sRKey => {
        sTranslation = sTranslation.replace(`{{${sRKey}}}`, String(oReplacements[sRKey]));
      });
    }
    return sTranslation;
  }, []);

  const oValue = useMemo<I18nContextType>(() => ({
    locale: 'pt',
    t: fnT,
  }), [fnT]);

  return (
    <I18nContext.Provider value={oValue}>
      {oChildren}
    </I18nContext.Provider>
  );
};

export const useI18n = (): I18nContextType => {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
};
