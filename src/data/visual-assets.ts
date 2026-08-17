/**
 * Mapa de assets visuais reais do acervo Jung-Hormesa usados no Beta v1 (`/explorar`).
 * Cada entrada aponta para um arquivo copiado para `public/images/technologies/` e registra a
 * origem local exata, para auditoria — nenhuma imagem é genérica/stock.
 *
 * `inducao` não tem entrada: nenhuma foto/render seguramente identificável de Indução
 * Coreless/Channel foi localizada no acervo (`material/FORNO INDUÇÃO` só tem PDFs, sem imagem
 * solta) — o card usa um preenchimento decorativo (CSS), não uma imagem incorreta.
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
};

export function getTechnologyVisualAsset(slug: string) {
  return technologyVisualAssets[slug];
}
