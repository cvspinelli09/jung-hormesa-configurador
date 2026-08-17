import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getMatchLevelLabel } from '@/lib/recommender';
import { questions } from '@/data/questions';
import type { RecommendationMatch } from '@/types/recommendation';

const DIMENSION_LABELS: Record<string, string> = Object.fromEntries(
  questions.map((q) => [q.id, q.title])
);

export function SolutionMatchCard({
  match,
  highlight = false,
}: {
  match: RecommendationMatch;
  highlight?: boolean;
}) {
  return (
    <Card className={highlight ? 'ring-2 ring-primary' : undefined}>
      <CardHeader>
        {highlight ? (
          <p className="text-xs font-semibold tracking-wide text-primary uppercase">
            Solução principal
          </p>
        ) : null}
        <CardTitle className="text-lg">{match.solution.nome}</CardTitle>
        <p className="text-sm text-muted-foreground">{getMatchLevelLabel(match.score)}</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">{match.solution.resumo}</p>

        {match.matchedDimensions.length > 0 ? (
          <div>
            <p className="text-xs font-medium text-foreground">Motivos da seleção</p>
            <ul className="mt-1 list-inside list-disc text-sm text-muted-foreground">
              {match.matchedDimensions.map((dimension) => (
                <li key={dimension}>{DIMENSION_LABELS[dimension]}</li>
              ))}
            </ul>
          </div>
        ) : null}

        <Button
          variant="outline"
          size="sm"
          nativeButton={false}
          render={<Link href={`/solucoes/${match.solution.slug}`}>Ver solução</Link>}
        />
      </CardContent>
    </Card>
  );
}
