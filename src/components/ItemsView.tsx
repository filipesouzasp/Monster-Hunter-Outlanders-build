import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { BUDDIES } from '../data/buddies';
import { ITEMS } from '../data/items';
import { PIECE_LABELS } from '../data/armorUtils';
import { INK_SET_ITEMS } from '../data/visageUtils';
import {
  ALL_WEAPON_TYPES,
  ELEMENT_COLORS,
  ROLE_LABELS,
  type BuddyData,
  type ItemCategory,
  type ItemData,
  type WeaponClassType,
} from '../data/types';
import { BuddyCrest, ItemEmblem } from './Artwork';
import { useItemLanguage } from '../lib/itemLanguage';
import { ItemLanguageToggle } from './ItemLanguageToggle';

type CatalogTab = 'Todos' | ItemCategory | 'Pets (Buddies)';

const CATEGORY_TABS: CatalogTab[] = [
  'Todos',
  'Armas',
  'Armaduras',
  'Visages',
  'Sets Visage',
  'Pets (Buddies)',
  'Consumíveis',
  'Materiais & Moedas',
];

export const ItemsView: React.FC = () => {
  const [category, setCategory] = useState<CatalogTab>('Armas');
  const [weaponFilter, setWeaponFilter] = useState<'Todas' | WeaponClassType>('Todas');
  const [visageCostFilter, setVisageCostFilter] = useState<'Todos' | 4 | 3 | 2 | 1>('Todos');
  const [visageSetFilter, setVisageSetFilter] = useState<string>('Todos');
  const [search, setSearch] = useState('');
  const { lang, formatItemName, getAltItemName, formatInkSet } = useItemLanguage();
  const [selectedItem, setSelectedItem] = useState<ItemData | null>(null);
  const [selectedBuddy, setSelectedBuddy] = useState<BuddyData | null>(null);

  const filteredItems = useMemo(() => {
    if (category === 'Pets (Buddies)') return [];
    const q = search.trim().toLowerCase();
    return ITEMS.filter((item) => {
      if (category !== 'Todos' && item.category !== category) return false;
      if (category === 'Armas' && weaponFilter !== 'Todas' && item.weaponType !== weaponFilter) {
        return false;
      }
      if (category === 'Visages') {
        if (visageCostFilter !== 'Todos' && item.visageCost !== visageCostFilter) {
          return false;
        }
        if (visageSetFilter !== 'Todos' && item.visageSetName !== visageSetFilter) {
          return false;
        }
      }
      if (!q) return true;
      const locName = formatItemName(item).toLowerCase();
      const altName = (getAltItemName(item) ?? '').toLowerCase();
      const locInk = formatInkSet(item.visageSetName).toLowerCase();
      return (
        item.name.toLowerCase().includes(q) ||
        locName.includes(q) ||
        altName.includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.effect.toLowerCase().includes(q) ||
        item.shortTag.toLowerCase().includes(q) ||
        (item.weaponType ?? '').toLowerCase().includes(q) ||
        (item.weaponSkill ?? '').toLowerCase().includes(q) ||
        (item.visageSetName ?? '').toLowerCase().includes(q) ||
        locInk.includes(q) ||
        (item.visageMainStat ?? '').toLowerCase().includes(q) ||
        (item.visageSubBonus ?? '').toLowerCase().includes(q) ||
        (item.skills ?? []).some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [category, weaponFilter, visageCostFilter, visageSetFilter, search, formatItemName, getAltItemName, formatInkSet]);

  const filteredBuddies = useMemo(() => {
    if (category !== 'Pets (Buddies)' && category !== 'Todos') return [];
    const q = search.trim().toLowerCase();
    return BUDDIES.filter((b) => {
      if (!q) return true;
      return (
        b.name.toLowerCase().includes(q) ||
        b.species.toLowerCase().includes(q) ||
        b.corePassiveDescription.toLowerCase().includes(q) ||
        b.ultimateName.toLowerCase().includes(q) ||
        b.bestFor.some((c) => c.toLowerCase().includes(q))
      );
    });
  }, [category, search]);

  return (
    <section className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-black/[0.08] dark:border-white/[0.08] pb-6">
        <div className="space-y-2 max-w-2xl">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1a1815] dark:text-[#f2eee7] headline-balance">
            Armas, armaduras, Visages e pets
          </h2>
          <p className="text-sm sm:text-base text-[#5d574e] dark:text-[#a6a198] leading-relaxed">
            Consulte todas as 8 classes de armas, conjuntos e mixed sets de armaduras, cartas Visage, conjuntos Ink e pets (Palico, Rutaco e Trillan) com suas passivas e ultimates.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <ItemLanguageToggle />
          <div className="relative w-full sm:w-64 lg:w-72 shrink-0">
            <Search className="w-4 h-4 text-[#7d776e] dark:text-[#8d887f] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar arma, set, pet ou skill..."
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-white dark:bg-[#15171b] border border-black/[0.12] dark:border-white/[0.1] rounded-lg text-[#1a1815] dark:text-[#f2eee7] placeholder:text-[#8d877d] dark:placeholder:text-[#7c776f] focus:outline-none focus:border-[#d96b27] transition-colors"
            />
          </div>
        </div>
      </div>

      {lang === 'pt' && category === 'Armas' && (
        <p className="text-xs text-[#6f6960] dark:text-[#9d988f] bg-[#eae5dc]/60 dark:bg-[#15171b] border border-black/[0.06] dark:border-white/[0.08] rounded-lg px-3.5 py-2">
          Nomes oficiais verificados em PT-BR são exibidos para Ink Sets, Visagens, conjuntos de armadura e materiais. Armas individuais sem nome oficial PT-BR divulgado mantêm o nome original para evitar traduções inventadas.
        </p>
      )}

      {/* Category tabs */}
      <div className="space-y-3">
        <div className="flex items-center gap-1 p-1 bg-[#eae5dc] dark:bg-[#15171b] rounded-lg overflow-x-auto max-w-full">
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setCategory(tab)}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                category === tab
                  ? 'bg-[#d96b27] text-white'
                  : 'text-[#5d574e] dark:text-[#a6a198] hover:text-[#1a1815] dark:hover:text-[#f2eee7]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {category === 'Armas' && (
          <div className="flex flex-wrap items-center gap-1.5">
            {(['Todas', ...ALL_WEAPON_TYPES] as const).map((wt) => (
              <button
                key={wt}
                type="button"
                onClick={() => setWeaponFilter(wt)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                  weaponFilter === wt
                    ? 'bg-[#d96b27] text-white border-[#d96b27]'
                    : 'bg-white dark:bg-[#15171b] text-[#5d574e] dark:text-[#a6a198] border-black/[0.08] dark:border-white/[0.08] hover:border-[#d96b27]/50'
                }`}
              >
                {wt}
              </button>
            ))}
          </div>
        )}

        {category === 'Visages' && (
          <div className="flex flex-wrap items-center gap-2">
            {(['Todos', 4, 3, 2, 1] as const).map((cost) => (
              <button
                key={String(cost)}
                type="button"
                onClick={() => setVisageCostFilter(cost)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                  visageCostFilter === cost
                    ? 'bg-[#d96b27] text-white border-[#d96b27]'
                    : 'bg-white dark:bg-[#15171b] text-[#5d574e] dark:text-[#a6a198] border-black/[0.08] dark:border-white/[0.08] hover:border-[#d96b27]/50'
                }`}
              >
                {cost === 'Todos' ? 'Todos os custos' : `Custo ${cost}`}
              </button>
            ))}

            <select
              aria-label="Filtrar por conjunto Ink"
              value={visageSetFilter}
              onChange={(e) => setVisageSetFilter(e.target.value)}
              className="px-3 py-1.5 text-xs font-medium bg-white dark:bg-[#15171b] border border-black/[0.12] dark:border-white/[0.1] rounded-lg text-[#1a1815] dark:text-[#f2eee7] focus:outline-none focus:border-[#d96b27] cursor-pointer"
            >
              <option value="Todos">Todos os conjuntos Ink</option>
              {INK_SET_ITEMS.map((ink) => (
                <option key={ink.id} value={ink.name}>
                  {formatInkSet(ink.name)}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Pets / Buddies Section */}
      {filteredBuddies.length > 0 && (
        <div className="space-y-4">
          {category === 'Todos' && (
            <h3 className="font-display text-2xl font-bold text-[#1a1815] dark:text-[#f2eee7]">
              Pets / Buddies (Palico · Rutaco · Trillan)
            </h3>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredBuddies.map((buddy) => {
              const elColor = buddy.element
                ? ELEMENT_COLORS[buddy.element].text
                : 'text-[#5d574e] dark:text-[#a6a198]';
              return (
                <article
                  key={buddy.id}
                  onClick={() => setSelectedBuddy(buddy)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedBuddy(buddy);
                    }
                  }}
                  className="flex flex-col gap-3 p-5 rounded-xl bg-white dark:bg-[#15171b] border border-black/[0.08] dark:border-white/[0.08] hover:border-[#d96b27]/50 dark:hover:border-white/25 transition-colors cursor-pointer text-left"
                >
                  <div className="flex items-start gap-3.5">
                    <BuddyCrest buddy={buddy} />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#6f6960] dark:text-[#9d988f]">
                        <span>{buddy.species}</span>
                        <span aria-hidden="true">·</span>
                        <span>{ROLE_LABELS[buddy.role]}</span>
                        <span aria-hidden="true">·</span>
                        <span className={elColor}>{buddy.rarity}</span>
                      </div>
                      <h4 className="font-semibold text-[#1a1815] dark:text-[#f2eee7] text-base leading-snug mt-0.5">
                        {buddy.name}
                      </h4>
                      <div className="text-[11px] text-[#b56a0e] dark:text-[#f0b65e]">
                        Ideal para: {buddy.bestFor.join(', ')}
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-[#4f4a42] dark:text-[#b5b0a6] leading-relaxed">
                    <strong className="text-[#1a1815] dark:text-[#f2eee7]">{buddy.corePassiveName}: </strong>
                    {buddy.corePassiveDescription}
                  </p>
                  <div className="pt-2 border-t border-black/[0.06] dark:border-white/[0.06] text-[11px] text-[#6f6960] dark:text-[#9d988f] flex items-center justify-between gap-2">
                    <span className="truncate">Ult: {buddy.ultimateName}</span>
                    <span className="text-[#c25d1f] dark:text-[#f08b49] font-medium shrink-0">
                      Ver skills
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* Items / Weapons / Armor / Visages Grid */}
      {filteredItems.length > 0 && (
        <div className="space-y-4">
          {category === 'Todos' && (
            <h3 className="font-display text-2xl font-bold text-[#1a1815] dark:text-[#f2eee7] pt-2">
              Equipamentos, Visages e itens
            </h3>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredItems.map((item) => {
              const elColor = item.element
                ? ELEMENT_COLORS[item.element].text
                : 'text-[#5d574e] dark:text-[#a6a198]';
              return (
                <article
                  key={item.id}
                  onClick={() => setSelectedItem(item)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedItem(item);
                    }
                  }}
                  className="flex items-start gap-3.5 p-4 sm:p-5 rounded-xl bg-white dark:bg-[#15171b] border border-black/[0.08] dark:border-white/[0.08] hover:border-[#d96b27]/50 dark:hover:border-white/25 transition-colors cursor-pointer text-left"
                >
                  <ItemEmblem item={item} size="md" />
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#6f6960] dark:text-[#9d988f]">
                      <span>{item.weaponType || item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className={elColor}>{item.element || item.rarity}</span>
                      {item.visageCost && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums text-[#1a1815] dark:text-[#f2eee7]">
                            Custo {item.visageCost}
                          </span>
                        </>
                      )}
                      {item.rankRange && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{item.rankRange}</span>
                        </>
                      )}
                    </div>
                    <h4 className="font-semibold text-[#1a1815] dark:text-[#f2eee7] text-base leading-snug">
                      {formatItemName(item)}
                    </h4>
                    {getAltItemName(item) && (
                      <div className="text-[11px] text-[#7d776e] dark:text-[#8d887f]">
                        {getAltItemName(item)}
                      </div>
                    )}
                    {item.weaponSkill && (
                      <div className="text-[11px] font-semibold text-[#c25d1f] dark:text-[#f08b49]">
                        {item.weaponSkill}
                      </div>
                    )}
                    {item.visageSetName && (
                      <div className="text-[11px] font-semibold text-[#b56a0e] dark:text-[#f0b65e]">
                        {formatInkSet(item.visageSetName)}
                        {item.visageCost && item.visageCost >= 3
                          ? ' · Core: +2 pts / Sub: +1 pt'
                          : ' · Sub: +1 pt'}
                      </div>
                    )}
                    {item.visageMainStat && (
                      <p className="text-[11px] text-[#3a3630] dark:text-[#d8d3ca]">
                        <strong>Atributo:</strong> {item.visageMainStat}
                      </p>
                    )}
                    <p className="text-xs text-[#6f6960] dark:text-[#9d988f] leading-relaxed">
                      {item.description}
                    </p>
                    <p className="text-xs text-[#3a3630] dark:text-[#cfc9bf] leading-relaxed">
                      <strong>Efeito:</strong> {item.effect}
                    </p>
                    {item.visageSubBonus && (
                      <p className="text-[11px] text-[#5d574e] dark:text-[#a6a198] leading-snug">
                        <strong>Como Sub-carta:</strong> {item.visageSubBonus}
                      </p>
                    )}
                    {item.setBonuses && item.setBonuses.length > 0 && (
                      <div className="pt-2 mt-1 border-t border-black/[0.06] dark:border-white/[0.06] space-y-1">
                        {item.setBonuses.map((tier) => (
                          <p
                            key={tier.pieces}
                            className="text-[11px] text-[#4f4a42] dark:text-[#b5b0a6] leading-snug"
                          >
                            <strong className="font-mono text-[#b56a0e] dark:text-[#f0b65e]">
                              {item.category === 'Sets Visage'
                                ? `${tier.pieces} pts:`
                                : `${tier.pieces}pç:`}
                            </strong>{' '}
                            {tier.effect}
                          </p>
                        ))}
                      </div>
                    )}
                    {item.skills && item.skills.length > 0 && (
                      <p className="text-[11px] text-[#b56a0e] dark:text-[#f0b65e]">
                        Skills: {item.skills.join(' · ')}
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {filteredItems.length === 0 && filteredBuddies.length === 0 && (
        <div className="py-16 text-center border border-black/[0.08] dark:border-white/[0.08] rounded-xl bg-white dark:bg-[#15171b]/60">
          <p className="text-sm text-[#5d574e] dark:text-[#a6a198]">
            Nenhum resultado encontrado para essa busca.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('Todos');
              setSearch('');
            }}
            className="mt-4 px-4 py-2 text-xs font-medium bg-[#eae5dc] dark:bg-[#252830] text-[#1a1815] dark:text-[#f2eee7] rounded-lg cursor-pointer"
          >
            Mostrar tudo
          </button>
        </div>
      )}

      {/* Item Detail Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={() => setSelectedItem(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#faf8f4] dark:bg-[#15171b] border border-black/[0.1] dark:border-white/[0.12] rounded-2xl p-6 sm:p-8 space-y-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <ItemEmblem item={selectedItem} size="lg" />
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#6f6960] dark:text-[#9d988f]">
                    <span>{selectedItem.weaponType || selectedItem.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedItem.rarity}</span>
                    {selectedItem.element && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className={ELEMENT_COLORS[selectedItem.element].text}>
                          {selectedItem.element}
                        </span>
                      </>
                    )}
                  </div>
                  <h3 className="mt-1 font-display text-3xl font-bold text-[#1a1815] dark:text-[#f2eee7]">
                    {formatItemName(selectedItem)}
                  </h3>
                  {getAltItemName(selectedItem) && (
                    <p className="text-xs text-[#7d776e] dark:text-[#8d887f]">
                      {getAltItemName(selectedItem)}
                    </p>
                  )}
                  <p className="text-xs text-[#b56a0e] dark:text-[#f0b65e] mt-0.5">
                    {selectedItem.shortTag}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Fechar"
                className="p-2 rounded-lg text-[#6f6960] dark:text-[#9d988f] hover:text-[#1a1815] dark:hover:text-[#f2eee7] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-[#3a3630] dark:text-[#cfc9bf] leading-relaxed">
              {selectedItem.description}
            </p>

            <dl className="space-y-4 border-t border-black/[0.08] dark:border-white/[0.08] pt-5 text-sm">
              {selectedItem.weaponSkill && (
                <div>
                  <dt className="text-xs text-[#6f6960] dark:text-[#9d988f]">Habilidade da arma</dt>
                  <dd className="mt-1 font-semibold text-[#c25d1f] dark:text-[#f08b49]">
                    {selectedItem.weaponSkill}
                  </dd>
                </div>
              )}
              {selectedItem.visageSetName && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 rounded-lg bg-white dark:bg-[#0e0f11]/60 border border-black/[0.08] dark:border-white/[0.08]">
                  <div>
                    <dt className="text-xs text-[#6f6960] dark:text-[#9d988f]">Conjunto Ink</dt>
                    <dd className="mt-0.5 font-semibold text-[#b56a0e] dark:text-[#f0b65e]">
                      {formatInkSet(selectedItem.visageSetName)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#6f6960] dark:text-[#9d988f]">Custo e pontos</dt>
                    <dd className="mt-0.5 text-[#1a1815] dark:text-[#f2eee7]">
                      Custo {selectedItem.visageCost} ·{' '}
                      {selectedItem.visageCost && selectedItem.visageCost >= 3
                        ? 'Core: +2 pts / Sub: +1 pt'
                        : 'Sub: +1 pt'}
                    </dd>
                  </div>
                  {selectedItem.visageMainStat && (
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-[#6f6960] dark:text-[#9d988f]">Atributo principal</dt>
                      <dd className="mt-0.5 text-[#1a1815] dark:text-[#f2eee7]">
                        {selectedItem.visageMainStat}
                      </dd>
                    </div>
                  )}
                  {selectedItem.visageSubBonus && (
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-[#6f6960] dark:text-[#9d988f]">Bônus como Sub-carta</dt>
                      <dd className="mt-0.5 text-[#3a3630] dark:text-[#cfc9bf]">
                        {selectedItem.visageSubBonus}
                      </dd>
                    </div>
                  )}
                </div>
              )}
              <div>
                <dt className="text-xs text-[#6f6960] dark:text-[#9d988f]">Efeito / Bônus</dt>
                <dd className="mt-1 text-[#1a1815] dark:text-[#f2eee7] leading-relaxed">
                  {selectedItem.effect}
                </dd>
              </div>
              {selectedItem.setBonuses && selectedItem.setBonuses.length > 0 && (
                <div className="space-y-2">
                  <dt className="text-xs font-semibold text-[#6f6960] dark:text-[#9d988f]">
                    Bônus por peças equipadas
                  </dt>
                  <dd className="space-y-2">
                    {selectedItem.setBonuses.map((tier) => (
                      <div
                        key={tier.pieces}
                        className="p-3 rounded-lg bg-white dark:bg-[#0e0f11]/60 border border-black/[0.08] dark:border-white/[0.08]"
                      >
                        <div className="text-xs font-bold text-[#b56a0e] dark:text-[#f0b65e]">
                          {tier.title}
                        </div>
                        <p className="text-xs text-[#3a3630] dark:text-[#cfc9bf] mt-0.5 leading-relaxed">
                          {tier.effect}
                        </p>
                      </div>
                    ))}
                  </dd>
                </div>
              )}
              {selectedItem.pieceSkillsBySlot && (
                <div className="space-y-2">
                  <dt className="text-xs font-semibold text-[#6f6960] dark:text-[#9d988f]">
                    Skills por peça (para mixed sets)
                  </dt>
                  <dd className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {PIECE_LABELS.map((slot) => (
                      <div
                        key={slot}
                        className="p-2.5 rounded-lg bg-white dark:bg-[#0e0f11]/50 border border-black/[0.06] dark:border-white/[0.06]"
                      >
                        <span className="font-semibold text-[#1a1815] dark:text-[#f2eee7]">
                          {slot}:{' '}
                        </span>
                        <span className="text-[#5d574e] dark:text-[#a6a198]">
                          {selectedItem.pieceSkillsBySlot?.[slot]}
                        </span>
                      </div>
                    ))}
                  </dd>
                </div>
              )}
              {selectedItem.skills && selectedItem.skills.length > 0 && (
                <div>
                  <dt className="text-xs text-[#6f6960] dark:text-[#9d988f]">Skills concedidas</dt>
                  <dd className="mt-1 text-[#b56a0e] dark:text-[#f0b65e] font-medium">
                    {selectedItem.skills.join(' · ')}
                  </dd>
                </div>
              )}
              <div>
                <dt className="text-xs text-[#6f6960] dark:text-[#9d988f]">Onde obter</dt>
                <dd className="mt-1 text-[#1a1815] dark:text-[#f2eee7]">{selectedItem.source}</dd>
              </div>
              {selectedItem.materials && selectedItem.materials.length > 0 && (
                <div>
                  <dt className="text-xs text-[#6f6960] dark:text-[#9d988f]">Materiais</dt>
                  <dd className="mt-1 text-[#4f4a42] dark:text-[#b5b0a6]">
                    {selectedItem.materials.join(' · ')}
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </div>
      )}

      {/* Buddy Detail Modal */}
      {selectedBuddy && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={() => setSelectedBuddy(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#faf8f4] dark:bg-[#15171b] border border-black/[0.1] dark:border-white/[0.12] rounded-2xl p-6 sm:p-8 space-y-6"
          >
            <div className="flex items-start justify-between gap-4 border-b border-black/[0.08] dark:border-white/[0.08] pb-5">
              <div className="flex items-center gap-4">
                <BuddyCrest buddy={selectedBuddy} />
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#6f6960] dark:text-[#9d988f]">
                    <span>{selectedBuddy.species}</span>
                    <span aria-hidden="true">·</span>
                    <span>{ROLE_LABELS[selectedBuddy.role]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedBuddy.rarity}</span>
                  </div>
                  <h3 className="mt-1 font-display text-3xl font-bold text-[#1a1815] dark:text-[#f2eee7]">
                    {selectedBuddy.name}
                  </h3>
                  <p className="text-xs text-[#b56a0e] dark:text-[#f0b65e]">
                    Ideal para: {selectedBuddy.bestFor.join(', ')}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBuddy(null)}
                aria-label="Fechar"
                className="p-2 rounded-lg text-[#6f6960] dark:text-[#9d988f] hover:text-[#1a1815] dark:hover:text-[#f2eee7] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-sm">
              <div className="p-4 rounded-xl bg-white dark:bg-[#0e0f11]/60 border border-black/[0.08] dark:border-white/[0.08] space-y-1.5">
                <div className="text-xs font-semibold text-[#b56a0e] dark:text-[#f0b65e]">
                  Core Passive (Efeito Portador) · {selectedBuddy.corePassiveName}
                </div>
                <p className="text-[#3a3630] dark:text-[#d8d3ca] leading-relaxed">
                  {selectedBuddy.corePassiveDescription}
                </p>
                <p className="text-xs text-[#6f6960] dark:text-[#9d988f] pt-1">
                  Bônus de esquadrão: {selectedBuddy.squadBonus}
                </p>
              </div>

              <div className="space-y-2.5">
                <h4 className="font-display text-xl font-bold text-[#1a1815] dark:text-[#f2eee7]">
                  Skills e passivas do pet
                </h4>
                <div className="divide-y divide-black/[0.06] dark:divide-white/[0.06] border-t border-b border-black/[0.08] dark:border-white/[0.08]">
                  {selectedBuddy.skills.map((sk) => (
                    <div key={sk.name} className="py-3 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-[#1a1815] dark:text-[#f2eee7]">
                          {sk.name}
                        </span>
                        <span className="text-xs text-[#6f6960] dark:text-[#9d988f]">
                          {sk.type}
                          {sk.cooldown ? ` · ${sk.cooldown}` : ''}
                        </span>
                      </div>
                      <p className="text-xs text-[#4f4a42] dark:text-[#b5b0a6] leading-relaxed">
                        {sk.description}
                      </p>
                    </div>
                  ))}
                  <div className="py-3 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-[#c25d1f] dark:text-[#f08b49]">
                        {selectedBuddy.ultimateName}
                      </span>
                      <span className="text-xs text-[#6f6960] dark:text-[#9d988f]">Ultimate</span>
                    </div>
                    <p className="text-xs text-[#4f4a42] dark:text-[#b5b0a6] leading-relaxed">
                      {selectedBuddy.ultimateDescription}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
