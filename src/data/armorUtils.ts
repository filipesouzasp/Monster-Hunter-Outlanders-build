import { ITEMS } from './items';
import type { ArmorSlotLabel, ItemData, SetBonusTier } from './types';

export const PIECE_LABELS: ArmorSlotLabel[] = [
  'Elmo',
  'Peitoral',
  'Manoplas',
  'Cintura',
  'Grevas',
];

export const ARMOR_ITEMS = ITEMS.filter((i) => i.category === 'Armaduras');

export function shortArmorName(full: string): string {
  return full.replace(/^Conjunto\s+/i, '').replace(/\s*\([^)]*\)$/, '').trim();
}

export function parseArmorPiece(raw: string): { slot: ArmorSlotLabel | ''; setName: string } {
  const trimmed = raw.trim();
  if (!trimmed) return { slot: '', setName: '' };
  if (trimmed.includes(':')) {
    const [slotPart, ...rest] = trimmed.split(':');
    return {
      slot: slotPart.trim() as ArmorSlotLabel,
      setName: rest.join(':').trim(),
    };
  }
  return { slot: '', setName: trimmed };
}

export function findArmorSetByName(name?: string): ItemData | undefined {
  if (!name) return undefined;
  const n = name.trim().toLowerCase();
  if (!n) return undefined;
  return ARMOR_ITEMS.find((item) => {
    const full = item.name.toLowerCase();
    const short = shortArmorName(item.name).toLowerCase();
    return full === n || short === n || full.includes(n) || n.includes(short);
  });
}

export function findItemByName(name?: string): ItemData | undefined {
  if (!name) return undefined;
  const n = name.trim().toLowerCase();
  if (!n) return undefined;
  return ITEMS.find((item) => {
    const full = item.name.toLowerCase();
    return full === n || full.includes(n) || n.includes(full);
  });
}

export function summarizeMixedArmor(pieces: string[]): string {
  const counts: Record<string, number> = {};
  pieces.forEach((raw) => {
    const { setName } = parseArmorPiece(raw);
    if (!setName) return;
    counts[setName] = (counts[setName] || 0) + 1;
  });
  const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  if (entries.length === 0) return '';
  if (entries.length === 1 && entries[0][1] === 5) return `Conjunto ${entries[0][0]}`;
  return entries.map(([name, count]) => `${count}x ${name}`).join(' + ');
}

export interface ComputedSetBonusEntry {
  setName: string;
  item?: ItemData;
  count: number;
  bonuses: Array<SetBonusTier & { active: boolean; missing: number }>;
}

/**
 * Calcula quantas peças de cada conjunto estão equipadas e quais bônus
 * de 2 / 3 / 5 peças estão ativos ou próximos de ativar.
 */
export function computeArmorSetBonuses(pieces: string[]): ComputedSetBonusEntry[] {
  const counts: Record<string, number> = {};
  pieces.forEach((raw) => {
    const { setName } = parseArmorPiece(raw);
    if (!setName) return;
    counts[setName] = (counts[setName] || 0) + 1;
  });

  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .map(([setName, count]) => {
      const item = findArmorSetByName(setName);
      const rawBonuses = item?.setBonuses ?? [];
      return {
        setName,
        item,
        count,
        bonuses: rawBonuses.map((b) => ({
          ...b,
          active: count >= b.pieces,
          missing: Math.max(0, b.pieces - count),
        })),
      };
    });
}
