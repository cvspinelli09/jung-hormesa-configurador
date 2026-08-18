/**
 * Mapa de assets visuais reais do acervo Jung-Hormesa usados no Beta v1 (`/explorar`).
 * Cada entrada aponta para um arquivo copiado para `public/images/technologies/` e registra a
 * origem local exata, para auditoria — nenhuma imagem é genérica/stock.
 */
import { assetPath } from "@/lib/asset-path";

export type TechnologyVisualAsset = {
  src: string;
  alt: string;
  /** Caminho de origem no acervo local (`HORMESA - JUNG/material/...`) — não versionado no repo. */
  sourcePath: string;
};

export const HERO_BACKGROUND: TechnologyVisualAsset = {
  src: assetPath('/images/technologies/hero-molten-metal.png'),
  alt: 'Interior de forno em operação, metal em fusão',
  sourcePath: 'HORMESA - JUNG/material/FORNO TORRE/inside furnace.png',
};

export const technologyVisualAssets: Partial<Record<string, TechnologyVisualAsset>> = {
  sto: {
    src: assetPath('/images/technologies/sto.png'),
    alt: 'Forno de espera STO/STOTHERM',
    sourcePath: 'HORMESA - JUNG/material/CATÁLOGOS LINHAS JUNG-HORMESA EM PPTX/Fornos Espera STO.pptx (ppt/media/image3.png)',
  },
  fc: {
    src: assetPath('/images/technologies/fc.png'),
    alt: 'Forno a cadinho basculante JUNG',
    sourcePath: 'HORMESA - JUNG/material/forno cadinho basculante.png',
  },
  thermdos: {
    src: assetPath('/images/technologies/thermdos.png'),
    alt: 'Forno dosador Thermdos',
    sourcePath: 'HORMESA - JUNG/material/DOSADOR FOUNDRY4/DOSADOR IMAGEM.png',
  },
  reverberatorios: {
    src: assetPath('/images/technologies/reverberatorios.png'),
    alt: 'Forno revérbero basculante',
    sourcePath:
      'HORMESA - JUNG/material/CATÁLOGOS LINHAS JUNG-HORMESA EM PPTX/Fornos Revérberos.pptx (ppt/media/image3.png)',
  },
  'torre-fmt': {
    src: assetPath('/images/technologies/torre-fmt.jpg'),
    alt: 'Render técnico do conjunto Forno Torre FMT',
    sourcePath: 'HORMESA - JUNG/material/FORNO TORRE/750-1500 FMT/750-1500.jpg',
  },
  inducao: {
    src: assetPath('/images/technologies/inducao.png'),
    alt: 'Fornos de indução Hormesa em operação, vazamento de metal',
    sourcePath: 'HORMESA - JUNG/material/FORNO INDUÇÃO/capa Forno Indução Hormesa.png',
  },
};

export function getTechnologyVisualAsset(slug: string) {
  return technologyVisualAssets[slug];
}

/**
 * Assets técnicos adicionais usados só na página dedicada da FMT
 * (`src/features/technology/fmt/`). Nenhuma distorção aplicada — proporção original preservada
 * via `next/image` (`width`/`height` intrínsecos + `object-contain`/`object-cover` conforme o
 * caso). `heroTilting` tem fundo transparente na fonte — nunca compor com fundo branco forçado.
 */
export const fmtDetailAssets = {
  heroMain: {
    src: assetPath('/images/technologies/fmt/hero-main.png'),
    alt: 'Forno Torre FMT instalado em planta industrial',
    sourcePath: 'HORMESA - JUNG/material/FORNO TORRE/hero.png',
    transparentBackground: false,
    width: 500,
    height: 466,
  },
  heroTilting: {
    src: assetPath('/images/technologies/fmt/hero-tilting.png'),
    alt: 'Forno Torre FMT basculante, vista frontal',
    sourcePath: 'HORMESA - JUNG/material/FORNO TORRE/tilted_front_no_background_orange.png',
    transparentBackground: true,
    width: 1095,
    height: 1144,
  },
  howItWorks: {
    src: assetPath('/images/technologies/fmt/how-it-works.png'),
    alt: 'Corte técnico do Forno Torre FMT mostrando o fluxo térmico e a carga na torre',
    sourcePath: 'HORMESA - JUNG/material/FORNO TORRE/stack_cross_rodas_fundo_branco.png',
    transparentBackground: false,
    width: 500,
    height: 500,
  },
  subsystemsDetail: {
    src: assetPath('/images/technologies/fmt/subsystems-detail.png'),
    alt: 'Detalhe construtivo interno do Forno Torre FMT',
    sourcePath: 'HORMESA - JUNG/material/FORNO TORRE/transparent_pocket_1.png',
    transparentBackground: false,
    width: 1112,
    height: 1074,
  },
  gasHoodBaffle: {
    src: assetPath('/images/technologies/fmt/gas-hood-baffle.png'),
    alt: 'Coifa de gases e abafador de calor do Forno Torre FMT',
    sourcePath: 'HORMESA - JUNG/material/FORNO TORRE/waste gas hood and baffle.png',
    transparentBackground: false,
    width: 248,
    height: 777,
  },
  subsystemTower: {
    src: assetPath('/images/technologies/fmt/subsystem-tower.png'),
    alt: 'Torre de pré-aquecimento do Forno Torre FMT',
    sourcePath: 'HORMESA - JUNG/material/FORNO TORRE/1 - torre-pre-aquecimento.png',
    transparentBackground: false,
    width: 476,
    height: 467,
  },
  subsystemMeltingChamber: {
    src: assetPath('/images/technologies/fmt/subsystem-melting-chamber.png'),
    alt: 'Câmara de fusão do Forno Torre FMT',
    sourcePath: 'HORMESA - JUNG/material/FORNO TORRE/2 -camara-de-fusao.png',
    transparentBackground: false,
    width: 907,
    height: 681,
  },
  subsystemHoldingChamber: {
    src: assetPath('/images/technologies/fmt/subsystem-holding-chamber.png'),
    alt: 'Câmara de holding/manutenção do Forno Torre FMT',
    sourcePath: 'HORMESA - JUNG/material/FORNO TORRE/3 - camara-de-holding.png',
    transparentBackground: false,
    width: 881,
    height: 681,
  },
  subsystemBurners: {
    src: assetPath('/images/technologies/fmt/subsystem-burners.png'),
    alt: 'Sistema de queimadores do Forno Torre FMT',
    sourcePath: 'HORMESA - JUNG/material/FORNO TORRE/4 - sistema-de-queimadores.png',
    transparentBackground: false,
    width: 637,
    height: 476,
  },
  subsystemDamper: {
    src: assetPath('/images/technologies/fmt/subsystem-damper.png'),
    alt: 'Abafador de calor do Forno Torre FMT',
    sourcePath: 'HORMESA - JUNG/material/FORNO TORRE/6 - abafador-de-calor.png',
    transparentBackground: false,
    width: 241,
    height: 190,
  },
  subsystemHydraulicDoors: {
    src: assetPath('/images/technologies/fmt/subsystem-hydraulic-doors.png'),
    alt: 'Portas hidráulicas do Forno Torre FMT',
    sourcePath: 'HORMESA - JUNG/material/FORNO TORRE/7 - portas-hidraulicas.png',
    transparentBackground: false,
    width: 607,
    height: 385,
  },
  subsystemTiltingSystem: {
    src: assetPath('/images/technologies/fmt/subsystem-tilting-system.png'),
    alt: 'Sistema basculante do Forno Torre FMT',
    sourcePath: 'HORMESA - JUNG/material/FORNO TORRE/8 - sistema-basculante.png',
    transparentBackground: false,
    width: 551,
    height: 570,
  },
  subsystemLoadingUnit: {
    src: assetPath('/images/technologies/fmt/subsystem-loading-unit.png'),
    alt: 'Unidade de carregamento (elevador) do Forno Torre FMT',
    sourcePath: 'HORMESA - JUNG/material/FORNO TORRE/9 - unidade-de-carregamento.png',
    transparentBackground: false,
    width: 451,
    height: 671,
  },
  subsystemAutomation: {
    src: assetPath('/images/technologies/fmt/subsystem-automation.png'),
    alt: 'Automação e controle do Forno Torre FMT',
    sourcePath: 'HORMESA - JUNG/material/FORNO TORRE/10 - automação-e-controle.png',
    transparentBackground: false,
    width: 640,
    height: 439,
  },
} as const;
