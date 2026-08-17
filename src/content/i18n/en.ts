import type { Dictionary } from '@/content/i18n/pt';

// English dictionary — same shape as pt.ts (enforced via `satisfies Dictionary`). Product/brand
// names (STO, STOTHERM, Thermdos, FMT, HORSC, SH/HOR-SSSH, Side Well) are never translated.

export const en = {
  common: {
    yes: 'Yes',
    no: 'No',
  },
  header: {
    exploreLink: 'Explore (Beta)',
    languageLabel: 'Language',
    switchToEn: 'English',
    switchToPt: 'Português',
  },
  nav: {
    home: 'Home',
    solutions: 'Solutions',
    contact: 'Contact',
  },
  home: {
    hero: {
      title: 'Find the right solution for your foundry process',
      subtitle:
        'Explore technologies, compare alternatives and refine your requirements to reach a preliminary technical configuration.',
      ctaPrimary: 'Explore solutions',
      ctaSecondary: 'View technologies',
      trustLine: 'Technical pre-selection • Documented data • Final engineering review',
    },
    doors: {
      title: 'How do you want to start?',
      subtitle: 'Start from the point that best describes your need.',
      startLabel: 'Get started →',
      items: [
        {
          id: 'problema',
          title: 'I have a problem to solve',
          description: 'Describe what is happening and see related technologies.',
        },
        {
          id: 'processo',
          title: 'I know my process',
          description: 'Go straight to technologies organized by process and application.',
        },
        {
          id: 'tecnologias',
          title: 'I want to explore technologies',
          description: 'See every technology family available in the Beta.',
        },
        {
          id: 'solucao',
          title: 'I need a complete solution',
          description: 'Explore the Beta technologies and, if you prefer, the full solution families from the current flow.',
        },
        {
          id: 'comparar',
          title: 'I want to compare with what I use today',
          description: 'See where documented comparison already exists between technologies.',
        },
      ],
    },
    technologies: {
      eyebrow: 'BETA PORTFOLIO',
      title: 'Explore the technologies',
      subtitle: 'See applications, documented configurations and technical pre-selection possibilities.',
      cta: 'Explore technology →',
    },
    trust: {
      title: 'A technical pre-selection, not a final sizing',
      description:
        'The tool generates pre-selections and preliminary configurations from the available technical documentation. Final sizing always depends on a technical evaluation of the customer’s application — when something isn’t documented, that is shown explicitly, not estimated.',
      items: ['Documented data', 'Preliminary configuration', 'Final engineering review'],
    },
  },
  modes: {
    problema: {
      title: 'Tell us the problem you want to solve',
      body: 'This Beta doesn’t have an adaptive diagnostic yet — but you can explore the technologies below and identify which one relates to your problem. If you prefer a question-guided flow, the current diagnostic remains available separately.',
      legacyLinkLabel: 'Open guided diagnostic (PT)',
    },
    processo: {
      title: 'Explore by process',
      body: 'See the technologies below and pick the one that matches your melting, holding or dosing process.',
    },
    tecnologias: {
      title: 'All Beta technologies',
      body: 'These are the technology families already covered in this first version.',
    },
    solucao: {
      title: 'Complete solution',
      body: 'Explore the Beta technologies below. To see the broader solution families already published, the current solutions catalog remains available separately.',
      legacyLinkLabel: 'View solution families (PT)',
    },
    comparar: {
      title: 'Compare with what you use today',
      body: 'Comparisons only appear here when specific documented evidence exists — we don’t create generic comparisons between technologies without that basis. Today, the only documented comparison scenario is between Induction Coreless and Channel.',
      highlightLabel: 'See documented comparison: Induction Coreless × Channel',
    },
  },
  technologyCatalog: {
    sto: {
      name: 'STO / STOTHERM',
      tagline: 'Holding furnace for molten aluminium',
      mainApplication: 'Temperature maintenance of already-melted aluminium, without stopping production',
    },
    fc: {
      name: 'FC',
      tagline: 'Crucible furnace',
      mainApplication: 'Flexible melting/holding in a crucible, stationary or tilting',
    },
    thermdos: {
      name: 'Thermdos',
      tagline: 'Dosing furnace for HPDC and gravity casting',
      mainApplication: 'Automatic dosing of molten metal to the casting machine',
    },
    reverberatorios: {
      name: 'Reverberatory Furnaces',
      tagline: 'HORSC (dry hearth) and SH / HOR-SSSH (wet hearth)',
      mainApplication: 'Melting and holding aluminium in a single unit',
    },
    'torre-fmt': {
      name: 'FMT Tower Furnace',
      tagline: 'Large-volume shaft melting furnace',
      mainApplication: 'Melting and holding large volumes of aluminium',
    },
    inducao: {
      name: 'Induction',
      tagline: 'Coreless and Channel',
      mainApplication: 'Electric induction melting, with metallurgical control',
    },
  },
  technologyPage: {
    backToList: 'Back to technologies',
    sections: {
      whatIsIt: 'What it is',
      applications: 'Applications',
      howItWorks: 'How it works',
      benefits: 'Documented benefits',
      compatibleMetals: 'Compatible metals / processes',
      modelsCapacities: 'Models and capacities',
      variants: 'Variants',
      optionsAccessories: 'Options and accessories',
      comparisons: 'Contextual comparisons',
      interactiveArea: 'Pre-configuration',
      preliminaryResult: 'Preliminary result',
    },
    noModelsDocumented:
      'No specific model or capacity is documented for this technology yet. Sizing depends on direct technical evaluation.',
    dataGapsTitle: 'Known documentation gaps',
    selectMetalPrompt: 'Select the metal in your process',
    selectCapacityPrompt: 'Approximate capacity of interest',
    unknownOption: 'I don’t know yet',
  },
  fmt: {
    heroTitle: 'FMT Tower Furnace',
    fusionRateLabel: 'Melting rate',
    holdingCapacityLabel: 'Holding capacity',
    variantLabel: 'Construction variant',
    variantTilting: 'Tilting',
    variantStatic: 'Static',
    dischargeLabel: 'Metal discharge',
    sideWellLabel: 'Side Well (optional module)',
    sideWellDescription: 'Vortex for melting swarf and adding alloy elements — optional accessory of the line.',
    transferPumpLabel: 'Transfer pump system',
    transferPumpUnavailable: 'Only available when the variant is static and Side Well is selected.',
    summaryTitle: 'Configuration summary',
    selectCombination: 'Select a combination',
  },
  compatibility: {
    documented: {
      title: 'Documented configuration',
      matrixOnly: 'Combination documented in the FMT capacity matrix (physical dimensions confirmed).',
      withDatasheet: 'Combination documented in the FMT matrix, with a full commercial datasheet (power, consumption, yield).',
      note: 'This indicates documentation depth — it is not, by itself, a suitability assessment for your process.',
    },
    application: {
      title: 'Application compatibility',
      needMoreInfo: 'More information required',
      likely: 'Likely compatibility',
      high: 'High compatibility',
      note: 'This Beta doesn’t yet collect enough data about your process (alloy, charge, temperature, regime) to assess the application — so this dimension starts at "more information required", even when the configuration is well documented.',
    },
    whatWeStillNeedToKnowTitle: 'What we still need to know',
    whatWeStillNeedToKnow: [
      'Alloy to be processed',
      'Charge composition (ingots, scrap, returns)',
      'Percentage of swarf/returns in the charge',
      'Required process temperature',
      'Production regime (shifts, continuity)',
      'Utilities available on site',
      'Integration with existing equipment',
    ],
    notDocumented: 'Not documented in the available source',
    notInformed: 'Not yet provided by you',
    notApplicable: 'Not applicable to this variant',
  },
  cta: {
    requestReview: 'Request application review',
    sendProcessData: 'Send process data',
    requestQuote: 'Request preliminary quotation',
  },
  emptyStates: {
    noTechnologyFound: 'Technology not found in this Beta version.',
  },
} as const satisfies Dictionary;
