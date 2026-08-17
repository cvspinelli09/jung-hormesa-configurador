'use client';

import { useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { AnswersSummary } from '@/features/diagnostic/answers-summary';
import { useDiagnostic } from '@/features/diagnostic/diagnostic-context';
import { Button } from '@/components/ui/button';
import { solutions } from '@/data/solutions';
import { resultado, resultadoVazio } from '@/content/copy';
import { trackEvent } from '@/lib/analytics';
import { recommend } from '@/lib/recommender';
import { SolutionMatchCard } from '@/features/recommendations/solution-match-card';

export function ResultView() {
  const router = useRouter();
  const { answers, completed, restart } = useDiagnostic();

  const result = useMemo(() => recommend(answers, solutions), [answers]);

  useEffect(() => {
    if (completed) {
      trackEvent('result_viewed', {});
    }
  }, [completed]);

  if (!completed || !result.primary) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-4 py-24 text-center">
        <h1 className="text-2xl font-bold text-foreground">{resultadoVazio.titulo}</h1>
        <p className="text-muted-foreground">{resultadoVazio.descricao}</p>
        <Button nativeButton={false} render={<Link href="/diagnostico">{resultadoVazio.cta}</Link>} />
      </div>
    );
  }

  function handleRestart() {
    restart();
    router.push('/');
  }

  return (
    <div className="space-y-10 py-12">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Seu resultado</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Com base nas suas respostas, estas são as famílias de solução mais relacionadas.
        </p>
      </div>

      <AnswersSummary />

      {result.lowConfidence ? (
        <p className="rounded-md border border-border bg-card p-4 text-sm text-muted-foreground">
          Encontramos poucas coincidências fortes com suas respostas. As famílias abaixo são um
          ponto de partida amplo — recomendamos falar com nossa equipe para uma avaliação mais
          detalhada.
        </p>
      ) : null}

      <div>
        <h2 className="text-xl font-semibold text-foreground">Solução principal</h2>
        <div className="mt-4">
          <SolutionMatchCard match={result.primary} highlight />
        </div>
      </div>

      {result.complementary.length > 0 ? (
        <div>
          <h2 className="text-xl font-semibold text-foreground">Soluções complementares</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {result.complementary.map((match) => (
              <SolutionMatchCard key={match.solution.id} match={match} />
            ))}
          </div>
        </div>
      ) : null}

      <p className="rounded-md bg-muted p-4 text-sm text-muted-foreground">{resultado.avisoPreliminar}</p>

      <div className="flex flex-wrap gap-3">
        <Button
          variant="outline"
          nativeButton={false}
          render={<Link href="/diagnostico">Alterar respostas</Link>}
        />
        <Button variant="ghost" type="button" onClick={handleRestart}>
          Reiniciar
        </Button>
        <Button nativeButton={false} render={<Link href="/contato">Falar com a equipe</Link>} />
      </div>
    </div>
  );
}
