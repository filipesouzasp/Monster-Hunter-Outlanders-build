/**
 * Nomes oficiais verificados (PT-BR e EN) de Monster Hunter Outlanders.
 * Fontes: gamewith.ai (PT-BR / EN), mhodb.com (PT-BR), mho.garena.com/pt-BR.
 *
 * IMPORTANTE: Apenas nomes com correspondência oficial verificada possuem par
 * PT-BR / EN aqui. Armas individuais sem nome oficial PT-BR indexado mantêm o
 * nome original do catálogo — nenhuma tradução inventada é apresentada como oficial.
 */

export interface LocalizedPair {
  pt: string;
  en: string;
}

export const INK_SET_LOCALIZATION: Record<string, LocalizedPair> = {
  'Ink of Flames': { pt: 'Tinta das Chamas', en: 'Ink of Flames' },
  'Ink of Frost': { pt: 'Tinta de Gelo', en: 'Ink of Frost' },
  'Ink of Thunder': { pt: 'Tinta do Raio', en: 'Ink of Thunder' },
  'Ink of Water': { pt: 'Tinta da Água', en: 'Ink of Water' },
  'Ink of Dragon': { pt: 'Tinta do Dragão', en: 'Ink of Dragon' },
  'Ink of Might': { pt: 'Tinta da Força', en: 'Ink of Might' },
  'Ink of Combat': { pt: 'Tinta do Combate', en: 'Ink of Combat' },
  'Ink of Resonance': { pt: 'Tinta da Ressonância', en: 'Ink of Resonance' },
  'Ink of Grace': { pt: 'Tinta da Graça', en: 'Ink of Grace' },
  'Ink of Protection': { pt: 'Tinta da Proteção', en: 'Ink of Protection' },
  'Ink of Guidance': { pt: 'Tinta da Orientação', en: 'Ink of Guidance' },
  "Kushala Daora's Tempest": {
    pt: 'Tempestade de Kushala Daora',
    en: "Kushala Daora's Tempest",
  },
};

export const ITEM_LOCALIZATION_BY_ID: Record<string, LocalizedPair> = {
  // === SETS VISAGE (12 INK SETS OFICIAIS) ===
  'ink-flames': INK_SET_LOCALIZATION['Ink of Flames'],
  'ink-frost': INK_SET_LOCALIZATION['Ink of Frost'],
  'ink-thunder': INK_SET_LOCALIZATION['Ink of Thunder'],
  'ink-water': INK_SET_LOCALIZATION['Ink of Water'],
  'ink-dragon': INK_SET_LOCALIZATION['Ink of Dragon'],
  'ink-might': INK_SET_LOCALIZATION['Ink of Might'],
  'ink-combat': INK_SET_LOCALIZATION['Ink of Combat'],
  'ink-resonance': INK_SET_LOCALIZATION['Ink of Resonance'],
  'ink-grace': INK_SET_LOCALIZATION['Ink of Grace'],
  'ink-protection': INK_SET_LOCALIZATION['Ink of Protection'],
  'ink-guidance': INK_SET_LOCALIZATION['Ink of Guidance'],
  'ink-kushala-tempest': INK_SET_LOCALIZATION["Kushala Daora's Tempest"],

  // === VISAGES (35 CARTAS) ===
  'visage-ruger-aidal': { pt: 'Visagem: Ruger Aidal', en: '[Visage: Ruger Aidal]' },
  'visage-umbral-ruger': {
    pt: 'Visagem: Umbral Ruger Aidal',
    en: '[Visage: Umbral Ruger Aidal]',
  },
  'visage-zinogre': { pt: 'Visagem: Zinogre', en: '[Visage: Zinogre]' },
  'visage-kushala': { pt: 'Visagem: Kushala Daora', en: '[Visage: Kushala Daora]' },
  'visage-kushala-tempest': {
    pt: 'Visagem: Kushala Daora · Tempestade',
    en: '[Visage: Kushala Daora · Tempest]',
  },
  'visage-nergigante': { pt: 'Visagem: Nergigante', en: '[Visage: Nergigante]' },
  'visage-radiant-great-jagras': {
    pt: 'Visagem: Grande Jagras Radiante',
    en: '[Visage: Radiant Great Jagras]',
  },
  'visage-radiant-kulu': {
    pt: 'Visagem: Kulu-Ya-Ku Radiante',
    en: '[Visage: Radiant Kulu-Ya-Ku]',
  },
  'visage-rathalos-base': { pt: 'Visagem: Rathalos', en: '[Visage: Rathalos]' },
  'visage-rathalos': {
    pt: 'Visagem: Rathalos Radiante',
    en: '[Visage: Radiant Rathalos]',
  },
  'visage-anjanath-radiante': {
    pt: 'Visagem: Anjanath Radiante',
    en: '[Visage: Radiant Anjanath]',
  },
  'visage-legiana-radiante': {
    pt: 'Visagem: Legiana Radiante',
    en: '[Visage: Radiant Legiana]',
  },
  'visage-tobi-radiante': {
    pt: 'Visagem: Tobi-Kadachi Radiante',
    en: '[Visage: Radiant Tobi-Kadachi]',
  },
  'visage-barroth': {
    pt: 'Visagem: Barroth Radiante',
    en: '[Visage: Radiant Barroth]',
  },
  'visage-pink-rathian': {
    pt: 'Visagem: Rathian Rosa',
    en: '[Visage: Pink Rathian]',
  },
  'visage-great-jagras': {
    pt: 'Visagem: Grande Jagras',
    en: '[Visage: Great Jagras]',
  },
  'visage-kulu': { pt: 'Visagem: Kulu-Ya-Ku', en: '[Visage: Kulu-Ya-Ku]' },
  'visage-black-diablos': {
    pt: 'Visagem: Diablos Negra Radiante',
    en: '[Visage: Radiant Black Diablos]',
  },
  'visage-rathian': { pt: 'Visagem: Rathian', en: '[Visage: Rathian]' },
  'visage-anjanath': { pt: 'Visagem: Anjanath', en: '[Visage: Anjanath]' },
  'visage-legiana': { pt: 'Visagem: Legiana', en: '[Visage: Legiana]' },
  'visage-tobi': { pt: 'Visagem: Tobi-Kadachi', en: '[Visage: Tobi-Kadachi]' },
  'visage-barroth-base': { pt: 'Visagem: Barroth', en: '[Visage: Barroth]' },
  'visage-diablos': { pt: 'Visagem: Diablos', en: '[Visage: Diablos]' },
  'visage-paolumu': { pt: 'Visagem: Paolumu', en: '[Visage: Paolumu]' },
  'visage-odogaron': { pt: 'Visagem: Odogaron', en: '[Visage: Odogaron]' },
  'visage-radobaan': { pt: 'Visagem: Radobaan', en: '[Visage: Radobaan]' },
  'visage-tzitzi': { pt: 'Visagem: Tzitzi-Ya-Ku', en: '[Visage: Tzitzi-Ya-Ku]' },
  'visage-kestodon': { pt: 'Visagem: Kestodon', en: '[Visage: Kestodon]' },
  'visage-apceros': { pt: 'Visagem: Apceros', en: '[Visage: Apceros]' },
  'visage-warrior-atecoli': {
    pt: 'Visagem: Warrior Atecoli',
    en: '[Visage: Warrior Atecoli]',
  },
  'visage-pukei': { pt: 'Visagem: Pukei-Pukei', en: '[Visage: Pukei-Pukei]' },
  'visage-wulg': { pt: 'Visagem: Wulg', en: '[Visage: Wulg]' },
  'visage-vespoid': { pt: 'Visagem: Vespoid', en: '[Visage: Vespoid]' },
  'visage-barnos': { pt: 'Visagem: Barnos', en: '[Visage: Barnos]' },

  // === ARMADURAS (18 CONJUNTOS — NOMES OFICIAIS DE MONSTROS) ===
  'armor-umbral-ruger': {
    pt: 'Conjunto Umbral Ruger Aidal',
    en: 'Umbral Ruger Aidal Set',
  },
  'armor-ruger-aidal': { pt: 'Conjunto Ruger Aidal', en: 'Ruger Aidal Set' },
  'armor-rathalos': { pt: 'Conjunto Rathalos', en: 'Rathalos Set' },
  'armor-rathian': { pt: 'Conjunto Rathian', en: 'Rathian Set' },
  'armor-pink-rathian': {
    pt: 'Conjunto Coração Rath Radiante',
    en: 'Pink Rathian (Rath Heart) Set',
  },
  'armor-radiant-rathalos': {
    pt: 'Conjunto Rathalos Radiante',
    en: 'Radiant Rathalos Set',
  },
  'armor-radiant-black-diablos': {
    pt: 'Conjunto Diablos Negra Radiante',
    en: 'Radiant Black Diablos Set',
  },
  'armor-radiant-tobi': {
    pt: 'Conjunto Tobi-Kadachi Radiante',
    en: 'Radiant Tobi-Kadachi Set',
  },
  'armor-anjanath': { pt: 'Conjunto Anjanath', en: 'Anjanath Set' },
  'armor-radiant-anjanath': {
    pt: 'Conjunto Anjanath Radiante',
    en: 'Radiant Anjanath Set',
  },
  'armor-barroth': { pt: 'Conjunto Barroth', en: 'Barroth Set' },
  'armor-radiant-barroth': {
    pt: 'Conjunto Barroth Radiante',
    en: 'Radiant Barroth Set',
  },
  'armor-kushala': { pt: 'Conjunto Kushala Daora', en: 'Kushala Daora Set' },
  'armor-nergigante': { pt: 'Conjunto Nergigante', en: 'Nergigante Set' },
  'armor-bone': { pt: 'Conjunto de Osso', en: 'Bone Set' },
  'armor-zinogre': { pt: 'Conjunto Zinogre', en: 'Zinogre Set' },
  'armor-legiana': { pt: 'Conjunto Legiana', en: 'Legiana Set' },
  'armor-radiant-legiana': {
    pt: 'Conjunto Legiana Radiante',
    en: 'Radiant Legiana Set',
  },

  // === ARMAS VERIFICADAS NO JOGO (PT-BR) ===
  'wpn-dawnlit-joyeuse': { pt: 'Joiosa da Alvorada', en: 'Dawnlit Joyeuse' },

  // === CONSUMÍVEIS & MATERIAIS COM NOME OFICIAL PT-BR / EN VERIFICADO ===
  'item-verdant-dew': { pt: 'Orvalho Verde', en: 'Verdant Dew' },
  'item-dewberries': { pt: 'Dewberries', en: 'Dewberries' },
  'item-apex-treasure': { pt: 'Tesouro Ápice', en: 'Apex Treasure' },
  'mat-radiant-crystal': { pt: 'Cristal Radiante', en: 'Radiant Crystal' },
  'mat-radiant-brush': { pt: 'Pincel Radiante', en: 'Radiant Brush' },
  'mat-rutacoin': { pt: 'Rutacoins', en: 'Rutacoins' },
  'mat-zenny': { pt: 'Zenny', en: 'Zenny' },
  'mat-hunters-jade': { pt: 'Jade do Caçador', en: "Hunter's Jade" },
  'mat-machalite': { pt: 'Minério Machalita', en: 'Machalite Ore' },
  'mat-monster-bone': { pt: 'Osso de Monstro (P / M / G)', en: 'Monster Bone (S / M / L)' },
};
