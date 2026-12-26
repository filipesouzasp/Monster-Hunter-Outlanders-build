export interface CharacterInsightNode {
  name: string;
  /** Custo em pontos de Percepção quando verificado (ex: 5, 10, 30). */
  cost?: number;
  role: 'DPS' | 'Suporte' | 'Geral';
  effect: string;
  /** True quando o nome exato do nó foi confirmado em guias/wiki do jogo. */
  verified?: boolean;
}

export interface CharacterInsightProfile {
  characterId: string;
  priority: 'Alta' | 'Média' | 'Situacional';
  investmentSummary: string;
  nodes: CharacterInsightNode[];
}

export const INSIGHT_SYSTEM_NOTE =
  'Cada aventureiro possui um limite de Pontos de Percepção (obtidos por cópias repetidas ou trocando 10 Tickets Universais de Percepção na aba de troca). Você pode equipar nós exclusivos de 5, 10 ou 30 pontos conforme o papel na equipe.';

/**
 * Perfis de Percepção (Insights) dos 17 personagens.
 * Nós com `verified: true` trazem nomes exatos documentados em guias da comunidade/GameWith.
 * Nos demais personagens, listamos o foco recomendado por função sem inventar nomes de nós não verificados.
 */
export const CHARACTER_INSIGHTS: Record<string, CharacterInsightProfile> = {
  stylia: {
    characterId: 'stylia',
    priority: 'Alta',
    investmentSummary:
      'Uma das maiores prioridades do jogo: já funciona em nível SS como suporte base, mas suas Percepções amplificam bastante os buffs elementais e críticos de qualquer equipe.',
    nodes: [
      {
        name: 'Opening Overture',
        role: 'Suporte',
        verified: true,
        effect:
          'Escala o buff elemental da Ultimate e fortalece os bônus de dano crítico elemental para todo o esquadrão.',
      },
      {
        name: 'Melodic Glide',
        role: 'Suporte',
        verified: true,
        effect:
          'Aumenta a eficiência dos acúmulos de performance/ressonância, facilitando manter buffs ativos em qualquer time elemental.',
      },
      {
        name: 'Nó de Dano/Rotação (DPS Híbrido)',
        cost: 30,
        role: 'DPS',
        effect:
          'Prioridade secundária para quem usa Stylia em campo como atacante principal de Gelo além do papel de suporte.',
      },
    ],
  },
  freya: {
    characterId: 'freya',
    priority: 'Alta',
    investmentSummary:
      'Excelente tanto em campo quanto como disruptora de Fogo fora de campo. Os nós de 30 pontos elevam seu potencial de explosão (nuke) de forma expressiva.',
    nodes: [
      {
        name: 'Blazing Surge',
        role: 'DPS',
        verified: true,
        effect:
          'Prioridade máxima quando Freya atua como DPS principal: potencializa o dano pesado da Espada Grande com Chama Interior.',
      },
      {
        name: 'Spirit Igniter',
        role: 'DPS',
        verified: true,
        effect:
          'Segunda prioridade ofensiva para acelerar a escala de dano de Fogo e janelas de ataque carregado.',
      },
      {
        name: 'Flames of Verdict',
        role: 'Suporte',
        verified: true,
        effect:
          'Recomendada quando Freya entra como sub-DPS/suporte de esquadrão para reforçar o dano elemental da equipe.',
      },
      {
        name: 'Everlasting Flames',
        role: 'Suporte',
        verified: true,
        effect:
          'Estende a consistência dos bônus de Fogo fora de campo em composições focadas na Midori.',
      },
    ],
  },
  yumia: {
    characterId: 'yumia',
    priority: 'Alta',
    investmentSummary:
      'Estrela da Temporada 1 (Dragão). Praticamente todas as suas Percepções exclusivas prolongam o Modo Machado da Ultimate e estabilizam o combo de frascos.',
    nodes: [
      {
        name: 'Tempo de Ultimate e Modo Machado',
        cost: 30,
        role: 'DPS',
        effect:
          'Aumenta o dano final e concede resistência a interrupções após sequências de ataques durante a Ultimate/Modo Machado.',
      },
      {
        name: 'Detonação Automática de Marcas',
        role: 'DPS',
        effect:
          'Automatiza a detonação das marcas sombrias, facilitando o ganho de frascos negros e estendendo o tempo no Modo Machado.',
      },
      {
        name: 'Escala de Dano Dragão',
        role: 'Geral',
        effect:
          'Aproveita melhor os atributos acumulados de Dragão e a recarga de frascos via Guarda Perfeita.',
      },
    ],
  },
  midori: {
    characterId: 'midori',
    priority: 'Média',
    investmentSummary:
      'Já entrega ótimo desempenho base sem investimento inicial; as Percepções são recomendadas sobretudo para quem joga bastante de Midori e domina o parry.',
    nodes: [
      {
        name: 'Reset da Skill 3 (Moment of Insight)',
        cost: 30,
        role: 'DPS',
        effect:
          'Nó mais valorizado nos guias: permite encadear dupla execução de Moment of Insight com janelas mais seguras de contra-ataque.',
      },
      {
        name: 'Janela de Esquiva e Combo',
        role: 'Geral',
        effect:
          'Facilita manter a fluidez da Barra Espiritual e o encaixe de contra-cortes contra golpes difíceis.',
      },
      {
        name: 'Burst de Fogo (30 pts)',
        cost: 30,
        role: 'DPS',
        effect:
          'Amplifica o dano explosivo de Fogo em pontos fracos durante a janela de Ruptura.',
      },
    ],
  },
  luka: {
    characterId: 'luka',
    priority: 'Média',
    investmentSummary:
      'Foco em acelerar a recarga dos frascos elétricos, elevar a afinidade e maximizar disparos perfurantes contra chefes grandes.',
    nodes: [
      {
        name: 'Escala de Dano de Raio',
        role: 'DPS',
        effect:
          'Prioriza bônus de elemento Raio e afinidade para potencializar os disparos carregados perfurantes.',
      },
      {
        name: 'Fluidez de Frascos Elétricos',
        role: 'Geral',
        effect:
          'Ajuda a manter rotações contínuas em movimento com o Arco e maior frequência de explosões elétricas.',
      },
    ],
  },
  arkaya: {
    characterId: 'arkaya',
    priority: 'Média',
    investmentSummary:
      'Suporte/protetora de Dragão muito valiosa em times com Yumia, Keres ou Pyro. Priorize Percepções voltadas aos escudos e proteção do esquadrão.',
    nodes: [
      {
        name: 'Escudos e Sustentação',
        role: 'Suporte',
        effect:
          'Reforça a resistência dos escudos aplicados ao esquadrão e melhora a estabilidade defensiva em lutas longas.',
      },
      {
        name: 'Sinergia de Dragão',
        role: 'Geral',
        effect:
          'Facilita a rotação fora de campo em composições focadas em elemento Dragão.',
      },
    ],
  },
  keres: {
    characterId: 'keres',
    priority: 'Média',
    investmentSummary:
      'Disruptora de Lâminas Duplas (Dragão) focada em supressão rápida e pressão contínua em equipes de Dragão.',
    nodes: [
      {
        name: 'Pressão e Supressão',
        role: 'DPS',
        effect:
          'Eleva o ritmo de golpes e o acúmulo de supressão contra monstros fracos a Dragão.',
      },
      {
        name: 'Rotação de Lâminas Duplas',
        role: 'Geral',
        effect:
          'Otimiza o uso de estamina e a sinergia de esquadrão com Arkaya e Pyro/Yumia.',
      },
    ],
  },
  haze: {
    characterId: 'haze',
    priority: 'Alta',
    investmentSummary:
      'Suporte SSR de Raio muito forte pelo ritmo rápido de Lâminas Duplas e suporte ofensivo ao time (especialmente com Luka).',
    nodes: [
      {
        name: 'Buff de Afinidade / Crítico Elemental',
        role: 'Suporte',
        effect:
          'Amplia o ganho de afinidade e dano crítico elemental para o atacante principal de Raio.',
      },
      {
        name: 'Agilidade e Parry',
        role: 'Geral',
        effect:
          'Reforça o desempenho em trocas rápidas e contra-ataques.',
      },
    ],
  },
  pyro: {
    characterId: 'pyro',
    priority: 'Média',
    investmentSummary:
      'Atacante de Espada Grande (Dragão) que converte pressão sofrida em contra-ataques de alto impacto.',
    nodes: [
      {
        name: 'Dano de Contra-Ataque',
        role: 'DPS',
        effect:
          'Aumenta o retorno de dano dos golpes carregados após absorver investidas.',
      },
      {
        name: 'Sobrevivência em Combate',
        role: 'Geral',
        effect:
          'Garante estabilidade para sustentar trocas de dano contra chefes agressivos.',
      },
    ],
  },
  rhodes: {
    characterId: 'rhodes',
    priority: 'Média',
    investmentSummary:
      'Atacante de Martelo (Gelo) focado em converter energia de carga em impacto explosivo na cabeça do monstro.',
    nodes: [
      {
        name: 'Explosão de Carga e Impacto',
        role: 'DPS',
        effect:
          'Amplia o dano de golpes carregados de Gelo e a taxa de atordoamento/supressão.',
      },
      {
        name: 'Eficiência de Carga',
        role: 'Geral',
        effect:
          'Facilita manter o Martelo em nível máximo de carga em lutas móveis.',
      },
    ],
  },
  luxheart: {
    characterId: 'luxheart',
    priority: 'Média',
    investmentSummary:
      'Disruptor de Espada Grande (Raio) com mecânica de calor/postura para controle e janelas de burst elétrico.',
    nodes: [
      {
        name: 'Burst de Calor / Raio',
        role: 'DPS',
        effect:
          'Aumenta o dano explosivo da rotação de postura e acelera o controle do monstro.',
      },
      {
        name: 'Controle de Postura',
        role: 'Suporte',
        effect:
          'Melhora a contribuição fora de campo em times de Raio.',
      },
    ],
  },
  ryunosuke: {
    characterId: 'ryunosuke',
    priority: 'Média',
    investmentSummary:
      'Suporte de Espada Longa (Fogo) usado em times mono-Fogo com Midori e Freya.',
    nodes: [
      {
        name: 'Buff de Equipe de Fogo',
        role: 'Suporte',
        effect:
          'Potencializa os bônus fornecidos ao time durante a postura espiritual.',
      },
      {
        name: 'Recarga de Energia',
        role: 'Geral',
        effect:
          'Acelera a preparação da rotação de suporte e ataques assistidos.',
      },
    ],
  },
  pepper: {
    characterId: 'pepper',
    priority: 'Situacional',
    investmentSummary:
      'Opção acessível de Água (Besta Pesada) para times elementais iniciais. Guarde recursos raros de Percepção se estiver focando em SSRs principais.',
    nodes: [
      {
        name: 'Supressão à Distância',
        role: 'Suporte',
        effect:
          'Foca em estabilidade dos disparos de Água e contribuição de controle.',
      },
      {
        name: 'Eficiência de Recarga',
        role: 'Geral',
        effect:
          'Reduz o tempo ocioso entre salvas da Besta Pesada.',
      },
    ],
  },
  madelyn: {
    characterId: 'madelyn',
    priority: 'Situacional',
    investmentSummary:
      'Suporte de Água acessível (ótima opção F2P para sustentação). Invista apenas o necessário até fechar seus SSRs principais.',
    nodes: [
      {
        name: 'Sustentação e Cura',
        role: 'Suporte',
        effect:
          'Reforça a utilidade de suporte e sobrevivência em caçadas prolongadas.',
      },
    ],
  },
  raya: {
    characterId: 'raya',
    priority: 'Situacional',
    investmentSummary:
      'Aventureira de Fogo útil em times F2P e sinergias de armadilha junto com Midori e Ryunosuke.',
    nodes: [
      {
        name: 'Controle e Armadilhas',
        role: 'Suporte',
        effect:
          'Melhora a abertura de janelas de dano para o DPS principal de Fogo.',
      },
    ],
  },
  'ouyang-varen': {
    characterId: 'ouyang-varen',
    priority: 'Situacional',
    investmentSummary:
      'Usuário de escudo focado em firmeza defensiva e contra-ataques. Invista conforme sua necessidade de utilidade.',
    nodes: [
      {
        name: 'Defesa e Bloqueio',
        role: 'Suporte',
        effect:
          'Aumenta a segurança nos bloqueios e a utilidade defensiva do esquadrão.',
      },
    ],
  },
  'fated-adventurer': {
    characterId: 'fated-adventurer',
    priority: 'Média',
    investmentSummary:
      'Protagonista flexível (todas as 8 armas). Recebe itens de Percepção também via Expedições de Teste e conquistas de crescimento.',
    nodes: [
      {
        name: 'Adaptação por Arma',
        role: 'Geral',
        effect:
          'Priorize os nós compatíveis com a classe de arma e o elemento escolhidos para a sua build principal.',
      },
      {
        name: 'Utilidade de Progresso',
        role: 'Geral',
        effect:
          'Ótimo investimento F2P inicial por usar fontes garantidas de progressão.',
      },
    ],
  },
};

export function getCharacterInsights(characterId: string): CharacterInsightProfile | undefined {
  return CHARACTER_INSIGHTS[characterId];
}

export function isInsightEntry(skillLabel: string): boolean {
  return /^percep[cç][aã]o:/i.test(skillLabel.trim());
}

export function formatInsightSkillLabel(node: CharacterInsightNode): string {
  const costSuffix = node.cost ? ` (${node.cost} pts)` : '';
  return `Percepção: ${node.name}${costSuffix}`;
}
