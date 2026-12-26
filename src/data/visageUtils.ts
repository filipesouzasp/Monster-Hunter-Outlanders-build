import { ITEMS } from './items';
import type { ItemData, SetBonusTier } from './types';

export const VISAGE_COST_LIMIT = 12;
export const VISAGE_SLOT_COUNT = 5;

export const VISAGE_ITEMS = ITEMS.filter((i) => i.category === 'Visages');
export const INK_SET_ITEMS = ITEMS.filter((i) => i.category === 'Sets Visage');

export function findVisageByName(name?: string): ItemData | undefined {
  if (!name) return undefined;
  const n = name.trim().toLowerCase();
  if (!n) return undefined;
  return VISAGE_ITEMS.find((v) => v.name.toLowerCase() === n || v.name.toLowerCase().includes(n));
}

export function findInkSetByName(name?: string): ItemData | undefined {
  if (!name) return undefined;
  const n = name.trim().toLowerCase();
  if (!n) return undefined;
  return INK_SET_ITEMS.find(
    (s) => s.name.toLowerCase() === n || s.name.toLowerCase().includes(n) || n.includes(s.name.toLowerCase())
  );
}

export interface VisageSetPointsEntry {
  setName: string;
  item?: ItemData;
  points: number;
  cards: Array<{ name: string; slotIndex: number; pointsGiven: number }>;
  bonuses: Array<SetBonusTier & { active: boolean; missing: number }>;
}

export interface ComputedVisageDeck {
  slotItems: Array<ItemData | undefined>;
  totalCost: number;
  overBudget: boolean;
  distribution: string;
  setEntries: VisageSetPointsEntry[];
  primarySetName: string;
  activeSummaryLabel: string;
}

/**
 * Calcula o deck real de até 5 cartas Visage (limite de custo 12).
 * Regra do jogo: a carta no Slot 0 (Core, Custo 4 ou 3) conta como 2 pontos
 * para o seu próprio conjunto Ink (Proof of Mastery). Cada sub-carta nos slots
 * 1..4 conta como +1 ponto para o seu conjunto Ink.
 */
export function computeVisageDeck(cardNames: string[]): ComputedVisageDeck {
  const padded = Array.from({ length: VISAGE_SLOT_COUNT }, (_, i) => cardNames[i] ?? '');
  const slotItems = padded.map((name) => findVisageByName(name));

  let totalCost = 0;
  const costs: number[] = [];
  const bySet: Record<
    string,
    { points: number; cards: Array<{ name: string; slotIndex: number; pointsGiven: number }> }
  > = {};

  slotItems.forEach((item, idx) => {
    if (!item) return;
    const cost = item.visageCost ?? 1;
    totalCost += cost;
    costs.push(cost);

    const setName = item.visageSetName;
    if (!setName) return;

    const isCoreSlot = idx === 0 && cost >= 3;
    const pointsGiven = isCoreSlot ? 2 : 1;

    if (!bySet[setName]) {
      bySet[setName] = { points: 0, cards: [] };
    }
    bySet[setName].points += pointsGiven;
    bySet[setName].cards.push({ name: item.name, slotIndex: idx, pointsGiven });
  });

  const sortedCosts = [...costs].sort((a, b) => b - a);
  const distribution = sortedCosts.length > 0 ? sortedCosts.join('-') : '0';

  const setEntries: VisageSetPointsEntry[] = Object.entries(bySet)
    .sort((a, b) => b[1].points - a[1].points)
    .map(([setName, data]) => {
      const inkItem = findInkSetByName(setName);
      const rawBonuses = inkItem?.setBonuses ?? [];
      return {
        setName,
        item: inkItem,
        points: data.points,
        cards: data.cards,
        bonuses: rawBonuses.map((b) => ({
          ...b,
          active: data.points >= b.pieces,
          missing: Math.max(0, b.pieces - data.points),
        })),
      };
    });

  const primarySetName = setEntries[0]?.setName ?? '';
  const activeParts = setEntries
    .map((entry) => {
      const highestActive = entry.bonuses
        .filter((b) => b.active)
        .sort((a, b) => b.pieces - a.pieces)[0];
      if (!highestActive) return null;
      return `${highestActive.pieces}pç ${entry.setName}`;
    })
    .filter(Boolean);

  const activeSummaryLabel =
    activeParts.length > 0 ? activeParts.join(' + ') : primarySetName || 'Nenhum conjunto ativo';

  return {
    slotItems,
    totalCost,
    overBudget: totalCost > VISAGE_COST_LIMIT,
    distribution,
    setEntries,
    primarySetName,
    activeSummaryLabel,
  };
}

/**
 * Gera um deck inicial 4-3-3-1-1 (custo 12) coerente com o Core e o Ink Set recomendados.
 */
export function buildSuggestedVisageDeck(
  recommendedCoreName?: string,
  recommendedInkSet?: string
): string[] {
  const core =
    findVisageByName(recommendedCoreName) ??
    VISAGE_ITEMS.find((v) => v.visageCost === 4 && v.visageSetName === recommendedInkSet) ??
    VISAGE_ITEMS.find((v) => v.visageCost === 4);

  const targetSet = core?.visageSetName || recommendedInkSet || 'Ink of Flames';
  const remainingCost = VISAGE_COST_LIMIT - (core?.visageCost ?? 4); // 8 for C4, 9 for C3

  const picked: string[] = core ? [core.name] : [];
  let costLeft = remainingCost;
  const used = new Set(picked);

  // Pick 1 same-set Custo 3 or 2 card to hit 3 or 4 pts cleanly
  const sameSetPool = VISAGE_ITEMS.filter(
    (v) => v.visageSetName === targetSet && !used.has(v.name) && (v.visageCost ?? 1) <= 3
  ).sort((a, b) => (b.visageCost ?? 1) - (a.visageCost ?? 1));

  // Prefer filling 4 sub-slots hitting exactly 12: e.g. Core(4) -> 3 + 3 + 1 + 1 or 3 + 2 + 2 + 1
  const subCostPlan =
    (core?.visageCost ?? 4) === 4 ? [3, 3, 1, 1] : [3, 3, 2, 1];

  subCostPlan.forEach((desiredCost) => {
    // Try same set first for first two slots to reach 4 points quickly
    const currentSetPts = picked.reduce((acc, name, idx) => {
      const it = findVisageByName(name);
      if (it?.visageSetName !== targetSet) return acc;
      return acc + (idx === 0 && (it.visageCost ?? 1) >= 3 ? 2 : 1);
    }, 0);

    const candidates = VISAGE_ITEMS.filter(
      (v) =>
        !used.has(v.name) &&
        (v.visageCost ?? 1) === desiredCost &&
        costLeft >= desiredCost
    );

    const pick =
      (currentSetPts < 4
        ? candidates.find((v) => v.visageSetName === targetSet)
        : candidates.find((v) => v.visageSetName === 'Ink of Might') ||
          candidates.find((v) => v.visageSetName !== targetSet)) ||
      candidates[0] ||
      sameSetPool.find((v) => !used.has(v.name) && (v.visageCost ?? 1) <= costLeft);

    if (pick) {
      picked.push(pick.name);
      used.add(pick.name);
      costLeft -= pick.visageCost ?? 1;
    }
  });

  return Array.from({ length: VISAGE_SLOT_COUNT }, (_, i) => picked[i] ?? '');
}
