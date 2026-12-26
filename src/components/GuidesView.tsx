import React, { useEffect, useMemo, useState } from 'react';
import { type User } from 'firebase/auth';
import {
  Heart,
  LogIn,
  LogOut,
  Pencil,
  Plus,
  Search,
  Share2,
  Trash2,
  X,
} from 'lucide-react';
import {
  computeArmorSetBonuses,
  findArmorSetByName,
  findItemByName,
  parseArmorPiece,
} from '../data/armorUtils';
import {
  VISAGE_COST_LIMIT,
  computeVisageDeck,
  findVisageByName,
} from '../data/visageUtils';
import { findBuddyByName } from '../data/buddies';
import { CHARACTERS } from '../data/characters';
import {
  ELEMENT_COLORS,
  ROLE_LABELS,
  type CommunityGuide,
} from '../data/types';
import { BuddyCrest, CharacterCrest, ItemEmblem } from './Artwork';
import { useItemLanguage } from '../lib/itemLanguage';
import { ItemLanguageToggle } from './ItemLanguageToggle';
import { clearBuildQueryParam, shareGuide } from '../lib/shareGuide';
import { computeArmorSkillTotals } from '../data/equipmentSkills';
import { ArmorSkillsSummary } from './ArmorSkillsSummary';
import { getCharacterInsights, isInsightEntry } from '../data/insights';

interface GuidesViewProps {
  guides: CommunityGuide[];
  loading: boolean;
  error: string | null;
  user: User | null;
  likedIds: Set<string>;
  characterFilter: string;
  onChangeCharacterFilter: (charId: string) => void;
  onSignIn: () => Promise<void>;
  onSignOut: () => Promise<void>;
  onOpenCreate: () => void;
  onEditGuide: (guide: CommunityGuide) => void;
  onDeleteGuide: (guide: CommunityGuide) => Promise<void>;
  onToggleLike: (guide: CommunityGuide) => Promise<void>;
  initialGuideId?: string | null;
  onInitialGuideHandled?: () => void;
  onNotify?: (message: string) => void;
}

export const GuidesView: React.FC<GuidesViewProps> = ({
  guides,
  loading,
  error,
  user,
  likedIds,
  characterFilter,
  onChangeCharacterFilter,
  onSignIn,
  onSignOut,
  onOpenCreate,
  onEditGuide,
  onDeleteGuide,
  onToggleLike,
  initialGuideId,
  onInitialGuideHandled,
  onNotify,
}) => {
  const { formatItemName, formatItemNameByString, formatInkSet } = useItemLanguage();
  const [sourceFilter, setSourceFilter] = useState<'all' | 'mine'>('all');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<CommunityGuide | null>(null);
  const [readerTab, setReaderTab] = useState<'main' | 'alt'>('main');
  const [pendingLikeId, setPendingLikeId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return guides.filter((g) => {
      if (characterFilter !== 'all' && g.characterId !== characterFilter) return false;
      if (sourceFilter === 'mine' && (!user || g.authorId !== user.uid)) return false;
      if (!q) return true;
      return (
        g.title.toLowerCase().includes(q) ||
        g.characterName.toLowerCase().includes(q) ||
        g.armorSet.toLowerCase().includes(q) ||
        g.weaponName.toLowerCase().includes(q) ||
        (g.buddyName ?? '').toLowerCase().includes(q) ||
        g.authorName.toLowerCase().includes(q)
      );
    });
  }, [guides, characterFilter, sourceFilter, search, user]);

  const openBuild = (guide: CommunityGuide) => {
    setReaderTab('main');
    setSelected(guide);
  };

  const closeReader = () => {
    setSelected(null);
    clearBuildQueryParam();
  };

  useEffect(() => {
    if (!initialGuideId) return;
    const match = guides.find((g) => g.id === initialGuideId);
    if (match) {
      openBuild(match);
      onInitialGuideHandled?.();
    } else if (!loading) {
      onInitialGuideHandled?.();
      onNotify?.('Build compartilhada não encontrada.');
    }
  }, [initialGuideId, guides, loading, onInitialGuideHandled, onNotify]);

  const handleShare = async (guide: CommunityGuide, e?: React.MouseEvent) => {
    e?.stopPropagation();
    const result = await shareGuide(guide, {
      armorLabel: formatItemNameByString(guide.armorSet),
      visageLabel: guide.visageSet
        ? formatInkSet(guide.visageSet)
        : formatItemNameByString(guide.visageCore),
    });
    if (result === 'shared') {
      onNotify?.('Build compartilhada!');
    } else if (result === 'copied') {
      onNotify?.('Link da build copiado!');
    } else if (result === 'error') {
      onNotify?.('Não foi possível copiar o link.');
    }
  };

  const handleLike = async (guide: CommunityGuide, e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (guide.isReference) return;
    if (!user) {
      await onSignIn();
      return;
    }
    setPendingLikeId(guide.id);
    try {
      await onToggleLike(guide);
    } finally {
      setPendingLikeId(null);
    }
  };

  const handleDelete = async (guide: CommunityGuide) => {
    setDeleting(true);
    try {
      await onDeleteGuide(guide);
      setConfirmDeleteId(null);
      if (selected?.id === guide.id) setSelected(null);
    } finally {
      setDeleting(false);
    }
  };

  const activeSelected = selected
    ? guides.find((g) => g.id === selected.id) ?? selected
    : null;

  const activeChar = activeSelected
    ? CHARACTERS.find((c) => c.id === activeSelected.characterId)
    : undefined;

  const activeWeaponName = activeSelected
    ? readerTab === 'alt' && activeSelected.altWeaponName
      ? activeSelected.altWeaponName
      : activeSelected.weaponName
    : '';
  const activeArmorSet = activeSelected
    ? readerTab === 'alt' && activeSelected.altArmorSet
      ? activeSelected.altArmorSet
      : activeSelected.armorSet
    : '';
  const activeVisageName = activeSelected
    ? readerTab === 'alt' && activeSelected.altVisageCore
      ? activeSelected.altVisageCore
      : activeSelected.visageCore
    : '';
  const activeBuddyName = activeSelected
    ? readerTab === 'alt' && activeSelected.altBuddyName
      ? activeSelected.altBuddyName
      : activeSelected.buddyName || activeChar?.buddy
    : '';

  const activeWeaponItem = findItemByName(activeWeaponName);
  const activeArmorItem = findArmorSetByName(activeArmorSet);
  const activeVisageItem = findVisageByName(activeVisageName) ?? findItemByName(activeVisageName);
  const activeInkItem = activeSelected?.visageSet
    ? findItemByName(activeSelected.visageSet)
    : undefined;
  const activeBuddy = findBuddyByName(activeBuddyName);
  const activePieceBonuses = useMemo(
    () => (activeSelected ? computeArmorSetBonuses(activeSelected.armorPieces) : []),
    [activeSelected]
  );
  const activeSkillTotals = useMemo(
    () =>
      activeSelected
        ? computeArmorSkillTotals(activeSelected.armorPieces, activePieceBonuses)
        : [],
    [activeSelected, activePieceBonuses]
  );
  const activeVisageDeck = useMemo(() => {
    if (!activeSelected) return null;
    const cards =
      activeSelected.visageCards && activeSelected.visageCards.length > 0
        ? activeSelected.visageCards
        : activeSelected.visageCore
        ? [activeSelected.visageCore]
        : [];
    return cards.length > 0 ? computeVisageDeck(cards) : null;
  }, [activeSelected]);

  const findSkillDescription = (skillLabel: string) => {
    if (!activeChar) return undefined;
    const clean = skillLabel.replace(/\s*\(Passiva\)$/i, '').trim().toLowerCase();
    return [...activeChar.skills, ...activeChar.passives].find(
      (s) => s.name.toLowerCase() === clean || clean.includes(s.name.toLowerCase())
    );
  };

  return (
    <section className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-black/[0.08] dark:border-white/[0.08] pb-6">
        <div className="space-y-2 max-w-2xl">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1a1815] dark:text-[#f2eee7] headline-balance">
            Builds da comunidade
          </h2>
          <p className="text-sm sm:text-base text-[#5d574e] dark:text-[#a6a198] leading-relaxed">
            Composições no padrão dos guias americanos: arma correta do personagem, mixed sets de 5 peças, Visage Core + Ink Set, Pet/Buddy com todas as skills e 2ª build opcional.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {user ? (
            <div className="flex items-center gap-3 text-xs text-[#5d574e] dark:text-[#b5b0a6] pr-1">
              <span className="truncate max-w-[160px]">
                {user.displayName || 'Caçador'}
              </span>
              <button
                type="button"
                onClick={onSignOut}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-[#eae5dc] dark:bg-[#1b1e24] text-[#4f4a42] dark:text-[#b5b0a6] rounded-lg cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sair
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onSignIn}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium bg-white dark:bg-[#1d2027] text-[#1a1815] dark:text-[#f2eee7] border border-black/[0.12] dark:border-white/[0.12] rounded-lg cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              Entrar com Google
            </button>
          )}
          <button
            type="button"
            onClick={onOpenCreate}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium bg-[#d96b27] text-white rounded-lg hover:bg-[#c25d1f] transition-colors whitespace-nowrap cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Criar build
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          {user && (
            <div className="flex items-center gap-1 p-1 bg-[#eae5dc] dark:bg-[#15171b] rounded-lg overflow-x-auto max-w-full">
              {[
                { value: 'all', label: 'Todas' },
                { value: 'mine', label: 'Minhas builds' },
              ].map((tab) => (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setSourceFilter(tab.value as typeof sourceFilter)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    sourceFilter === tab.value
                      ? 'bg-[#d96b27] text-white'
                      : 'text-[#5d574e] dark:text-[#a6a198] hover:text-[#1a1815] dark:hover:text-[#f2eee7]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}

          <select
            aria-label="Filtrar por personagem"
            value={characterFilter}
            onChange={(e) => onChangeCharacterFilter(e.target.value)}
            className="px-3.5 py-2.5 text-xs font-medium bg-white dark:bg-[#15171b] border border-black/[0.12] dark:border-white/[0.1] rounded-lg text-[#1a1815] dark:text-[#f2eee7] focus:outline-none focus:border-[#d96b27] cursor-pointer"
          >
            <option value="all">Todos os personagens</option>
            {CHARACTERS.map((char) => (
              <option key={char.id} value={char.id}>
                {char.name} ({char.weapon})
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <ItemLanguageToggle />
          <div className="relative w-full sm:w-64 lg:w-72 shrink-0">
            <Search className="w-4 h-4 text-[#7d776e] dark:text-[#8d887f] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar arma, set, pet ou autor..."
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-white dark:bg-[#15171b] border border-black/[0.12] dark:border-white/[0.1] rounded-lg text-[#1a1815] dark:text-[#f2eee7] placeholder:text-[#8d877d] focus:outline-none focus:border-[#d96b27]"
            />
          </div>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-[#fbeee9] dark:bg-[#2a1916] border border-[#d96b27]/35 text-sm text-[#8a3a14] dark:text-[#ffd8b8]">
          {error}
        </div>
      )}

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="h-52 rounded-xl bg-[#eae5dc] dark:bg-[#15171b] animate-pulse"
            />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="py-16 px-6 text-center border border-black/[0.08] dark:border-white/[0.08] rounded-xl bg-white dark:bg-[#15171b]/60 space-y-4">
          {guides.length === 0 ? (
            <>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#1a1815] dark:text-[#f2eee7]">
                Nenhuma build publicada ainda
              </h3>
              <p className="text-sm text-[#5d574e] dark:text-[#a6a198] max-w-md mx-auto leading-relaxed">
                As builds pré-prontas foram removidas. Seja o primeiro jogador a publicar uma build com armas, bônus de 2/3/5 peças, Visage e Pet!
              </p>
              <button
                type="button"
                onClick={onOpenCreate}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#d96b27] text-white rounded-lg hover:bg-[#c25d1f] transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Criar primeira build
              </button>
            </>
          ) : (
            <>
              <p className="text-sm text-[#5d574e] dark:text-[#a6a198]">
                Nenhuma build encontrada para esses filtros.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSourceFilter('all');
                  onChangeCharacterFilter('all');
                  setSearch('');
                }}
                className="px-4 py-2.5 text-xs font-medium bg-[#d96b27] text-white rounded-lg cursor-pointer"
              >
                Limpar filtros
              </button>
            </>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((guide) => {
            const char = CHARACTERS.find((c) => c.id === guide.characterId);
            const elColor = ELEMENT_COLORS[guide.element].text;
            const isOwner = Boolean(user && !guide.isReference && guide.authorId === user.uid);
            const isLiked = likedIds.has(guide.id);

            return (
              <article
                key={guide.id}
                onClick={() => openBuild(guide)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openBuild(guide);
                  }
                }}
                className="group flex flex-col justify-between p-6 rounded-xl bg-white dark:bg-[#15171b] border border-black/[0.08] dark:border-white/[0.08] hover:border-[#d96b27]/50 dark:hover:border-white/25 transition-colors cursor-pointer text-left"
              >
                <div className="space-y-4">
                  <div className="flex items-start gap-3.5">
                    {char && (
                      <CharacterCrest character={char} compact className="w-12 h-12 rounded-lg shrink-0" />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#6f6960] dark:text-[#9d988f]">
                        <span className={elColor}>{guide.element}</span>
                        <span aria-hidden="true">·</span>
                        <span>{guide.weaponType || char?.weapon}</span>
                        <span aria-hidden="true">·</span>
                        <span>{guide.characterName}</span>
                        {guide.hasAltBuild && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#c25d1f] dark:text-[#f08b49]">2 builds</span>
                          </>
                        )}
                      </div>
                      <h3 className="mt-1 font-display text-2xl font-bold text-[#1a1815] dark:text-[#f2eee7] leading-tight group-hover:text-[#c25d1f] dark:group-hover:text-[#f08b49] transition-colors">
                        {guide.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#6f6960] dark:text-[#9d988f]">
                        por {guide.authorName} · {guide.patchVersion}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-[#4f4a42] dark:text-[#b5b0a6] leading-relaxed line-clamp-2">
                    {guide.summary}
                  </p>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 pt-3 border-t border-black/[0.06] dark:border-white/[0.06] text-xs">
                    <div className="truncate">
                      <dt className="inline text-[#7d776e] dark:text-[#8d887f]">Arma: </dt>
                      <dd className="inline text-[#1a1815] dark:text-[#e6e1d8] font-medium">
                        {formatItemNameByString(guide.weaponName)}
                      </dd>
                    </div>
                    <div className="truncate">
                      <dt className="inline text-[#7d776e] dark:text-[#8d887f]">Pet: </dt>
                      <dd className="inline text-[#b56a0e] dark:text-[#f0b65e] font-medium">
                        {guide.buddyName || char?.buddy || '—'}
                      </dd>
                    </div>
                    <div className="truncate">
                      <dt className="inline text-[#7d776e] dark:text-[#8d887f]">Set: </dt>
                      <dd className="inline text-[#1a1815] dark:text-[#e6e1d8]">
                        {formatItemNameByString(guide.armorSet)}
                      </dd>
                    </div>
                    <div className="truncate">
                      <dt className="inline text-[#7d776e] dark:text-[#8d887f]">Visage: </dt>
                      <dd className="inline text-[#1a1815] dark:text-[#e6e1d8]">
                        {guide.visageSet
                          ? formatInkSet(guide.visageSet)
                          : formatItemNameByString(guide.visageCore)}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-5 pt-3 border-t border-black/[0.06] dark:border-white/[0.06] flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4 text-xs text-[#6f6960] dark:text-[#9d988f]">
                    <span className="tabular-nums">{guide.rotationSteps.length} passos</span>
                    {!guide.isReference ? (
                      <button
                        type="button"
                        disabled={pendingLikeId === guide.id}
                        onClick={(e) => handleLike(guide, e)}
                        className={`inline-flex items-center gap-1.5 cursor-pointer ${
                          isLiked ? 'text-[#c25d1f] dark:text-[#f08b49]' : ''
                        }`}
                      >
                        <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-current' : ''}`} />
                        <span className="tabular-nums">{guide.likesCount}</span>
                      </button>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 tabular-nums">
                        <Heart className="w-3.5 h-3.5" />
                        {guide.likesCount}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={(e) => void handleShare(guide, e)}
                      aria-label="Compartilhar build"
                      title="Compartilhar build"
                      className="p-1.5 rounded-md text-[#5d574e] dark:text-[#a6a198] hover:text-[#c25d1f] dark:hover:text-[#f08b49] hover:bg-black/[0.06] dark:hover:bg-white/[0.08] cursor-pointer"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                    </button>
                    {isOwner && (
                      <>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onEditGuide(guide);
                          }}
                          aria-label="Editar build"
                          className="p-1.5 rounded-md text-[#5d574e] dark:text-[#a6a198] hover:bg-black/[0.06] dark:hover:bg-white/[0.08] cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setConfirmDeleteId(guide.id);
                          }}
                          aria-label="Excluir build"
                          className="p-1.5 rounded-md text-[#5d574e] dark:text-[#a6a198] hover:text-[#c24136] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </>
                    )}
                    <span className="text-xs font-medium text-[#c25d1f] dark:text-[#f08b49] group-hover:underline">
                      Ver build completa
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Delete Modal */}
      {confirmDeleteId && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/75 p-4"
          onClick={() => !deleting && setConfirmDeleteId(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm bg-white dark:bg-[#15171b] border border-black/[0.1] dark:border-white/[0.12] rounded-xl p-6 space-y-4"
          >
            <h3 className="font-display text-2xl font-bold text-[#1a1815] dark:text-[#f2eee7]">
              Excluir esta build?
            </h3>
            <p className="text-sm text-[#5d574e] dark:text-[#a6a198]">
              Essa ação remove a build da comunidade permanentemente.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setConfirmDeleteId(null)}
                className="px-4 py-2 text-xs font-medium bg-[#eae5dc] dark:bg-[#22252c] text-[#1a1815] dark:text-[#f2eee7] rounded-lg cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={() => {
                  const g = guides.find((item) => item.id === confirmDeleteId);
                  if (g) void handleDelete(g);
                }}
                className="px-4 py-2 text-xs font-medium text-white bg-[#c24136] rounded-lg cursor-pointer"
              >
                {deleting ? 'Excluindo...' : 'Excluir'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Build Reader Modal (EN-Wiki structured breakdown) */}
      {activeSelected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 sm:p-6"
          onClick={closeReader}
        >
          <div
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#faf8f4] dark:bg-[#15171b] border border-black/[0.1] dark:border-white/[0.12] rounded-2xl p-6 sm:p-10 space-y-8"
          >
            <div className="flex items-start justify-between gap-6 border-b border-black/[0.08] dark:border-white/[0.08] pb-6">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#6f6960] dark:text-[#9d988f]">
                  <span className={ELEMENT_COLORS[activeSelected.element].text}>
                    {activeSelected.element}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeSelected.weaponType || activeChar?.weapon}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeSelected.characterName}</span>
                  <span aria-hidden="true">·</span>
                  <span>{ROLE_LABELS[activeSelected.role]}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeSelected.patchVersion}</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1a1815] dark:text-[#f2eee7] leading-tight">
                  {readerTab === 'alt' && activeSelected.altTitle
                    ? activeSelected.altTitle
                    : activeSelected.title}
                </h2>
                <p className="text-xs text-[#6f6960] dark:text-[#9d988f]">
                  por {activeSelected.authorName}
                  {activeSelected.isReference ? ' (Build de referência)' : ''}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => void handleShare(activeSelected)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-[#d96b27] text-white rounded-lg hover:bg-[#c25d1f] transition-colors cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Compartilhar</span>
                </button>
                <button
                  type="button"
                  onClick={closeReader}
                  aria-label="Fechar"
                  className="p-2 rounded-lg text-[#6f6960] dark:text-[#9d988f] hover:text-[#1a1815] dark:hover:text-[#f2eee7] cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {activeSelected.hasAltBuild && (
              <div className="flex flex-wrap items-center gap-2 p-1.5 bg-[#eae5dc] dark:bg-[#0e0f11] rounded-xl w-fit">
                <button
                  type="button"
                  onClick={() => setReaderTab('main')}
                  className={`px-4 py-2 text-xs font-semibold rounded-lg cursor-pointer ${
                    readerTab === 'main'
                      ? 'bg-[#d96b27] text-white'
                      : 'text-[#5d574e] dark:text-[#a6a198]'
                  }`}
                >
                  Build principal
                </button>
                <button
                  type="button"
                  onClick={() => setReaderTab('alt')}
                  className={`px-4 py-2 text-xs font-semibold rounded-lg cursor-pointer ${
                    readerTab === 'alt'
                      ? 'bg-[#d96b27] text-white'
                      : 'text-[#5d574e] dark:text-[#a6a198]'
                  }`}
                >
                  2ª build · {activeSelected.altScenario || 'Alternativa'}
                </button>
              </div>
            )}

            <p className="text-sm sm:text-base text-[#3a3630] dark:text-[#d8d3ca] leading-relaxed">
              {readerTab === 'alt' && activeSelected.altNotes
                ? activeSelected.altNotes
                : activeSelected.summary}
            </p>

            {/* Loadout Grid (Weapon + Armor + Visage Core + Ink Set) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-white dark:bg-[#0e0f11]/60 border border-black/[0.08] dark:border-white/[0.08] flex gap-3.5 items-start">
                {activeWeaponItem && <ItemEmblem item={activeWeaponItem} size="sm" />}
                <div className="min-w-0 space-y-1">
                  <div className="text-[11px] text-[#6f6960] dark:text-[#9d988f]">
                    Arma · {activeSelected.weaponType || activeChar?.weapon}
                  </div>
                  <div className="text-sm font-semibold text-[#1a1815] dark:text-[#f2eee7]">
                    {activeWeaponItem ? formatItemName(activeWeaponItem) : formatItemNameByString(activeWeaponName)}
                  </div>
                  {activeWeaponItem?.weaponSkill && (
                    <div className="text-[11px] font-semibold text-[#c25d1f] dark:text-[#f08b49]">
                      {activeWeaponItem.weaponSkill}
                    </div>
                  )}
                  {activeWeaponItem && (
                    <>
                      <p className="text-xs text-[#5d574e] dark:text-[#a6a198] leading-relaxed">
                        {activeWeaponItem.description}
                      </p>
                      <p className="text-xs text-[#3a3630] dark:text-[#cfc9bf] leading-relaxed">
                        <strong>Efeito:</strong> {activeWeaponItem.effect}
                      </p>
                      <p className="text-[11px] text-[#7d776e] dark:text-[#8d887f]">
                        Origem: {activeWeaponItem.source}
                      </p>
                    </>
                  )}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white dark:bg-[#0e0f11]/60 border border-black/[0.08] dark:border-white/[0.08] flex gap-3.5 items-start">
                {activeArmorItem && <ItemEmblem item={activeArmorItem} size="sm" />}
                <div className="min-w-0 space-y-1">
                  <div className="text-[11px] text-[#6f6960] dark:text-[#9d988f]">
                    Armadura / Mixed Set
                  </div>
                  <div className="text-sm font-semibold text-[#1a1815] dark:text-[#f2eee7]">
                    {activeArmorItem ? formatItemName(activeArmorItem) : formatItemNameByString(activeArmorSet)}
                  </div>
                  {activeArmorItem && (
                    <>
                      <p className="text-xs text-[#5d574e] dark:text-[#a6a198] leading-relaxed">
                        {activeArmorItem.description}
                      </p>
                      <p className="text-xs text-[#3a3630] dark:text-[#cfc9bf] leading-relaxed">
                        <strong>Resumo:</strong> {activeArmorItem.effect}
                      </p>
                    </>
                  )}
                </div>
              </div>

              {readerTab === 'alt' && (
                <>
                  <div className="p-4 rounded-xl bg-white dark:bg-[#0e0f11]/60 border border-black/[0.08] dark:border-white/[0.08] flex gap-3.5 items-start">
                    {activeVisageItem && <ItemEmblem item={activeVisageItem} size="sm" />}
                    <div className="min-w-0 space-y-1">
                      <div className="text-[11px] text-[#6f6960] dark:text-[#9d988f]">
                        Visage Core (2ª build)
                        {activeVisageItem?.visageCost ? ` · Custo ${activeVisageItem.visageCost}` : ''}
                      </div>
                      <div className="text-sm font-semibold text-[#1a1815] dark:text-[#f2eee7]">
                        {activeVisageItem ? formatItemName(activeVisageItem) : formatItemNameByString(activeVisageName)}
                      </div>
                      {activeVisageItem?.visageSetName && (
                        <div className="text-[11px] font-semibold text-[#b56a0e] dark:text-[#f0b65e]">
                          {formatInkSet(activeVisageItem.visageSetName)}
                        </div>
                      )}
                      {activeVisageItem?.visageMainStat && (
                        <p className="text-xs text-[#3a3630] dark:text-[#cfc9bf]">
                          <strong>Atributo:</strong> {activeVisageItem.visageMainStat}
                        </p>
                      )}
                      {activeVisageItem && (
                        <p className="text-xs text-[#5d574e] dark:text-[#a6a198] leading-relaxed">
                          {activeVisageItem.effect}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-white dark:bg-[#0e0f11]/60 border border-black/[0.08] dark:border-white/[0.08] flex gap-3.5 items-start">
                    {activeInkItem && <ItemEmblem item={activeInkItem} size="sm" />}
                    <div className="min-w-0 space-y-1">
                      <div className="text-[11px] text-[#6f6960] dark:text-[#9d988f]">
                        Conjunto Ink principal (2 / 4 pontos)
                      </div>
                      <div className="text-sm font-semibold text-[#1a1815] dark:text-[#f2eee7]">
                        {activeSelected.visageSet
                          ? formatInkSet(activeSelected.visageSet)
                          : 'Conjunto elemental'}
                      </div>
                      {activeInkItem?.setBonuses && (
                        <div className="space-y-1 pt-1">
                          {activeInkItem.setBonuses.map((b) => (
                            <p key={b.pieces} className="text-xs text-[#3a3630] dark:text-[#cfc9bf]">
                              <strong className="font-mono text-[#b56a0e] dark:text-[#f0b65e]">
                                {b.pieces} pts:
                              </strong>{' '}
                              {b.effect}
                            </p>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Full 5-Card Visage Deck & Ink Set Bonuses (Main Build) */}
            {readerTab === 'main' && activeVisageDeck && (
              <div className="p-5 rounded-xl bg-white dark:bg-[#0e0f11]/50 border border-black/[0.08] dark:border-white/[0.08] space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-bold text-[#1a1815] dark:text-[#f2eee7]">
                      Deck de Visages ({activeVisageDeck.slotItems.filter(Boolean).length} cartas)
                    </div>
                    <p className="text-[11px] text-[#6f6960] dark:text-[#9d988f]">
                      Core dá +2 pontos no próprio conjunto Ink; cada sub-carta dá +1 ponto.
                    </p>
                  </div>
                  <span className="px-2.5 py-1 text-xs font-mono tabular-nums font-semibold rounded-md bg-[#eae5dc] dark:bg-[#22252c] text-[#1a1815] dark:text-[#f2eee7]">
                    Custo {activeVisageDeck.totalCost}/{VISAGE_COST_LIMIT} · {activeVisageDeck.distribution}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {activeVisageDeck.slotItems.map((card, idx) => {
                    if (!card) return null;
                    const isCore = idx === 0;
                    const cost = card.visageCost ?? 1;
                    const pts = isCore && cost >= 3 ? 2 : 1;
                    return (
                      <div
                        key={`${card.id}-${idx}`}
                        className={`p-3 rounded-lg border space-y-1.5 ${
                          isCore
                            ? 'border-[#d96b27]/50 bg-[#d96b27]/[0.06] dark:bg-[#d96b27]/[0.1]'
                            : 'border-black/[0.06] dark:border-white/[0.06] bg-[#f4f1ec] dark:bg-[#15171b]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-xs font-bold text-[#1a1815] dark:text-[#f2eee7] leading-snug">
                            {isCore ? 'Core · ' : `Sub ${idx} · `}
                            {formatItemName(card)}
                          </span>
                          <span className="text-[10px] font-mono tabular-nums font-semibold text-[#c25d1f] dark:text-[#f08b49] shrink-0">
                            C{cost} · +{pts}
                          </span>
                        </div>
                        <div className="text-[10px] font-semibold text-[#b56a0e] dark:text-[#f0b65e]">
                          {formatInkSet(card.visageSetName)}
                        </div>
                        {card.visageMainStat && (
                          <p className="text-[11px] text-[#3a3630] dark:text-[#d8d3ca]">
                            <strong>Atributo:</strong> {card.visageMainStat}
                          </p>
                        )}
                        <p className="text-[11px] text-[#5d574e] dark:text-[#a6a198] leading-snug">
                          {isCore ? card.effect : card.visageSubBonus || card.description}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {activeVisageDeck.setEntries.length > 0 && (
                  <div className="pt-3 border-t border-black/[0.08] dark:border-white/[0.08] space-y-3">
                    <div className="text-xs font-bold text-[#1a1815] dark:text-[#f2eee7]">
                      Pontos de Conjunto Ink (2 / 4 pontos)
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {activeVisageDeck.setEntries.map((entry) => (
                        <div
                          key={entry.setName}
                          className="p-3 rounded-lg bg-[#faf8f4] dark:bg-[#15171b] border border-black/[0.06] dark:border-white/[0.06] space-y-1.5"
                        >
                          <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#1a1815] dark:text-[#f2eee7]">
                            <span>{formatInkSet(entry.setName)}</span>
                            <span className="font-mono text-[#c25d1f] dark:text-[#f08b49]">
                              {entry.points} pt{entry.points === 1 ? '' : 's'}
                            </span>
                          </div>
                          {entry.bonuses.map((b) => (
                            <p
                              key={b.pieces}
                              className={`text-[11px] leading-snug ${
                                b.active
                                  ? 'text-[#145338] dark:text-[#8ce6ba]'
                                  : 'text-[#7d776e] dark:text-[#7c776f]'
                              }`}
                            >
                              <strong className="font-mono">
                                {b.pieces} pts ({b.active ? 'ATIVO' : `falta ${b.missing}`}):
                              </strong>{' '}
                              {b.effect}
                            </p>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 5-Piece Armor Breakdown + Live 2/3/5-Piece Set Bonus Summary */}
            {readerTab === 'main' && activeSelected.armorPieces.length > 0 && (
              <div className="p-5 rounded-xl bg-white dark:bg-[#0e0f11]/50 border border-black/[0.08] dark:border-white/[0.08] space-y-4">
                <div className="text-sm font-bold text-[#1a1815] dark:text-[#f2eee7]">
                  Composição das 5 peças e skills individuais
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
                  {activeSelected.armorPieces.map((piece) => {
                    const { slot, setName } = parseArmorPiece(piece);
                    const matchedSet = findArmorSetByName(setName);
                    const slotDesc = slot ? matchedSet?.pieceSkillsBySlot?.[slot] : undefined;
                    return (
                      <div
                        key={piece}
                        className="p-3 rounded-lg bg-[#f4f1ec] dark:bg-[#15171b] border border-black/[0.06] dark:border-white/[0.06] space-y-1"
                      >
                        <div className="font-semibold text-[#1a1815] dark:text-[#f2eee7]">
                          {piece}
                        </div>
                        {slotDesc && (
                          <p className="text-[11px] text-[#5d574e] dark:text-[#a6a198] leading-snug">
                            {slotDesc}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>

                {activePieceBonuses.length > 0 && (
                  <div className="pt-3 border-t border-black/[0.08] dark:border-white/[0.08] space-y-3">
                    <div className="text-xs font-bold text-[#1a1815] dark:text-[#f2eee7]">
                      Bônus de conjunto (2 / 3 / 5 peças)
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {activePieceBonuses.map((entry) => (
                        <div
                          key={entry.setName}
                          className="p-3 rounded-lg bg-[#faf8f4] dark:bg-[#15171b] border border-black/[0.06] dark:border-white/[0.06] space-y-1.5"
                        >
                          <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#1a1815] dark:text-[#f2eee7]">
                            <span>{entry.setName}</span>
                            <span className="font-mono text-[#c25d1f] dark:text-[#f08b49]">
                              {entry.count}/5 pç
                            </span>
                          </div>
                          {entry.bonuses.map((b) => (
                            <p
                              key={b.pieces}
                              className={`text-[11px] leading-snug ${
                                b.active
                                  ? 'text-[#145338] dark:text-[#8ce6ba]'
                                  : 'text-[#7d776e] dark:text-[#7c776f]'
                              }`}
                            >
                              <strong className="font-mono">
                                {b.pieces}pç ({b.active ? 'ATIVO' : `falta ${b.missing}`}):
                              </strong>{' '}
                              {b.effect}
                            </p>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeSkillTotals.length > 0 && (
                  <div className="pt-3 border-t border-black/[0.08] dark:border-white/[0.08]">
                    <ArmorSkillsSummary skills={activeSkillTotals} compact />
                  </div>
                )}
              </div>
            )}

            {/* Alternate build armor 2/3/5-piece bonuses */}
            {readerTab === 'alt' && activeArmorItem?.setBonuses && (
              <div className="p-5 rounded-xl bg-white dark:bg-[#0e0f11]/50 border border-black/[0.08] dark:border-white/[0.08] space-y-2.5">
                <div className="text-sm font-bold text-[#1a1815] dark:text-[#f2eee7]">
                  Bônus de conjunto da 2ª build ({activeArmorItem.name})
                </div>
                <div className="space-y-1.5">
                  {activeArmorItem.setBonuses.map((b) => (
                    <p key={b.pieces} className="text-xs text-[#3a3630] dark:text-[#cfc9bf] leading-relaxed">
                      <strong className="font-mono text-[#b56a0e] dark:text-[#f0b65e]">
                        {b.title}:
                      </strong>{' '}
                      {b.effect}
                    </p>
                  ))}
                </div>
              </div>
            )}

            {/* Pet / Buddy Block with FULL SKILLS & DESCRIPTIONS */}
            {activeBuddy && (
              <div className="p-5 rounded-xl bg-white dark:bg-[#0e0f11]/60 border border-[#d96b27]/30 space-y-4">
                <div className="flex items-start gap-3.5">
                  <BuddyCrest buddy={activeBuddy} />
                  <div className="min-w-0 flex-1">
                    <div className="text-xs text-[#b56a0e] dark:text-[#f0b65e] font-semibold">
                      Pet / Buddy Recomendado · {activeBuddy.species} ({activeBuddy.rarity})
                    </div>
                    <h3 className="font-display text-2xl font-bold text-[#1a1815] dark:text-[#f2eee7]">
                      {activeBuddy.name}
                    </h3>
                    <p className="text-xs text-[#6f6960] dark:text-[#9d988f]">
                      Bônus de esquadrão: {activeBuddy.squadBonus}
                    </p>
                  </div>
                </div>

                <div className="space-y-2 text-xs border-t border-black/[0.06] dark:border-white/[0.06] pt-3">
                  <p className="text-[#3a3630] dark:text-[#d8d3ca] leading-relaxed">
                    <strong className="text-[#1a1815] dark:text-[#f2eee7]">
                      Core Passive ({activeBuddy.corePassiveName}):{' '}
                    </strong>
                    {activeBuddy.corePassiveDescription}
                  </p>
                  {activeBuddy.skills.map((sk) => (
                    <p key={sk.name} className="text-[#5d574e] dark:text-[#b5b0a6] leading-relaxed">
                      <strong className="text-[#1a1815] dark:text-[#f2eee7]">
                        {sk.name} ({sk.type}):{' '}
                      </strong>
                      {sk.description}
                    </p>
                  ))}
                  <p className="text-[#5d574e] dark:text-[#b5b0a6] leading-relaxed">
                    <strong className="text-[#c25d1f] dark:text-[#f08b49]">
                      Ultimate ({activeBuddy.ultimateName}):{' '}
                    </strong>
                    {activeBuddy.ultimateDescription}
                  </p>
                </div>
              </div>
            )}

            {/* Percepções (Insights) + Priority Skills WITH DESCRIPTIONS */}
            {(() => {
              const insightEntries = activeSelected.prioritySkills.filter(isInsightEntry);
              const combatSkills = activeSelected.prioritySkills.filter((sk) => !isInsightEntry(sk));
              const charInsights = getCharacterInsights(activeSelected.characterId);
              return (
                <>
                  {insightEntries.length > 0 && (
                    <div className="p-5 rounded-xl bg-white dark:bg-[#0e0f11]/60 border border-[#b56a0e]/35 space-y-3">
                      <h3 className="font-display text-2xl font-bold text-[#1a1815] dark:text-[#f2eee7]">
                        Percepções da build (Insights)
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {insightEntries.map((raw, idx) => {
                          const cleanName = raw.replace(/^percep[cç][aã]o:\s*/i, '').trim();
                          const matchedNode = charInsights?.nodes.find((n) =>
                            cleanName.toLowerCase().includes(n.name.toLowerCase())
                          );
                          return (
                            <div
                              key={`${raw}-${idx}`}
                              className="p-3 rounded-lg bg-[#faf8f4] dark:bg-[#15171b] border border-[#b56a0e]/25 space-y-1"
                            >
                              <div className="flex items-start justify-between gap-2 text-xs font-bold text-[#1a1815] dark:text-[#f2eee7]">
                                <span>{cleanName}</span>
                                {matchedNode?.cost && (
                                  <span className="font-mono text-[10px] text-[#b56a0e] dark:text-[#f0b65e] shrink-0">
                                    {matchedNode.cost} pts
                                  </span>
                                )}
                              </div>
                              {matchedNode && (
                                <p className="text-[11px] text-[#5d574e] dark:text-[#a6a198] leading-snug">
                                  {matchedNode.effect}
                                </p>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {combatSkills.length > 0 && (
                    <div className="space-y-4">
                      <h3 className="font-display text-2xl font-bold text-[#1a1815] dark:text-[#f2eee7]">
                        Skills prioritárias e descrições
                      </h3>
                      <ol className="divide-y divide-black/[0.06] dark:divide-white/[0.06] border-t border-b border-black/[0.08] dark:border-white/[0.08]">
                        {combatSkills.map((sk, idx) => {
                          const detail = findSkillDescription(sk);
                          return (
                            <li key={`${sk}-${idx}`} className="py-3.5 flex items-start gap-4 text-sm">
                              <span className="font-mono tabular-nums text-xs text-[#b56a0e] dark:text-[#f0b65e] w-8 pt-0.5 shrink-0">
                                0{idx + 1}.
                              </span>
                              <div className="space-y-0.5">
                                <div className="font-semibold text-[#1a1815] dark:text-[#f2eee7]">
                                  {sk}
                                  {detail?.cooldown ? (
                                    <span className="ml-2 text-xs font-normal text-[#6f6960] dark:text-[#9d988f]">
                                      · Recarga {detail.cooldown}
                                    </span>
                                  ) : null}
                                </div>
                                {detail && (
                                  <p className="text-xs text-[#5d574e] dark:text-[#a6a198] leading-relaxed">
                                    {detail.description}
                                  </p>
                                )}
                              </div>
                            </li>
                          );
                        })}
                      </ol>
                    </div>
                  )}
                </>
              );
            })()}

            {/* Rotation Order */}
            <div className="space-y-4">
              <h3 className="font-display text-2xl font-bold text-[#1a1815] dark:text-[#f2eee7]">
                Ordem de rotação em combate
              </h3>
              <ol className="divide-y divide-black/[0.06] dark:divide-white/[0.06] border-t border-b border-black/[0.08] dark:border-white/[0.08]">
                {activeSelected.rotationSteps.map((step, idx) => (
                  <li key={`${idx}-${step}`} className="py-4 flex items-start gap-4 text-sm">
                    <span className="font-mono tabular-nums text-xs text-[#c25d1f] dark:text-[#f08b49] pt-0.5 w-16 shrink-0">
                      Passo {idx + 1}
                    </span>
                    <p className="text-[#3a3630] dark:text-[#cfc9bf] leading-relaxed">{step}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
              {activeSelected.squadmates.length > 0 && (
                <div>
                  <h4 className="font-display text-lg font-bold text-[#1a1815] dark:text-[#f2eee7]">
                    Esquadrão recomendado
                  </h4>
                  <p className="text-[#5d574e] dark:text-[#b5b0a6] mt-1">
                    {activeSelected.squadmates.join(' · ')}
                  </p>
                </div>
              )}
              {activeSelected.recommendedItems.length > 0 && (
                <div>
                  <h4 className="font-display text-lg font-bold text-[#1a1815] dark:text-[#f2eee7]">
                    Consumíveis
                  </h4>
                  <p className="text-[#5d574e] dark:text-[#b5b0a6] mt-1">
                    {activeSelected.recommendedItems.join(' · ')}
                  </p>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-black/[0.08] dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
              {!activeSelected.isReference ? (
                <button
                  type="button"
                  disabled={pendingLikeId === activeSelected.id}
                  onClick={() => handleLike(activeSelected)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg cursor-pointer ${
                    likedIds.has(activeSelected.id)
                      ? 'bg-[#d96b27] text-white'
                      : 'bg-[#eae5dc] dark:bg-[#22252c] text-[#1a1815] dark:text-[#f2eee7]'
                  }`}
                >
                  <Heart
                    className={`w-4 h-4 ${likedIds.has(activeSelected.id) ? 'fill-current' : ''}`}
                  />
                  <span className="tabular-nums">
                    {likedIds.has(activeSelected.id) ? 'Curtido' : 'Curtir'} ({activeSelected.likesCount})
                  </span>
                </button>
              ) : (
                <span className="text-xs text-[#6f6960] dark:text-[#9d988f] tabular-nums">
                  Build de referência · {activeSelected.likesCount} curtidas
                </span>
              )}

              {user && !activeSelected.isReference && activeSelected.authorId === user.uid && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const g = activeSelected;
                      setSelected(null);
                      onEditGuide(g);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium bg-[#eae5dc] dark:bg-[#22252c] text-[#1a1815] dark:text-[#f2eee7] rounded-lg cursor-pointer"
                  >
                    <Pencil className="w-4 h-4" />
                    Editar
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(activeSelected.id)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium bg-[#f9dfdc] dark:bg-[#3b1c1a] text-[#9b2c22] dark:text-[#ff9f96] rounded-lg cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                    Excluir
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
