import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { Container } from '@/components/container';
import { Button } from '@/components/ui/button';
import { getSolutionBySlug, solutions } from '@/data/solutions';

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return solutions.filter((s) => s.statusPublicavel).map((s) => ({ slug: s.slug }));
}

// O conjunto de slugs válidos é finito e conhecido em build-time (17 famílias) — qualquer
// slug fora dessa lista deve 404 na camada de rotas, com status HTTP correto, em vez de
// renderizar sob demanda.
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);
  return { title: solution ? `${solution.nome} | Jung-Hormesa` : 'Solução não encontrada' };
}

export default async function SolucaoDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);

  if (!solution || !solution.statusPublicavel) {
    notFound();
  }

  return (
    <Container className="max-w-3xl space-y-8 py-12">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">{solution.nome}</h1>
        <p className="mt-2 text-lg text-muted-foreground">{solution.resumo}</p>
      </div>

      <p className="text-muted-foreground">{solution.descricao}</p>

      {solution.fluxoPreliminar.length > 0 ? (
        <section>
          <h2 className="text-lg font-semibold text-foreground">Fluxo preliminar</h2>
          <ol className="mt-3 space-y-2">
            {solution.fluxoPreliminar.map((etapa, index) => (
              <li key={etapa} className="flex gap-3 text-sm text-muted-foreground">
                <span className="font-semibold text-primary">{index + 1}.</span>
                {etapa}
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      {solution.modulosRelacionados.length > 0 ? (
        <section>
          <h2 className="text-lg font-semibold text-foreground">Módulos e tecnologias relacionadas</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {solution.modulosRelacionados.map((modulo) => (
              <span
                key={modulo}
                className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-foreground"
              >
                {modulo}
              </span>
            ))}
          </div>
        </section>
      ) : null}

      {solution.beneficios.length > 0 ? (
        <section>
          <h2 className="text-lg font-semibold text-foreground">Possíveis benefícios</h2>
          <ul className="mt-3 list-inside list-disc space-y-1 text-sm text-muted-foreground">
            {solution.beneficios.map((beneficio) => (
              <li key={beneficio}>{beneficio}</li>
            ))}
          </ul>
        </section>
      ) : null}

      {solution.informacoesAdicionaisNecessarias.length > 0 ? (
        <section>
          <h2 className="text-lg font-semibold text-foreground">Informações adicionais necessárias</h2>
          <ul className="mt-3 list-inside list-disc space-y-1 text-sm text-muted-foreground">
            {solution.informacoesAdicionaisNecessarias.map((info) => (
              <li key={info}>{info}</li>
            ))}
          </ul>
        </section>
      ) : null}

      <p className="rounded-md bg-muted p-4 text-sm text-muted-foreground">{solution.aviso}</p>

      <div className="flex flex-wrap gap-3">
        <Button nativeButton={false} render={<Link href="/contato">Falar com a equipe</Link>} />
        <Button
          variant="outline"
          nativeButton={false}
          render={<Link href="/solucoes">Ver todas as soluções</Link>}
        />
      </div>
    </Container>
  );
}
