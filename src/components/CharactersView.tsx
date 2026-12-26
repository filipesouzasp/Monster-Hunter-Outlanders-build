import React, { useMemo, useState } from 'react';
import { BookOpen, Search, X } from 'lucide-react';
import { findBuddyByName } from '../data/buddies';
import { CHARACTERS } from '../data/characters';
import {
  ELEMENT_COLORS,
  ROLE_LABELS,
  type CharacterData,
  type ElementType,
  type RoleType,
} from '../data/types';
import { BuddyCrest, CharacterCrest } from './Artwork';
import { useItemLanguage } from '../lib/itemLanguage';
import { computeArmorSetBonuses } from '../data/armorUtils';
import {
  computeArmorSkillTotals,
  computeRecommendedArmorPieces,
} from '../data/equipmentSkills';
import { ArmorSkillsSummary } from './ArmorSkillsSummary';
import { INSIGHT_SYSTEM_NOTE, getCharacterInsights } from '../data/insights';

interface CharactersViewProps {
  onCreateGuideFor: (character: CharacterData) => void;
  onViewGuidesFor: (characterId: string) => void;
  guideCounts: Record<string, number>;
}

const ROLE_FILTERS: Array<{ value: 'all' | RoleType; label: string }> = [
  { value: 'all', label: 'Todos' },
  { value: 'Assault', label: 'Assalto' },
  { value: 'Disruptor', label: 'Disruptor' },
  { value: 'Support', label: 'Suporte' },
  { value: 'Flex', label: 'Flexível' },
];

const ELEMENT_FILTERS: Array<'Todos' | ElementType> = [
  'Todos',
  'Fogo',
  'Água',
  'Raio',
  'Gelo',
  'Dragão',
];

export const CharactersView: React.FC<CharactersViewProps> = ({
  onCreateGuideFor,
  onViewGuidesFor,
  guideCounts,
}) => {
  const { lang, formatItemNameByString, formatInkSet } = useItemLanguage();
  const [roleFilter, setRoleFilter] = useState<'all' | RoleType>('all');
  const [elementFilter, setElementFilter] = useState<'Todos' | ElementType>('Todos');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<CharacterData | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return CHARACTERS.filter((char) => {
      if (roleFilter !== 'all' && char.role !== roleFilter) return false;
      if (elementFilter !== 'Todos' && char.element !== elementFilter) return false;
      if (!q) return true;
      return (
        char.name.toLowerCase().includes(q) ||
        char.weapon.toLowerCase().includes(q) ||
        (char.buddy ?? '').toLowerCase().includes(q) ||
        char.summary.toLowerCase().includes(q) ||
        char.element.toLowerCase().includes(q)
      );
    });
  }, [roleFilter, elementFilter, search]);

  const selectedBuddy = selected ? findBuddyByName(selected.buddy) : undefined;
  const selectedInsights = selected ? getCharacterInsights(selected.id) : undefined;

  const selectedMetaPieces = useMemo(
    () => (selected ? computeRecommendedArmorPieces(selected.recommendedArmor) : []),
    [selected]
  );

  const selectedMetaBonuses = useMemo(
    () => (selectedMetaPieces.length > 0 ? computeArmorSetBonuses(selectedMetaPieces) : []),
    [selectedMetaPieces]
  );

  const selectedMetaSkills = useMemo(
    () =>
      selectedMetaPieces.length > 0
        ? computeArmorSkillTotals(selectedMetaPieces, selectedMetaBonuses)
        : [],
    [selectedMetaPieces, selectedMetaBonuses]
  );

  return (
    <section className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-black/[0.08] dark:border-white/[0.08] pb-6">
        <div className="space-y-2 max-w-2xl">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1a1815] dark:text-[#f2eee7] headline-balance">
            Personagens, passivas, skills e pet ideal
          </h2>
          <p className="text-sm sm:text-base text-[#5d574e] dark:text-[#a6a198] leading-relaxed">
            Todos os {CHARACTERS.length} personagens com arma exata travada, elemento, função, skills completas e o Pet/Buddy recomendado (Palico, Rutaco ou Trillan).
          </p>
        </div>

        <div className="relative w-full lg:w-72 shrink-0">
          <Search className="w-4 h-4 text-[#7d776e] dark:text-[#8d887f] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar nome, arma ou pet..."
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-white dark:bg-[#15171b] border border-black/[0.12] dark:border-white/[0.1] rounded-lg text-[#1a1815] dark:text-[#f2eee7] placeholder:text-[#8d877d] focus:outline-none focus:border-[#d96b27]"
          />
        </div>
      </div>

      {/* Filter toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-1 p-1 bg-[#eae5dc] dark:bg-[#15171b] rounded-lg overflow-x-auto max-w-full">
          {ROLE_FILTERS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setRoleFilter(opt.value)}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                roleFilter === opt.value
                  ? 'bg-[#d96b27] text-white'
                  : 'text-[#5d574e] dark:text-[#a6a198] hover:text-[#1a1815] dark:hover:text-[#f2eee7]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 p-1 bg-[#eae5dc] dark:bg-[#15171b] rounded-lg overflow-x-auto max-w-full">
          {ELEMENT_FILTERS.map((el) => (
            <button
              key={el}
              type="button"
              onClick={() => setElementFilter(el)}
              className={`px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                elementFilter === el
                  ? 'bg-white dark:bg-[#252830] text-[#1a1815] dark:text-[#f2eee7] shadow-sm'
                  : 'text-[#5d574e] dark:text-[#a6a198] hover:text-[#1a1815] dark:hover:text-[#f2eee7]'
              }`}
            >
              {el}
            </button>
          ))}
        </div>
      </div>

      {/* Clean Crest-Based Roster Grid (no fake/copyrighted art) */}
      {filtered.length === 0 ? (
        <div className="py-16 text-center border border-black/[0.08] dark:border-white/[0.08] rounded-xl bg-white dark:bg-[#15171b]/60">
          <p className="text-sm text-[#5d574e] dark:text-[#a6a198]">
            Nenhum personagem encontrado para esse filtro.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((char) => {
            const elColor = ELEMENT_COLORS[char.element];
            const count = guideCounts[char.id] || 0;
            return (
              <article
                key={char.id}
                onClick={() => setSelected(char)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelected(char);
                  }
                }}
                className="group flex flex-col gap-3 p-5 rounded-xl bg-white dark:bg-[#15171b] border border-black/[0.08] dark:border-white/[0.08] hover:border-[#d96b27]/50 dark:hover:border-white/25 transition-colors cursor-pointer text-left"
              >
                <div className="flex items-start gap-3.5">
                  <CharacterCrest character={char} compact className="w-12 h-12 rounded-lg shrink-0" />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#6f6960] dark:text-[#9d988f]">
                      <span className={elColor.text}>{char.element}</span>
                      <span aria-hidden="true">·</span>
                      <span>{char.rarity}</span>
                      {char.isNewS1 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#b56a0e] dark:text-[#f0b65e]">Novo T1</span>
                        </>
                      )}
                    </div>
                    <h3 className="mt-0.5 font-display text-2xl font-bold text-[#1a1815] dark:text-[#f2eee7]">
                      {char.name}
                    </h3>
                    <p className="text-xs text-[#5d574e] dark:text-[#a6a198]">
                      {char.weapon} · {ROLE_LABELS[char.role]}
                    </p>
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-[#4f4a42] dark:text-[#b5b0a6] line-clamp-2 flex-1">
                  {char.summary}
                </p>

                <div className="text-[11px] text-[#6f6960] dark:text-[#9d988f] truncate">
                  <span className="text-[#1a1815] dark:text-[#e6e1d8] font-medium">Set: </span>
                  {char.recommendedArmor}
                  {char.buddy ? ` · Pet: ${char.buddy}` : ''}
                </div>

                <div className="pt-3 border-t border-black/[0.06] dark:border-white/[0.06] flex items-center justify-between text-xs text-[#6f6960] dark:text-[#9d988f]">
                  <span className="tabular-nums">
                    {count} {count === 1 ? 'build' : 'builds'}
                  </span>
                  <span className="text-[#c25d1f] dark:text-[#f08b49] font-medium group-hover:underline">
                    Ver skills e pet
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Character Detail Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 sm:p-6"
          onClick={() => setSelected(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#faf8f4] dark:bg-[#15171b] border border-black/[0.1] dark:border-white/[0.12] rounded-2xl p-6 sm:p-8 space-y-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-black/[0.08] dark:border-white/[0.08] pb-6">
              <div className="flex items-start gap-4">
                <CharacterCrest character={selected} compact className="w-16 h-16 rounded-xl shrink-0" />
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#6f6960] dark:text-[#9d988f]">
                    <span className={ELEMENT_COLORS[selected.element].text}>
                      {selected.element}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{selected.rarity}</span>
                    <span aria-hidden="true">·</span>
                    <span>{ROLE_LABELS[selected.role]}</span>
                  </div>
                  <h2 className="mt-1 font-display text-4xl font-bold text-[#1a1815] dark:text-[#f2eee7]">
                    {selected.name}
                  </h2>
                  <p className="text-sm text-[#5d574e] dark:text-[#a6a198]">
                    {selected.title} · Arma fixa: <strong>{selected.weapon}</strong>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Fechar"
                className="p-2 rounded-lg text-[#6f6960] dark:text-[#9d988f] hover:text-[#1a1815] dark:hover:text-[#f2eee7] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <p className="text-sm leading-relaxed text-[#3a3630] dark:text-[#cfc9bf]">
                {selected.summary}
              </p>
              <p className="text-sm leading-relaxed text-[#5d574e] dark:text-[#a6a198]">
                <strong className="text-[#1a1815] dark:text-[#f2eee7]">Mecânica principal: </strong>
                {selected.coreMechanic}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  const target = selected;
                  setSelected(null);
                  onCreateGuideFor(target);
                }}
                className="px-5 py-2.5 text-sm font-medium bg-[#d96b27] text-white rounded-lg hover:bg-[#c25d1f] cursor-pointer"
              >
                Criar build de {selected.name}
              </button>
              <button
                type="button"
                onClick={() => {
                  const id = selected.id;
                  setSelected(null);
                  onViewGuidesFor(id);
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium bg-[#eae5dc] dark:bg-[#22252c] text-[#1a1815] dark:text-[#f2eee7] rounded-lg cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                Ver builds ({guideCounts[selected.id] || 0})
              </button>
            </div>

            {/* Passives & Skills */}
            <div className="space-y-4">
              <h3 className="font-display text-2xl font-bold text-[#1a1815] dark:text-[#f2eee7]">
                Passivas
              </h3>
              <div className="divide-y divide-black/[0.06] dark:divide-white/[0.06] border-t border-b border-black/[0.08] dark:border-white/[0.08]">
                {selected.passives.map((p) => (
                  <div key={p.name} className="py-3.5 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6">
                    <span className="sm:w-56 shrink-0 text-sm font-semibold text-[#b56a0e] dark:text-[#f0b65e]">
                      {p.name}
                    </span>
                    <p className="text-sm text-[#4f4a42] dark:text-[#b5b0a6] leading-relaxed">
                      {p.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-display text-2xl font-bold text-[#1a1815] dark:text-[#f2eee7]">
                Skills, Ultimate e Esquadrão
              </h3>
              <div className="divide-y divide-black/[0.06] dark:divide-white/[0.06] border-t border-b border-black/[0.08] dark:border-white/[0.08]">
                {selected.skills.map((sk) => (
                  <div key={sk.name} className="py-3.5 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6">
                    <div className="sm:w-56 shrink-0">
                      <div className="text-sm font-semibold text-[#1a1815] dark:text-[#f2eee7]">
                        {sk.name}
                      </div>
                      <div className="text-xs text-[#6f6960] dark:text-[#9d988f] mt-0.5 tabular-nums">
                        {sk.type}
                        {sk.cooldown ? ` · Recarga ${sk.cooldown}` : ''}
                      </div>
                    </div>
                    <p className="text-sm text-[#4f4a42] dark:text-[#b5b0a6] leading-relaxed">
                      {sk.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Percepções (Insights) */}
            {selectedInsights && (
              <div className="p-5 rounded-xl bg-white dark:bg-[#0e0f11]/60 border border-[#b56a0e]/35 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-2xl font-bold text-[#1a1815] dark:text-[#f2eee7]">
                        Percepções (Insights)
                      </h3>
                      <span
                        className={`px-2 py-0.5 text-[10px] font-semibold rounded border ${
                          selectedInsights.priority === 'Alta'
                            ? 'border-[#d96b27]/40 bg-[#d96b27]/12 text-[#c25d1f] dark:text-[#f5975d]'
                            : selectedInsights.priority === 'Média'
                            ? 'border-[#b56a0e]/35 bg-[#b56a0e]/10 text-[#8a4f08] dark:text-[#f0b65e]'
                            : 'border-black/[0.12] dark:border-white/[0.15] bg-black/[0.04] dark:bg-white/[0.06] text-[#5d574e] dark:text-[#b5b0a6]'
                        }`}
                      >
                        Prioridade {selectedInsights.priority}
                      </span>
                    </div>
                    <p className="text-xs text-[#5d574e] dark:text-[#a6a198] leading-relaxed">
                      {selectedInsights.investmentSummary}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {selectedInsights.nodes.map((node) => (
                    <div
                      key={node.name}
                      className="p-3.5 rounded-lg bg-[#faf8f4] dark:bg-[#15171b] border border-black/[0.07] dark:border-white/[0.08] space-y-1.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="text-xs font-bold text-[#1a1815] dark:text-[#f2eee7] leading-snug">
                          {node.name}
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          {node.cost && (
                            <span className="text-[10px] font-mono tabular-nums font-semibold text-[#c25d1f] dark:text-[#f08b49]">
                              {node.cost} pts
                            </span>
                          )}
                          <span className="text-[10px] text-[#6f6960] dark:text-[#9d988f]">
                            {node.role}
                          </span>
                        </div>
                      </div>
                      <p className="text-[11px] text-[#4f4a42] dark:text-[#b5b0a6] leading-snug">
                        {node.effect}
                      </p>
                    </div>
                  ))}
                </div>

                <p className="text-[11px] text-[#7d776e] dark:text-[#8d887f] leading-relaxed">
                  {INSIGHT_SYSTEM_NOTE}
                </p>
              </div>
            )}

            {/* Recommended Buddy / Pet */}
            {selectedBuddy && (
              <div className="p-5 rounded-xl bg-white dark:bg-[#0e0f11]/60 border border-[#d96b27]/30 space-y-3">
                <div className="flex items-start gap-3.5">
                  <BuddyCrest buddy={selectedBuddy} />
                  <div>
                    <div className="text-xs font-semibold text-[#b56a0e] dark:text-[#f0b65e]">
                      Pet / Buddy Ideal · {selectedBuddy.species} ({selectedBuddy.rarity})
                    </div>
                    <h4 className="font-display text-2xl font-bold text-[#1a1815] dark:text-[#f2eee7]">
                      {selectedBuddy.name}
                    </h4>
                  </div>
                </div>
                <p className="text-xs text-[#3a3630] dark:text-[#d8d3ca] leading-relaxed">
                  <strong>{selectedBuddy.corePassiveName}:</strong> {selectedBuddy.corePassiveDescription}
                </p>
                {selectedBuddy.skills.map((sk) => (
                  <p key={sk.name} className="text-xs text-[#5d574e] dark:text-[#a6a198] leading-relaxed">
                    <strong className="text-[#1a1815] dark:text-[#f2eee7]">{sk.name} ({sk.type}):</strong>{' '}
                    {sk.description}
                  </p>
                ))}
                <p className="text-xs text-[#5d574e] dark:text-[#a6a198] leading-relaxed">
                  <strong className="text-[#c25d1f] dark:text-[#f08b49]">
                    Ultimate ({selectedBuddy.ultimateName}):
                  </strong>{' '}
                  {selectedBuddy.ultimateDescription}
                </p>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <h3 className="font-display text-xl font-bold text-[#1a1815] dark:text-[#f2eee7]">
                  Composição meta ({lang === 'pt' ? 'PT-BR' : 'EN'})
                </h3>
                <dl className="space-y-2.5 text-sm">
                  <div className="flex justify-between gap-4 border-b border-black/[0.06] dark:border-white/[0.06] pb-2">
                    <dt className="text-[#6f6960] dark:text-[#9d988f]">Arma</dt>
                    <dd className="text-[#1a1815] dark:text-[#f2eee7] text-right">{selected.recommendedWeapon}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-black/[0.06] dark:border-white/[0.06] pb-2">
                    <dt className="text-[#6f6960] dark:text-[#9d988f]">Armadura</dt>
                    <dd className="text-[#1a1815] dark:text-[#f2eee7] text-right">{selected.recommendedArmor}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-black/[0.06] dark:border-white/[0.06] pb-2">
                    <dt className="text-[#6f6960] dark:text-[#9d988f]">Visage Core</dt>
                    <dd className="text-[#1a1815] dark:text-[#f2eee7] text-right">
                      {formatItemNameByString(selected.recommendedVisage)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-black/[0.06] dark:border-white/[0.06] pb-2">
                    <dt className="text-[#6f6960] dark:text-[#9d988f]">Set Visage</dt>
                    <dd className="text-[#b56a0e] dark:text-[#f0b65e] text-right font-medium">
                      {formatInkSet(selected.recommendedVisageSet)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#6f6960] dark:text-[#9d988f]">Esquadrão</dt>
                    <dd className="text-[#1a1815] dark:text-[#f2eee7] text-right">
                      {selected.idealSquadmates.join(', ')}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-xl font-bold text-[#1a1815] dark:text-[#f2eee7]">
                  Dicas de combate
                </h3>
                <ul className="space-y-2 text-sm text-[#4f4a42] dark:text-[#b5b0a6] leading-relaxed list-disc pl-5">
                  {selected.playstyleTips.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
              </div>
            </div>

            {selectedMetaSkills.length > 0 && (
              <ArmorSkillsSummary
                skills={selectedMetaSkills}
                title={`Informações da Habilidade · Build Meta (${selected.name})`}
                compact
              />
            )}
          </div>
        </div>
      )}
    </section>
  );
};
