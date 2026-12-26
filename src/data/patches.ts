import { PatchUpdate } from './types';

export const PATCH_UPDATES: PatchUpdate[] = [
  {
    id: 's1-molten-sun',
    version: 'Temporada 1',
    title: 'Molten Sun & Spark of Blue',
    date: '24 Dez 2026',
    category: 'Temporada',
    summary:
      'A primeira grande temporada de Monster Hunter Outlanders chegou! Estreia do icônico Zinogre (evento When Lightning Trembles), novo bioma Lago de Magma, variante Umbral Ruger Aidal, SSR Yumia (Shackled Bloom) e Stylia, além do limite de equipamentos até R17.',
    highlights: [
      'Novo monstro: Zinogre — evento "When Lightning Trembles" (fraqueza: Gelo · ponto fraco: Cabeça)',
      'Evento "Shackled Bloom" (24 Dez – 07 Jan 2027): teste a Yumia com TODOS os Insights liberados',
      'Novo chefe Ápice: Umbral Ruger Aidal e bioma Lago de Magma',
      'Teto de evolução de armas elevado até R17 e novo Palico SSR Thornwind',
    ],
    sections: [
      {
        heading: 'Novos conteúdos e eventos da Temporada 1',
        items: [
          'When Lightning Trembles: cace o Zinogre na dificuldade Dangerous para cosméticos exclusivos, Boneco de Zinogre e caixas de estilo.',
          'Shackled Bloom (24 Dez 2026 – 07 Jan 2027): showcase da Yumia (SSR · Dragão · Lâmina de Carga) com todos os Insights liberados, premiando Rutacoins e Resonance Crystals.',
          'Novo Palico SSR: Thornwind (Assault · Dragão), companheiro destaque da Temporada 1.',
          'Lago de Magma desbloqueado com Umbral Ruger Aidal, Stylia (Support · Gelo · Arco) e banner rotativo da Arkaya (Pillar of the Desert).',
          'Winter Drops: caçadas cooperativas com criadores e desafios de comunidade.',
        ],
      },
      {
        heading: 'Manutenção e recompensas no correio',
        items: [
          'Manutenção realizada entre 22 Dez (19:00 UTC) e 23 Dez (02:00 UTC). Tamanho do cliente: ~28 GB (Android/iOS).',
          'Compensação: 300 Rutacoins entregues a todos os jogadores.',
          'Pacote especial de atualização: Moldura de avatar "Evergreen Ode", 50.000 Zenny, 30x Orvalho Verdejante e 30x Frutinhas de Orvalho.',
        ],
      },
    ],
  },
  {
    id: 's1-economy-notes',
    version: 'Notas Suplementares',
    title: 'Reembolso sem teto de Zenny, Cristais e Visages',
    date: '23 Dez 2026',
    category: 'Economia',
    summary:
      'Atendendo ao feedback da comunidade sobre os custos da Temporada 0, os desenvolvedores removeram o teto de reembolso de Zenny e devolveram recursos gastos em Resketching de Visages lendários.',
    highlights: [
      'Teto anterior de reembolso de Zenny completamente removido',
      '20.000 Zenny por cada Cristal Radiante gasto em armas R12–R14 na T0',
      'Reembolso total de Pincéis Radiantes e Zenny de Resketching nos Visages S0',
    ],
    sections: [
      {
        heading: 'Ajustes de armas e economia',
        items: [
          'Custos de evolução reduzidos para armas comuns de raridade 12–14.',
          'NPC Ruck recebeu opção permanente de troca: 1 Cristal Radiante → 20.000 Zenny.',
          'Farm de Zenny e curva de dificuldade de Pedidos Urgentes (Urgent Requests) rebalanceados.',
        ],
      },
      {
        heading: 'Visages e Loja da Temporada',
        items: [
          'Pincéis Radiantes e Zenny gastos exclusivamente em Resketching de [Visage: Ruger Aidal], [Visage: Kushala Daora] e [Visage: Nergigante] devolvidos via correio.',
          'A Aparência Épica antes presa em Pedidos Urgentes foi movida para a Loja de Recompensas (Bounty Exchange).',
          'Tesouros Ápice (Apex Treasures) adicionados à segunda metade da Loja da Temporada 1.',
        ],
      },
    ],
  },
  {
    id: 'patch-nov-10',
    version: 'Patch QoL',
    title: 'Ajustes de monstros, munição e modelos HD',
    date: '10 Nov 2026',
    category: 'Balanceamento',
    summary:
      'Atualização focada em qualidade de vida, correções de combate em monstros Radiantes e melhor leitura da Besta Pesada.',
    highlights: [
      'Reduzida a frequência de cabeçadas consecutivas do Barroth e Barroth Radiante',
      'Corrigido erro de exibição de munição na Besta Pesada',
      'Nova opção de modelos HD para close-ups de Ultimate em modo solo',
    ],
    sections: [
      {
        heading: 'Correções e melhorias',
        items: [
          'Ajuste no ritmo de ataque consecutivo do Barroth / Barroth Radiante para janelas de punição mais justas.',
          'Corrigido texto de níveis passivos do Aventureiro Predestinado e efeitos visuais de partes quebradas da Rathian (cabeça/corpo).',
          'Corrigida falta de animação de pré-visualização no recrutamento e toggle de modelos HD liberado para Ultimates solo.',
        ],
      },
    ],
  },
  {
    id: 'hotfix-nov-02',
    version: 'Hotfix',
    title: 'Estabilidade pós-lançamento e pareamento',
    date: '02 Nov 2026',
    category: 'Balanceamento',
    summary:
      'Correções rápidas aplicadas nos servidores sem downtime para estabilizar filas cooperativas e desempenho geral.',
    highlights: [
      'Otimização de pareamento no backend',
      'Correções de estabilidade sem necessidade de manutenção programada',
    ],
    sections: [
      {
        heading: 'Servidor e rede',
        items: [
          'Redução de quedas em transições de caçadas cooperativas em grupo.',
          'Melhorias de gerenciamento de memória em sessões longas de exploração aberta.',
        ],
      },
    ],
  },
  {
    id: 'global-launch',
    version: 'Lançamento Global',
    title: 'Estreia oficial em Aesoland',
    date: '29 Out 2026',
    category: 'Lançamento',
    summary:
      'Monster Hunter Outlanders foi lançado globalmente para iOS e Android (TiMi Studio Group & Capcom), apresentando o mundo aberto da ilha de Aesoland e a ameaça dos monstros Radiantes.',
    highlights: [
      'Mundo aberto de sobrevivência e caça na ilha de Aesoland',
      'Esquadrão de 4 caçadores (1 controlado + 3 aliados IA)',
      'Sistema de Visages com limite de 12 de custo e álbum evolutivo',
    ],
    sections: [
      {
        heading: 'Destaques do lançamento',
        items: [
          'Introdução dos monstros Radiantes e do Dragão Ancião original Ruger Aidal.',
          '8 classes de armas base na estreia com expansão contínua na Temporada 1.',
          'Forja com bônus de conjunto por família de monstros e cartas Visage colecionáveis.',
        ],
      },
    ],
  },
];
