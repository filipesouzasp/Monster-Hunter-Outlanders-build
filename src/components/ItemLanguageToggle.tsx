import React from 'react';
import { Globe } from 'lucide-react';
import { useItemLanguage } from '../lib/itemLanguage';

interface ItemLanguageToggleProps {
  showLabel?: boolean;
}

export const ItemLanguageToggle: React.FC<ItemLanguageToggleProps> = ({
  showLabel = true,
}) => {
  const { lang, setLang } = useItemLanguage();

  return (
    <div
      className="inline-flex items-center gap-1.5 rounded-lg border border-black/[0.12] dark:border-white/[0.12] bg-white dark:bg-[#15171b] p-0.5 shrink-0"
      role="group"
      aria-label="Idioma dos nomes dos itens"
    >
      {showLabel && (
        <span className="inline-flex items-center gap-1 pl-2 pr-0.5 text-[11px] font-medium text-[#6f6960] dark:text-[#9d988f]">
          <Globe className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Itens:</span>
        </span>
      )}
      <button
        type="button"
        onClick={() => setLang('pt')}
        className={`px-2.5 py-1 text-[11px] font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
          lang === 'pt'
            ? 'bg-[#d96b27] text-white'
            : 'text-[#5d574e] dark:text-[#a6a198] hover:text-[#1a1815] dark:hover:text-[#f2eee7]'
        }`}
      >
        PT-BR
      </button>
      <button
        type="button"
        onClick={() => setLang('en')}
        className={`px-2.5 py-1 text-[11px] font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
          lang === 'en'
            ? 'bg-[#d96b27] text-white'
            : 'text-[#5d574e] dark:text-[#a6a198] hover:text-[#1a1815] dark:hover:text-[#f2eee7]'
        }`}
      >
        EN
      </button>
    </div>
  );
};
