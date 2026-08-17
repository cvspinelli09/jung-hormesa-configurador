import type { Dictionary } from '@/content/i18n/pt';

/**
 * Famílias de tecnologia do Beta v1 — mapeia um slug de rota (`/tecnologias/[slug]`) para os
 * `Technology.id`s do grafo (`src/data/graph`) que ela agrupa, e para a chave correspondente em
 * `t.technologyCatalog` (dicionário PT/EN).
 *
 * Allowlist deliberada: Reciclagem e Indutherm não têm entrada aqui, então não podem aparecer em
 * nenhuma rota do Beta — não é um filtro condicional, é ausência estrutural.
 */
export type TechnologyFamily = {
  slug: string;
  catalogKey: keyof Dictionary['technologyCatalog'];
  technologyIds: string[];
  /** true só para a família com configurador interativo completo (FMT). */
  hasFullInteractiveConfig: boolean;
};

export const technologyFamilies: TechnologyFamily[] = [
  { slug: 'sto', catalogKey: 'sto', technologyIds: ['sto-stotherm'], hasFullInteractiveConfig: false },
  { slug: 'fc', catalogKey: 'fc', technologyIds: ['fc-forno-cadinho'], hasFullInteractiveConfig: false },
  { slug: 'thermdos', catalogKey: 'thermdos', technologyIds: ['thermdos'], hasFullInteractiveConfig: false },
  {
    slug: 'reverberatorios',
    catalogKey: 'reverberatorios',
    technologyIds: ['reverbero-horsc', 'reverbero-sh-hor-sssh'],
    hasFullInteractiveConfig: false,
  },
  { slug: 'torre-fmt', catalogKey: 'torre-fmt', technologyIds: ['torre-fmt'], hasFullInteractiveConfig: true },
  {
    slug: 'inducao',
    catalogKey: 'inducao',
    technologyIds: ['inducao-coreless', 'inducao-channel'],
    hasFullInteractiveConfig: false,
  },
];

export function getTechnologyFamilyBySlug(slug: string) {
  return technologyFamilies.find((family) => family.slug === slug);
}
