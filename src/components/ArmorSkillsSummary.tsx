import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Flame, Shield, Sparkles, Swords, ThumbsUp } from 'lucide-react';
import {
  computeBuildStatHighlights,
  formatEquipmentSkillName,
  type ComputedSkillTotal,
  type EquipmentSkillKind,
} from '../data/equipmentSkills';
import { useItemLanguage } from '../lib/itemLanguage';

interface ArmorSkillsSummaryProps {
  skills: ComputedSkillTotal[];
  title?: string;
  compact?: boolean;
}

function SkillIcon({ kind }: { kind: EquipmentSkillKind }) {
  switch (kind) {
    case 'elemental':
      return <Flame className="w-3.5 h-3.5 text-[#d96b27] dark:text-[#f5975d] shrink-0" />;
    case 'offensive':
      return <Swords className="w-3.5 h-3.5 text-[#b56a0e] dark:text-[#f0b65e] shrink-0" />;
    case 'defensive':
      return <Shield className="w-3.5 h-3.5 text-[#1c6a9e] dark:text-[#6bb8e8] shrink-0" />;
    default:
      return <Sparkles className="w-3.5 h-3.5 text-[#6f6960] dark:text-[#b5b0a6] shrink-0" />;
  }
}

export const ArmorSkillsSummary: React.FC<ArmorSkillsSummaryProps> = ({
  skills,
  title = 'Informações da Habilidade',
  compact = false,
}) => {
  const { lang } = useItemLanguage();
  const [expandedName, setExpandedName] = useState<string | null>(() =>
    skills[0]?.meta.levels ? skills[0].name : null
  );

  const highlights = useMemo(
    () => computeBuildStatHighlights(skills, lang),
    [skills, lang]
  );

  if (skills.length === 0) {
    return (
      <div className="p-4 rounded-xl bg-white dark:bg-[#0e0f11]/60 border border-black/[0.08] dark:border-white/[0.08] space-y-1.5">
        <div className="text-sm font-bold text-[#1a1815] dark:text-[#f2eee7]">
          {title}
        </div>
        <p className="text-xs text-[#6f6960] dark:text-[#9d988f]">
          Selecione peças nos 5 slots de armadura acima para somar automaticamente o nível de cada habilidade (ex: Mais dano de fogo Nv. 7/7, Elemento Crítico Nv. 3/3) e ver os bônus de dano elemental e afinidade.
        </p>
      </div>
    );
  }

  return (
    <div className="p-4 rounded-xl bg-white dark:bg-[#0e0f11]/60 border border-[#b56a0e]/35 space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-bold text-[#1a1815] dark:text-[#f2eee7]">
            {title}
          </h4>
          <p className="text-[11px] text-[#6f6960] dark:text-[#9d988f]">
            Soma das 5 peças equipadas + bônus de 2 peças ativos. Toque em uma habilidade para ver fontes e níveis.
          </p>
        </div>
        <span className="text-[11px] font-mono tabular-nums font-semibold text-[#b56a0e] dark:text-[#f0b65e]">
          {skills.filter((s) => s.isMaxed).length} no máx. · {skills.length} ativas
        </span>
      </div>

      {/* Stat Highlights Strip (Dano Elemental +% / Bônus de Afinidade / Crítico) */}
      {highlights.length > 0 && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
          {highlights.map((h) => (
            <div
              key={h.label}
              className="p-2.5 rounded-lg bg-[#faf8f4] dark:bg-[#15171b] border border-black/[0.07] dark:border-white/[0.08] space-y-0.5"
            >
              <div className="text-[10px] font-medium text-[#6f6960] dark:text-[#9d988f] truncate">
                {h.label}
              </div>
              <div
                className={`text-sm font-mono font-bold tabular-nums ${
                  h.tone === 'element'
                    ? 'text-[#c25d1f] dark:text-[#f5975d]'
                    : h.tone === 'affinity'
                    ? 'text-[#b56a0e] dark:text-[#f0b65e]'
                    : h.tone === 'defense'
                    ? 'text-[#1c6a9e] dark:text-[#6bb8e8]'
                    : 'text-[#1a1815] dark:text-[#f2eee7]'
                }`}
              >
                {h.value}
              </div>
              {h.sublabel && (
                <div className="text-[10px] text-[#7d776e] dark:text-[#8d887f] truncate">
                  {h.sublabel}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <div className={`grid grid-cols-1 ${compact ? 'md:grid-cols-2' : 'sm:grid-cols-2'} gap-2.5`}>
        {skills.map((skill) => {
          const isOpen = expandedName === skill.name;
          const displayName = formatEquipmentSkillName(skill.name, lang);
          const altName =
            lang === 'pt' && skill.meta.pt ? skill.meta.en : skill.meta.pt ?? null;
          const pct = Math.min(100, Math.round((skill.level / skill.maxLevel) * 100));
          const activeLevelText = skill.meta.levels?.[skill.level];

          return (
            <div
              key={skill.name}
              className={`rounded-lg border transition-colors ${
                skill.isMaxed
                  ? 'border-[#b56a0e]/50 bg-[#b56a0e]/[0.07] dark:bg-[#f0b65e]/[0.07]'
                  : 'border-black/[0.08] dark:border-white/[0.08] bg-[#faf8f4] dark:bg-[#15171b]'
              }`}
            >
              <button
                type="button"
                onClick={() => setExpandedName(isOpen ? null : skill.name)}
                className="w-full text-left p-3 space-y-2 cursor-pointer"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2 min-w-0">
                    <div className="mt-0.5 p-1 rounded bg-black/[0.05] dark:bg-white/[0.07]">
                      <SkillIcon kind={skill.meta.kind} />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-[#1a1815] dark:text-[#f2eee7] truncate">
                          {displayName}
                        </span>
                        {skill.isMaxed && (
                          <ThumbsUp
                            className="w-3 h-3 text-[#b56a0e] dark:text-[#f0b65e] shrink-0"
                            aria-label="Nível máximo"
                          />
                        )}
                      </div>
                      {altName && (
                        <div className="text-[10px] text-[#7d776e] dark:text-[#8d887f] truncate">
                          {altName}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <span
                      className={`text-xs font-mono tabular-nums font-bold ${
                        skill.isMaxed
                          ? 'text-[#b56a0e] dark:text-[#f0b65e]'
                          : 'text-[#1a1815] dark:text-[#e6e1d8]'
                      }`}
                    >
                      Nv. {skill.level}/{skill.maxLevel}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-3.5 h-3.5 text-[#6f6960] dark:text-[#9d988f]" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5 text-[#6f6960] dark:text-[#9d988f]" />
                    )}
                  </div>
                </div>

                <div className="h-1.5 w-full rounded-full bg-black/[0.08] dark:bg-white/[0.1] overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      skill.isMaxed
                        ? 'bg-[#d96b27] dark:bg-[#f0b65e]'
                        : 'bg-[#d96b27]/75 dark:bg-[#d96b27]'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>

                <div className="flex items-center justify-between gap-2 text-[10px]">
                  <span className="text-[#5d574e] dark:text-[#a6a198] truncate">
                    {activeLevelText || skill.meta.description}
                  </span>
                  {skill.overflow > 0 && (
                    <span className="font-mono font-semibold text-[#c24136] dark:text-[#ff9c92] shrink-0">
                      +{skill.overflow} excedente
                    </span>
                  )}
                </div>
              </button>

              {isOpen && (
                <div className="px-3 pb-3 pt-2 border-t border-black/[0.06] dark:border-white/[0.06] space-y-2.5 text-[11px]">
                  <p className="text-[#3a3630] dark:text-[#d8d3ca] leading-snug">
                    {skill.meta.description}
                  </p>

                  <div className="text-[10px] text-[#6f6960] dark:text-[#9d988f]">
                    <strong>Fontes na build:</strong>{' '}
                    {skill.sources.map((s) => `${s.label} (+${s.points})`).join(' · ')}
                  </div>

                  {skill.meta.levels && (
                    <div className="space-y-1 pt-1">
                      <div className="text-[10px] font-semibold text-[#b56a0e] dark:text-[#f0b65e]">
                        Efeito por nível
                      </div>
                      {Object.entries(skill.meta.levels).map(([lvlStr, text]) => {
                        const lvl = Number(lvlStr);
                        const isCurrent = lvl === skill.level;
                        return (
                          <div
                            key={lvl}
                            className={`flex items-start gap-2 px-2 py-1 rounded text-[10px] leading-snug ${
                              isCurrent
                                ? 'bg-[#1c7c54]/15 text-[#145338] dark:text-[#8ce6ba] font-semibold border border-[#1c7c54]/30'
                                : lvl < skill.level
                                ? 'text-[#7d776e] dark:text-[#7c776f]'
                                : 'text-[#5d574e] dark:text-[#9d988f]'
                            }`}
                          >
                            <span className="font-mono shrink-0 w-9">Nv. {lvl}</span>
                            <span>{text}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
