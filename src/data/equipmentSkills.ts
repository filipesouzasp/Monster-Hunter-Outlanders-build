import type { ComputedSetBonusEntry } from './armorUtils';
import {
  PIECE_LABELS,
  findArmorSetByName,
  parseArmorPiece,
  shortArmorName,
} from './armorUtils';

export type EquipmentSkillKind = 'elemental' | 'offensive' | 'defensive' | 'utility';

export interface EquipmentSkillMeta {
  en: string;
  /** Nome oficial PT-BR verificado no jogo / gamewith.ai PT-BR (quando ausente, mantém o nome do catálogo). */
  pt?: string;
  maxLevel: number;
  kind: EquipmentSkillKind;
  description: string;
  /** Elemento associado quando é habilidade elemental direta. */
  element?: 'Fogo' | 'Água' | 'Raio' | 'Gelo' | 'Dragão';
  /** Efeitos por nível verificados. */
  levels?: Record<number, string>;
}

const ELEMENTAL_NORMAL_PCT: Record<number, number> = {
  1: 3,
  2: 6,
  3: 9,
  4: 12,
  5: 16,
  6: 20,
  7: 28,
};

const ELEMENTAL_RADIANT_PCT: Record<number, number> = {
  3: 23,
  4: 30,
  5: 40,
  6: 50,
  7: 70,
};

function makeElementalLevels(elementLower: string, elementCap: string): Record<number, string> {
  return {
    1: `Dano de ${elementLower} +3%; efeito ampliado contra monstros radiantes.`,
    2: `Dano de ${elementLower} +6%; efeito ampliado contra monstros radiantes.`,
    3: `Dano de ${elementLower} +9%; contra monstros radiantes, dano de ${elementLower} +23%.`,
    4: `Dano de ${elementLower} +12%; contra monstros radiantes, dano de ${elementLower} +30%.`,
    5: `Dano de ${elementLower} +16%; contra monstros radiantes, dano de ${elementLower} +40%.`,
    6: `Dano de ${elementLower} +20%; contra monstros radiantes, dano de ${elementLower} +50%.`,
    7: `Ataque de ${elementCap} +50; dano de ${elementLower} +28%; contra monstros radiantes, dano de ${elementLower} passa a ser +70%.`,
  };
}

/**
 * Catálogo de habilidades de equipamento (armadura).
 * Nomes PT-BR verificados via print oficial do jogo ("Mais dano de fogo",
 * "Elemento Crítico", "Determinação Inabalável") e gamewith.ai PT-BR
 * ("Percepção", "Exploração de Ponto Fraco", "Espírito de Batalha", "Liberação").
 */
export const EQUIPMENT_SKILLS: Record<string, EquipmentSkillMeta> = {
  'Fire Damage Up': {
    en: 'Fire Damage Up',
    pt: 'Mais dano de fogo',
    maxLevel: 7,
    kind: 'elemental',
    element: 'Fogo',
    description: 'Aumenta o dano de fogo. O efeito é aprimorado contra monstros radiantes.',
    levels: makeElementalLevels('fogo', 'Fogo'),
  },
  'Water Damage Up': {
    en: 'Water Damage Up',
    maxLevel: 7,
    kind: 'elemental',
    element: 'Água',
    description: 'Aumenta o dano de água. O efeito é aprimorado contra monstros radiantes.',
    levels: makeElementalLevels('água', 'Água'),
  },
  'Thunder Damage Up': {
    en: 'Thunder Damage Up',
    maxLevel: 7,
    kind: 'elemental',
    element: 'Raio',
    description: 'Aumenta o dano de raio. O efeito é aprimorado contra monstros radiantes.',
    levels: makeElementalLevels('raio', 'Raio'),
  },
  'Thunder Surge': {
    en: 'Thunder Surge',
    maxLevel: 7,
    kind: 'elemental',
    element: 'Raio',
    description: 'Eleva o dano elemental de Raio e acelera a carga de golpes elétricos em sequência.',
    levels: makeElementalLevels('raio', 'Raio'),
  },
  'Ice Damage Up': {
    en: 'Ice Damage Up',
    maxLevel: 7,
    kind: 'elemental',
    element: 'Gelo',
    description: 'Aumenta o dano de gelo. O efeito é aprimorado contra monstros radiantes.',
    levels: makeElementalLevels('gelo', 'Gelo'),
  },
  'Dragon Attack Up': {
    en: 'Dragon Attack Up',
    maxLevel: 7,
    kind: 'elemental',
    element: 'Dragão',
    description: 'Aumenta o dano de dragão. O efeito é aprimorado contra monstros radiantes.',
    levels: makeElementalLevels('dragão', 'Dragão'),
  },
  'Critical Element': {
    en: 'Critical Element',
    pt: 'Elemento Crítico',
    maxLevel: 3,
    kind: 'elemental',
    description: 'Aumenta o dano de elemento (fogo, água, raio, gelo, dragão) em Golpes Críticos.',
  },
  'Unshaken Resolve': {
    en: 'Unshaken Resolve',
    pt: 'Determinação Inabalável',
    maxLevel: 3,
    kind: 'defensive',
    description: 'Quando afligido por um efeito, reduz interrupções e ajuda a manter o ritmo do combate.',
  },
  'Weakspot Exploit': {
    en: 'Weakspot Exploit',
    pt: 'Exploração de Ponto Fraco',
    maxLevel: 3,
    kind: 'offensive',
    description: 'Aumenta a afinidade (chance de golpe crítico) ao acertar pontos fracos do monstro.',
  },
  'Charge Enhancement': {
    en: 'Charge Enhancement',
    maxLevel: 7,
    kind: 'offensive',
    description: 'Aumenta temporariamente o dano após acertar um golpe carregado no monstro.',
  },
  'Attack Boost': {
    en: 'Attack Boost',
    maxLevel: 5,
    kind: 'offensive',
    description: 'Eleva diretamente o poder de ataque físico base.',
  },
  'Critical Eye': {
    en: 'Critical Eye',
    pt: 'Percepção',
    maxLevel: 5,
    kind: 'offensive',
    description: 'Aumenta a taxa de afinidade (chance de golpe crítico) base.',
  },
  'Focus': {
    en: 'Focus',
    maxLevel: 3,
    kind: 'offensive',
    description: 'Acelera o carregamento de golpes carregados e disparos.',
  },
  'Focus: Concentration': {
    en: 'Focus: Concentration',
    maxLevel: 3,
    kind: 'offensive',
    description: 'Acelera o tempo de carga de Arco, Espada Grande e Lâmina de Carga.',
  },
  'Ultimate Charge Rate': {
    en: 'Ultimate Charge Rate',
    maxLevel: 3,
    kind: 'offensive',
    description: 'Aumenta a velocidade com que a barra de Ultimate é carregada.',
  },
  'Agitator': {
    en: 'Agitator',
    pt: 'Espírito de Batalha',
    maxLevel: 5,
    kind: 'offensive',
    description: 'Aumenta ataque e afinidade quando monstros grandes ficam furiosos.',
  },
  'Counterstrike': {
    en: 'Counterstrike',
    maxLevel: 3,
    kind: 'offensive',
    description: 'Concede bônus temporário de ataque após sofrer ou se recuperar de investidas.',
  },
  'Flash Draw': {
    en: 'Flash Draw',
    maxLevel: 3,
    kind: 'offensive',
    description: 'Aumenta a afinidade logo após desembainhar a arma.',
  },
  'Radiant Frenzy': {
    en: 'Radiant Frenzy',
    maxLevel: 3,
    kind: 'offensive',
    description: 'Pico temporário de dano explosivo vinculado à gestão de estamina.',
  },
  'Charged Power Shot': {
    en: 'Charged Power Shot',
    maxLevel: 3,
    kind: 'offensive',
    description: 'Aumenta o dano de tiros e disparos carregados.',
  },
  'Capacity Boost': {
    en: 'Capacity Boost',
    maxLevel: 2,
    kind: 'offensive',
    description: 'Adiciona frasco ou carga extra para armas técnicas.',
  },
  'Unleashed': {
    en: 'Unleashed',
    pt: 'Liberação',
    maxLevel: 3,
    kind: 'offensive',
    description: 'Aumenta temporariamente a afinidade e o potencial ofensivo sob pressão ativa.',
  },
  'Pummel': {
    en: 'Pummel',
    maxLevel: 3,
    kind: 'offensive',
    description: 'Aumenta o impacto e o acúmulo de supressão contra chefes.',
  },
  'Wrecker': {
    en: 'Wrecker',
    maxLevel: 3,
    kind: 'utility',
    description: 'Aumenta o dano aplicado para quebrar partes do monstro.',
  },
  'Breaker': {
    en: 'Breaker',
    maxLevel: 3,
    kind: 'utility',
    description: 'Acelera a quebra de cabeça, asas e cauda.',
  },
  'Partbreaker': {
    en: 'Partbreaker',
    maxLevel: 3,
    kind: 'utility',
    description: 'Aumenta o dano de quebra de partes para farmar materiais raros.',
  },
  'Spirit Bind Blade': {
    en: 'Spirit Bind Blade',
    maxLevel: 3,
    kind: 'offensive',
    description: 'Ajuda a manter a barra ofensiva ativa em combos contínuos.',
  },
  'Offensive Guard': {
    en: 'Offensive Guard',
    maxLevel: 3,
    kind: 'offensive',
    description: 'Bloqueio perfeito concede um bônus temporário de ataque.',
  },
  'Guard': {
    en: 'Guard',
    maxLevel: 3,
    kind: 'defensive',
    description: 'Reduz recuo e consumo de estamina ao bloquear ataques.',
  },
  'Guard Technique': {
    en: 'Guard Technique',
    maxLevel: 3,
    kind: 'defensive',
    description: 'Melhora a estabilidade e reduz gasto de estamina no escudo.',
  },
  'Health Boost': {
    en: 'Health Boost',
    maxLevel: 3,
    kind: 'defensive',
    description: 'Aumenta a vida máxima do caçador.',
  },
  'Defense Boost': {
    en: 'Defense Boost',
    maxLevel: 3,
    kind: 'defensive',
    description: 'Reduz o dano físico recebido.',
  },
  'Recovery Up': {
    en: 'Recovery Up',
    maxLevel: 3,
    kind: 'defensive',
    description: 'Aumenta a eficiência de curas recebidas.',
  },
  'Radiant Sense': {
    en: 'Radiant Sense',
    maxLevel: 3,
    kind: 'defensive',
    description: 'Melhora a sobrevivência e a leitura contra monstros radiantes.',
  },
  'Blessing': {
    en: 'Blessing',
    maxLevel: 3,
    kind: 'defensive',
    description: 'Chance de reduzir fortemente o dano recebido.',
  },
  'Ice Resistance': {
    en: 'Ice Resistance',
    maxLevel: 3,
    kind: 'defensive',
    description: 'Reduz o dano de ataques de elemento Gelo.',
  },
  'Windproof': {
    en: 'Windproof',
    maxLevel: 3,
    kind: 'utility',
    description: 'Reduz ou anula interrupções causadas por pressão de vento.',
  },
  'Endurance': {
    en: 'Endurance',
    maxLevel: 3,
    kind: 'utility',
    description: 'Reduz o gasto de estamina em esquivas e combos longos.',
  },
  'Marathon Runner': {
    en: 'Marathon Runner',
    maxLevel: 3,
    kind: 'utility',
    description: 'Diminui o consumo contínuo de estamina em corrida e ações sustentadas.',
  },
};

/**
 * Pontos de habilidade concedidos explicitamente por bônus únicos de 2 peças.
 * Evita dupla contagem e garante precisão com o catálogo de armaduras.
 */
const SET_2PC_SKILL_GRANTS: Record<string, Array<{ name: string; level: number }>> = {
  'armor-rathalos': [{ name: 'Fire Damage Up', level: 3 }],
  'armor-anjanath': [{ name: 'Fire Damage Up', level: 2 }],
  'armor-radiant-rathalos': [{ name: 'Charge Enhancement', level: 3 }],
  'armor-radiant-tobi': [{ name: 'Thunder Damage Up', level: 3 }],
  'armor-barroth': [{ name: 'Water Damage Up', level: 3 }],
  'armor-rathian': [{ name: 'Health Boost', level: 2 }],
  'armor-pink-rathian': [{ name: 'Critical Element', level: 1 }],
  'armor-radiant-anjanath': [{ name: 'Counterstrike', level: 1 }],
  'armor-radiant-barroth': [{ name: 'Offensive Guard', level: 1 }],
  'armor-nergigante': [{ name: 'Agitator', level: 1 }],
  'armor-zinogre': [{ name: 'Thunder Surge', level: 1 }],
  'armor-legiana': [{ name: 'Blessing', level: 1 }],
  'armor-radiant-legiana': [{ name: 'Ice Damage Up', level: 1 }],
};

const LORE_PREFIXES = new Set(['Oath', 'Guard', 'Verdict', 'Devotion', 'Resolve']);

export function parsePieceSkills(rawText?: string): Array<{ name: string; level: number }> {
  if (!rawText) return [];
  const results: Array<{ name: string; level: number }> = [];
  const parts = rawText.split('·').map((p) => p.trim());
  for (const part of parts) {
    if (LORE_PREFIXES.has(part)) continue;
    const match = part.match(/^([A-Za-z][A-Za-z0-9 :'-]+?)\s*\+(\d+)$/);
    if (match) {
      results.push({
        name: match[1].trim(),
        level: Number(match[2]),
      });
    }
  }
  return results;
}

export interface ComputedSkillTotal {
  name: string;
  meta: EquipmentSkillMeta;
  rawLevel: number;
  level: number;
  maxLevel: number;
  overflow: number;
  isMaxed: boolean;
  sources: Array<{ label: string; points: number }>;
}

export interface BuildStatHighlight {
  label: string;
  value: string;
  sublabel?: string;
  tone: 'element' | 'affinity' | 'offense' | 'defense';
}

const KIND_ORDER: Record<EquipmentSkillKind, number> = {
  elemental: 0,
  offensive: 1,
  defensive: 2,
  utility: 3,
};

export function formatEquipmentSkillName(skillName: string, lang: 'pt' | 'en'): string {
  const meta = EQUIPMENT_SKILLS[skillName];
  if (!meta) return skillName;
  if (lang === 'pt' && meta.pt) return meta.pt;
  return meta.en;
}

export function computeArmorSkillTotals(
  pieces: string[],
  activeSetBonuses: ComputedSetBonusEntry[]
): ComputedSkillTotal[] {
  const totals = new Map<
    string,
    { rawLevel: number; sources: Array<{ label: string; points: number }> }
  >();

  const add = (name: string, points: number, label: string) => {
    if (!name || points <= 0) return;
    const current = totals.get(name) ?? { rawLevel: 0, sources: [] };
    current.rawLevel += points;
    current.sources.push({ label, points });
    totals.set(name, current);
  };

  for (const raw of pieces) {
    const { slot, setName } = parseArmorPiece(raw);
    if (!slot || !setName) continue;
    const item = findArmorSetByName(setName);
    const slotText = item?.pieceSkillsBySlot?.[slot];
    const parsed = parsePieceSkills(slotText);
    for (const sk of parsed) {
      add(sk.name, sk.level, slot);
    }
  }

  for (const entry of activeSetBonuses) {
    if (!entry.item || entry.count < 2) continue;
    const grants = SET_2PC_SKILL_GRANTS[entry.item.id];
    if (!grants) continue;
    for (const g of grants) {
      add(g.name, g.level, `2pç ${entry.setName}`);
    }
  }

  return Array.from(totals.entries())
    .map(([name, info]) => {
      const meta: EquipmentSkillMeta = EQUIPMENT_SKILLS[name] ?? {
        en: name,
        maxLevel: 5,
        kind: 'utility',
        description: 'Habilidade passiva concedida pelas peças de armadura equipadas.',
      };
      const level = Math.min(info.rawLevel, meta.maxLevel);
      const overflow = Math.max(0, info.rawLevel - meta.maxLevel);
      return {
        name,
        meta,
        rawLevel: info.rawLevel,
        level,
        maxLevel: meta.maxLevel,
        overflow,
        isMaxed: info.rawLevel >= meta.maxLevel,
        sources: info.sources,
      };
    })
    .sort((a, b) => {
      if (a.isMaxed !== b.isMaxed) return a.isMaxed ? -1 : 1;
      if (KIND_ORDER[a.meta.kind] !== KIND_ORDER[b.meta.kind]) {
        return KIND_ORDER[a.meta.kind] - KIND_ORDER[b.meta.kind];
      }
      if (b.level !== a.level) return b.level - a.level;
      return a.name.localeCompare(b.name);
    });
}

/**
 * Resume os principais bônus ativos (Dano Elemental +% / Bônus de Afinidade)
 * de forma parecida com o topo do painel direito de Equipamento do jogo.
 */
export function computeBuildStatHighlights(
  skills: ComputedSkillTotal[],
  lang: 'pt' | 'en'
): BuildStatHighlight[] {
  const highlights: BuildStatHighlight[] = [];
  const byName = new Map(skills.map((s) => [s.name, s]));

  // Elemental damage total (largest active elemental skill)
  const elementalSkills = skills
    .filter((s) => s.meta.element && s.level > 0)
    .sort((a, b) => b.level - a.level);

  const topEl = elementalSkills[0];
  if (topEl && topEl.meta.element) {
    const normalPct = ELEMENTAL_NORMAL_PCT[topEl.level];
    const radPct = ELEMENTAL_RADIANT_PCT[topEl.level];
    if (normalPct !== undefined) {
      highlights.push({
        label: `Dano de ${topEl.meta.element}`,
        value: `+${normalPct}%`,
        sublabel:
          topEl.level === 7
            ? `Atq +50 · Radiante +${radPct}%`
            : radPct
            ? `Radiante +${radPct}%`
            : `Nv. ${topEl.level}/${topEl.maxLevel}`,
        tone: 'element',
      });
    }
  }

  // Affinity / Critical skills
  const affinitySources = [
    'Critical Eye',
    'Weakspot Exploit',
    'Flash Draw',
    'Agitator',
    'Unleashed',
  ]
    .map((n) => byName.get(n))
    .filter((s): s is ComputedSkillTotal => Boolean(s));

  if (affinitySources.length > 0) {
    const topAff = affinitySources[0];
    highlights.push({
      label: 'Bônus de Afinidade',
      value: `Nv. ${topAff.level}/${topAff.maxLevel}`,
      sublabel: affinitySources
        .map((s) => formatEquipmentSkillName(s.name, lang))
        .slice(0, 2)
        .join(' · '),
      tone: 'affinity',
    });
  }

  // Critical Element highlight
  const critEl = byName.get('Critical Element');
  if (critEl) {
    highlights.push({
      label: formatEquipmentSkillName('Critical Element', lang),
      value: `Nv. ${critEl.level}/${critEl.maxLevel}`,
      sublabel: critEl.isMaxed ? 'Nível máximo' : 'Em Golpes Críticos',
      tone: 'element',
    });
  }

  // Top offensive/defensive fallback
  const atk = byName.get('Attack Boost');
  if (atk && highlights.length < 3) {
    highlights.push({
      label: formatEquipmentSkillName('Attack Boost', lang),
      value: `Nv. ${atk.level}/${atk.maxLevel}`,
      sublabel: 'Ataque físico base',
      tone: 'offense',
    });
  }

  const charge = byName.get('Charge Enhancement');
  if (charge && highlights.length < 3) {
    highlights.push({
      label: formatEquipmentSkillName('Charge Enhancement', lang),
      value: `Nv. ${charge.level}/${charge.maxLevel}`,
      sublabel: 'Golpes carregados',
      tone: 'offense',
    });
  }

  const guard = byName.get('Offensive Guard') ?? byName.get('Guard');
  if (guard && highlights.length < 3) {
    highlights.push({
      label: formatEquipmentSkillName(guard.name, lang),
      value: `Nv. ${guard.level}/${guard.maxLevel}`,
      sublabel: 'Bloqueio / Escudo',
      tone: 'defense',
    });
  }

  return highlights.slice(0, 4);
}

const ARMOR_ALIAS_MAP: Record<string, string> = {
  'radiant tobi-kadachi': 'Tobi-Kadachi Radiante',
  'radiant black diablos': 'Black Diablos Radiante',
  'radiant rathalos': 'Rathalos Radiante',
  'pink rathian': 'Pink Rathian (Rath Heart)',
  'afinidade': 'Pink Rathian (Rath Heart)',
  'conjunto osso': 'de Osso',
  'osso': 'de Osso',
};

function resolveArmorShortName(raw: string): string {
  const cleaned = raw
    .replace(/^\d+x\s+/i, '')
    .replace(/^Conjunto\s+/i, '')
    .trim();
  const alias = ARMOR_ALIAS_MAP[cleaned.toLowerCase()];
  if (alias) return alias;
  const found = findArmorSetByName(cleaned);
  return found ? shortArmorName(found.name) : cleaned;
}

/**
 * Converte a string `recommendedArmor` de um personagem em 5 peças reais
 * para exibir o painel `Informações da Habilidade` na aba de Personagens.
 */
export function computeRecommendedArmorPieces(recommendedArmor: string): string[] {
  const parts = recommendedArmor
    .split('+')
    .map((p) => p.trim())
    .filter(Boolean);

  if (parts.length === 0) return [];

  const result: string[] = [];

  if (parts.length === 1) {
    const setName = resolveArmorShortName(parts[0]);
    for (let i = 0; i < 5; i++) {
      result.push(`${PIECE_LABELS[i]}: ${setName}`);
    }
    return result;
  }

  for (const part of parts) {
    const countMatch = part.match(/^(\d+)x\s+(.+)$/i);
    const count = countMatch ? Number(countMatch[1]) : result.length === 0 ? 3 : 2;
    const setName = resolveArmorShortName(countMatch ? countMatch[2] : part);
    for (let i = 0; i < count && result.length < 5; i++) {
      result.push(`${PIECE_LABELS[result.length]}: ${setName}`);
    }
  }

  // Fill remaining slots with first set if any
  const fallbackSet = resolveArmorShortName(parts[0]);
  while (result.length < 5) {
    result.push(`${PIECE_LABELS[result.length]}: ${fallbackSet}`);
  }

  return result;
}
