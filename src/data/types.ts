export type ElementType = 'Fogo' | 'Água' | 'Raio' | 'Gelo' | 'Dragão' | 'Flex';
export type RoleType = 'Assault' | 'Disruptor' | 'Support' | 'Flex';
export type RarityType = 'SSR' | 'SR' | 'Épico' | 'Superior' | 'Raro';
export type DifficultyType = 'Iniciante' | 'Intermediário' | 'Avançado';
export type WeaponClassType =
  | 'Espada Grande'
  | 'Espada Longa'
  | 'Lâminas Duplas'
  | 'Lâmina de Carga'
  | 'Martelo'
  | 'Lança'
  | 'Arco'
  | 'Besta Pesada';

export const ALL_WEAPON_TYPES: WeaponClassType[] = [
  'Espada Grande',
  'Espada Longa',
  'Lâminas Duplas',
  'Lâmina de Carga',
  'Martelo',
  'Lança',
  'Arco',
  'Besta Pesada',
];

export type BuddySpecies = 'Palico' | 'Rutaco' | 'Trillan';

export type ItemCategory =
  | 'Armaduras'
  | 'Armas'
  | 'Visages'
  | 'Sets Visage'
  | 'Consumíveis'
  | 'Materiais & Moedas';

export interface SkillDetail {
  name: string;
  type: 'Ativa' | 'Passiva' | 'Ultimate' | 'Esquadrão';
  description: string;
  cooldown?: string;
}

export interface BuddyData {
  id: string;
  name: string;
  species: BuddySpecies;
  role: Exclude<RoleType, 'Flex'>;
  rarity: 'SSR' | 'SR';
  element?: ElementType;
  bestFor: string[];
  corePassiveName: string;
  corePassiveDescription: string;
  squadBonus: string;
  skills: SkillDetail[];
  ultimateName: string;
  ultimateDescription: string;
}

export interface CharacterData {
  id: string;
  name: string;
  title: string;
  rarity: 'SSR' | 'SR';
  role: RoleType;
  element: ElementType;
  weapon: WeaponClassType | 'Todas as 8 armas';
  banner?: string;
  buddy?: string;
  isNewS1?: boolean;
  summary: string;
  coreMechanic: string;
  playstyleTips: string[];
  passives: SkillDetail[];
  skills: SkillDetail[];
  recommendedWeapon: string;
  recommendedArmor: string;
  recommendedVisage: string;
  recommendedVisageSet: string;
  idealSquadmates: string[];
}

export type ArmorSlotLabel = 'Elmo' | 'Peitoral' | 'Manoplas' | 'Cintura' | 'Grevas';

export interface SetBonusTier {
  pieces: number;
  title: string;
  effect: string;
}

export interface ItemData {
  id: string;
  name: string;
  category: ItemCategory;
  rarity: 'Superior' | 'Épico' | 'Raro' | 'Comum';
  element?: ElementType;
  weaponType?: WeaponClassType;
  weaponSkill?: string;
  visageCost?: number;
  visageSetName?: string;
  visageMainStat?: string;
  visageSubBonus?: string;
  rankRange?: string;
  isNewS1?: boolean;
  shortTag: string;
  description: string;
  effect: string;
  skills?: string[];
  setBonuses?: SetBonusTier[];
  pieceSkillsBySlot?: Record<ArmorSlotLabel, string>;
  source: string;
  materials?: string[];
  emblemKind:
    | 'armor'
    | 'greatsword'
    | 'longsword'
    | 'dualblades'
    | 'chargeblade'
    | 'hammer'
    | 'bow'
    | 'lance'
    | 'bowgun'
    | 'visage'
    | 'ink'
    | 'potion'
    | 'crystal'
    | 'brush'
    | 'coin'
    | 'mineral'
    | 'bone'
    | 'treasure'
    | 'herb';
}

export interface PatchUpdate {
  id: string;
  version: string;
  title: string;
  date: string;
  category: 'Temporada' | 'Economia' | 'Balanceamento' | 'Lançamento';
  summary: string;
  highlights: string[];
  sections: {
    heading: string;
    items: string[];
  }[];
}

export interface CommunityGuide {
  id: string;
  authorId: string;
  authorName: string;
  title: string;
  characterId: string;
  characterName: string;
  role: RoleType;
  element: ElementType;
  difficulty: DifficultyType;
  patchVersion: string;
  weaponType?: string;
  weaponName: string;
  armorSet: string;
  armorPieces: string[];
  visageCore: string;
  visageCards?: string[];
  visageSet?: string;
  visageDistribution: string;
  buddyName?: string;
  prioritySkills: string[];
  rotationSteps: string[];
  recommendedItems: string[];
  squadmates: string[];
  summary: string;
  hasAltBuild?: boolean;
  altScenario?: string;
  altTitle?: string;
  altWeaponName?: string;
  altArmorSet?: string;
  altVisageCore?: string;
  altBuddyName?: string;
  altNotes?: string;
  likesCount: number;
  status: 'published' | 'archived';
  createdAtMs: number;
  updatedAtMs: number;
  isReference?: boolean;
}

// Validation limits synced verbatim with firebase-blueprint.json & firestore.rules
export const GUIDE_LIMITS = {
  TITLE_MIN: 4,
  TITLE_MAX: 90,
  AUTHOR_NAME_MAX: 60,
  WEAPON_TYPE_MAX: 40,
  WEAPON_MAX: 80,
  ARMOR_SET_MAX: 80,
  ARMOR_PIECES_MAX: 5,
  VISAGE_CORE_MAX: 80,
  VISAGE_CARDS_MAX: 5,
  VISAGE_SET_MAX: 60,
  VISAGE_DIST_MAX: 30,
  BUDDY_NAME_MAX: 60,
  SKILLS_MIN: 1,
  SKILLS_MAX: 8,
  ROTATION_MIN: 1,
  ROTATION_MAX: 10,
  ITEMS_MAX: 8,
  SQUAD_MAX: 3,
  SUMMARY_MIN: 10,
  SUMMARY_MAX: 1500,
  STEP_MAX: 240,
  PATCH_VERSION_MAX: 30,
  ALT_SCENARIO_MAX: 50,
  ALT_TITLE_MAX: 90,
  ALT_NOTES_MAX: 600,
} as const;

export const ELEMENT_COLORS: Record<
  ElementType,
  { text: string; bg: string; hex: string; border: string; softBg: string }
> = {
  Fogo: {
    text: 'text-[#b54d16] dark:text-[#f5975d]',
    bg: 'from-[#3a1f14] to-[#1a1312]',
    hex: '#d96b27',
    border: 'border-[#d96b27]/35',
    softBg: 'bg-[#d96b27]/10',
  },
  Água: {
    text: 'text-[#1c6a9e] dark:text-[#6bb8e8]',
    bg: 'from-[#142a38] to-[#12171d]',
    hex: '#3b8ec2',
    border: 'border-[#3b8ec2]/35',
    softBg: 'bg-[#3b8ec2]/10',
  },
  Raio: {
    text: 'text-[#8e700d] dark:text-[#ebd065]',
    bg: 'from-[#352f14] to-[#171612]',
    hex: '#c9a628',
    border: 'border-[#c9a628]/35',
    softBg: 'bg-[#c9a628]/10',
  },
  Gelo: {
    text: 'text-[#21708f] dark:text-[#9bd8f0]',
    bg: 'from-[#1a313a] to-[#12181c]',
    hex: '#69b3d4',
    border: 'border-[#69b3d4]/35',
    softBg: 'bg-[#69b3d4]/10',
  },
  Dragão: {
    text: 'text-[#7b3ea8] dark:text-[#cf98f0]',
    bg: 'from-[#2e1c38] to-[#16131a]',
    hex: '#9c5dc4',
    border: 'border-[#9c5dc4]/35',
    softBg: 'bg-[#9c5dc4]/10',
  },
  Flex: {
    text: 'text-[#5b564e] dark:text-[#d4cfc6]',
    bg: 'from-[#262930] to-[#15171b]',
    hex: '#9d988f',
    border: 'border-black/15 dark:border-white/20',
    softBg: 'bg-black/[0.05] dark:bg-white/[0.08]',
  },
};

export const ROLE_LABELS: Record<RoleType, string> = {
  Assault: 'Assalto (DPS)',
  Disruptor: 'Disruptor (Controle)',
  Support: 'Suporte (Buff/Cura)',
  Flex: 'Flexível',
};

export const ROLE_BUDDY_SPECIES: Record<Exclude<RoleType, 'Flex'>, BuddySpecies> = {
  Assault: 'Palico',
  Disruptor: 'Rutaco',
  Support: 'Trillan',
};
