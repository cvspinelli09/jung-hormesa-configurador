import type { DiagnosticStepId } from './diagnostic';
import type { SolutionFamily } from './solution';

export type RecommendationMatch = {
  solution: SolutionFamily;
  score: number;
  matchedDimensions: DiagnosticStepId[];
};

export type RecommendationResult = {
  primary: RecommendationMatch | null;
  complementary: RecommendationMatch[];
  lowConfidence: boolean;
};
