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
  fmtPage: {
    hero: {
      title: 'FMT — Aluminium Tower Furnaces',
      subtitle:
        'High thermal efficiency, low consumption, minimal metal loss and continuous operation — for large volumes of aluminium.',
    },
    highlights: {
      fusion: { value: 'Up to 5,000 kg/h', label: 'Melting' },
      holding: { value: 'Up to 20,000 kg', label: 'Holding' },
      sideWell: { value: 'Up to 2,000 kg/h', label: 'Side well for swarf' },
      efficiency: { value: '>98.5%', label: 'Metal recovery' },
      efficiencyNote: 'Value documented by the manufacturer for the source’s reference conditions — not a universal promise for any operating condition.',
    },
    howItWorks: {
      title: 'How it works',
      steps: ['Loading', 'Preheating', 'Melting', 'Holding', 'Tapping'],
      description:
        'The tower’s geometry keeps the charge suspended in the shaft while hot process gases rise through it. This dries and preheats the material before it reaches the melting region — partly already semi-molten — reducing the demand on the melting burner and improving the overall energy efficiency.',
      recuperationNote: 'Thermal recovery from the process’ own gases, not a separate recovery system.',
    },
    models: {
      title: 'Standard models',
      subtitle: 'The four models below cover the vast majority of industrial applications.',
      selectPrompt: 'Select a model',
      specs: {
        fusionRate: 'Melting rate',
        holdingCapacity: 'Holding capacity',
        meltEfficiency: 'Metal recovery',
        bathTemperature: 'Bath temperature',
        totalBurnerPower: 'Total burner power',
        installedPower: 'Installed electrical power',
        tappingHeight: 'Tapping height',
        weight: 'Furnace weight (with refractory)',
        noiseLevel: 'Noise level',
        loadingUnit: 'Loading unit',
        discharge: 'Metal discharge',
      },
    },
    special: {
      title: 'Special configurations',
      body: 'Beyond the standard models, FMT develops special configurations with melting capacity up to 5,000 kg/h, holding up to 20,000 kg and side wells for swarf processing up to 2,000 kg/h.',
      note: 'These configurations are engineered under technical evaluation — they don’t form a new catalog model.',
      cta: 'Discuss special sizing',
      checkTitle: 'Does your need fit a standard model?',
      fusionInputLabel: 'Desired melting rate (kg/h)',
      holdingInputLabel: 'Desired holding (kg)',
      chipsCheckboxLabel: 'I need to process swarf (side well)',
      resultStandard: 'Your need is covered by one of the standard models — see the models above.',
      resultSpecial: 'FMT — special configuration under sizing',
      resultBeyondEnvelope: 'This need is outside the family’s known envelope at this stage — talk to engineering for a direct evaluation.',
    },
    subsystems: {
      title: 'Technology and subsystems',
      subtitle: 'Main subsystems of the FMT line — synthetic description, not the full technical documentation.',
      items: {
        tower: {
          title: 'Preheating tower',
          description: 'Conical geometry keeps the charge suspended, heated by hot gases from the holding chamber before melting.',
        },
        meltingChamber: {
          title: 'Melting chamber',
          description: 'Receives material already preheated/semi-molten from the tower; the main burner completes the melt.',
        },
        holdingChamber: {
          title: 'Holding chamber',
          description: 'Keeps the molten metal at a stable temperature, with continuous bath temperature measurement.',
        },
        burners: {
          title: 'Burner system',
          description: 'Cold-air burners (Kromschröder components), air/gas ratio control, low-NOx technology and individual ionization-based flame supervision.',
        },
        gasHood: {
          title: 'Gas hood',
          description: 'Hydraulic door integrated with loading — opens during loading and closes afterward to reduce heat loss; refractory insulation and gas temperature thermocouple.',
        },
        damper: {
          title: 'Heat damper',
          description: 'Operates based on gas temperature and the presence/absence of material (via laser detection, when configured), retaining heat when needed.',
        },
        hydraulicDoors: {
          title: 'Hydraulic doors',
          description: 'Hydraulic closing with male/female interlock and heat-resistant sealing rope — reduces air ingress and corundum formation in the refractory.',
        },
        tiltingSystem: {
          title: 'Tilting system',
          description: 'Hydraulic cylinder for pouring, short pouring spout with thermal shield and a manual emergency lowering feature.',
        },
        loadingUnit: {
          title: 'Loading unit (elevator)',
          description: 'Chain-driven, with break-protection, overflow protection and an access lock during operation.',
        },
        automation: {
          title: 'Automation and control',
          description: 'Siemens S7-1500 PLC, TIA Portal, 12" touch HMI, Profinet communication, remote VPN access, heating curves and gas consumption monitoring.',
        },
      },
      applicationsTitle: 'Applications',
      applications: [
        'Aluminium alloys',
        'Ingots',
        'Process returns',
        'Charge compatible with the tower process',
        'Swarf, when the appropriate side well is used',
      ],
      applicationsNote: 'Compatibility depends on the type and preparation of the charge — not any scrap or swarf can be processed without technical evaluation.',
    },
    reports: {
      title: 'Reporting and Industry 4.0',
      description: 'Tracking of capacity utilization, loaded weights, withdrawn quantity, temperatures and energy consumption, by shift, day, month or year.',
    },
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
