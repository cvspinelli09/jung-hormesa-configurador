// Dicionário PT-BR do Beta v1 (configurador exploratório: /explorar, /tecnologias/[slug]).
// Escopo deliberadamente limitado a essas rotas + header — o fluxo legado (/diagnostico,
// /resultado, /solucoes, src/content/copy.ts) permanece só PT-BR, fora deste dicionário.

export const pt = {
  common: {
    yes: 'Sim',
    no: 'Não',
  },
  header: {
    exploreLink: 'Explorar (Beta)',
    languageLabel: 'Idioma',
    switchToEn: 'English',
    switchToPt: 'Português',
  },
  nav: {
    home: 'Início',
    solutions: 'Soluções',
    contact: 'Contato',
  },
  home: {
    hero: {
      title: 'Encontre a solução certa para o seu processo de fundição',
      subtitle:
        'Explore tecnologias, compare alternativas e refine sua necessidade até chegar a uma configuração técnica preliminar.',
      ctaPrimary: 'Explorar soluções',
      ctaSecondary: 'Ver tecnologias',
      trustLine: 'Pré-seleção técnica • Dados documentados • Avaliação final pela engenharia',
    },
    doors: {
      title: 'Como você quer começar?',
      subtitle: 'Comece pelo ponto que melhor descreve sua necessidade.',
      startLabel: 'Começar →',
      items: [
        {
          id: 'problema',
          title: 'Tenho um problema para resolver',
          description: 'Descreva o que está acontecendo e veja tecnologias relacionadas.',
        },
        {
          id: 'processo',
          title: 'Conheço meu processo',
          description: 'Vá direto às tecnologias organizadas por processo e aplicação.',
        },
        {
          id: 'tecnologias',
          title: 'Quero explorar tecnologias',
          description: 'Veja todas as famílias de tecnologia disponíveis no Beta.',
        },
        {
          id: 'solucao',
          title: 'Quero uma solução completa',
          description: 'Explore as tecnologias do Beta e, se preferir, as famílias de solução completas do fluxo atual.',
        },
        {
          id: 'comparar',
          title: 'Quero comparar com o que uso hoje',
          description: 'Veja onde já existe comparação documentada entre tecnologias.',
        },
      ],
    },
    technologies: {
      eyebrow: 'PORTFÓLIO DO BETA',
      title: 'Explore as tecnologias',
      subtitle: 'Conheça aplicações, configurações documentadas e possibilidades de pré-seleção técnica.',
      cta: 'Explorar tecnologia →',
    },
    trust: {
      title: 'Uma pré-seleção técnica, não um dimensionamento final',
      description:
        'A ferramenta gera pré-seleções e configurações preliminares a partir da documentação técnica disponível. O dimensionamento final depende sempre de uma avaliação técnica da aplicação do cliente — quando algo não está documentado, isso é mostrado explicitamente, não estimado.',
      items: ['Dados documentados', 'Configuração preliminar', 'Avaliação final pela engenharia'],
    },
  },
  modes: {
    problema: {
      title: 'Conte o problema que você quer resolver',
      body: 'Ainda não temos um diagnóstico adaptativo neste Beta — mas você pode explorar as tecnologias abaixo e identificar qual se relaciona com o seu problema. Se preferir um fluxo guiado por perguntas, o diagnóstico atual continua disponível separadamente.',
      legacyLinkLabel: 'Abrir diagnóstico guiado (PT)',
    },
    processo: {
      title: 'Explore por processo',
      body: 'Veja as tecnologias abaixo e escolha a que corresponde ao seu processo de fusão, manutenção ou dosagem.',
    },
    tecnologias: {
      title: 'Todas as tecnologias do Beta',
      body: 'Estas são as famílias de tecnologia já cobertas nesta primeira versão.',
    },
    solucao: {
      title: 'Solução completa',
      body: 'Explore as tecnologias do Beta abaixo. Para ver as famílias de solução mais amplas já publicadas, o catálogo de soluções atual continua disponível separadamente.',
      legacyLinkLabel: 'Ver famílias de soluções (PT)',
    },
    comparar: {
      title: 'Comparar com o que você usa hoje',
      body: 'Comparações só aparecem aqui quando existe evidência documentada específica — não criamos comparações genéricas entre tecnologias sem essa base. Hoje, o único cenário comparativo documentado é entre Indução Coreless e Channel.',
      highlightLabel: 'Ver comparação documentada: Indução Coreless × Channel',
    },
  },
  technologyCatalog: {
    sto: {
      name: 'STO / STOTHERM',
      tagline: 'Forno de espera e manutenção de alumínio líquido',
      mainApplication: 'Manutenção de temperatura de alumínio já fundido, sem parar a produção',
    },
    fc: {
      name: 'FC',
      tagline: 'Forno a cadinho (crucible furnace)',
      mainApplication: 'Fusão/espera flexível em cadinho, estacionário ou basculante',
    },
    thermdos: {
      name: 'Thermdos',
      tagline: 'Forno dosador para HPDC e fundição por gravidade',
      mainApplication: 'Dosagem automática de metal líquido para máquina de fundição',
    },
    reverberatorios: {
      name: 'Fornos Revérberos',
      tagline: 'HORSC (soleira seca) e SH / HOR-SSSH (soleira úmida)',
      mainApplication: 'Fusão e manutenção de alumínio em uma única unidade',
    },
    'torre-fmt': {
      name: 'Forno Torre FMT',
      tagline: 'Shaft melting furnace de grande volume',
      mainApplication: 'Fusão e manutenção de grande volume de alumínio',
    },
    inducao: {
      name: 'Indução',
      tagline: 'Coreless (sem núcleo) e Channel (canal)',
      mainApplication: 'Fusão elétrica por indução, com controle metalúrgico',
    },
  },
  technologyPage: {
    backToList: 'Voltar às tecnologias',
    sections: {
      whatIsIt: 'O que é',
      applications: 'Para quais aplicações',
      howItWorks: 'Como funciona',
      benefits: 'Benefícios documentados',
      compatibleMetals: 'Metais / processos compatíveis',
      modelsCapacities: 'Modelos e capacidades',
      variants: 'Variantes',
      optionsAccessories: 'Opções e acessórios',
      comparisons: 'Comparações contextuais',
      interactiveArea: 'Pré-configuração',
      preliminaryResult: 'Resultado preliminar',
    },
    noModelsDocumented:
      'Nenhum modelo ou capacidade específica está documentado para esta tecnologia até o momento. O dimensionamento depende de avaliação técnica direta.',
    dataGapsTitle: 'Lacunas de documentação conhecidas',
    selectMetalPrompt: 'Selecione o metal do seu processo',
    selectCapacityPrompt: 'Capacidade aproximada de interesse',
    unknownOption: 'Ainda não sei',
  },
  fmt: {
    heroTitle: 'Forno Torre FMT',
    fusionRateLabel: 'Taxa de fusão',
    holdingCapacityLabel: 'Capacidade de manutenção',
    variantLabel: 'Variante construtiva',
    variantTilting: 'Basculante (tilting)',
    variantStatic: 'Estática (static)',
    dischargeLabel: 'Retirada do metal',
    sideWellLabel: 'Side Well (módulo opcional)',
    sideWellDescription: 'Vórtex para fusão de cavacos e adição de elementos de liga — acessório opcional da linha.',
    transferPumpLabel: 'Sistema de bomba de transferência',
    transferPumpUnavailable: 'Disponível apenas quando a variante é estática e o Side Well está selecionado.',
    summaryTitle: 'Resumo da configuração',
    selectCombination: 'Selecione uma combinação',
  },
  fmtPage: {
    hero: {
      title: 'FMT — Fornos Torre para Alumínio',
      subtitle:
        'Alta eficiência térmica, baixo consumo, mínima perda metálica e operação contínua — para grandes volumes de alumínio.',
    },
    highlights: {
      fusion: { value: 'Até 5.000 kg/h', label: 'Fusão' },
      holding: { value: 'Até 20.000 kg', label: 'Holding' },
      sideWell: { value: 'Até 2.000 kg/h', label: 'Side well para cavacos' },
      efficiency: { value: '>98,5%', label: 'Eficiência metálica' },
      efficiencyNote: 'Valor documentado pelo fabricante para as condições de referência da fonte — não é uma promessa universal para qualquer condição de operação.',
    },
    howItWorks: {
      title: 'Como funciona',
      steps: ['Carregamento', 'Pré-aquecimento', 'Fusão', 'Holding', 'Vazamento'],
      description:
        'A geometria da torre mantém a carga suspensa no eixo enquanto os gases quentes do processo sobem por ela. Isso seca e pré-aquece o material antes de chegar à região de fusão — em parte, já semifundido — reduzindo a demanda sobre o queimador de fusão e melhorando a eficiência energética do conjunto.',
      recuperationNote: 'Recuperação térmica pelos próprios gases do processo, não um sistema de recuperação separado.',
    },
    models: {
      title: 'Modelos padronizados',
      subtitle: 'Os quatro modelos abaixo cobrem a grande maioria das aplicações industriais.',
      selectPrompt: 'Selecione um modelo',
      specs: {
        fusionRate: 'Taxa de fusão',
        holdingCapacity: 'Capacidade de manutenção',
        meltEfficiency: 'Eficiência metálica',
        bathTemperature: 'Temperatura do banho',
        totalBurnerPower: 'Potência total dos queimadores',
        installedPower: 'Potência elétrica instalada',
        tappingHeight: 'Altura de vazamento',
        weight: 'Peso do forno (com refratário)',
        noiseLevel: 'Nível de ruído',
        loadingUnit: 'Unidade de carregamento',
        discharge: 'Retirada de metal',
      },
    },
    special: {
      title: 'Configurações especiais',
      body: 'Além dos modelos padronizados, a FMT desenvolve configurações especiais com capacidade de fusão de até 5.000 kg/h, holding de até 20.000 kg e side wells para processamento de cavacos de até 2.000 kg/h.',
      note: 'Essas configurações são dimensionadas sob avaliação técnica — não formam um modelo de catálogo novo.',
      cta: 'Falar sobre dimensionamento especial',
      checkTitle: 'Sua necessidade está dentro de um modelo padronizado?',
      fusionInputLabel: 'Fusão desejada (kg/h)',
      holdingInputLabel: 'Holding desejado (kg)',
      chipsCheckboxLabel: 'Preciso processar cavacos (side well)',
      resultStandard: 'Sua necessidade está coberta por um dos modelos padronizados — veja os modelos acima.',
      resultSpecial: 'FMT — configuração especial sob dimensionamento',
      resultBeyondEnvelope: 'Essa necessidade está fora do envelope conhecido da família nesta etapa — fale com a engenharia para avaliação direta.',
    },
    subsystems: {
      title: 'Tecnologia e subsistemas',
      subtitle: 'Principais subsistemas da linha FMT — descrição sintética, sem esgotar a documentação técnica completa.',
      items: {
        tower: {
          title: 'Torre de pré-aquecimento',
          description: 'Geometria cônica mantém a carga suspensa, aquecida pelos gases quentes provenientes da câmara de manutenção antes da fusão.',
        },
        meltingChamber: {
          title: 'Câmara de fusão',
          description: 'Recebe o material já pré-aquecido/semifundido vindo da torre; o queimador principal completa a fusão.',
        },
        holdingChamber: {
          title: 'Câmara de holding/manutenção',
          description: 'Mantém o metal fundido em temperatura estável, com medição contínua da temperatura do banho.',
        },
        burners: {
          title: 'Sistema de queimadores',
          description: 'Queimadores a ar frio (componentes Kromschröder), controle da relação ar/gás, tecnologia low-NOx e supervisão individual de chama por ionização.',
        },
        gasHood: {
          title: 'Coifa de gases',
          description: 'Porta hidráulica integrada ao carregamento — abre durante o carregamento e fecha em seguida para reduzir perda térmica; isolamento refratário e termopar de temperatura dos gases.',
        },
        damper: {
          title: 'Abafador de calor',
          description: 'Atua conforme a temperatura dos gases e a presença/ausência de material (por detecção a laser, quando configurada), retendo calor quando necessário.',
        },
        hydraulicDoors: {
          title: 'Portas hidráulicas',
          description: 'Fechamento hidráulico com encaixe macho/fêmea e corda de vedação de alta temperatura — reduz entrada de ar e formação de coríndon no refratário.',
        },
        tiltingSystem: {
          title: 'Sistema basculante',
          description: 'Cilindro hidráulico para vazamento, bico de vazamento curto com proteção térmica e recurso manual de emergência.',
        },
        loadingUnit: {
          title: 'Unidade de carregamento (elevador)',
          description: 'Acionamento por corrente, com proteção contra ruptura, proteção contra transbordamento e bloqueio de acesso durante a operação.',
        },
        automation: {
          title: 'Automação e controle',
          description: 'CLP Siemens S7-1500, TIA Portal, IHM touch 12", comunicação Profinet, acesso remoto via VPN, curvas de aquecimento e monitoramento de consumo de gás.',
        },
      },
      applicationsTitle: 'Aplicações',
      applications: [
        'Ligas de alumínio',
        'Lingotes',
        'Retornos de processo',
        'Carga compatível com o processo da torre',
        'Cavacos, quando utilizado o side well apropriado',
      ],
      applicationsNote: 'A compatibilidade depende do tipo e da preparação da carga — não qualquer sucata ou cavaco pode ser processado sem avaliação técnica.',
    },
    reports: {
      title: 'Relatórios e Indústria 4.0',
      description: 'Acompanhamento de utilização de capacidade, pesos carregados, quantidade retirada, temperaturas e consumo energético, por turno, dia, mês ou ano.',
    },
  },
  compatibility: {
    documented: {
      title: 'Configuração documentada',
      matrixOnly: 'Combinação documentada na matriz de capacidade FMT (dimensões físicas confirmadas).',
      withDatasheet: 'Combinação documentada na matriz FMT, com ficha técnica comercial completa (potência, consumo, rendimento).',
      note: 'Isto indica profundidade de documentação — não é, por si só, uma avaliação de adequação ao seu processo.',
    },
    application: {
      title: 'Compatibilidade da aplicação',
      needMoreInfo: 'Precisa de mais informações',
      likely: 'Compatibilidade provável',
      high: 'Compatibilidade alta',
      note: 'Este Beta ainda não coleta dados suficientes do seu processo (liga, carga, temperatura, regime) para avaliar a aplicação — por isso esta dimensão parte de "precisa de mais informações", mesmo quando a configuração está bem documentada.',
    },
    whatWeStillNeedToKnowTitle: 'O que ainda precisamos saber',
    whatWeStillNeedToKnow: [
      'Liga a ser processada',
      'Composição da carga (lingotes, sucata, retorno)',
      'Percentual de cavaco/retorno na carga',
      'Temperatura necessária no processo',
      'Regime de produção (turnos, continuidade)',
      'Utilidades disponíveis na planta',
      'Integração com equipamentos existentes',
    ],
    notDocumented: 'Não documentado na fonte disponível',
    notInformed: 'Ainda não informado por você',
    notApplicable: 'Não aplicável a esta variante',
  },
  cta: {
    requestReview: 'Solicitar avaliação da aplicação',
    sendProcessData: 'Enviar dados do processo',
    requestQuote: 'Pedir orçamento preliminar',
  },
  emptyStates: {
    noTechnologyFound: 'Tecnologia não encontrada nesta versão do Beta.',
  },
} as const;

/**
 * Generaliza os literais de string do dicionário PT (inferidos via `as const`, necessário para
 * que `technologyCatalog` seja indexável por `keyof Dictionary['technologyCatalog']`) para
 * `string` comum — sem isso, `en.ts` não poderia satisfazer o tipo com seu próprio texto.
 */
type DeepString<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? readonly DeepString<U>[]
    : T extends object
      ? { [K in keyof T]: DeepString<T[K]> }
      : T;

export type Dictionary = DeepString<typeof pt>;
