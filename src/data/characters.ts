import { CharacterData } from './types';

export const CHARACTERS: CharacterData[] = [
  {
    id: 'yumia',
    name: 'Yumia',
    title: 'Praga dos Espinhos',
    rarity: 'SSR',
    role: 'Assault',
    element: 'Dragão',
    weapon: 'Lâmina de Carga',
    banner: 'Shackled Bloom / Blight of Thorns (T1)',
    buddy: 'Thornwind',
    isNewS1: true,
    summary:
      'Estrela da Temporada 1 (Molten Sun & Spark of Blue). Primeira aventureira nomeada de Lâmina de Carga (Dragão). O evento Shackled Bloom (24 Dez – 07 Jan 2027) libera todos os Insights dela para teste.',
    coreMechanic:
      'Alterna entre Modo Espada e Modo Machado gerenciando energia de Frascos (Phials). Executar Guarda Perfeita recarrega TODOS os frascos instantaneamente (Esquiva Perfeita gera apenas 1).',
    playstyleTips: [
      'Priorize Guarda Perfeita no Modo Espada para recarregar todos os frascos de uma vez antes de trocar para o Modo Machado.',
      'A Ultimate coloca Yumia em Modo Machado/Crítico, gastando frascos em sucessão para explosões elementais contínuas.',
      'A passiva principal escala diretamente com o total de Dano de Dragão acumulado em armaduras e Visages.',
    ],
    passives: [
      {
        name: 'Recarga de Frasco Perfeita',
        type: 'Passiva',
        description:
          'Guarda Perfeita recarrega imediatamente todos os frascos; Esquiva Perfeita concede 1 frasco e prepara o próximo ataque.',
      },
      {
        name: 'Escala de Dano Dragão',
        type: 'Passiva',
        description:
          'Amplifica diretamente o dano final da Yumia com base no total de bônus de Dano de Dragão equipado.',
      },
    ],
    skills: [
      {
        name: 'Corte de Conversão',
        type: 'Ativa',
        cooldown: '8s',
        description:
          'Alterna entre Espada e Machado desferindo golpe carregado de Dragão com janelas de guarda.',
      },
      {
        name: 'Descarga de Frascos',
        type: 'Ativa',
        cooldown: '12s',
        description:
          'Consome frascos no Modo Machado para liberar explosões elementais sucessivas em pontos fracos.',
      },
      {
        name: 'Modo Crítico / Ultimate',
        type: 'Ultimate',
        cooldown: '45s',
        description:
          'Entra em Modo Machado/Crítico, gastando a energia de frascos em explosões devastadoras de Dragão.',
      },
      {
        name: 'Eco de Thornwind',
        type: 'Esquadrão',
        cooldown: '18s',
        description:
          'Fora de campo, dispara corte assistido aplicando pressão de Dragão após o líder quebrar uma parte.',
      },
    ],
    recommendedWeapon: 'Lâmina de Carga Espinho-Negro',
    recommendedArmor: '3x Umbral Ruger Aidal + 2x Ruger Aidal',
    recommendedVisage: '[Visage: Umbral Ruger Aidal]',
    recommendedVisageSet: 'Ink of Dragon',
    idealSquadmates: ['Arkaya', 'Stylia', 'Keres'],
  },
  {
    id: 'midori',
    name: 'Midori',
    title: 'Lâmina da Savana',
    rarity: 'SSR',
    role: 'Assault',
    element: 'Fogo',
    weapon: 'Espada Longa',
    buddy: 'Kojiro',
    summary:
      'Referência máxima de DPS de Fogo nos guias americanos (GameWith/YouTube). Usuária fixa de Espada Longa focada em Ruptura, esquivas e contra-cortes.',
    coreMechanic:
      'Gira em torno de Ruptura (Rupture) e da Barra Espiritual. Contra-ataques e parries sobem o nível da lâmina para liberar descargas incendiárias com Kojiro.',
    playstyleTips: [
      'A composição meta usa 3 peças Rathalos + 2 peças Rathian para combinar Weakspot Exploit, Fire Damage Up e Spirit Bind Blade.',
      'Kojiro é o melhor Palico para Midori: após causar Ruptura, entrega +30% a +40% de dano de Fogo por 10s.',
      'Combine com Freya (+15% vulnerabilidade elemental) e Raya (armadilha de fosso).',
    ],
    passives: [
      {
        name: 'Fio de Ruptura',
        type: 'Passiva',
        description:
          'Ataques em pontos fracos aplicam marcas de Ruptura que aumentam o dano contínuo de Fogo e ativam o bônus de Kojiro.',
      },
      {
        name: 'Ímpeto do Espírito',
        type: 'Passiva',
        description:
          'Acertar contra-ataques e esquivas perfeitas acelera drasticamente a geração da Barra Espiritual.',
      },
    ],
    skills: [
      {
        name: 'Spirit Slash (Skill 1)',
        type: 'Ativa',
        cooldown: '7s',
        description:
          'Habilidade carregável que recupera rapidamente a Barra Espiritual e encurta distância com um golpe flamejante.',
      },
      {
        name: 'Blade of Truth (Skill 2)',
        type: 'Ativa',
        cooldown: '9s',
        description:
          'Principal ferramenta de avanço para subir o nível da Barra Espiritual e encaixar o combo de Chain Slash.',
      },
      {
        name: 'Moment of Insight (Skill 3)',
        type: 'Ativa',
        cooldown: '10s',
        description:
          'Manobra de parry e contra-ataque: anula o golpe inimigo, preserva/eleva o nível espiritual e devolve alto dano de Fogo.',
      },
      {
        name: 'Curtain Call (Ultimate)',
        type: 'Ultimate',
        cooldown: '40s',
        description:
          'Finalização devastadora de Fogo que consome energia espiritual para causar grande dano explosivo em pontos fracos.',
      },
    ],
    recommendedWeapon: 'Dawnlit Joyeuse',
    recommendedArmor: '3x Rathalos + 2x Rathian',
    recommendedVisage: '[Visage: Ruger Aidal]',
    recommendedVisageSet: 'Ink of Flames',
    idealSquadmates: ['Freya', 'Raya', 'Ryunosuke'],
  },
  {
    id: 'luka',
    name: 'Luka',
    title: 'Flecha do Trovão',
    rarity: 'SSR',
    role: 'Assault',
    element: 'Raio',
    weapon: 'Arco',
    buddy: 'Pipa',
    summary:
      'Principal DPS à distância de Raio. Empunha exclusivamente o Arco com foco em disparos perfurantes e revestimentos elétricos.',
    coreMechanic:
      'Mantém pressão elétrica segura com tiros carregados perfurantes (Piercing), ativando o bônus de +32% de dano de Raio do Palico Pipa.',
    playstyleTips: [
      'A combinação padrão nos guias EN usa Radiant Kadachi Strikebow III + set Ink of Thunder + Palico Pipa.',
      'Combine com Haze para amplificar Afinidade e Dano Crítico Elemental de Raio.',
    ],
    passives: [
      {
        name: 'Thunder Resonance',
        type: 'Passiva',
        description:
          'Aumenta a eficiência de quebra de partes enquanto ativo e converte excedente de Dano de Raio em dano adicional escalado.',
      },
      {
        name: 'Thunder Coating',
        type: 'Passiva',
        description:
          'Converte ataques do arco em dano elemental de Raio e faz flechas revestidas dispararem arcos perfurantes.',
      },
    ],
    skills: [
      {
        name: 'Disparo Perfurante (Coating)',
        type: 'Ativa',
        cooldown: '9s',
        description: 'Aplica Thunder Coating e dispara flechas elétricas que atravessam o alvo de ponta a ponta.',
      },
      {
        name: 'Voltic Volley (Ultimate)',
        type: 'Ultimate',
        cooldown: '40s',
        description: 'Libera uma barragem maciça de flechas perfurantes de Raio e recarrega o máximo de revestimentos.',
      },
      {
        name: 'Suporte Relâmpago',
        type: 'Esquadrão',
        cooldown: '17s',
        description: 'Aplica pressão elemental de Raio quando o líder mantém combos ativos.',
      },
    ],
    recommendedWeapon: 'Radiant Kadachi Strikebow III',
    recommendedArmor: 'Radiant Tobi-Kadachi + Afinidade',
    recommendedVisage: '[Visage: Kushala Daora]',
    recommendedVisageSet: 'Ink of Thunder',
    idealSquadmates: ['Haze', 'Stylia', 'Luxheart'],
  },
  {
    id: 'freya',
    name: 'Freya',
    title: 'Chama Interior',
    rarity: 'SSR',
    role: 'Disruptor',
    element: 'Fogo',
    weapon: 'Espada Grande',
    buddy: 'Aryo',
    summary:
      'Disruptor de alto impacto com Espada Grande de Fogo. Derruba monstros voadores com a Ultimate e aplica +15% de dano elemental recebido.',
    coreMechanic:
      'Acumula Chama Interior ao embainhar e se reposicionar, descarregando cortes de Desembainhar que acumulam o buff de Fogo do Rutaco Aryo.',
    playstyleTips: [
      'A build EN usa Radiant Black Diablos + Radiant Rathalos, Ruger Aidal Core e Ink of Flames + Ink of Might.',
      'No esquadrão, acione Fenda Térmica após esquiva para dar +15% de dano elemental por 15s.',
    ],
    passives: [
      {
        name: 'Chama Interior',
        type: 'Passiva',
        description: 'Embainhar e reposicionar carrega a intensidade da Chama para o próximo corte carregado.',
      },
      {
        name: 'Vulnerabilidade Elemental',
        type: 'Passiva',
        description: 'Entrada após esquiva faz o monstro receber +15% de dano de todos os elementos por 15 segundos.',
      },
    ],
    skills: [
      {
        name: 'Flame Dance',
        type: 'Ativa',
        cooldown: '9s',
        description: 'Ataque amplificado no nível 3 de Inner Flame que aplica alta pressão elemental de Fogo.',
      },
      {
        name: 'Dragonbreaker Slash',
        type: 'Ativa',
        cooldown: '11s',
        description: 'Golpe carregado massivo que se transforma em versão fortalecida com Inner Flame no máximo.',
      },
      {
        name: 'Spiral Sheathe',
        type: 'Ativa',
        cooldown: '10s',
        description: 'Esquiva/embainhamento com janela de parry: acertar no tempo eleva Inner Flame ao máximo instantaneamente.',
      },
      {
        name: 'Blazing Soul Incineration (Ultimate)',
        type: 'Ultimate',
        cooldown: '44s',
        description: 'Suprime e derruba o monstro, travando Inner Flame no máximo durante o estado Blazing Soul.',
      },
    ],
    recommendedWeapon: 'Radiant Flammenzahn',
    recommendedArmor: 'Radiant Black Diablos + Radiant Rathalos',
    recommendedVisage: '[Visage: Ruger Aidal]',
    recommendedVisageSet: 'Ink of Flames',
    idealSquadmates: ['Midori', 'Raya', 'Arkaya'],
  },
  {
    id: 'stylia',
    name: 'Stylia',
    title: 'Harmonia da Geada',
    rarity: 'SSR',
    role: 'Support',
    element: 'Gelo',
    weapon: 'Arco',
    buddy: 'Elwin',
    isNewS1: true,
    summary:
      'Arqueira suporte da Temporada 1 focada em buffar dano elemental e crítico elemental de todo o esquadrão enquanto detona Flechas Eco.',
    coreMechanic:
      'Alterna entre Prelúdio, Ressonância e Elegia com o Passo do Cisne (Swan Step), detonando Flechas Eco em sequência.',
    playstyleTips: [
      'Brilha mesmo fora de campo graças ao bônus de +30% de Dano Crítico Elemental.',
      'Combine com o Trillan Elwin para maximizar o suporte elemental de Gelo.',
    ],
    passives: [
      {
        name: 'Cadência de Gelo',
        type: 'Passiva',
        description: 'Cada mudança de fase concede velocidade de disparo e recarga extra para Flechas Eco.',
      },
      {
        name: 'Ressonância Harmônica',
        type: 'Passiva',
        description: 'Concede cerca de +30% de Dano Crítico Elemental e energia de Ultimate ao esquadrão.',
      },
    ],
    skills: [
      {
        name: 'Swan Step (Echo Arrow)',
        type: 'Ativa',
        cooldown: '6s',
        description: 'Desliza lateralmente deixando uma Flecha Eco cravada no alvo e alternando entre Prelude, Resonance e Elegy.',
      },
      {
        name: 'Acorde Cristalino',
        type: 'Ativa',
        cooldown: '11s',
        description: 'Dispara uma rajada de Gelo que detona todas as Flechas Eco ativas.',
      },
      {
        name: 'Royal Salutation (Ultimate)',
        type: 'Ultimate',
        cooldown: '42s',
        description: 'Concede ao esquadrão inteiro um buff percentual acumulável para TODOS os elementos.',
      },
      {
        name: 'Nota de Apoio (Esquadrão)',
        type: 'Esquadrão',
        cooldown: '16s',
        description: 'Ativa quando o líder usa Burst: injeta energia de Ultimate ao longo do tempo e eleva Dano Crítico Elemental.',
      },
    ],
    recommendedWeapon: 'Arco Cristalino da Geada',
    recommendedArmor: 'Conjunto Kushala Daora',
    recommendedVisage: '[Visage: Kushala Daora]',
    recommendedVisageSet: 'Ink of Frost',
    idealSquadmates: ['Yumia', 'Luka', 'Haze'],
  },
  {
    id: 'arkaya',
    name: 'Arkaya',
    title: 'Pilar do Deserto',
    rarity: 'SSR',
    role: 'Support',
    element: 'Dragão',
    weapon: 'Lança',
    banner: 'Pillar of the Desert (T1)',
    buddy: 'Nailu',
    summary:
      'Âncora defensiva de Lança e elemento Dragão. Aplica escudos para todo o esquadrão, ativa o buff de +30% Dragão de Nailu e fornece Afinidade.',
    coreMechanic:
      'Acumula Resolve através de uma sequência rítmica de estocadas de lança e consome tudo em um contra-golpe pesado que ergue um escudo protetor massivo para o time.',
    playstyleTips: [
      'O Trillan Nailu é feito sob medida para Arkaya: aplicar escudo garante +30% de dano de Dragão por 10s.',
      'No set Barroth Radiante, cada bloqueio perfeito ativa Offensive Guard.',
    ],
    passives: [
      {
        name: 'Muralha de Arenito',
        type: 'Passiva',
        description: 'Reduz dano recebido em bloqueios e converte impacto absorvido em energia de Ultimate.',
      },
      {
        name: 'Vigor do Guardião',
        type: 'Passiva',
        description: 'Aliados com escudo ativo recebem estabilidade e resistência a empurrões.',
      },
    ],
    skills: [
      {
        name: 'Contra-Estocada',
        type: 'Ativa',
        cooldown: '8s',
        description: 'Ergue o escudo e devolve perfuração de Dragão que interrompe investidas menores.',
      },
      {
        name: 'Bastion do Deserto',
        type: 'Ativa',
        cooldown: '14s',
        description: 'Aplica escudo em aliados próximos (disparando o buff de Nailu) e atrai o alvo.',
      },
      {
        name: 'Égide Dourada (Ultimate)',
        type: 'Ultimate',
        cooldown: '44s',
        description: 'Concede escudos robustos a toda a equipe com bônus de Afinidade.',
      },
      {
        name: 'Guarda Protetora',
        type: 'Esquadrão',
        cooldown: '18s',
        description: 'Renova escudos defensivos e entrega carga passiva de Ultimate ao líder.',
      },
    ],
    recommendedWeapon: 'Lança do Deserto Dourado',
    recommendedArmor: 'Conjunto Barroth Radiante',
    recommendedVisage: '[Visage: Nergigante]',
    recommendedVisageSet: 'Ink of Dragon',
    idealSquadmates: ['Yumia', 'Pepper', 'Madelyn'],
  },
  {
    id: 'keres',
    name: 'Keres',
    title: 'Presas do Eclipse',
    rarity: 'SSR',
    role: 'Disruptor',
    element: 'Dragão',
    weapon: 'Lâminas Duplas',
    buddy: 'Devu',
    summary:
      'Disruptor ágil de Lâminas Duplas de Dragão focada em múltiplos acertos rápidos para suprimir o monstro e disparar o bônus do Rutaco Devu.',
    coreMechanic:
      'Flurry contínuo de Lâminas Duplas que mantém dano de Combo alto, ativando +20% de Dragão via Devu.',
    playstyleTips: [
      'Excelente parceira para times de Dragão liderados por Yumia.',
      'Devu é seu melhor Rutaco: combina Binding Net com buff de ataque e dano extra recebido pelo monstro.',
    ],
    passives: [
      {
        name: 'Espinho de Osso (Core Passive)',
        type: 'Passiva',
        description: 'Quando o monstro está com o espinho cravado pela Ultimate, recebe mais dano — especialmente Dano de Dragão (escala com Afinidade e Crítico Elemental).',
      },
    ],
    skills: [
      {
        name: 'Redemoinho de Dragão',
        type: 'Ativa',
        cooldown: '8s',
        description: 'Avança girando com cortes rápidos que aplicam pressão de Dragão.',
      },
      {
        name: 'Bone Frenzy (Ultimate)',
        type: 'Ultimate',
        cooldown: '38s',
        description: 'Atordoa/atrapalha o monstro e crava um espinho de osso na parte atingida, ativando a vulnerabilidade a Dragão.',
      },
      {
        name: 'Quebra-Postura',
        type: 'Esquadrão',
        cooldown: '18s',
        description: 'Aumenta o acúmulo de supressão do esquadrão durante fúria do monstro.',
      },
    ],
    recommendedWeapon: 'Lâminas Duplas Eclipse',
    recommendedArmor: 'Conjunto Nergigante',
    recommendedVisage: '[Visage: Ruger Aidal]',
    recommendedVisageSet: 'Ink of Dragon',
    idealSquadmates: ['Yumia', 'Arkaya', 'Stylia'],
  },
  {
    id: 'pepper',
    name: 'Pepper',
    title: 'Artilharia da Torrente',
    rarity: 'SSR',
    role: 'Disruptor',
    element: 'Água',
    weapon: 'Besta Pesada',
    buddy: 'Hoppy',
    summary:
      'Especialista em controle de grupo com Besta Pesada de Água. Imobiliza alvos com Paralisia e explora ataques aéreos com o Rutaco Hoppy.',
    coreMechanic:
      'Manobras aéreas e munição de Paralisia para travar o ritmo de monstros velozes.',
    playstyleTips: [
      'Hoppy aumenta o dano de Água em +28%+ enquanto Pepper está no ar.',
      'Use Paralisia cedo na luta para garantir a primeira grande janela de burst do esquadrão.',
    ],
    passives: [
      {
        name: 'Balística Paralisante',
        type: 'Passiva',
        description: 'Aumenta a eficiência de acúmulo de Paralisia e supressão com tiros carregados.',
      },
    ],
    skills: [
      {
        name: 'Salva de Paralisia',
        type: 'Ativa',
        cooldown: '12s',
        description: 'Dispara rajada de Água com alto índice de status paralisante.',
      },
      {
        name: 'Barragem Torrencial (Ultimate)',
        type: 'Ultimate',
        cooldown: '44s',
        description: 'Bombardeio pesado que empurra e trava a movimentação do alvo.',
      },
      {
        name: 'Cobertura Pesada',
        type: 'Esquadrão',
        cooldown: '18s',
        description: 'Dispara projéteis de controle para interromper investidas.',
      },
    ],
    recommendedWeapon: 'Besta Pesada Torrente',
    recommendedArmor: 'Conjunto Pink Rathian (Rath Heart)',
    recommendedVisage: '[Visage: Barroth Radiante]',
    recommendedVisageSet: 'Ink of Might',
    idealSquadmates: ['Madelyn', 'Ouyang Varen', 'Arkaya'],
  },
  {
    id: 'haze',
    name: 'Haze',
    title: 'Lua Minguante',
    rarity: 'SSR',
    role: 'Support',
    element: 'Raio',
    weapon: 'Lâminas Duplas',
    buddy: 'Pheasant',
    summary:
      'Suporte ofensiva de Raio que aumenta Afinidade e Dano Crítico Elemental do esquadrão usando Lâminas Duplas.',
    coreMechanic:
      'Encaixa parries no Modo Demônio/Arquidemônio para manter o ritmo e ativar os buffs do Trillan Pheasant.',
    playstyleTips: [
      'Excelente parceira para Luka e Aventureiro Predestinado em builds críticas.',
      'Use o set Ink of Thunder para aproveitar os múltiplos golpes rápidos.',
    ],
    passives: [
      {
        name: 'Centelha Crítica',
        type: 'Passiva',
        description: 'Aumenta a Afinidade e o Dano Crítico Elemental dos aliados próximos.',
      },
    ],
    skills: [
      {
        name: 'Chain Slash / Circling Chain',
        type: 'Ativa',
        cooldown: '7s',
        description: 'Sequência ágil que transita para Crimson Fang Slash e ativa buffs.',
      },
      {
        name: 'Waning Moon Slash (Ultimate)',
        type: 'Ultimate',
        cooldown: '42s',
        description: 'Potencializa ainda mais o Dano Crítico Elemental de todo o esquadrão.',
      },
      {
        name: 'Pulso de Afinidade',
        type: 'Esquadrão',
        cooldown: '17s',
        description: 'Aplica bônus temporário de chance crítica ao líder.',
      },
    ],
    recommendedWeapon: 'Lâminas Duplas Carmesim',
    recommendedArmor: '3x Pink Rathian + 2x Rathalos',
    recommendedVisage: '[Visage: Kushala Daora]',
    recommendedVisageSet: 'Ink of Thunder',
    idealSquadmates: ['Luka', 'Fated Adventurer', 'Stylia'],
  },
  {
    id: 'pyro',
    name: 'Pyro',
    title: 'Lâmina da Dracochama',
    rarity: 'SSR',
    role: 'Assault',
    element: 'Dragão',
    weapon: 'Espada Grande',
    buddy: 'Daisho',
    summary:
      'DPS bruto de Espada Grande com elemento Dragão. Focado em golpes carregados pesados e parries para disparar o bônus de Daisho.',
    coreMechanic:
      'Usa ataques carregados e postura de Ferocidade com Espada Grande, combinando perfeitamente com +28% de dano Dragão de Daisho.',
    playstyleTips: [
      'Posicione-se para acertar parries/defesas e imediatamente liberar True Charge Slash com o buff de Daisho.',
    ],
    passives: [
      {
        name: 'Ferocidade Dracônica',
        type: 'Passiva',
        description: 'Aumenta o multiplicador de cortes carregados após interceptar ou bloquear ataques.',
      },
    ],
    skills: [
      {
        name: 'Corte Devastador',
        type: 'Ativa',
        cooldown: '10s',
        description: 'Golpe vertical carregado com altíssimo valor de movimento de Dragão.',
      },
      {
        name: 'Fúria do Ancião (Ultimate)',
        type: 'Ultimate',
        cooldown: '44s',
        description: 'Desfere um golpe final colossal que quebra partes com facilidade.',
      },
    ],
    recommendedWeapon: 'Espada Grande Eclipse',
    recommendedArmor: 'Conjunto Ruger Aidal',
    recommendedVisage: '[Visage: Ruger Aidal]',
    recommendedVisageSet: 'Ink of Dragon',
    idealSquadmates: ['Arkaya', 'Stylia', 'Keres'],
  },
  {
    id: 'rhodes',
    name: 'Rhodes',
    title: 'Quebra-Gelo',
    rarity: 'SSR',
    role: 'Assault',
    element: 'Gelo',
    weapon: 'Martelo',
    buddy: 'Ro',
    summary:
      'Especialista contundente de Martelo de Gelo. Focado na cabeça do monstro para causar atordoamentos pesados em sequência.',
    coreMechanic:
      'Carrega golpes de Martelo para disparar o bônus de +20% de dano de Gelo do Palico Ro.',
    playstyleTips: [
      'Concentre sempre os ataques carregados na cabeça para derrubar o chefe mais rápido.',
      'Kushala Daora + Ink of Frost maximizam o DPS de Gelo em janelas longas.',
    ],
    passives: [
      {
        name: 'Impacto Glacial',
        type: 'Passiva',
        description: 'Golpes carregados causam atordoamento extra e acumulam dano de Gelo.',
      },
    ],
    skills: [
      {
        name: 'Big Bang de Gelo',
        type: 'Ativa',
        cooldown: '10s',
        description: 'Sequência esmagadora focada em KO rápido na cabeça.',
      },
      {
        name: 'Avalanche Sísmica (Ultimate)',
        type: 'Ultimate',
        cooldown: '42s',
        description: 'Salta e esmaga o chão causando alto atordoamento e dano de Gelo em área.',
      },
    ],
    recommendedWeapon: 'Martelo Geada Ancestral',
    recommendedArmor: 'Conjunto Kushala Daora',
    recommendedVisage: '[Visage: Kushala Daora]',
    recommendedVisageSet: 'Ink of Frost',
    idealSquadmates: ['Stylia', 'Arkaya', 'Madelyn'],
  },
  {
    id: 'madelyn',
    name: 'Madelyn',
    title: 'Curandeira de Esporos',
    rarity: 'SR',
    role: 'Support',
    element: 'Água',
    weapon: 'Arco',
    buddy: 'Ravinge',
    summary:
      'A melhor curandeira F2P do início ao fim do jogo. Empunha Arco de Água, detona Esporos curativos e aumenta o ataque do esquadrão.',
    coreMechanic:
      'Seus disparos aplicam Esporos no alvo. Detonar os Esporos cura aliados continuamente e amplia o dano do time.',
    playstyleTips: [
      'Funciona em qualquer elemento como buffer/healer universal.',
      'Em builds endgame, pode usar Nailu (SSR) ou Ravinge (SR acessível).',
    ],
    passives: [
      {
        name: 'Esporos Vitais',
        type: 'Passiva',
        description: 'Detonar Esporos acumulados recupera vida gradualmente dos aliados próximos.',
      },
    ],
    skills: [
      {
        name: 'Disparo de Esporos',
        type: 'Ativa',
        cooldown: '8s',
        description: 'Crava Esporos no monstro que amplificam o próximo estouro.',
      },
      {
        name: 'Fatal Cure (Ultimate)',
        type: 'Ultimate',
        cooldown: '40s',
        description: 'Restaura grande quantidade de HP do grupo e aumenta o poder de ataque.',
      },
      {
        name: 'Névoa Restauradora',
        type: 'Esquadrão',
        cooldown: '19s',
        description: 'Libera zona de cura ao redor do líder quando o HP cai.',
      },
    ],
    recommendedWeapon: 'Arco Botânico de Água',
    recommendedArmor: 'Conjunto Barroth',
    recommendedVisage: '[Visage: Barroth Radiante]',
    recommendedVisageSet: 'Ink of Might',
    idealSquadmates: ['Pepper', 'Ouyang Varen', 'Arkaya'],
  },
  {
    id: 'raya',
    name: 'Raya',
    title: 'Dança das Correntes',
    rarity: 'SR',
    role: 'Disruptor',
    element: 'Fogo',
    weapon: 'Lâminas Duplas',
    buddy: 'Aryo',
    summary:
      'Disruptor acrobática de Lâminas Duplas de Fogo que prende monstros em armadilhas de fosso com sua Ultimate.',
    coreMechanic:
      'Esquivas dançantes fluem para Whirling Dance enquanto carrega rapidamente a Barra Demoníaca.',
    playstyleTips: [
      'Perfeita ao lado de Midori em times mono-Fogo para segurar o monstro no chão.',
    ],
    passives: [
      {
        name: 'Cadência Demoníaca',
        type: 'Passiva',
        description: 'Consumo dinâmico de estamina acelera o carregamento da Barra Demoníaca.',
      },
    ],
    skills: [
      {
        name: 'Whirling Dance',
        type: 'Ativa',
        cooldown: '7s',
        description: 'Dança ofensiva contínua com janela de desvio suave.',
      },
      {
        name: 'Chain Dance (Ultimate)',
        type: 'Ultimate',
        cooldown: '42s',
        description: 'Posiciona armadilha de fosso que imobiliza o monstro.',
      },
      {
        name: 'Passo Ardente',
        type: 'Esquadrão',
        cooldown: '18s',
        description: 'Atordoa brevemente alvos em fúria e auxilia na quebra de partes.',
      },
    ],
    recommendedWeapon: 'Lâminas de Brasa',
    recommendedArmor: 'Conjunto Anjanath',
    recommendedVisage: '[Visage: Rathalos Radiante]',
    recommendedVisageSet: 'Ink of Flames',
    idealSquadmates: ['Midori', 'Freya', 'Ryunosuke'],
  },
  {
    id: 'luxheart',
    name: 'Luxheart',
    title: 'Grande Espetáculo',
    rarity: 'SR',
    role: 'Disruptor',
    element: 'Raio',
    weapon: 'Espada Grande',
    buddy: 'Devu',
    summary:
      'Disruptor SR de Espada Grande de Raio capaz de atordoar monstros logo nos primeiros segundos da luta.',
    coreMechanic:
      'Usa a Barra de Calor (Heat) para alternar entre posturas pesadas e combos rápidos.',
    playstyleTips: [
      'Mesmo controlada pela IA, sua Ultimate abre a janela inicial de atordoamento.',
    ],
    passives: [
      {
        name: 'Ignição de Calor',
        type: 'Passiva',
        description: 'Acumula Calor ao trocar de postura para descarregar explosões de Raio.',
      },
    ],
    skills: [
      {
        name: 'Corte Pirotécnico',
        type: 'Ativa',
        cooldown: '9s',
        description: 'Combinação rápida carregada com energia elétrica.',
      },
      {
        name: 'Grand Performance (Ultimate)',
        type: 'Ultimate',
        cooldown: '40s',
        description: 'Atordoa e cega o monstro rapidamente para abrir janela de burst do time.',
      },
      {
        name: 'Clarão de Abertura',
        type: 'Esquadrão',
        cooldown: '20s',
        description: 'Acumula atordoamento extra em monstros no início da caçada.',
      },
    ],
    recommendedWeapon: 'Espada Grande Fulgor',
    recommendedArmor: 'Conjunto Osso',
    recommendedVisage: '[Visage: Nergigante]',
    recommendedVisageSet: 'Ink of Thunder',
    idealSquadmates: ['Luka', 'Haze', 'Arkaya'],
  },
  {
    id: 'ryunosuke',
    name: 'Ryunosuke',
    title: 'Gourmet da Espada',
    rarity: 'SR',
    role: 'Support',
    element: 'Fogo',
    weapon: 'Espada Longa',
    buddy: 'Ravinge',
    summary:
      'Suporte de Espada Longa de Fogo que buffa o dano de Fogo do esquadrão, acelera Ultimate e limpa debuffs.',
    coreMechanic:
      'Consome refeições em combate para acumular cargas e ativar o estado Well-Fed.',
    playstyleTips: [
      'Excelente para caçadas vulcânicas do Lago de Magma e para dar suporte direto à Midori.',
    ],
    passives: [
      {
        name: 'Estado Bem Alimentado',
        type: 'Passiva',
        description: 'No estado máximo de refeição, golpes de Lâmina Espiritual ganham dano significativo.',
      },
    ],
    skills: [
      {
        name: 'Intervalo da Fogueira',
        type: 'Ativa',
        cooldown: '11s',
        description: 'Gera cargas de refeição enquanto prepara contra-ataque curto.',
      },
      {
        name: 'Banquete Escarlate (Ultimate)',
        type: 'Ultimate',
        cooldown: '42s',
        description: 'Remove debuffs e cria zona de buff focada em Fogo para o esquadrão.',
      },
      {
        name: 'Tempero Protetor',
        type: 'Esquadrão',
        cooldown: '18s',
        description: 'Limpa penalidades elementais e entrega pequeno bônus de ataque.',
      },
    ],
    recommendedWeapon: 'Wyvern Blade "Blood" III',
    recommendedArmor: 'Conjunto Rathalos',
    recommendedVisage: '[Visage: Rathalos Radiante]',
    recommendedVisageSet: 'Ink of Flames',
    idealSquadmates: ['Midori', 'Freya', 'Raya'],
  },
  {
    id: 'ouyang-varen',
    name: 'Ouyang Varen',
    title: 'Afiação da Maré',
    rarity: 'SR',
    role: 'Assault',
    element: 'Água',
    weapon: 'Lança',
    buddy: 'Ro',
    summary:
      'Atacante de Lança de Água focado em bloqueios e contra-estocadas que aumentam sua Afiação dinamicamente.',
    coreMechanic:
      'Quando atinge Afiação máxima via bloqueios, todas as skills recebem empoderamento de Água.',
    playstyleTips: [
      'Ótima alternativa F2P para segurar a linha de frente contra chefes fracos a Água.',
    ],
    passives: [
      {
        name: 'Polimento em Batalha',
        type: 'Passiva',
        description: 'Bloqueios e golpes bem-sucedidos aumentam o nível de Afiação da lança.',
      },
    ],
    skills: [
      {
        name: 'Estocada de Pressão',
        type: 'Ativa',
        cooldown: '8s',
        description: 'Golpe perfurante fortalecido em Afiação máxima.',
      },
      {
        name: 'Barreira da Maré (Ultimate)',
        type: 'Ultimate',
        cooldown: '42s',
        description: 'Bloqueia sequências inteiras de investida inimiga com contra-ataque.',
      },
      {
        name: 'Ponta Hidráulica',
        type: 'Esquadrão',
        cooldown: '18s',
        description: 'Intercepta ataques menores protegendo o flanco do líder.',
      },
    ],
    recommendedWeapon: 'Lança da Correnteza',
    recommendedArmor: 'Conjunto Barroth Radiante',
    recommendedVisage: '[Visage: Barroth Radiante]',
    recommendedVisageSet: 'Ink of Might',
    idealSquadmates: ['Pepper', 'Madelyn', 'Arkaya'],
  },
  {
    id: 'fated-adventurer',
    name: 'Aventureiro Predestinado',
    title: 'Protagonista',
    rarity: 'SSR',
    role: 'Flex',
    element: 'Flex',
    weapon: 'Todas as 8 armas',
    buddy: 'Kojiro',
    summary:
      'O protagonista personalizável. É o ÚNICO personagem que pode trocar livremente entre todas as 8 armas, classes e elementos.',
    coreMechanic:
      'Cada 1% de Afinidade concede um bônus percentual adicional de dano global até o limite do personagem.',
    playstyleTips: [
      'Escolha primeiro o tipo de arma desejado na criação da build para filtrar apenas armas compatíveis.',
      'Combine Afinidade alta com o conjunto Ink of Might ou o set elemental da sua arma.',
    ],
    passives: [
      {
        name: 'Escala de Afinidade',
        type: 'Passiva',
        description: 'Cada 1% de Afinidade converte-se em dano extra adicional até o teto máximo do protagonista.',
      },
    ],
    skills: [
      {
        name: 'Técnica Adaptativa',
        type: 'Ativa',
        cooldown: '9s',
        description: 'Varia conforme a classe de arma equipada (Espada Grande, Longa, Duplas, Carga, Martelo, Lança, Arco ou Besta Pesada).',
      },
      {
        name: 'Resolução da Expedição (Ultimate)',
        type: 'Ultimate',
        cooldown: '40s',
        description: 'Libera o ataque definitivo da arma ativa com multiplicador extra de Afinidade.',
      },
    ],
    recommendedWeapon: 'Dawnlit Joyeuse',
    recommendedArmor: '3x Rathalos + 2x Rathian',
    recommendedVisage: '[Visage: Ruger Aidal]',
    recommendedVisageSet: 'Ink of Might',
    idealSquadmates: ['Stylia', 'Haze', 'Arkaya'],
  },
];
