import { UNKNOWN_VALUE } from '@/data/questions';
import type { DiagnosticAnswers, DiagnosticStepId } from '@/types/diagnostic';
import type { RecommendationMatch, RecommendationResult } from '@/types/recommendation';
import type { SolutionFamily } from '@/types/solution';

/**
 * Pesos por dimensão (ver docs/09_recomendador.md). Motor puro e determinístico — sem IA,
 * sem chamada externa. "Ainda não sei" nunca soma nem elimina. Capacidade nunca elimina.
 */
export const DIMENSION_WEIGHTS: Record<DiagnosticStepId, number> = {
  necessidade: 35,
  metal: 25,
  processo: 20,
  materiaPrima: 10,
  objetivo: 7,
  capacidade: 3,
};

/** Abaixo deste total, o resultado é tratado como baixa correspondência. */
export const LOW_CONFIDENCE_THRESHOLD = 20;

function isUnknownOrEmpty(value: string | undefined): boolean {
  return !value || value === UNKNOWN_VALUE;
}

function hasOverlap(answerValues: string[], related: string[]): boolean {
  if (related.length === 0 || answerValues.length === 0) return false;
  return answerValues.some((value) => related.includes(value));
}

export function scoreSolution(
  answers: DiagnosticAnswers,
  solution: SolutionFamily
): { score: number; matchedDimensions: DiagnosticStepId[] } {
  let score = 0;
  const matchedDimensions: DiagnosticStepId[] = [];

  const necessidadeAnswers = answers.necessidade.filter((value) => value !== UNKNOWN_VALUE);
  if (hasOverlap(necessidadeAnswers, solution.necessidadesRelacionadas)) {
    score += DIMENSION_WEIGHTS.necessidade;
    matchedDimensions.push('necessidade');
  }

  const singleValueChecks: Array<[DiagnosticStepId, string | undefined, string[]]> = [
    ['metal', answers.metal, solution.metaisRelacionados],
    ['materiaPrima', answers.materiaPrima, solution.materiasPrimasRelacionadas],
    ['processo', answers.processo, solution.processosRelacionados],
    ['objetivo', answers.objetivo, solution.objetivosRelacionados],
    ['capacidade', answers.capacidade, solution.capacidadesRelacionadas],
  ];

  for (const [dimension, value, related] of singleValueChecks) {
    if (isUnknownOrEmpty(value)) continue;
    if (related.includes(value as string)) {
      score += DIMENSION_WEIGHTS[dimension];
      matchedDimensions.push(dimension);
    }
  }

  return { score, matchedDimensions };
}

/**
 * Ordena por pontuação decrescente. Em empate, mantém a ordem original de cadastro
 * (`solutions`) — nunca aleatório, para garantir determinismo.
 */
export function recommend(
  answers: DiagnosticAnswers,
  solutions: SolutionFamily[]
): RecommendationResult {
  const eligible = solutions.filter((solution) => solution.statusPublicavel);

  const matches: RecommendationMatch[] = eligible.map((solution) => {
    const { score, matchedDimensions } = scoreSolution(answers, solution);
    return { solution, score, matchedDimensions };
  });

  const ranked = matches
    .map((match, originalIndex) => ({ match, originalIndex }))
    .sort((a, b) => b.match.score - a.match.score || a.originalIndex - b.originalIndex)
    .map(({ match }) => match);

  const primary = ranked[0] ?? null;
  const complementary = ranked.slice(1, 4);
  const lowConfidence = !primary || primary.score < LOW_CONFIDENCE_THRESHOLD;

  return { primary, complementary, lowConfidence };
}

/** Rótulo amigável de correspondência para a UI — não expõe a pontuação bruta ao visitante. */
export function getMatchLevelLabel(score: number): string {
  if (score >= 60) return 'Alta correspondência';
  if (score >= LOW_CONFIDENCE_THRESHOLD) return 'Correspondência moderada';
  return 'Correspondência inicial';
}
