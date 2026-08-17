import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { technologyFamilies } from '@/data/technology-families';
import { buildTechnologyFamilyData } from '@/features/technology/build-family-data';
import { TechnologyPageTemplate } from '@/features/technology/technology-page-template';
import { FmtPage } from '@/features/technology/fmt/fmt-page';

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return technologyFamilies.map((family) => ({ slug: family.slug }));
}

// Allowlist fechada do Beta v1 (ver src/data/technology-families.ts) — Reciclagem e Indutherm não
// têm entrada na allowlist, então nenhum slug delas resolve aqui, mesmo sob demanda.
export const dynamicParams = false;

export function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  return params.then(({ slug }) => {
    const family = technologyFamilies.find((f) => f.slug === slug);
    return { title: family ? `${family.slug} | Jung-Hormesa Beta` : 'Tecnologia não encontrada' };
  });
}

export default async function TechnologyPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const data = buildTechnologyFamilyData(slug);

  if (!data) {
    notFound();
  }

  // A FMT tem página dedicada (ver features/technology/fmt/) — as outras 5 famílias continuam
  // no template genérico, intocado.
  if (slug === 'torre-fmt') {
    return <FmtPage />;
  }

  return <TechnologyPageTemplate data={data} />;
}
