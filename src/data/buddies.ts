import { BuddyData } from './types';

export const BUDDIES: BuddyData[] = [
  // PALICOS — EXCLUSIVOS DE ASSALTO (DPS)
  {
    id: 'buddy-kojiro',
    name: 'Kojiro',
    species: 'Palico',
    role: 'Assault',
    rarity: 'SSR',
    element: 'Fogo',
    bestFor: ['Midori', 'Aventureiro Predestinado'],
    corePassiveName: 'Ímpeto da Ruptura',
    corePassiveDescription:
      'Após o portador causar dano de Ruptura, o dano de Fogo aumenta em +30% (até +40% em tiers altos) por 10 segundos.',
    squadBonus: 'Todos os aventureiros do esquadrão causam +3,5% de dano (Tier base).',
    skills: [
      {
        name: 'Felyne Wheel Rush',
        type: 'Ativa',
        description: 'Avança girando em direção ao alvo aplicando múltiplos cortes rápidos que ajudam a disparar Ruptura.',
      },
      {
        name: 'Felyne’s Transformation',
        type: 'Passiva',
        description: 'Aumenta a agressividade do Palico e coordena ataques em partes já marcadas ou em processo de quebra.',
      },
    ],
    ultimateName: 'Shadow of the Blossom Samurai',
    ultimateDescription:
      'Entra em estado furtivo, coordena Synergy Strikes ao causar dano cortante e desfere contra-golpes poderosos após parry.',
  },
  {
    id: 'buddy-pipa',
    name: 'Pipa',
    species: 'Palico',
    role: 'Assault',
    rarity: 'SSR',
    element: 'Raio',
    bestFor: ['Luka', 'Aventureiro Predestinado'],
    corePassiveName: 'Descarga Perfurante',
    corePassiveDescription:
      'Quando o portador causa dano Perfurante (Piercing), o dano de Raio aumenta em +32% por 10 segundos.',
    squadBonus: 'Todos os aventureiros do esquadrão causam +3,5% de dano (Tier base).',
    skills: [
      {
        name: 'Dardo Voltaico',
        type: 'Ativa',
        description: 'Dispara projéteis elétricos rápidos que acumulam pressão elemental em monstros grandes.',
      },
      {
        name: 'Mira Condutiva',
        type: 'Passiva',
        description: 'Amplia a eficiência de disparos carregados e perfurantes contra pontos fracos.',
      },
    ],
    ultimateName: 'Tempestade da Agulha',
    ultimateDescription:
      'Libera uma barragem elétrica que atinge múltiplos segmentos do alvo, ideal para manter a pressão de Raio à distância.',
  },
  {
    id: 'buddy-daisho',
    name: 'Daisho',
    species: 'Palico',
    role: 'Assault',
    rarity: 'SSR',
    element: 'Dragão',
    bestFor: ['Pyro', 'Yumia', 'Aventureiro Predestinado'],
    corePassiveName: 'Fúria do Contra-Golpe',
    corePassiveDescription:
      'Após executar Parry, Guarda Perfeita ou ativar Ferocidade, o dano de Dragão aumenta em +28% por 10 segundos.',
    squadBonus: 'Todos os aventureiros do esquadrão causam +3,5% de dano (Tier base).',
    skills: [
      {
        name: 'Felyne Rush Frenzy',
        type: 'Ativa',
        description: 'Desfere uma sequência furiosa de investidas para acompanhar janelas abertas por parry ou guarda perfeita.',
      },
      {
        name: 'Felyne Wheel Rush',
        type: 'Passiva',
        description: 'Avança girando com dano contínuo de Dragão, reduzindo atrasos entre ações defensivas e ofensivas.',
      },
    ],
    ultimateName: 'Piercing Dragon Fist',
    ultimateDescription:
      'Executa um impacto perfurante de altíssimo dano de Dragão durante janelas de abertura e contra-ataques.',
  },
  {
    id: 'buddy-thornwind',
    name: 'Thornwind',
    species: 'Palico',
    role: 'Assault',
    rarity: 'SSR',
    element: 'Dragão',
    bestFor: ['Yumia', 'Pyro', 'Aventureiro Predestinado'],
    corePassiveName: 'Especialização de Espinhos (T1)',
    corePassiveDescription:
      'Novo Palico SSR da Temporada 1. Focado em builds de elemento Dragão, ampliando o dano elemental e a pressão em partes quebráveis.',
    squadBonus: 'Aumenta o dano elemental de Dragão do portador e fortalece o esquadrão.',
    skills: [
      {
        name: 'Felyne Wheel Rush',
        type: 'Ativa',
        description: 'Investe girando contra o monstro aplicando cortes velozes de Dragão.',
      },
      {
        name: 'Felyne’s Transformation',
        type: 'Passiva',
        description: 'Reforça o poder ofensivo e mantém pressão contínua durante o Modo Machado da Yumia.',
      },
    ],
    ultimateName: 'Thorn Rain',
    ultimateDescription:
      'Libera uma chuva de espinhos carregados de energia Dragão que atinge múltiplas partes do alvo.',
  },
  {
    id: 'buddy-icarus',
    name: 'Icarus',
    species: 'Palico',
    role: 'Assault',
    rarity: 'SR',
    element: 'Flex',
    bestFor: ['Midori', 'Luka', 'Rhodes', 'Yumia', 'Aventureiro Predestinado'],
    corePassiveName: 'Reforço Elemental do Esquadrão',
    corePassiveDescription:
      'Excelente Palico SR F2P: todos os aventureiros do esquadrão causam +3% de dano elemental (chegando até +4% com treino).',
    squadBonus: 'Todos os aventureiros do esquadrão causam +3% a +4% de dano elemental.',
    skills: [
      {
        name: 'Felyne’s Claw Frenzy',
        type: 'Ativa',
        description: 'Sequência veloz de arranhões elementais para manter combos ativos.',
      },
      {
        name: 'Felyne Wheel Rush',
        type: 'Passiva',
        description: 'Aumenta a mobilidade e a consistência de ataques de perseguição.',
      },
    ],
    ultimateName: 'Felyne’s Transformation',
    ultimateDescription:
      'Assume postura avançada ampliando o dano do Palico e apoiando o esquadrão em janelas de burst.',
  },
  {
    id: 'buddy-ro',
    name: 'Ro',
    species: 'Palico',
    role: 'Assault',
    rarity: 'SSR',
    element: 'Gelo',
    bestFor: ['Rhodes', 'Ouyang Varen', 'Aventureiro Predestinado'],
    corePassiveName: 'Carga Glacial',
    corePassiveDescription:
      'Quando o portador causa dano de Carga (Charge), ganha +20% de dano de Gelo por 10 segundos.',
    squadBonus: 'Todos os aventureiros do esquadrão causam +3,5% de dano (Tier base).',
    skills: [
      {
        name: 'Impacto Pesado',
        type: 'Ativa',
        description: 'Investe com dano contundente focado na cabeça para acelerar atordoamento.',
      },
      {
        name: 'Ritmo de Carga',
        type: 'Passiva',
        description: 'Aumenta a consistência de golpes carregados durante janelas curtas.',
      },
    ],
    ultimateName: 'Chariot Charge',
    ultimateDescription:
      'Enrola-se como uma esfera blindada e avança repetidamente contra o alvo causando múltiplos impactos contundentes.',
  },

  // RUTACOS — EXCLUSIVOS DE DISRUPTOR (CONTROLE)
  {
    id: 'buddy-aryo',
    name: 'Aryo',
    species: 'Rutaco',
    role: 'Disruptor',
    rarity: 'SSR',
    element: 'Fogo',
    bestFor: ['Freya', 'Raya'],
    corePassiveName: 'Brasa do Desembainhar',
    corePassiveDescription:
      'Quando o portador acerta um ataque de Desembainhar (Draw Attack), causa +4,8% de dano de Fogo por 15s (acumula até 5x — +24% no máximo).',
    squadBonus: 'Todos os aventureiros do esquadrão causam +3,5% de dano (Tier base).',
    skills: [
      {
        name: 'Rutaco’s Binding Net',
        type: 'Ativa',
        description: 'Constrói um lançador de rede que prende o monstro atingido por 4 segundos.',
      },
      {
        name: 'Rutaco’s Recoil Wall',
        type: 'Passiva',
        description: 'Posiciona uma barricada improvisada que bloqueia e desvia investidas inimigas.',
      },
    ],
    ultimateName: 'Blazing Soul Incineration',
    ultimateDescription:
      'Desfere uma explosão de Fogo de controle capaz de aplicar efeitos de status (como Sono/Atordoamento) e abrir janelas massivas de burst.',
  },
  {
    id: 'buddy-devu',
    name: 'Devu',
    species: 'Rutaco',
    role: 'Disruptor',
    rarity: 'SSR',
    element: 'Dragão',
    bestFor: ['Keres', 'Luxheart'],
    corePassiveName: 'Supressão em Combo',
    corePassiveDescription:
      'Após causar dano de Combo contínuo, o dano de Dragão do portador aumenta em +20% por 10 segundos.',
    squadBonus: 'Todos os aventureiros do esquadrão causam +3,5% de dano (Tier base).',
    skills: [
      {
        name: 'Rutaco’s Binding Net',
        type: 'Ativa',
        description: 'Prende o monstro por 4 segundos com rede mecânica para estender sequências de Lâminas Duplas.',
      },
      {
        name: 'Rutaco’s Recoil Wall',
        type: 'Passiva',
        description: 'Ergue uma parede defensiva que interrompe o avanço de alvos agressivos.',
      },
    ],
    ultimateName: 'Robô Empurrador',
    ultimateDescription:
      'Implanta um autômato que gera alto atordoamento, eleva o ataque do esquadrão e faz o monstro sofrer mais dano por um curto período.',
  },
  {
    id: 'buddy-hoppy',
    name: 'Hoppy',
    species: 'Rutaco',
    role: 'Disruptor',
    rarity: 'SSR',
    element: 'Água',
    bestFor: ['Pepper'],
    corePassiveName: 'Artificiero Aéreo',
    corePassiveDescription:
      'Enquanto o portador estiver em ataques aéreos, o dano de Água aumenta em +28% ou mais conforme o tier.',
    squadBonus: 'Todos os aventureiros do esquadrão causam +3,5% de dano (Tier base).',
    skills: [
      {
        name: 'Rutaco’s Binding Net',
        type: 'Ativa',
        description: 'Dispara rede para travar monstros rápidos antes da salva de Paralisia.',
      },
      {
        name: 'Rutaco’s Recoil Wall',
        type: 'Passiva',
        description: 'Posiciona cobertura contra projéteis e investidas frontais.',
      },
    ],
    ultimateName: 'Isca Explosiva Pumu',
    ultimateDescription:
      'Posiciona um boneco inflável que provoca o monstro e explode após alguns segundos, causando dano em área e alto atordoamento.',
  },
  {
    id: 'buddy-nako',
    name: 'Nako',
    species: 'Rutaco',
    role: 'Disruptor',
    rarity: 'SR',
    element: 'Flex',
    bestFor: ['Keres', 'Freya', 'Pepper', 'Luxheart', 'Raya'],
    corePassiveName: 'Pressão em Supressão (F2P)',
    corePassiveDescription:
      'Excelente Rutaco SR: todos os aventureiros do esquadrão causam +2,6% de dano adicional contra monstros suprimidos.',
    squadBonus: 'Todos os aventureiros do esquadrão causam +2,6% mais dano a monstros suprimidos.',
    skills: [
      {
        name: 'Rutaco’s Turret',
        type: 'Ativa',
        description: 'Constrói uma torreta automática que mantém pressão contínua no alvo.',
      },
      {
        name: 'Rutaco’s Poison Mine',
        type: 'Passiva',
        description: 'Implanta uma mina venenosa para gerar dano contínuo e desgaste extra.',
      },
    ],
    ultimateName: 'Rutaco’s Shackling Turret',
    ultimateDescription:
      'Constrói uma torreta pesada que dispara um tiro paralisante direto no alvo, criando uma grande janela de abertura.',
  },

  // TRILLANS — EXCLUSIVOS DE SUPORTE (BUFF/CURA)
  {
    id: 'buddy-nailu',
    name: 'Nailu',
    species: 'Trillan',
    role: 'Support',
    rarity: 'SSR',
    element: 'Dragão',
    bestFor: ['Arkaya', 'Madelyn'],
    corePassiveName: 'Égide Dracônica',
    corePassiveDescription:
      'Sempre que o portador aplica um Escudo em um aliado, o dano de Dragão aumenta em +30% por 10 segundos.',
    squadBonus: 'Todos os aventureiros do esquadrão causam +3,5% de dano (Tier base).',
    skills: [
      {
        name: 'Trillan’s Healing Bug',
        type: 'Ativa',
        description: 'Captura um Vigorwasp e voa até os jogadores restaurando HP dos aliados próximos (30 HP base + escala).',
      },
      {
        name: 'Trillan’s Encouraging Dust',
        type: 'Passiva',
        cooldown: '90s',
        description: 'Libera poeira revigorante que aumenta o Ataque dos aliados ao redor em +3% por 20 segundos.',
      },
    ],
    ultimateName: 'Rousing Crescendo',
    ultimateDescription:
      'Executa uma melodia de suporte que concede +6% de Afinidade a todos os aliados do esquadrão por 10 segundos.',
  },
  {
    id: 'buddy-pheasant',
    name: 'Pheasant',
    species: 'Trillan',
    role: 'Support',
    rarity: 'SSR',
    element: 'Raio',
    bestFor: ['Haze'],
    corePassiveName: 'Ressonância Voltaica',
    corePassiveDescription:
      'Ao executar parry ou defletir golpes, fortalece o dano de Raio e os buffs de crítico elemental do portador.',
    squadBonus: 'Todos os aventureiros do esquadrão causam +3,5% de dano (Tier base).',
    skills: [
      {
        name: 'Trillan’s Healing Bug',
        type: 'Ativa',
        description: 'Restaura HP de aliados próximos trazendo um Vigorwasp durante janelas seguras.',
      },
      {
        name: 'Trillan’s Encouraging Dust',
        type: 'Passiva',
        cooldown: '90s',
        description: 'Aumenta o Ataque dos aliados próximos em +3% por 20 segundos.',
      },
    ],
    ultimateName: 'Crimson Fang Resonance',
    ultimateDescription:
      'Libera uma onda harmônica que amplia o potencial de acerto crítico elemental e a velocidade de recarga do esquadrão.',
  },
  {
    id: 'buddy-elwin',
    name: 'Elwin',
    species: 'Trillan',
    role: 'Support',
    rarity: 'SSR',
    element: 'Gelo',
    bestFor: ['Stylia'],
    corePassiveName: 'Cadência da Geada',
    corePassiveDescription:
      'Amplia o dano de Gelo e o suporte elemental do portador ao ativar habilidades de performance ou suporte.',
    squadBonus: 'Todos os aventureiros do esquadrão causam +3,5% de dano (Tier base).',
    skills: [
      {
        name: 'Trillan’s Healing Bug',
        type: 'Ativa',
        description: 'Restaura vida em área ao redor do caçador ativo usando um Vigorwasp.',
      },
      {
        name: 'Trillan’s Encouraging Dust',
        type: 'Passiva',
        cooldown: '90s',
        description: 'Concede +3% de Ataque para os aliados ao redor durante 20 segundos.',
      },
    ],
    ultimateName: 'Feather Ballet',
    ultimateDescription:
      'Dança melódica que reforça a ressonância elemental de Gelo e a sustentação de energia do time.',
  },
  {
    id: 'buddy-ravinge',
    name: 'Ravinge',
    species: 'Trillan',
    role: 'Support',
    rarity: 'SR',
    element: 'Flex',
    bestFor: ['Madelyn', 'Ryunosuke', 'Stylia', 'Arkaya'],
    corePassiveName: 'Melodia Acessível (F2P)',
    corePassiveDescription:
      'Opção SR sólida para suportes: entrega reforço consistente de cura e ataque em área quando ainda não há um Trillan SSR.',
    squadBonus: 'Todos os aventureiros do esquadrão causam +2,5% de dano (Tier base).',
    skills: [
      {
        name: 'Trillan’s Healing Bug',
        type: 'Ativa',
        description: 'Busca um Vigorwasp para recuperar vida dos aliados próximos.',
      },
      {
        name: 'Trillan’s Encouraging Dust',
        type: 'Passiva',
        cooldown: '90s',
        description: 'Aumenta o Ataque dos aliados ao redor em +3% por 20 segundos.',
      },
    ],
    ultimateName: 'Eco de Apoio',
    ultimateDescription:
      'Executa uma nota curta que ajuda na recuperação do grupo e na consistência da rotação de suporte.',
  },
  {
    id: 'buddy-tidal-sound',
    name: 'Tidal Sound',
    species: 'Trillan',
    role: 'Support',
    rarity: 'SR',
    element: 'Água',
    bestFor: ['Madelyn', 'Stylia', 'Arkaya', 'Ryunosuke'],
    corePassiveName: 'Ressonância da Maré (F2P)',
    corePassiveDescription:
      'Trillan SR focado em sustentação: auxilia na recuperação de estamina e mantém a estabilidade de cura do esquadrão em caçadas longas.',
    squadBonus: 'Reforça a estabilidade de recursos e a cura contínua do grupo.',
    skills: [
      {
        name: 'Trillan’s Healing Bug',
        type: 'Ativa',
        description: 'Traz um Vigorwasp para restaurar vida de aliados próximos em momentos críticos.',
      },
      {
        name: 'Trillan’s Encouraging Dust',
        type: 'Passiva',
        cooldown: '90s',
        description: 'Libera poeira revigorante que eleva o ataque do grupo por 20 segundos.',
      },
    ],
    ultimateName: 'Harmonia Oceânica',
    ultimateDescription:
      'Executa uma melodia suave que estabiliza a estamina e ajuda o time a sustentar combos prolongados.',
  },
];

export function findBuddyByName(name?: string): BuddyData | undefined {
  if (!name) return undefined;
  const n = name.trim().toLowerCase();
  return BUDDIES.find(
    (b) => b.name.toLowerCase() === n || n.includes(b.name.toLowerCase())
  );
}
