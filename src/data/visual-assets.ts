/**
 * Mapa de assets visuais reais do acervo Jung-Hormesa usados no Beta v1 (`/explorar`).
 * Cada entrada aponta para um arquivo copiado para `public/images/technologies/` e registra a
 * origem local exata, para auditoria — nenhuma imagem é genérica/stock.
 */
export type TechnologyVisualAsset = {
  src: string;
  alt: string;
  /** Caminho de origem no acervo local (`HORMESA - JUNG/material/...`) — não versionado no repo. */
  sourcePath: string;
};

export const HERO_BACKGROUND: TechnologyVisualAsset = {
  src: '/images/technologies/hero-molten-metal.png',
  alt: 'Interior de forno em operação, metal em fusão',
  sourcePath: 'HORMESA - JUNG/material/FORNO TORRE/inside furnace.png',
};

export const technologyVisualAssets: Partial<Record<string, TechnologyVisualAsset>> = {
  sto: {
    src: '/images/technologies/sto.png',
    alt: 'Forno de espera STO/STOTHERM',
    sourcePath: 'HORMESA - JUNG/material/CATÁLOGOS LINHAS JUNG-HORMESA EM PPTX/Fornos Espera STO.pptx (ppt/media/image3.png)',
  },
  fc: {
    src: '/images/technologies/fc.png',
    alt: 'Forno a cadinho basculante JUNG',
    sourcePath: 'HORMESA - JUNG/material/forno cadinho basculante.png',
  },
  thermdos: {
    src: '/images/technologies/thermdos.png',
    alt: 'Forno dosador Thermdos',
    sourcePath: 'HORMESA - JUNG/material/DOSADOR FOUNDRY4/DOSADOR IMAGEM.png',
  },
  reverberatorios: {
    src: '/images/technologies/reverberatorios.png',
    alt: 'Forno revérbero basculante',
    sourcePath:
      'HORMESA - JUNG/material/CATÁLOGOS LINHAS JUNG-HORMESA EM PPTX/Fornos Revérberos.pptx (ppt/media/image3.png)',
  },
  'torre-fmt': {
    src: '/images/technologies/torre-fmt.jpg',
    alt: 'Render técnico do conjunto Forno Torre FMT',
    sourcePath: 'HORMESA - JUNG/material/FORNO TORRE/750-1500 FMT/750-1500.jpg',
  },
  inducao: {
    src: '/images/technologies/inducao.png',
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
  heroTilting: {
    src: '/images/technologies/fmt/hero-tilting.png',
    alt: 'Forno Torre FMT basculante, vista frontal',
    sourcePath: 'HORMESA - JUNG/material/FORNO TORRE/tilted_front_no_background_orange.png',
    transparentBackground: true,
    width: 1095,
    height: 1144,
  },
  howItWorks: {
    src: '/images/technologies/fmt/how-it-works.png',
    alt: 'Corte técnico do Forno Torre FMT mostrando o fluxo térmico e a carga na torre',
    sourcePath: 'HORMESA - JUNG/material/FORNO TORRE/stack_cross_rodas_fundo_branco.png',
    transparentBackground: false,
    width: 500,
    height: 500,
  },
  subsystemsDetail: {
    src: '/images/technologies/fmt/subsystems-detail.png',
    alt: 'Detalhe construtivo interno do Forno Torre FMT',
    sourcePath: 'HORMESA - JUNG/material/FORNO TORRE/transparent_pocket_1.png',
    transparentBackground: false,
    width: 1112,
    height: 1074,
  },
  gasHoodBaffle: {
    src: '/images/technologies/fmt/gas-hood-baffle.png',
    alt: 'Coifa de gases e abafador de calor do Forno Torre FMT',
    sourcePath: 'HORMESA - JUNG/material/FORNO TORRE/waste gas hood and baffle.png',
    transparentBackground: false,
    width: 248,
    height: 777,
  },
} as const;
