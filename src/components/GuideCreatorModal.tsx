import React, { useEffect, useMemo, useState } from 'react';
import { type User } from 'firebase/auth';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Check,
  Lock,
  LogIn,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { BUDDIES, findBuddyByName } from '../data/buddies';
import { CHARACTERS } from '../data/characters';
import { ITEMS } from '../data/items';
import {
  ARMOR_ITEMS,
  PIECE_LABELS,
  computeArmorSetBonuses,
  findArmorSetByName,
  findItemByName,
  parseArmorPiece,
  shortArmorName,
  summarizeMixedArmor,
} from '../data/armorUtils';
import {
  VISAGE_COST_LIMIT,
  VISAGE_ITEMS,
  VISAGE_SLOT_COUNT,
  buildSuggestedVisageDeck,
  computeVisageDeck,
  findVisageByName,
} from '../data/visageUtils';
import {
  ALL_WEAPON_TYPES,
  ELEMENT_COLORS,
  GUIDE_LIMITS,
  ROLE_BUDDY_SPECIES,
  ROLE_LABELS,
  type CharacterData,
  type CommunityGuide,
  type DifficultyType,
  type ItemData,
  type WeaponClassType,
} from '../data/types';
import { validateGuideInput, type GuideFormInput } from '../lib/guidesService';
import { BuddyCrest, CharacterCrest, ItemEmblem } from './Artwork';
import { useItemLanguage } from '../lib/itemLanguage';
import { ItemLanguageToggle } from './ItemLanguageToggle';
import { computeArmorSkillTotals } from '../data/equipmentSkills';
import { ArmorSkillsSummary } from './ArmorSkillsSummary';
import {
  INSIGHT_SYSTEM_NOTE,
  formatInsightSkillLabel,
  getCharacterInsights,
} from '../data/insights';

interface GuideCreatorModalProps {
  open: boolean;
  user: User | null;
  initialCharacter?: CharacterData | null;
  editingGuide?: CommunityGuide | null;
  onClose: () => void;
  onSignIn: () => Promise<void>;
  onSubmit: (input: GuideFormInput, editingId?: string) => Promise<void>;
}

const WEAPON_ITEMS = ITEMS.filter((i) => i.category === 'Armas');
const CONSUMABLE_ITEMS = ITEMS.filter(
  (i) => i.category === 'Consumíveis' || i.category === 'Materiais & Moedas'
);

const SCENARIO_PRESETS = [
  'F2P / Progressão',
  'Solo / Sobrevivência',
  'Co-op / Dano Máximo',
  'Chefes Agressivos',
];

function SelectableItemCard({
  item,
  selected,
  onSelect,
  footerHint,
}: {
  item: ItemData;
  selected: boolean;
  onSelect: () => void;
  footerHint?: string;
}) {
  const { formatItemName, getAltItemName } = useItemLanguage();
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`text-left p-3.5 rounded-xl border flex items-start gap-3 transition-colors cursor-pointer ${
        selected
          ? 'border-[#d96b27] bg-[#d96b27]/10 dark:bg-[#d96b27]/15'
          : 'border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#0e0f11]/60 hover:border-[#d96b27]/50'
      }`}
    >
      <ItemEmblem item={item} size="sm" />
      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="text-xs font-bold text-[#1a1815] dark:text-[#f2eee7] leading-snug">
              {formatItemName(item)}
            </div>
            {getAltItemName(item) && (
              <div className="text-[10px] text-[#7d776e] dark:text-[#8d887f]">
                {getAltItemName(item)}
              </div>
            )}
          </div>
          {selected && <Check className="w-3.5 h-3.5 text-[#d96b27] shrink-0 mt-0.5" />}
        </div>
        <div className="text-[11px] text-[#6f6960] dark:text-[#9d988f]">
          {item.weaponType ? `${item.weaponType} · ` : ''}
          {item.element ? `${item.element} · ` : ''}
          {item.visageCost ? `Custo ${item.visageCost}` : item.rankRange || item.rarity}
        </div>
        {item.weaponSkill && (
          <div className="text-[10px] font-semibold text-[#c25d1f] dark:text-[#f08b49]">
            {item.weaponSkill}
          </div>
        )}
        <p className="text-[11px] text-[#5d574e] dark:text-[#a6a198] leading-snug">
          {item.description}
        </p>
        <p className="text-[11px] text-[#3a3630] dark:text-[#cfc9bf] leading-snug">
          <strong>Efeito:</strong> {item.effect}
        </p>
        {item.setBonuses && item.setBonuses.length > 0 && (
          <div className="pt-1.5 mt-1 border-t border-black/[0.06] dark:border-white/[0.06] space-y-1">
            {item.setBonuses.map((tier) => (
              <p
                key={tier.pieces}
                className="text-[10px] leading-snug text-[#4f4a42] dark:text-[#b5b0a6]"
              >
                <strong className="font-mono text-[#b56a0e] dark:text-[#f0b65e]">
                  {tier.pieces}pç:
                </strong>{' '}
                {tier.effect}
              </p>
            ))}
          </div>
        )}
        {item.skills && item.skills.length > 0 && (
          <p className="text-[10px] text-[#b56a0e] dark:text-[#f0b65e] pt-0.5">
            Skills: {item.skills.join(' · ')}
          </p>
        )}
        <p className="text-[10px] text-[#7d776e] dark:text-[#8d887f]">
          Origem: {item.source}
        </p>
        {footerHint && (
          <p className="text-[10px] text-[#c25d1f] dark:text-[#f08b49] font-medium pt-0.5">
            {footerHint}
          </p>
        )}
      </div>
    </button>
  );
}

export const GuideCreatorModal: React.FC<GuideCreatorModalProps> = ({
  open,
  user,
  initialCharacter,
  editingGuide,
  onClose,
  onSignIn,
  onSubmit,
}) => {
  const { formatItemName, formatItemNameByString, formatInkSet } = useItemLanguage();
  const defaultChar = initialCharacter ?? CHARACTERS.find((c) => c.id === 'midori') ?? CHARACTERS[0];

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [characterId, setCharacterId] = useState(defaultChar.id);
  const [flexWeaponType, setFlexWeaponType] = useState<WeaponClassType>('Espada Longa');
  const [showOtherElements, setShowOtherElements] = useState(false);
  const [title, setTitle] = useState('');
  const [difficulty, setDifficulty] = useState<DifficultyType>('Intermediário');
  const [patchVersion, setPatchVersion] = useState('S1 · Dez 2026');
  const [weaponName, setWeaponName] = useState(defaultChar.recommendedWeapon);
  const [armorSet, setArmorSet] = useState(defaultChar.recommendedArmor);
  const [armorPieces, setArmorPieces] = useState<string[]>(['', '', '', '', '']);
  const [visageCards, setVisageCards] = useState<string[]>(() =>
    buildSuggestedVisageDeck(defaultChar.recommendedVisage, defaultChar.recommendedVisageSet)
  );
  const [visageCore, setVisageCore] = useState(defaultChar.recommendedVisage);
  const [visageSet, setVisageSet] = useState(defaultChar.recommendedVisageSet);
  const [visageDistribution, setVisageDistribution] = useState('4-3-3-1-1');
  const [buddyName, setBuddyName] = useState(defaultChar.buddy ?? '');
  const [showAllBuddies, setShowAllBuddies] = useState(false);

  const [prioritySkills, setPrioritySkills] = useState<string[]>([]);
  const [newSkill, setNewSkill] = useState('');
  const [newInsight, setNewInsight] = useState('');
  const [rotationSteps, setRotationSteps] = useState<string[]>([]);
  const [newStep, setNewStep] = useState('');
  const [recommendedItems, setRecommendedItems] = useState<string[]>([]);
  const [squadmates, setSquadmates] = useState<string[]>([]);
  const [summary, setSummary] = useState('');

  // Optional 2nd build
  const [hasAltBuild, setHasAltBuild] = useState(false);
  const [altScenario, setAltScenario] = useState('F2P / Progressão');
  const [altTitle, setAltTitle] = useState('');
  const [altWeaponName, setAltWeaponName] = useState('');
  const [altArmorSet, setAltArmorSet] = useState('');
  const [altVisageCore, setAltVisageCore] = useState('');
  const [altBuddyName, setAltBuddyName] = useState('');
  const [altNotes, setAltNotes] = useState('');

  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const selectedChar = CHARACTERS.find((c) => c.id === characterId) ?? CHARACTERS[0];
  const selectedInsights = useMemo(
    () => getCharacterInsights(selectedChar.id),
    [selectedChar.id]
  );
  const isFlexChar = selectedChar.weapon === 'Todas as 8 armas';
  const activeWeaponType: WeaponClassType = isFlexChar
    ? flexWeaponType
    : (selectedChar.weapon as WeaponClassType);

  // Strictly lock weapon list to the character's weapon class AND element (unless user toggles flex)
  const allowedWeapons = useMemo(() => {
    const byClass = WEAPON_ITEMS.filter((w) => w.weaponType === activeWeaponType);
    if (isFlexChar || selectedChar.element === 'Flex' || showOtherElements) {
      return byClass;
    }
    const byClassAndElement = byClass.filter((w) => w.element === selectedChar.element);
    return byClassAndElement.length > 0 ? byClassAndElement : byClass;
  }, [activeWeaponType, isFlexChar, selectedChar.element, showOtherElements]);

  // Buddy species matching class (Assault -> Palico, Disruptor -> Rutaco, Support -> Trillan)
  const requiredSpecies =
    selectedChar.role === 'Flex' ? null : ROLE_BUDDY_SPECIES[selectedChar.role];

  const availableBuddies = useMemo(() => {
    if (showAllBuddies || !requiredSpecies) return BUDDIES;
    return BUDDIES.filter((b) => b.species === requiredSpecies);
  }, [showAllBuddies, requiredSpecies]);

  const activeSetBonuses = useMemo(
    () => computeArmorSetBonuses(armorPieces),
    [armorPieces]
  );

  const activeSkillTotals = useMemo(
    () => computeArmorSkillTotals(armorPieces, activeSetBonuses),
    [armorPieces, activeSetBonuses]
  );

  const visageDeck = useMemo(() => computeVisageDeck(visageCards), [visageCards]);

  const visageByCost = useMemo(
    () => ({
      4: VISAGE_ITEMS.filter((v) => v.visageCost === 4),
      3: VISAGE_ITEMS.filter((v) => v.visageCost === 3),
      2: VISAGE_ITEMS.filter((v) => v.visageCost === 2),
      1: VISAGE_ITEMS.filter((v) => v.visageCost === 1),
    }),
    []
  );

  const altWeaponItem = useMemo(() => findItemByName(altWeaponName), [altWeaponName]);
  const altArmorItem = useMemo(() => findArmorSetByName(altArmorSet), [altArmorSet]);
  const altVisageItem = useMemo(() => findVisageByName(altVisageCore), [altVisageCore]);
  const altBuddyItem = useMemo(() => findBuddyByName(altBuddyName), [altBuddyName]);

  const setSingleArmorPiece = (idx: number, setShortName: string) => {
    const next = [...armorPieces];
    next[idx] = setShortName ? `${PIECE_LABELS[idx]}: ${setShortName}` : '';
    setArmorPieces(next);
    const autoLabel = summarizeMixedArmor(next);
    if (autoLabel) setArmorSet(autoLabel);
  };

  const updateVisageSlot = (idx: number, nextName: string) => {
    const next = [...visageCards];
    next[idx] = nextName;
    setVisageCards(next);
    const computed = computeVisageDeck(next);
    setVisageCore(next[0] || '');
    setVisageSet(computed.primarySetName);
    setVisageDistribution(computed.distribution);
  };

  const applySuggestedVisages = () => {
    const deck = buildSuggestedVisageDeck(
      selectedChar.recommendedVisage,
      selectedChar.recommendedVisageSet
    );
    setVisageCards(deck);
    const computed = computeVisageDeck(deck);
    setVisageCore(deck[0] || '');
    setVisageSet(computed.primarySetName);
    setVisageDistribution(computed.distribution);
  };

  useEffect(() => {
    if (!open) return;
    setStep(1);
    setError(null);
    setShowAllBuddies(false);
    setShowOtherElements(false);

    if (editingGuide) {
      setCharacterId(editingGuide.characterId);
      const char = CHARACTERS.find((c) => c.id === editingGuide.characterId);
      if (editingGuide.weaponType && ALL_WEAPON_TYPES.includes(editingGuide.weaponType as WeaponClassType)) {
        setFlexWeaponType(editingGuide.weaponType as WeaponClassType);
      } else if (char && char.weapon !== 'Todas as 8 armas') {
        setFlexWeaponType(char.weapon as WeaponClassType);
      }
      setTitle(editingGuide.title);
      setDifficulty(editingGuide.difficulty);
      setPatchVersion(editingGuide.patchVersion);
      setWeaponName(editingGuide.weaponName);
      setArmorSet(editingGuide.armorSet);
      const pieces = ['', '', '', '', ''];
      editingGuide.armorPieces.forEach((p, idx) => {
        if (idx < 5) pieces[idx] = p;
      });
      setArmorPieces(pieces);
      const loadedCards = Array.from({ length: VISAGE_SLOT_COUNT }, (_, idx) => {
        if (editingGuide.visageCards && editingGuide.visageCards.length > 0) {
          return editingGuide.visageCards[idx] ?? '';
        }
        return idx === 0 ? editingGuide.visageCore || '' : '';
      });
      setVisageCards(loadedCards);
      setVisageCore(editingGuide.visageCore);
      setVisageSet(editingGuide.visageSet || char?.recommendedVisageSet || 'Ink of Might');
      setVisageDistribution(editingGuide.visageDistribution);
      setBuddyName(editingGuide.buddyName || char?.buddy || '');
      setPrioritySkills([...editingGuide.prioritySkills]);
      setRotationSteps([...editingGuide.rotationSteps]);
      setRecommendedItems([...editingGuide.recommendedItems]);
      setSquadmates([...editingGuide.squadmates]);
      setSummary(editingGuide.summary);
      setHasAltBuild(Boolean(editingGuide.hasAltBuild));
      setAltScenario(editingGuide.altScenario || 'F2P / Progressão');
      setAltTitle(editingGuide.altTitle || '');
      setAltWeaponName(editingGuide.altWeaponName || '');
      setAltArmorSet(editingGuide.altArmorSet || '');
      setAltVisageCore(editingGuide.altVisageCore || '');
      setAltBuddyName(editingGuide.altBuddyName || '');
      setAltNotes(editingGuide.altNotes || '');
    } else {
      const char = initialCharacter ?? CHARACTERS.find((c) => c.id === 'midori') ?? CHARACTERS[0];
      setCharacterId(char.id);
      const initialType: WeaponClassType =
        char.weapon === 'Todas as 8 armas' ? 'Espada Longa' : (char.weapon as WeaponClassType);
      setFlexWeaponType(initialType);
      const byClass = WEAPON_ITEMS.filter((w) => w.weaponType === initialType);
      const matchingWeapons =
        char.element !== 'Flex'
          ? byClass.filter((w) => w.element === char.element)
          : byClass;
      const pool = matchingWeapons.length > 0 ? matchingWeapons : byClass;
      const defaultWpn =
        pool.find((w) => w.name === char.recommendedWeapon)?.name ||
        pool[0]?.name ||
        char.recommendedWeapon;
      const deck = buildSuggestedVisageDeck(char.recommendedVisage, char.recommendedVisageSet);
      const computedDeck = computeVisageDeck(deck);
      setTitle('');
      setDifficulty('Intermediário');
      setPatchVersion('S1 · Dez 2026');
      setWeaponName(defaultWpn);
      setArmorSet(char.recommendedArmor);
      setArmorPieces(['', '', '', '', '']);
      setVisageCards(deck);
      setVisageCore(deck[0] || char.recommendedVisage);
      setVisageSet(computedDeck.primarySetName || char.recommendedVisageSet);
      setVisageDistribution(computedDeck.distribution);
      setBuddyName(char.buddy || '');
      setPrioritySkills(char.skills.slice(0, 3).map((s) => s.name));
      setRotationSteps([
        'Abra com a skill inicial para ativar a passiva do personagem e do Pet/Buddy.',
      ]);
      setRecommendedItems(['Orvalho Verdejante (Verdant Dew)']);
      setSquadmates(char.idealSquadmates.slice(0, 3));
      setSummary('');
      setHasAltBuild(false);
      setAltScenario('F2P / Progressão');
      setAltTitle('');
      setAltWeaponName(pool[1]?.name || defaultWpn);
      setAltArmorSet('Conjunto de Osso');
      setAltVisageCore('Nergigante');
      setAltBuddyName(char.buddy || '');
      setAltNotes('');
    }
    setNewSkill('');
    setNewInsight('');
    setNewStep('');
  }, [open, editingGuide, initialCharacter]);

  if (!open) return null;

  const handleCharacterChange = (newId: string) => {
    setCharacterId(newId);
    setShowAllBuddies(false);
    setShowOtherElements(false);
    const char = CHARACTERS.find((c) => c.id === newId);
    if (!char || editingGuide) return;
    const nextType: WeaponClassType =
      char.weapon === 'Todas as 8 armas' ? flexWeaponType : (char.weapon as WeaponClassType);
    const byClass = WEAPON_ITEMS.filter((w) => w.weaponType === nextType);
    const matchingWeapons =
      char.element !== 'Flex' ? byClass.filter((w) => w.element === char.element) : byClass;
    const pool = matchingWeapons.length > 0 ? matchingWeapons : byClass;
    const bestWpn =
      pool.find((w) => w.name === char.recommendedWeapon)?.name ||
      pool[0]?.name ||
      char.recommendedWeapon;
    const deck = buildSuggestedVisageDeck(char.recommendedVisage, char.recommendedVisageSet);
    const computedDeck = computeVisageDeck(deck);
    setWeaponName(bestWpn);
    setAltWeaponName(pool[1]?.name || bestWpn);
    setArmorSet(char.recommendedArmor);
    setArmorPieces(['', '', '', '', '']);
    setVisageCards(deck);
    setVisageCore(deck[0] || char.recommendedVisage);
    setVisageSet(computedDeck.primarySetName || char.recommendedVisageSet);
    setVisageDistribution(computedDeck.distribution);
    setBuddyName(char.buddy || '');
    setAltBuddyName(char.buddy || '');
    setPrioritySkills(char.skills.slice(0, 3).map((s) => s.name));
    setSquadmates(char.idealSquadmates.slice(0, 3));
  };

  const handleFlexWeaponTypeChange = (nextType: WeaponClassType) => {
    setFlexWeaponType(nextType);
    const matching = WEAPON_ITEMS.filter((w) => w.weaponType === nextType);
    if (matching.length > 0) {
      setWeaponName(matching[0].name);
      setAltWeaponName(matching[1]?.name || matching[0].name);
    }
  };

  const moveItem = (
    list: string[],
    setter: (next: string[]) => void,
    idx: number,
    dir: -1 | 1
  ) => {
    const target = idx + dir;
    if (target < 0 || target >= list.length) return;
    const copy = [...list];
    const [moved] = copy.splice(idx, 1);
    copy.splice(target, 0, moved);
    setter(copy);
  };

  const addSkill = (val: string) => {
    const clean = val.trim().slice(0, GUIDE_LIMITS.STEP_MAX);
    if (!clean || prioritySkills.includes(clean)) return;
    if (prioritySkills.length >= GUIDE_LIMITS.SKILLS_MAX) {
      setError(
        `Limite de ${GUIDE_LIMITS.SKILLS_MAX} itens entre skills e Percepções atingido. Remova um item da lista para adicionar outro.`
      );
      return;
    }
    setError(null);
    setPrioritySkills([...prioritySkills, clean]);
    setNewSkill('');
  };

  const addStep = () => {
    const clean = newStep.trim().slice(0, GUIDE_LIMITS.STEP_MAX);
    if (!clean || rotationSteps.length >= GUIDE_LIMITS.ROTATION_MAX) return;
    setRotationSteps([...rotationSteps, clean]);
    setNewStep('');
  };

  const toggleItem = (name: string) => {
    if (recommendedItems.includes(name)) {
      setRecommendedItems(recommendedItems.filter((i) => i !== name));
    } else if (recommendedItems.length < GUIDE_LIMITS.ITEMS_MAX) {
      setRecommendedItems([...recommendedItems, name]);
    }
  };

  const toggleSquadmate = (name: string) => {
    if (squadmates.includes(name)) {
      setSquadmates(squadmates.filter((s) => s !== name));
    } else if (squadmates.length < GUIDE_LIMITS.SQUAD_MAX) {
      setSquadmates([...squadmates, name]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      setError('Entre com sua conta Google para publicar a build.');
      return;
    }

    if (visageDeck.overBudget) {
      setError(
        'O custo total das cartas Visage passou de 12. Troque uma carta para fechar no máximo 12/12.'
      );
      return;
    }

    const input: GuideFormInput = {
      title,
      characterId: selectedChar.id,
      characterName: selectedChar.name,
      role: selectedChar.role,
      element: selectedChar.element,
      difficulty,
      patchVersion,
      weaponType: activeWeaponType,
      weaponName,
      armorSet,
      armorPieces: armorPieces.map((p) => p.trim()).filter(Boolean),
      visageCore: visageCards[0] || visageCore,
      visageCards: visageCards.filter(Boolean),
      visageSet: visageDeck.primarySetName || visageSet,
      visageDistribution: visageDeck.distribution || visageDistribution,
      buddyName,
      prioritySkills,
      rotationSteps,
      recommendedItems,
      squadmates,
      summary,
      hasAltBuild,
      altScenario,
      altTitle,
      altWeaponName,
      altArmorSet,
      altVisageCore,
      altBuddyName,
      altNotes,
    };

    const validationError = validateGuideInput(input);
    if (validationError) {
      setError(validationError);
      return;
    }

    setSubmitting(true);
    setError(null);
    try {
      await onSubmit(input, editingGuide?.id);
      onClose();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Não foi possível salvar sua build agora.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 sm:p-6"
      onClick={() => !submitting && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="creator-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-[#faf8f4] dark:bg-[#15171b] border border-black/[0.1] dark:border-white/[0.12] rounded-2xl flex flex-col"
      >
        {/* Header + Stepper */}
        <div className="sticky top-0 z-10 px-4 sm:px-8 pt-5 pb-4 bg-[#faf8f4] dark:bg-[#15171b] border-b border-black/[0.08] dark:border-white/[0.08] space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2
                id="creator-modal-title"
                className="font-display text-2xl sm:text-3xl font-bold text-[#1a1815] dark:text-[#f2eee7]"
              >
                {editingGuide ? 'Editar build' : 'Criar nova build'}
              </h2>
              <p className="text-xs text-[#6f6960] dark:text-[#9d988f]">
                {selectedChar.name} · Arma: <strong>{activeWeaponType}</strong>
                {selectedChar.element !== 'Flex' && !showOtherElements
                  ? ` (${selectedChar.element})`
                  : ''}
                {requiredSpecies ? ` · Pet: ${requiredSpecies}` : ''}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              aria-label="Fechar criador"
              className="p-2 rounded-lg text-[#6f6960] dark:text-[#9d988f] hover:text-[#1a1815] dark:hover:text-[#f2eee7] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
            {[
              { id: 1 as const, short: '1. Herói', full: '1. Personagem & título' },
              { id: 2 as const, short: '2. Gear & Pet', full: '2. Arma, Sets, Visage & Pet' },
              { id: 3 as const, short: '3. Skills/Percep.', full: '3. Skills, Percepções & 2ª build' },
            ].map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setStep(s.id)}
                className={`px-2 sm:px-3 py-2 text-[11px] sm:text-xs font-semibold rounded-lg text-center transition-colors cursor-pointer whitespace-nowrap ${
                  step === s.id
                    ? 'bg-[#d96b27] text-white'
                    : 'bg-[#eae5dc] dark:bg-[#22252c] text-[#5d574e] dark:text-[#a6a198] hover:text-[#1a1815] dark:hover:text-[#f2eee7]'
                }`}
              >
                <span className="sm:hidden">{s.short}</span>
                <span className="hidden sm:inline">{s.full}</span>
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-4 sm:p-8 space-y-8 flex-1">
          {!user && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-white dark:bg-[#1d2027] border border-black/[0.1] dark:border-white/[0.1]">
              <p className="text-sm text-[#3a3630] dark:text-[#d8d3ca]">
                Monte sua build livremente e entre com o Google na hora de publicar.
              </p>
              <button
                type="button"
                onClick={onSignIn}
                className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium bg-[#d96b27] text-white rounded-lg hover:bg-[#c25d1f] whitespace-nowrap cursor-pointer shrink-0"
              >
                <LogIn className="w-3.5 h-3.5" />
                Entrar com Google
              </button>
            </div>
          )}

          {error && (
            <div className="p-3.5 rounded-lg bg-[#fbeee9] dark:bg-[#351b18] border border-[#c24136]/40 text-sm text-[#9b2c22] dark:text-[#ffb8b0]">
              {error}
            </div>
          )}

          {/* STEP 1: Character & Title */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="space-y-1.5 sm:col-span-2">
                  <span className="text-xs font-semibold text-[#3a3630] dark:text-[#cfc9bf]">
                    Nome da sua build
                  </span>
                  <input
                    type="text"
                    required
                    maxLength={GUIDE_LIMITS.TITLE_MAX}
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Ex: Midori Fogo Meta — 3x Rathalos + 2x Rathian & Kojiro"
                    className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#0e0f11] border border-black/[0.12] dark:border-white/[0.12] rounded-lg text-[#1a1815] dark:text-[#f2eee7] placeholder:text-[#8d877d] focus:outline-none focus:border-[#d96b27]"
                  />
                </label>

                <label className="space-y-1.5">
                  <span className="text-xs font-semibold text-[#3a3630] dark:text-[#cfc9bf]">
                    Dificuldade
                  </span>
                  <select
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value as DifficultyType)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#0e0f11] border border-black/[0.12] dark:border-white/[0.12] rounded-lg text-[#1a1815] dark:text-[#f2eee7] focus:outline-none focus:border-[#d96b27]"
                  >
                    <option value="Iniciante">Iniciante</option>
                    <option value="Intermediário">Intermediário</option>
                    <option value="Avançado">Avançado</option>
                  </select>
                </label>

                <label className="space-y-1.5">
                  <span className="text-xs font-semibold text-[#3a3630] dark:text-[#cfc9bf]">
                    Versão / Patch
                  </span>
                  <input
                    type="text"
                    maxLength={GUIDE_LIMITS.PATCH_VERSION_MAX}
                    value={patchVersion}
                    onChange={(e) => setPatchVersion(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#0e0f11] border border-black/[0.12] dark:border-white/[0.12] rounded-lg text-[#1a1815] dark:text-[#f2eee7] focus:outline-none focus:border-[#d96b27]"
                  />
                </label>
              </div>

              <div className="space-y-3">
                <div className="text-xs font-semibold text-[#3a3630] dark:text-[#cfc9bf]">
                  Escolha o personagem (a arma e a classe do pet são definidas automaticamente)
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {CHARACTERS.map((char) => {
                    const active = char.id === characterId;
                    return (
                      <button
                        key={char.id}
                        type="button"
                        onClick={() => handleCharacterChange(char.id)}
                        className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                          active
                            ? 'border-[#d96b27] bg-[#d96b27]/10 dark:bg-[#d96b27]/15'
                            : 'border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#0e0f11]/60 hover:border-[#d96b27]/50'
                        }`}
                      >
                        <CharacterCrest character={char} compact className="w-11 h-11 rounded-lg shrink-0" />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-bold text-[#1a1815] dark:text-[#f2eee7] truncate">
                              {char.name}
                            </span>
                            {active && <Check className="w-4 h-4 text-[#d96b27] shrink-0" />}
                          </div>
                          <div className={`text-[11px] ${ELEMENT_COLORS[char.element].text} truncate`}>
                            {char.element} · {char.weapon}
                          </div>
                          <div className="text-[10px] text-[#6f6960] dark:text-[#9d988f] truncate">
                            {ROLE_LABELS[char.role]}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {isFlexChar && (
                <div className="p-4 rounded-xl bg-white dark:bg-[#0e0f11]/60 border border-[#d96b27]/35 space-y-2">
                  <div className="text-xs font-semibold text-[#1a1815] dark:text-[#f2eee7]">
                    Aventureiro Predestinado — Escolha o tipo de arma da build
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {ALL_WEAPON_TYPES.map((wt) => (
                      <button
                        key={wt}
                        type="button"
                        onClick={() => handleFlexWeaponTypeChange(wt)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-lg cursor-pointer ${
                          flexWeaponType === wt
                            ? 'bg-[#d96b27] text-white'
                            : 'bg-[#eae5dc] dark:bg-[#22252c] text-[#5d574e] dark:text-[#a6a198]'
                        }`}
                      >
                        {wt}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 2: Locked Weapon, Mixed Armor 5-slots, Visage Core + Ink Set, Buddy/Pet */}
          {step === 2 && (
            <div className="space-y-8">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-black/[0.06] dark:border-white/[0.06]">
                <span className="text-xs text-[#6f6960] dark:text-[#9d988f]">
                  Escolha como visualizar os nomes oficiais de sets, Visagens e itens:
                </span>
                <ItemLanguageToggle />
              </div>
              {/* 1. WEAPON — Locked to character's weapon class AND element */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="space-y-0.5">
                    <h3 className="font-display text-2xl font-bold text-[#1a1815] dark:text-[#f2eee7]">
                      Arma ({activeWeaponType}
                      {!isFlexChar && selectedChar.element !== 'Flex' && !showOtherElements
                        ? ` · ${selectedChar.element}`
                        : ''}
                      )
                    </h3>
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#6f6960] dark:text-[#9d988f]">
                      <Lock className="w-3.5 h-3.5" />
                      {!isFlexChar && selectedChar.element !== 'Flex' && !showOtherElements
                        ? `Travada em ${activeWeaponType} · ${selectedChar.element} para ${selectedChar.name}`
                        : `Filtrada pela classe ${activeWeaponType}`}
                    </span>
                  </div>
                  {!isFlexChar && selectedChar.element !== 'Flex' && (
                    <button
                      type="button"
                      onClick={() => setShowOtherElements((v) => !v)}
                      className="text-xs font-medium text-[#c25d1f] dark:text-[#f08b49] hover:underline cursor-pointer"
                    >
                      {showOtherElements
                        ? `Só ${selectedChar.element}`
                        : 'Ver outros elementos'}
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {allowedWeapons.map((item) => (
                    <SelectableItemCard
                      key={item.id}
                      item={item}
                      selected={weaponName === item.name}
                      onSelect={() => setWeaponName(item.name)}
                    />
                  ))}
                </div>
                <input
                  type="text"
                  maxLength={GUIDE_LIMITS.WEAPON_MAX}
                  value={weaponName}
                  onChange={(e) => setWeaponName(e.target.value)}
                  placeholder={`Ou digite outra ${activeWeaponType} personalizada...`}
                  className="w-full px-3.5 py-2 text-xs bg-white dark:bg-[#0e0f11] border border-black/[0.12] dark:border-white/[0.1] rounded-lg text-[#1a1815] dark:text-[#f2eee7] focus:outline-none focus:border-[#d96b27]"
                />
              </div>

              {/* 2. ARMOR — 5 Individual Pieces (with per-slot descriptions) + Live 2/3/5-Piece Set Bonus Tracker */}
              <div className="space-y-4 pt-6 border-t border-black/[0.08] dark:border-white/[0.08]">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-2xl font-bold text-[#1a1815] dark:text-[#f2eee7]">
                    Armadura (5 peças — suporte a mixed set)
                  </h3>
                  <span className="text-xs text-[#b56a0e] dark:text-[#f0b65e] font-medium">
                    Atual: {armorSet}
                  </span>
                </div>

                {/* 5 individual armor piece selectors WITH description under each chosen piece */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 p-4 rounded-xl bg-white dark:bg-[#0e0f11]/60 border border-black/[0.08] dark:border-white/[0.08]">
                  {PIECE_LABELS.map((label, idx) => {
                    const { setName: currentVal } = parseArmorPiece(armorPieces[idx]);
                    const matchedSet = currentVal ? findArmorSetByName(currentVal) : undefined;
                    const slotSkill = matchedSet?.pieceSkillsBySlot?.[label];
                    const equippedCount = currentVal
                      ? activeSetBonuses.find((e) => e.setName === currentVal)?.count ?? 0
                      : 0;
                    return (
                      <div
                        key={label}
                        className={`p-3 rounded-lg border space-y-2 ${
                          matchedSet
                            ? 'border-[#d96b27]/40 bg-[#faf8f4] dark:bg-[#15171b]'
                            : 'border-black/[0.08] dark:border-white/[0.08] bg-[#faf8f4]/70 dark:bg-[#15171b]/60'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-[#1a1815] dark:text-[#f2eee7]">
                            {label}
                          </span>
                          {equippedCount > 0 && (
                            <span
                              className={`text-[10px] font-mono tabular-nums font-semibold ${
                                equippedCount >= 2
                                  ? 'text-[#1c7c54] dark:text-[#6fd9a7]'
                                  : 'text-[#6f6960] dark:text-[#9d988f]'
                              }`}
                            >
                              {equippedCount}/5 peças
                            </span>
                          )}
                        </div>
                        <select
                          aria-label={label}
                          value={currentVal}
                          onChange={(e) => setSingleArmorPiece(idx, e.target.value)}
                          className="w-full px-2.5 py-2 text-xs bg-white dark:bg-[#0e0f11] border border-black/[0.12] dark:border-white/[0.12] rounded-lg text-[#1a1815] dark:text-[#f2eee7] focus:outline-none focus:border-[#d96b27]"
                        >
                          <option value="">Escolher peça...</option>
                          {ARMOR_ITEMS.map((arm) => {
                            const s = shortArmorName(arm.name);
                            const pieceLabel = formatItemName(arm)
                              .replace(/^Conjunto\s+(?:de\s+)?/i, '')
                              .replace(/\s+Set$/i, '')
                              .replace(/\s*\([^)]*\)\s*/g, ' ')
                              .trim();
                            return (
                              <option key={arm.id} value={s}>
                                {pieceLabel} ({arm.element || 'Flex'})
                              </option>
                            );
                          })}
                        </select>
                        {matchedSet ? (
                          <div className="space-y-1 text-[11px] leading-snug">
                            <p className="text-[#3a3630] dark:text-[#d8d3ca]">
                              <strong className="text-[#b56a0e] dark:text-[#f0b65e]">Peça:</strong>{' '}
                              {slotSkill || matchedSet.effect}
                            </p>
                            <p className="text-[10px] text-[#6f6960] dark:text-[#9d988f]">
                              {matchedSet.element || 'Flex'} · {matchedSet.rankRange}
                            </p>
                          </div>
                        ) : (
                          <p className="text-[10px] text-[#7d776e] dark:text-[#8d887f]">
                            Selecione uma peça acima para ver a skill deste slot.
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Live Set Bonus Tracker (2 / 3 / 5 pieces) */}
                <div className="p-4 rounded-xl bg-white dark:bg-[#0e0f11]/60 border border-[#d96b27]/30 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-[#1a1815] dark:text-[#f2eee7]">
                      Bônus de conjunto ativos (2 / 3 / 5 peças)
                    </h4>
                    <span className="text-[11px] text-[#6f6960] dark:text-[#9d988f]">
                      {armorPieces.filter(Boolean).length}/5 peças equipadas
                    </span>
                  </div>

                  {activeSetBonuses.length === 0 ? (
                    <p className="text-xs text-[#6f6960] dark:text-[#9d988f]">
                      Escolha peças nos 5 slots acima para ver quais bônus de 2, 3 e 5 peças serão ativados. Se quiser um conjunto completo, basta escolher o mesmo set nas 5 peças.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {activeSetBonuses.map((entry) => (
                        <div
                          key={entry.setName}
                          className="p-3 rounded-lg bg-[#f4f1ec] dark:bg-[#15171b] border border-black/[0.06] dark:border-white/[0.06] space-y-2"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-bold text-[#1a1815] dark:text-[#f2eee7]">
                              {entry.setName}
                            </span>
                            <span className="text-[11px] font-mono tabular-nums font-semibold text-[#c25d1f] dark:text-[#f08b49]">
                              {entry.count}/5 peças
                            </span>
                          </div>
                          {entry.bonuses.length > 0 ? (
                            <div className="space-y-1.5">
                              {entry.bonuses.map((b) => (
                                <div
                                  key={b.pieces}
                                  className={`text-[11px] leading-snug p-2 rounded-md border ${
                                    b.active
                                      ? 'border-[#1c7c54]/40 bg-[#1c7c54]/10 text-[#145338] dark:text-[#a6f0cc]'
                                      : 'border-black/[0.06] dark:border-white/[0.06] bg-white/60 dark:bg-[#0e0f11]/40 text-[#6f6960] dark:text-[#8d887f]'
                                  }`}
                                >
                                  <div className="flex flex-wrap items-center justify-between gap-1 font-semibold">
                                    <span>{b.title}</span>
                                    <span className="font-mono text-[10px]">
                                      {b.active
                                        ? 'ATIVO'
                                        : `Falta ${b.missing} ${b.missing === 1 ? 'peça' : 'peças'}`}
                                    </span>
                                  </div>
                                  <p className="mt-0.5">{b.effect}</p>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <p className="text-[11px] text-[#6f6960] dark:text-[#9d988f]">
                              {entry.item?.effect || 'Conjunto personalizado.'}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Live Equipment Skill Totals (Informações da Habilidade) */}
                <ArmorSkillsSummary skills={activeSkillTotals} />
              </div>

              {/* 3. VISAGE 5-SLOT DECK BUILDER (COST LIMIT 12 · CORE +2 PTS / SUB +1 PT) */}
              <div className="space-y-4 pt-6 border-t border-black/[0.08] dark:border-white/[0.08]">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <h3 className="font-display text-2xl font-bold text-[#1a1815] dark:text-[#f2eee7]">
                      Cartas Visage (5 slots · Custo máx. {VISAGE_COST_LIMIT})
                    </h3>
                    <p className="text-xs text-[#6f6960] dark:text-[#9d988f] max-w-2xl">
                      No jogo, o <strong>Slot 1 (Core, Custo 4 ou 3)</strong> ativa o efeito principal e vale <strong>+2 pontos</strong> no próprio conjunto Ink (<em>Proof of Mastery</em>). As outras 4 sub-cartas valem <strong>+1 ponto</strong> cada.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <span
                      className={`px-3 py-1.5 text-xs font-mono tabular-nums font-bold rounded-lg border ${
                        visageDeck.overBudget
                          ? 'border-[#c24136]/50 bg-[#c24136]/15 text-[#9b2c22] dark:text-[#ffb8b0]'
                          : visageDeck.totalCost === VISAGE_COST_LIMIT
                          ? 'border-[#1c7c54]/45 bg-[#1c7c54]/12 text-[#145338] dark:text-[#8ce6ba]'
                          : 'border-[#b56a0e]/40 bg-[#b56a0e]/10 text-[#8a4f08] dark:text-[#f0b65e]'
                      }`}
                    >
                      Custo: {visageDeck.totalCost}/{VISAGE_COST_LIMIT} · {visageDeck.distribution}
                    </span>
                    <button
                      type="button"
                      onClick={applySuggestedVisages}
                      className="px-3 py-1.5 text-xs font-medium bg-[#eae5dc] dark:bg-[#22252c] text-[#1a1815] dark:text-[#f2eee7] rounded-lg hover:bg-[#ded7cc] dark:hover:bg-[#2c303a] cursor-pointer"
                    >
                      Preencher deck sugerido
                    </button>
                  </div>
                </div>

                {visageDeck.overBudget && (
                  <div className="p-3 rounded-lg bg-[#fbeee9] dark:bg-[#351b18] border border-[#c24136]/40 text-xs text-[#9b2c22] dark:text-[#ffb8b0]">
                    Custo acima do limite de {VISAGE_COST_LIMIT} ({visageDeck.totalCost}/{VISAGE_COST_LIMIT}). Troque uma carta por uma de custo menor (ex: 4-3-3-1-1 ou 4-3-2-2-1).
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 p-4 rounded-xl bg-white dark:bg-[#0e0f11]/60 border border-black/[0.08] dark:border-white/[0.08]">
                  {Array.from({ length: VISAGE_SLOT_COUNT }, (_, idx) => {
                    const isCoreSlot = idx === 0;
                    const cardName = visageCards[idx] ?? '';
                    const cardItem = findVisageByName(cardName);
                    const costVal = cardItem?.visageCost ?? 0;
                    const ptsGiven = cardItem ? (isCoreSlot && costVal >= 3 ? 2 : 1) : 0;
                    return (
                      <div
                        key={idx}
                        className={`p-3 rounded-lg border space-y-2 ${
                          isCoreSlot
                            ? 'border-[#d96b27]/60 bg-[#d96b27]/[0.06] dark:bg-[#d96b27]/[0.09] sm:col-span-2 lg:col-span-1'
                            : cardItem
                            ? 'border-black/[0.1] dark:border-white/[0.12] bg-[#faf8f4] dark:bg-[#15171b]'
                            : 'border-black/[0.08] dark:border-white/[0.08] bg-[#faf8f4]/70 dark:bg-[#15171b]/60'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-[#1a1815] dark:text-[#f2eee7]">
                            {isCoreSlot ? 'Slot 1 — Core' : `Slot ${idx + 1} — Sub-carta`}
                          </span>
                          {cardItem && (
                            <span
                              className={`text-[10px] font-mono tabular-nums font-semibold ${
                                isCoreSlot && costVal >= 3
                                  ? 'text-[#c25d1f] dark:text-[#f08b49]'
                                  : 'text-[#1c7c54] dark:text-[#6fd9a7]'
                              }`}
                            >
                              C{costVal} · +{ptsGiven} pt{ptsGiven > 1 ? 's' : ''}
                            </span>
                          )}
                        </div>

                        <select
                          aria-label={isCoreSlot ? 'Visage Slot 1 Core' : `Visage Slot ${idx + 1}`}
                          value={cardItem?.name ?? ''}
                          onChange={(e) => updateVisageSlot(idx, e.target.value)}
                          className="w-full px-2.5 py-2 text-xs bg-white dark:bg-[#0e0f11] border border-black/[0.12] dark:border-white/[0.12] rounded-lg text-[#1a1815] dark:text-[#f2eee7] focus:outline-none focus:border-[#d96b27]"
                        >
                          <option value="">Escolher carta...</option>
                          {isCoreSlot ? (
                            <>
                              <optgroup label="Custo 4 · Core (+2 pts no conjunto)">
                                {visageByCost[4].map((v) => (
                                  <option key={v.id} value={v.name}>
                                    {formatItemName(v)} — {formatInkSet(v.visageSetName)}
                                  </option>
                                ))}
                              </optgroup>
                              <optgroup label="Custo 3 · Core (+2 pts no conjunto)">
                                {visageByCost[3].map((v) => (
                                  <option key={v.id} value={v.name}>
                                    {formatItemName(v)} — {formatInkSet(v.visageSetName)}
                                  </option>
                                ))}
                              </optgroup>
                            </>
                          ) : (
                            <>
                              <optgroup label="Custo 3 (+1 pt)">
                                {visageByCost[3].map((v) => (
                                  <option key={v.id} value={v.name}>
                                    {formatItemName(v)} — {formatInkSet(v.visageSetName)}
                                  </option>
                                ))}
                              </optgroup>
                              <optgroup label="Custo 2 (+1 pt)">
                                {visageByCost[2].map((v) => (
                                  <option key={v.id} value={v.name}>
                                    {formatItemName(v)} — {formatInkSet(v.visageSetName)}
                                  </option>
                                ))}
                              </optgroup>
                              <optgroup label="Custo 1 · Filler (+1 pt)">
                                {visageByCost[1].map((v) => (
                                  <option key={v.id} value={v.name}>
                                    {formatItemName(v)} — {formatInkSet(v.visageSetName)}
                                  </option>
                                ))}
                              </optgroup>
                              <optgroup label="Custo 4 (+1 pt fora do Core)">
                                {visageByCost[4].map((v) => (
                                  <option key={v.id} value={v.name}>
                                    {formatItemName(v)} — {formatInkSet(v.visageSetName)}
                                  </option>
                                ))}
                              </optgroup>
                            </>
                          )}
                        </select>

                        {cardItem ? (
                          <div className="space-y-1 text-[11px] leading-snug">
                            <div className="text-[10px] font-semibold text-[#b56a0e] dark:text-[#f0b65e]">
                              {formatInkSet(cardItem.visageSetName)}
                              {cardItem.element ? ` · ${cardItem.element}` : ''}
                            </div>
                            {cardItem.visageMainStat && (
                              <p className="text-[#3a3630] dark:text-[#d8d3ca]">
                                <strong>Atributo:</strong> {cardItem.visageMainStat}
                              </p>
                            )}
                            <p className="text-[#5d574e] dark:text-[#a6a198]">
                              <strong>{isCoreSlot ? 'Efeito Core:' : 'Bônus Sub:'}</strong>{' '}
                              {isCoreSlot
                                ? cardItem.effect
                                : cardItem.visageSubBonus || cardItem.description}
                            </p>
                            <p className="text-[10px] text-[#7d776e] dark:text-[#8d887f]">
                              Origem: {cardItem.source}
                            </p>
                          </div>
                        ) : (
                          <p className="text-[10px] text-[#7d776e] dark:text-[#8d887f]">
                            {isCoreSlot
                              ? 'Escolha uma carta Custo 4 ou 3 para ativar o efeito Core (+2 pts).'
                              : 'Complete com cartas de Custo 3, 2 ou 1 para fechar o conjunto Ink.'}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Live Ink Set Points Tracker (2 / 4 pts) */}
                <div className="p-4 rounded-xl bg-white dark:bg-[#0e0f11]/60 border border-[#d96b27]/30 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-[#1a1815] dark:text-[#f2eee7]">
                      Bônus de Conjunto Ink ativos (2 / 4 pontos)
                    </h4>
                    <span className="text-[11px] font-mono text-[#6f6960] dark:text-[#9d988f]">
                      {visageDeck.activeSummaryLabel}
                    </span>
                  </div>

                  {visageDeck.setEntries.length === 0 ? (
                    <p className="text-xs text-[#6f6960] dark:text-[#9d988f]">
                      Selecione cartas Visage nos 5 slots acima para somar pontos dos conjuntos Ink (2 e 4 pontos).
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {visageDeck.setEntries.map((entry) => (
                        <div
                          key={entry.setName}
                          className="p-3 rounded-lg bg-[#f4f1ec] dark:bg-[#15171b] border border-black/[0.06] dark:border-white/[0.06] space-y-2"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-bold text-[#1a1815] dark:text-[#f2eee7]">
                              {formatInkSet(entry.setName)}
                            </span>
                            <span className="text-[11px] font-mono tabular-nums font-bold text-[#c25d1f] dark:text-[#f08b49]">
                              {entry.points} pt{entry.points === 1 ? '' : 's'}
                            </span>
                          </div>
                          <p className="text-[10px] text-[#6f6960] dark:text-[#9d988f] leading-snug">
                            Cartas:{' '}
                            {entry.cards
                              .map(
                                (c) =>
                                  `${formatItemNameByString(c.name)} (${c.slotIndex === 0 ? 'Core ' : 'Sub '}+${c.pointsGiven})`
                              )
                              .join(' · ')}
                          </p>
                          <div className="space-y-1.5">
                            {entry.bonuses.map((b) => (
                              <div
                                key={b.pieces}
                                className={`text-[11px] leading-snug p-2 rounded-md border ${
                                  b.active
                                    ? 'border-[#1c7c54]/40 bg-[#1c7c54]/10 text-[#145338] dark:text-[#a6f0cc]'
                                    : 'border-black/[0.06] dark:border-white/[0.06] bg-white/60 dark:bg-[#0e0f11]/40 text-[#6f6960] dark:text-[#8d887f]'
                                }`}
                              >
                                <div className="flex flex-wrap items-center justify-between gap-1 font-semibold">
                                  <span>{b.title}</span>
                                  <span className="font-mono text-[10px]">
                                    {b.active
                                      ? 'ATIVO'
                                      : `Falta ${b.missing} pt${b.missing === 1 ? '' : 's'}`}
                                  </span>
                                </div>
                                <p className="mt-0.5">{b.effect}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* 4. BUDDY / PET SELECTOR (WITH SKILLS & DESCRIPTIONS) */}
              <div className="space-y-3 pt-6 border-t border-black/[0.08] dark:border-white/[0.08]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#1a1815] dark:text-[#f2eee7]">
                      Pet / Buddy {requiredSpecies ? `(${requiredSpecies})` : ''}
                    </h3>
                    <p className="text-xs text-[#6f6960] dark:text-[#9d988f]">
                      No jogo, Assalto leva Palico, Disruptor leva Rutaco e Suporte leva Trillan.
                    </p>
                  </div>
                  {requiredSpecies && (
                    <button
                      type="button"
                      onClick={() => setShowAllBuddies((v) => !v)}
                      className="text-xs font-medium text-[#c25d1f] dark:text-[#f08b49] hover:underline cursor-pointer"
                    >
                      {showAllBuddies ? `Filtrar só ${requiredSpecies}` : 'Mostrar todos os pets'}
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {availableBuddies.map((buddy) => {
                    const active = buddyName === buddy.name;
                    return (
                      <button
                        key={buddy.id}
                        type="button"
                        onClick={() => setBuddyName(buddy.name)}
                        className={`text-left p-3.5 rounded-xl border flex items-start gap-3 transition-colors cursor-pointer ${
                          active
                            ? 'border-[#d96b27] bg-[#d96b27]/10 dark:bg-[#d96b27]/15'
                            : 'border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#0e0f11]/60 hover:border-[#d96b27]/50'
                        }`}
                      >
                        <BuddyCrest buddy={buddy} size="sm" />
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-bold text-[#1a1815] dark:text-[#f2eee7]">
                              {buddy.name}{' '}
                              <span className="text-[11px] font-normal text-[#6f6960] dark:text-[#9d988f]">
                                · {buddy.species} ({buddy.rarity})
                              </span>
                            </span>
                            {active && <Check className="w-4 h-4 text-[#d96b27] shrink-0" />}
                          </div>
                          <p className="text-[11px] text-[#3a3630] dark:text-[#cfc9bf] leading-snug">
                            <strong>{buddy.corePassiveName}:</strong> {buddy.corePassiveDescription}
                          </p>
                          <p className="text-[10px] text-[#6f6960] dark:text-[#9d988f] leading-snug">
                            <strong>Ult ({buddy.ultimateName}):</strong> {buddy.ultimateDescription}
                          </p>
                          <p className="text-[10px] text-[#b56a0e] dark:text-[#f0b65e]">
                            Esquadrão: {buddy.squadBonus}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 5. Consumíveis */}
              <div className="space-y-3 pt-6 border-t border-black/[0.08] dark:border-white/[0.08]">
                <h3 className="font-display text-xl font-bold text-[#1a1815] dark:text-[#f2eee7]">
                  Consumíveis recomendados ({recommendedItems.length}/{GUIDE_LIMITS.ITEMS_MAX})
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {CONSUMABLE_ITEMS.slice(0, 6).map((item) => (
                    <SelectableItemCard
                      key={item.id}
                      item={item}
                      selected={recommendedItems.includes(item.name)}
                      onSelect={() => toggleItem(item.name)}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Skills, Rotation, Squadmates, Summary & 2nd Build */}
          {step === 3 && (
            <div className="space-y-8">
              <div className="space-y-3">
                <h3 className="font-display text-2xl font-bold text-[#1a1815] dark:text-[#f2eee7]">
                  Skills prioritárias de {selectedChar.name}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[...selectedChar.skills, ...selectedChar.passives].map((sk) => {
                    const label =
                      sk.type === 'Passiva' ? `${sk.name} (Passiva)` : sk.name;
                    const active = prioritySkills.includes(label);
                    return (
                      <button
                        key={label}
                        type="button"
                        onClick={() =>
                          active
                            ? setPrioritySkills(prioritySkills.filter((i) => i !== label))
                            : addSkill(label)
                        }
                        className={`text-left p-3 rounded-xl border transition-colors cursor-pointer ${
                          active
                            ? 'border-[#d96b27] bg-[#d96b27]/10 dark:bg-[#d96b27]/15'
                            : 'border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#0e0f11]/60 hover:border-[#d96b27]/50'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-[#1a1815] dark:text-[#f2eee7]">
                            {label}
                          </span>
                          <span className="text-[10px] text-[#6f6960] dark:text-[#9d988f]">
                            {active ? 'Selecionada' : sk.type}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#5d574e] dark:text-[#a6a198] mt-1 leading-snug">
                          {sk.description}
                        </p>
                      </button>
                    );
                  })}
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    maxLength={GUIDE_LIMITS.STEP_MAX}
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addSkill(newSkill);
                      }
                    }}
                    placeholder="Adicionar skill de armadura (ex: Weakspot Exploit Lv.5)..."
                    className="flex-1 px-3.5 py-2 text-xs bg-white dark:bg-[#0e0f11] border border-black/[0.12] dark:border-white/[0.12] rounded-lg text-[#1a1815] dark:text-[#f2eee7] focus:outline-none focus:border-[#d96b27]"
                  />
                  <button
                    type="button"
                    onClick={() => addSkill(newSkill)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#eae5dc] dark:bg-[#22252c] text-[#1a1815] dark:text-[#f2eee7] rounded-lg cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Skill
                  </button>
                </div>

                {prioritySkills.length > 0 && (
                  <ol className="divide-y divide-black/[0.06] dark:divide-white/[0.06] border-t border-b border-black/[0.08] dark:border-white/[0.08]">
                    {prioritySkills.map((sk, idx) => (
                      <li key={`${sk}-${idx}`} className="py-2 flex items-center justify-between gap-2">
                        <span className="text-xs text-[#1a1815] dark:text-[#f2eee7]">
                          <strong className="font-mono text-[#b56a0e] dark:text-[#f0b65e] mr-2">
                            {idx + 1}.
                          </strong>
                          {sk}
                        </span>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => moveItem(prioritySkills, setPrioritySkills, idx, -1)}
                            className="p-1 text-[#6f6960] dark:text-[#9d988f] disabled:opacity-30 cursor-pointer"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === prioritySkills.length - 1}
                            onClick={() => moveItem(prioritySkills, setPrioritySkills, idx, 1)}
                            className="p-1 text-[#6f6960] dark:text-[#9d988f] disabled:opacity-30 cursor-pointer"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setPrioritySkills(prioritySkills.filter((_, i) => i !== idx))}
                            className="p-1 text-[#6f6960] dark:text-[#9d988f] hover:text-[#c24136] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ol>
                )}

                {/* Percepções (Insights) Selector */}
                {selectedInsights && (
                  <div className="pt-5 mt-2 border-t border-black/[0.08] dark:border-white/[0.08] space-y-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <h4 className="font-display text-xl font-bold text-[#1a1815] dark:text-[#f2eee7]">
                          Percepções de {selectedChar.name} (Insights)
                        </h4>
                        <p className="text-[11px] text-[#6f6960] dark:text-[#9d988f]">
                          Prioridade <strong>{selectedInsights.priority}</strong> · Selecione os nós equipados na sua build (salvo junto com as skills prioritárias).
                        </p>
                      </div>
                      <span className="text-[11px] font-mono tabular-nums font-semibold text-[#b56a0e] dark:text-[#f0b65e]">
                        {prioritySkills.length}/{GUIDE_LIMITS.SKILLS_MAX} itens na lista
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {selectedInsights.nodes.map((node) => {
                        const label = formatInsightSkillLabel(node);
                        const active = prioritySkills.includes(label);
                        return (
                          <button
                            key={label}
                            type="button"
                            onClick={() =>
                              active
                                ? setPrioritySkills(prioritySkills.filter((i) => i !== label))
                                : addSkill(label)
                            }
                            className={`text-left p-3 rounded-xl border transition-colors cursor-pointer ${
                              active
                                ? 'border-[#b56a0e] bg-[#b56a0e]/12 dark:bg-[#f0b65e]/12'
                                : 'border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#0e0f11]/60 hover:border-[#b56a0e]/50'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <span className="text-xs font-bold text-[#1a1815] dark:text-[#f2eee7] leading-snug">
                                {node.name}
                              </span>
                              <span className="text-[10px] font-mono text-[#b56a0e] dark:text-[#f0b65e] shrink-0">
                                {active ? 'Selecionada' : node.cost ? `${node.cost} pts` : node.role}
                              </span>
                            </div>
                            <p className="text-[11px] text-[#5d574e] dark:text-[#a6a198] mt-1 leading-snug">
                              {node.effect}
                            </p>
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex gap-2">
                      <input
                        type="text"
                        maxLength={GUIDE_LIMITS.STEP_MAX - 12}
                        value={newInsight}
                        onChange={(e) => setNewInsight(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            const clean = newInsight.trim();
                            if (clean) {
                              addSkill(`Percepção: ${clean}`);
                              setNewInsight('');
                            }
                          }
                        }}
                        placeholder="Ou digite outra Percepção exata do jogo (ex: Blazing Surge 30 pts)..."
                        className="flex-1 px-3.5 py-2 text-xs bg-white dark:bg-[#0e0f11] border border-black/[0.12] dark:border-white/[0.12] rounded-lg text-[#1a1815] dark:text-[#f2eee7] focus:outline-none focus:border-[#d96b27]"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const clean = newInsight.trim();
                          if (clean) {
                            addSkill(`Percepção: ${clean}`);
                            setNewInsight('');
                          }
                        }}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#eae5dc] dark:bg-[#22252c] text-[#1a1815] dark:text-[#f2eee7] rounded-lg cursor-pointer whitespace-nowrap"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Percepção
                      </button>
                    </div>

                    <p className="text-[10px] text-[#7d776e] dark:text-[#8d887f]">
                      {INSIGHT_SYSTEM_NOTE}
                    </p>
                  </div>
                )}
              </div>

              {/* Rotation Order */}
              <div className="space-y-3 pt-6 border-t border-black/[0.08] dark:border-white/[0.08]">
                <h3 className="font-display text-2xl font-bold text-[#1a1815] dark:text-[#f2eee7]">
                  Ordem de rotação em combate
                </h3>
                <div className="flex gap-2">
                  <input
                    type="text"
                    maxLength={GUIDE_LIMITS.STEP_MAX}
                    value={newStep}
                    onChange={(e) => setNewStep(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addStep();
                      }
                    }}
                    placeholder="Ex: Aplique Ruptura para ativar Kojiro e use a Ultimate..."
                    className="flex-1 px-3.5 py-2 text-sm bg-white dark:bg-[#0e0f11] border border-black/[0.12] dark:border-white/[0.12] rounded-lg text-[#1a1815] dark:text-[#f2eee7] focus:outline-none focus:border-[#d96b27]"
                  />
                  <button
                    type="button"
                    onClick={addStep}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#eae5dc] dark:bg-[#22252c] text-[#1a1815] dark:text-[#f2eee7] rounded-lg cursor-pointer whitespace-nowrap"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Passo
                  </button>
                </div>

                <ol className="divide-y divide-black/[0.06] dark:divide-white/[0.06] border-t border-b border-black/[0.08] dark:border-white/[0.08]">
                  {rotationSteps.map((st, idx) => (
                    <li key={`${idx}-${st.slice(0, 12)}`} className="py-2.5 flex items-center gap-2">
                      <span className="font-mono text-xs text-[#c25d1f] dark:text-[#f08b49] w-14 shrink-0">
                        Passo {idx + 1}
                      </span>
                      <input
                        type="text"
                        maxLength={GUIDE_LIMITS.STEP_MAX}
                        value={st}
                        onChange={(e) => {
                          const copy = [...rotationSteps];
                          copy[idx] = e.target.value;
                          setRotationSteps(copy);
                        }}
                        className="flex-1 px-2.5 py-1 text-sm bg-transparent border border-transparent hover:border-black/[0.1] dark:hover:border-white/[0.1] focus:border-[#d96b27] focus:bg-white dark:focus:bg-[#0e0f11] rounded text-[#1a1815] dark:text-[#f2eee7] focus:outline-none"
                      />
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => moveItem(rotationSteps, setRotationSteps, idx, -1)}
                        className="p-1 text-[#6f6960] dark:text-[#9d988f] disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === rotationSteps.length - 1}
                        onClick={() => moveItem(rotationSteps, setRotationSteps, idx, 1)}
                        className="p-1 text-[#6f6960] dark:text-[#9d988f] disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setRotationSteps(rotationSteps.filter((_, i) => i !== idx))}
                        className="p-1 text-[#6f6960] dark:text-[#9d988f] hover:text-[#c24136] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Squadmates */}
              <div className="space-y-3 pt-6 border-t border-black/[0.08] dark:border-white/[0.08]">
                <h3 className="font-display text-xl font-bold text-[#1a1815] dark:text-[#f2eee7]">
                  Esquadrão recomendado ({squadmates.length}/3)
                </h3>
                <div className="flex flex-wrap gap-2">
                  {CHARACTERS.filter((c) => c.id !== selectedChar.id).map((mate) => {
                    const active = squadmates.includes(mate.name);
                    return (
                      <button
                        key={mate.id}
                        type="button"
                        onClick={() => toggleSquadmate(mate.name)}
                        className={`px-3 py-1.5 text-xs rounded-lg border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#d96b27] text-white border-[#d96b27]'
                            : 'bg-white dark:bg-[#0e0f11] text-[#3a3630] dark:text-[#cfc9bf] border-black/[0.1] dark:border-white/[0.1]'
                        }`}
                      >
                        {mate.name} ({mate.element})
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Summary */}
              <label className="block space-y-1.5 pt-6 border-t border-black/[0.08] dark:border-white/[0.08]">
                <span className="text-xs font-semibold text-[#3a3630] dark:text-[#cfc9bf]">
                  Explicação geral ({summary.length}/{GUIDE_LIMITS.SUMMARY_MAX})
                </span>
                <textarea
                  required
                  rows={3}
                  maxLength={GUIDE_LIMITS.SUMMARY_MAX}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Explique por que o mixed set, Visage Ink e Pet escolhidos funcionam juntos."
                  className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-[#0e0f11] border border-black/[0.12] dark:border-white/[0.12] rounded-lg text-[#1a1815] dark:text-[#f2eee7] focus:outline-none focus:border-[#d96b27]"
                />
              </label>

              {/* Optional 2nd Build (strictly respects locked weapon class + buddy!) */}
              <div className="p-5 rounded-xl border border-black/[0.1] dark:border-white/[0.1] bg-white dark:bg-[#0e0f11]/50 space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#1a1815] dark:text-[#f2eee7]">
                      2ª build opcional (outro cenário)
                    </h3>
                    <p className="text-xs text-[#6f6960] dark:text-[#9d988f]">
                      Adicione uma variação F2P, solo ou contra chefes específicos (arma travada em {activeWeaponType}).
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setHasAltBuild((v) => !v)}
                    className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                      hasAltBuild
                        ? 'bg-[#d96b27] text-white'
                        : 'bg-[#eae5dc] dark:bg-[#22252c] text-[#1a1815] dark:text-[#f2eee7]'
                    }`}
                  >
                    {hasAltBuild ? 'Remover 2ª build' : '+ Adicionar 2ª build'}
                  </button>
                </div>

                {hasAltBuild && (
                  <div className="space-y-4 pt-3 border-t border-black/[0.06] dark:border-white/[0.06]">
                    <div className="flex flex-wrap gap-2">
                      {SCENARIO_PRESETS.map((sc) => (
                        <button
                          key={sc}
                          type="button"
                          onClick={() => setAltScenario(sc)}
                          className={`px-3 py-1 text-xs rounded-md cursor-pointer ${
                            altScenario === sc
                              ? 'bg-[#d96b27] text-white'
                              : 'bg-[#eae5dc] dark:bg-[#22252c] text-[#5d574e] dark:text-[#a6a198]'
                          }`}
                        >
                          {sc}
                        </button>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        maxLength={GUIDE_LIMITS.ALT_SCENARIO_MAX}
                        value={altScenario}
                        onChange={(e) => setAltScenario(e.target.value)}
                        placeholder="Cenário (ex: F2P / Iniciante)"
                        className="px-3.5 py-2 text-sm bg-[#faf8f4] dark:bg-[#15171b] border border-black/[0.12] dark:border-white/[0.12] rounded-lg text-[#1a1815] dark:text-[#f2eee7]"
                      />
                      <input
                        type="text"
                        maxLength={GUIDE_LIMITS.ALT_TITLE_MAX}
                        value={altTitle}
                        onChange={(e) => setAltTitle(e.target.value)}
                        placeholder="Título da 2ª build"
                        className="px-3.5 py-2 text-sm bg-[#faf8f4] dark:bg-[#15171b] border border-black/[0.12] dark:border-white/[0.12] rounded-lg text-[#1a1815] dark:text-[#f2eee7]"
                      />
                      <select
                        value={altWeaponName}
                        onChange={(e) => setAltWeaponName(e.target.value)}
                        className="px-3.5 py-2 text-sm bg-[#faf8f4] dark:bg-[#15171b] border border-black/[0.12] dark:border-white/[0.12] rounded-lg text-[#1a1815] dark:text-[#f2eee7]"
                      >
                        <option value="">Selecionar {activeWeaponType} alternativa...</option>
                        {allowedWeapons.map((w) => (
                          <option key={w.id} value={w.name}>
                            {w.name} ({w.element})
                          </option>
                        ))}
                      </select>
                      <select
                        value={altArmorSet}
                        onChange={(e) => setAltArmorSet(e.target.value)}
                        className="px-3.5 py-2 text-sm bg-[#faf8f4] dark:bg-[#15171b] border border-black/[0.12] dark:border-white/[0.12] rounded-lg text-[#1a1815] dark:text-[#f2eee7]"
                      >
                        <option value="">Selecionar armadura alternativa...</option>
                        {ARMOR_ITEMS.map((a) => (
                          <option key={a.id} value={a.name}>
                            {formatItemName(a)}
                          </option>
                        ))}
                      </select>
                      <select
                        value={altVisageCore}
                        onChange={(e) => setAltVisageCore(e.target.value)}
                        className="px-3.5 py-2 text-sm bg-[#faf8f4] dark:bg-[#15171b] border border-black/[0.12] dark:border-white/[0.12] rounded-lg text-[#1a1815] dark:text-[#f2eee7]"
                      >
                        <option value="">Visage alternativa...</option>
                        {VISAGE_ITEMS.map((v) => (
                          <option key={v.id} value={v.name}>
                            {formatItemName(v)} (Custo {v.visageCost} · {formatInkSet(v.visageSetName)})
                          </option>
                        ))}
                      </select>
                      <select
                        value={altBuddyName}
                        onChange={(e) => setAltBuddyName(e.target.value)}
                        className="px-3.5 py-2 text-sm bg-[#faf8f4] dark:bg-[#15171b] border border-black/[0.12] dark:border-white/[0.12] rounded-lg text-[#1a1815] dark:text-[#f2eee7]"
                      >
                        <option value="">Pet / Buddy alternativo...</option>
                        {availableBuddies.map((b) => (
                          <option key={b.id} value={b.name}>
                            {b.name} ({b.species} · {b.rarity})
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Live description preview of 2nd build items */}
                    {(altWeaponItem || altArmorItem || altVisageItem || altBuddyItem) && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[11px]">
                        {altWeaponItem && (
                          <div className="p-2.5 rounded-lg bg-[#faf8f4] dark:bg-[#15171b] border border-black/[0.06] dark:border-white/[0.06] space-y-0.5">
                            <div className="font-semibold text-[#1a1815] dark:text-[#f2eee7]">
                              Arma: {altWeaponItem.name}
                            </div>
                            <p className="text-[#5d574e] dark:text-[#a6a198]">{altWeaponItem.effect}</p>
                          </div>
                        )}
                        {altArmorItem && (
                          <div className="p-2.5 rounded-lg bg-[#faf8f4] dark:bg-[#15171b] border border-black/[0.06] dark:border-white/[0.06] space-y-0.5">
                            <div className="font-semibold text-[#1a1815] dark:text-[#f2eee7]">
                              Set: {altArmorItem.name}
                            </div>
                            {altArmorItem.setBonuses?.map((b) => (
                              <p key={b.pieces} className="text-[#5d574e] dark:text-[#a6a198]">
                                <strong className="font-mono text-[#b56a0e] dark:text-[#f0b65e]">
                                  {b.pieces}pç:
                                </strong>{' '}
                                {b.effect}
                              </p>
                            ))}
                          </div>
                        )}
                        {altVisageItem && (
                          <div className="p-2.5 rounded-lg bg-[#faf8f4] dark:bg-[#15171b] border border-black/[0.06] dark:border-white/[0.06] space-y-0.5">
                            <div className="font-semibold text-[#1a1815] dark:text-[#f2eee7]">
                              Visage: {altVisageItem.name}
                            </div>
                            <p className="text-[#5d574e] dark:text-[#a6a198]">{altVisageItem.effect}</p>
                          </div>
                        )}
                        {altBuddyItem && (
                          <div className="p-2.5 rounded-lg bg-[#faf8f4] dark:bg-[#15171b] border border-black/[0.06] dark:border-white/[0.06] space-y-0.5">
                            <div className="font-semibold text-[#1a1815] dark:text-[#f2eee7]">
                              Pet: {altBuddyItem.name} ({altBuddyItem.corePassiveName})
                            </div>
                            <p className="text-[#5d574e] dark:text-[#a6a198]">
                              {altBuddyItem.corePassiveDescription}
                            </p>
                          </div>
                        )}
                      </div>
                    )}

                    <textarea
                      rows={2}
                      maxLength={GUIDE_LIMITS.ALT_NOTES_MAX}
                      value={altNotes}
                      onChange={(e) => setAltNotes(e.target.value)}
                      placeholder="Quando usar essa 2ª build em vez da principal?"
                      className="w-full px-3.5 py-2 text-sm bg-[#faf8f4] dark:bg-[#15171b] border border-black/[0.12] dark:border-white/[0.12] rounded-lg text-[#1a1815] dark:text-[#f2eee7]"
                    />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Footer Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-black/[0.08] dark:border-white/[0.08]">
            <div>
              {step > 1 && (
                <button
                  type="button"
                  onClick={() => setStep((s) => (s === 3 ? 2 : 1))}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium bg-[#eae5dc] dark:bg-[#22252c] text-[#1a1815] dark:text-[#f2eee7] rounded-lg cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Voltar
                </button>
              )}
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                disabled={submitting}
                onClick={onClose}
                className="px-4 py-2.5 text-sm font-medium text-[#5d574e] dark:text-[#a6a198] hover:text-[#1a1815] dark:hover:text-[#f2eee7] cursor-pointer"
              >
                Cancelar
              </button>

              {step < 3 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => (s === 1 ? 2 : 3))}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#d96b27] text-white rounded-lg hover:bg-[#c25d1f] transition-colors cursor-pointer"
                >
                  Próximo passo
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2.5 text-sm font-semibold bg-[#d96b27] text-white rounded-lg hover:bg-[#c25d1f] transition-colors cursor-pointer disabled:opacity-60"
                >
                  {submitting
                    ? 'Salvando...'
                    : editingGuide
                    ? 'Salvar alterações'
                    : 'Publicar build'}
                </button>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
