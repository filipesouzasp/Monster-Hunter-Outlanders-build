import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { PATCH_UPDATES } from '../data/patches';
import type { PatchUpdate } from '../data/types';

const CATEGORIES: Array<'Todas' | PatchUpdate['category']> = [
  'Todas',
  'Temporada',
  'Economia',
  'Balanceamento',
  'Lançamento',
];

export const UpdatesView: React.FC = () => {
  const [filter, setFilter] = useState<'Todas' | PatchUpdate['category']>('Todas');
  const [expandedId, setExpandedId] = useState<string>(PATCH_UPDATES[0].id);

  const filtered = useMemo(() => {
    if (filter === 'Todas') return PATCH_UPDATES;
    return PATCH_UPDATES.filter((p) => p.category === filter);
  }, [filter]);

  return (
    <section className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-black/[0.08] dark:border-white/[0.08] pb-6">
        <div className="space-y-2 max-w-2xl">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1a1815] dark:text-[#f2eee7] headline-balance">
            Atualizações e notas de patch
          </h2>
          <p className="text-sm sm:text-base text-[#5d574e] dark:text-[#a6a198] leading-relaxed">
            Histórico completo das mudanças de Monster Hunter Outlanders desde o lançamento global em outubro de 2026 até a Temporada 1 (Molten Sun &amp; Spark of Blue).
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-[#eae5dc] dark:bg-[#15171b] rounded-lg overflow-x-auto max-w-full shrink-0">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === cat
                  ? 'bg-[#d96b27] text-white'
                  : 'text-[#5d574e] dark:text-[#a6a198] hover:text-[#1a1815] dark:hover:text-[#f2eee7]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Key numbers strip for current season */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-xl bg-white dark:bg-[#15171b] border border-black/[0.08] dark:border-white/[0.08]">
          <div className="text-xs text-[#6f6960] dark:text-[#9d988f]">Temporada atual</div>
          <div className="mt-1 font-display text-2xl font-bold text-[#1a1815] dark:text-[#f2eee7]">
            Temporada 1
          </div>
          <div className="mt-0.5 text-xs text-[#b56a0e] dark:text-[#f0b65e]">Molten Sun &amp; Spark of Blue</div>
        </div>
        <div className="p-5 rounded-xl bg-white dark:bg-[#15171b] border border-black/[0.08] dark:border-white/[0.08]">
          <div className="text-xs text-[#6f6960] dark:text-[#9d988f]">Novo limite de arma</div>
          <div className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#1a1815] dark:text-[#f2eee7]">
            R15 → R17
          </div>
          <div className="mt-0.5 text-xs text-[#5d574e] dark:text-[#a6a198]">Progressão atualizada</div>
        </div>
        <div className="p-5 rounded-xl bg-white dark:bg-[#15171b] border border-black/[0.08] dark:border-white/[0.08]">
          <div className="text-xs text-[#6f6960] dark:text-[#9d988f]">Reembolso por Cristal</div>
          <div className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#1a1815] dark:text-[#f2eee7]">
            20.000 Zenny
          </div>
          <div className="mt-0.5 text-xs text-[#5d574e] dark:text-[#a6a198]">Sem teto máximo</div>
        </div>
        <div className="p-5 rounded-xl bg-white dark:bg-[#15171b] border border-black/[0.08] dark:border-white/[0.08]">
          <div className="text-xs text-[#6f6960] dark:text-[#9d988f]">Compensação T1</div>
          <div className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#1a1815] dark:text-[#f2eee7]">
            300 Rutacoins
          </div>
          <div className="mt-0.5 text-xs text-[#5d574e] dark:text-[#a6a198]">+ 50.000 Zenny no correio</div>
        </div>
      </div>

      {/* Patch timeline */}
      <div className="divide-y divide-black/[0.08] dark:divide-white/[0.08] border-t border-b border-black/[0.08] dark:border-white/[0.08]">
        {filtered.map((patch) => {
          const isOpen = expandedId === patch.id;
          return (
            <article key={patch.id} className="py-6">
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? '' : patch.id)}
                className="w-full text-left flex items-start justify-between gap-6 group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d96b27] rounded-lg"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#6f6960] dark:text-[#9d988f]">
                    <span className="font-mono tabular-nums text-[#1a1815] dark:text-[#f2eee7]">{patch.date}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#b56a0e] dark:text-[#f0b65e]">{patch.version}</span>
                    <span aria-hidden="true">·</span>
                    <span>{patch.category}</span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#1a1815] dark:text-[#f2eee7] group-hover:text-[#c25d1f] dark:group-hover:text-[#f08b49] transition-colors">
                    {patch.title}
                  </h3>
                  <p className="text-sm text-[#4f4a42] dark:text-[#b5b0a6] max-w-3xl leading-relaxed">
                    {patch.summary}
                  </p>
                </div>

                <span className="mt-2 p-2 rounded-lg text-[#5d574e] dark:text-[#9d988f] group-hover:text-[#1a1815] dark:group-hover:text-[#f2eee7] bg-[#eae5dc] dark:bg-[#15171b] shrink-0">
                  {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </span>
              </button>

              {isOpen && (
                <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 pt-5 border-t border-black/[0.06] dark:border-white/[0.06]">
                  <div className="lg:col-span-4 space-y-3">
                    <h4 className="text-xs font-semibold text-[#1a1815] dark:text-[#f2eee7]">
                      Principais destaques
                    </h4>
                    <ul className="space-y-2 text-sm text-[#3a3630] dark:text-[#cfc9bf] list-disc pl-5">
                      {patch.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-8 space-y-6">
                    {patch.sections.map((sec) => (
                      <div key={sec.heading} className="space-y-2.5">
                        <h4 className="text-xs font-semibold text-[#b56a0e] dark:text-[#f0b65e]">
                          {sec.heading}
                        </h4>
                        <ul className="space-y-2 text-sm text-[#4f4a42] dark:text-[#b5b0a6] leading-relaxed list-disc pl-5">
                          {sec.items.map((line) => (
                            <li key={line}>{line}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
};
