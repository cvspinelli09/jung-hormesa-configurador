'use client';

import { Progress } from '@/components/ui/progress';
import { useDiagnostic } from '@/features/diagnostic/diagnostic-context';

export function DiagnosticProgressBar() {
  const { currentStepIndex, totalSteps } = useDiagnostic();
  const value = ((currentStepIndex + 1) / totalSteps) * 100;

  return (
    <div className="space-y-2">
      <p className="text-sm font-medium text-muted-foreground">
        Etapa {currentStepIndex + 1} de {totalSteps}
      </p>
      <Progress value={value} aria-label={`Progresso: etapa ${currentStepIndex + 1} de ${totalSteps}`} />
    </div>
  );
}
