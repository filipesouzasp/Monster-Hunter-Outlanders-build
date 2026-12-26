import type { ComputedSetBonusEntry } from './armorUtils';
import { parseArmorPiece, findArmorSetByName } from './armorUtils';

export type EquipmentSkillKind = 'elemental' | 'offensive' | 'defensive' | 'utility';

export interface EquipmentSkillMeta {
  en: string;
  /** Nome oficial PT-BR verificado no jogo (quando ausente, mantém o nome do catálogo). */
  pt?: string;
  maxLevel: number;
  kind: EquipmentSkillKind;
  description: string;
  /** Efeitos por nível verificados diretamente no jogo. */
  levels?: Record<number, string>;
}

/**
 * Catálogo de habilidades de equipamento (armadura).
 * Os nomes e efeitos em português de "Mais dano de fogo", "Elemento Crítico"
 * e "Determinação Inabalável" seguem o print oficial do jogo em PT-BR.
 */
export const EQUIPMENT_SKILLS: Record<string, EquipmentSkillMeta> = {
  'Fire Damage Up': {
    en: 'Fire Damage Up',
    pt: 'Mais dano de fogo',
    maxLevel: 7,
    kind: 'elemental',
    description: 'Aumenta o dano de fogo. O efeito é aprimorado contra monstros radiantes.',
    levels: {
      1: 'Dano de fogo +3%; efeito ampliado contra monstros radiantes.',
      2: 'Dano de fogo +6%; efeito ampliado contra monstros radiantes.',
      3: 'Dano de fogo +9%; contra monstros radiantes, dano de fogo +23%.',
      4: 'Dano de fogo +12%; contra monstros radiantes, dano de fogo +30%.',
      5: 'Dano de fogo +16%; contra monstros radiantes, dano de fogo +40%.',
      6: 'Dano de fogo +20%; contra monstros radiantes, dano de fogo +50%.',
      7: 'Ataque de Fogo +50; dano de fogo +28%; contra monstros radiantes, dano de fogo passa a ser +70%.',
    },
  },
  'Water Damage Up': {
    en: 'Water Damage Up',
    maxLevel: 7,
    kind: 'elemental',
    description: 'Aumenta o dano elemental de Água, com efeito aprimorado contra monstros radiantes.',
  },
  'Thunder Damage Up': {
    en: 'Thunder Damage Up',
    maxLevel: 7,
    kind: 'elemental',
    description: 'Aumenta o dano elemental de Raio, com efeito aprimorado contra monstros radiantes.',
  },
  'Thunder Surge': {
    en: 'Thunder Surge',
    maxLevel: 7,
    kind: 'elemental',
    description: 'Eleva o dano elemental de Raio e acelera a carga de golpes elétricos em sequência.',
  },
  'Ice Damage Up': {
    en: 'Ice Damage Up',
    maxLevel: 7,
    kind: 'elemental',
    description: 'Aumenta o dano elemental de Gelo, com efeito aprimorado contra monstros radiantes.',
  },
  'Dragon Attack Up': {
    en: 'Dragon Attack Up',
    maxLevel: 7,
    kind: 'elemental',
    description: 'Aumenta o dano elemental de Dragão, com efeito aprimorado contra monstros radiantes.',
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
    maxLevel: 5,
    kind: 'offensive',
    description: 'Aumenta ataque e afinidade quando o monstro entra em estado de fúria.',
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
    maxLevel: 3,
    kind: 'offensive',
    description: 'Eleva o potencial ofensivo e a afinidade ao manter pressão ativa no monstro.',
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

  // 1. Skills individuais de cada peça equipada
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

  // 2. Bônus únicos de 2 peças ativos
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
