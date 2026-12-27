import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { ITEMS } from '../data/items';
import {
  INK_SET_LOCALIZATION,
  ITEM_LOCALIZATION_BY_ID,
} from '../data/itemLocalization';
import type { ItemData } from '../data/types';

export type ItemLanguage = 'pt' | 'en';

const STORAGE_KEY = 'ob-item-lang';

interface ItemLanguageContextValue {
  lang: ItemLanguage;
  setLang: (next: ItemLanguage) => void;
  formatItemName: (item: Pick<ItemData, 'id' | 'name'>) => string;
  getAltItemName: (item: Pick<ItemData, 'id' | 'name'>) => string | null;
  formatItemNameByString: (raw?: string) => string;
  formatInkSet: (setName?: string) => string;
}

const ITEMS_BY_NORMALIZED_NAME = new Map<string, ItemData>();
ITEMS.forEach((item) => {
  ITEMS_BY_NORMALIZED_NAME.set(item.name.trim().toLowerCase(), item);
  const loc = ITEM_LOCALIZATION_BY_ID[item.id];
  if (loc) {
    ITEMS_BY_NORMALIZED_NAME.set(loc.pt.trim().toLowerCase(), item);
    ITEMS_BY_NORMALIZED_NAME.set(loc.en.trim().toLowerCase(), item);
  }
});

function resolvePair(item: Pick<ItemData, 'id' | 'name'>) {
  return ITEM_LOCALIZATION_BY_ID[item.id];
}

const defaultCtx: ItemLanguageContextValue = {
  lang: 'pt',
  setLang: () => {},
  formatItemName: (item) => resolvePair(item)?.pt ?? item.name,
  getAltItemName: (item) => {
    const pair = resolvePair(item);
    if (!pair || pair.pt === pair.en) return null;
    return pair.en;
  },
  formatItemNameByString: (raw) => {
    if (!raw) return '';
    const found = ITEMS_BY_NORMALIZED_NAME.get(raw.trim().toLowerCase());
    if (found) return resolvePair(found)?.pt ?? found.name;
    const ink = INK_SET_LOCALIZATION[raw.trim()];
    if (ink) return ink.pt;
    return raw;
  },
  formatInkSet: (setName) => {
    if (!setName) return '';
    return INK_SET_LOCALIZATION[setName.trim()]?.pt ?? setName;
  },
};

const ItemLanguageContext = createContext<ItemLanguageContextValue>(defaultCtx);

export const ItemLanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [lang, setLangState] = useState<ItemLanguage>(() => {
    if (typeof window === 'undefined') return 'pt';
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved === 'en' ? 'en' : 'pt';
    } catch {
      return 'pt';
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const value = useMemo<ItemLanguageContextValue>(
    () => ({
      lang,
      setLang: setLangState,
      formatItemName: (item) => {
        const pair = resolvePair(item);
        if (!pair) return item.name;
        return lang === 'pt' ? pair.pt : pair.en;
      },
      getAltItemName: (item) => {
        const pair = resolvePair(item);
        if (!pair || pair.pt === pair.en) return null;
        return lang === 'pt' ? pair.en : pair.pt;
      },
      formatItemNameByString: (raw) => {
        if (!raw) return '';
        const trimmed = raw.trim();
        const found = ITEMS_BY_NORMALIZED_NAME.get(trimmed.toLowerCase());
        if (found) {
          const pair = resolvePair(found);
          return pair ? (lang === 'pt' ? pair.pt : pair.en) : found.name;
        }
        const ink = INK_SET_LOCALIZATION[trimmed];
        if (ink) return lang === 'pt' ? ink.pt : ink.en;
        return raw;
      },
      formatInkSet: (setName) => {
        if (!setName) return '';
        const ink = INK_SET_LOCALIZATION[setName.trim()];
        if (!ink) return setName;
        return lang === 'pt' ? ink.pt : ink.en;
      },
    }),
    [lang]
  );

  return (
    <ItemLanguageContext.Provider value={value}>
      {children}
    </ItemLanguageContext.Provider>
  );
};

export function useItemLanguage() {
  return useContext(ItemLanguageContext);
}
