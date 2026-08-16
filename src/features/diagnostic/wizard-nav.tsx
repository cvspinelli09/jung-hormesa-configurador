'use client';

import { useRouter } from 'next/navigation';

import { Button } from '@/components/ui/button';
import { useDiagnostic } from '@/features/diagnostic/diagnostic-context';

export function WizardNav() {
  const router = useRouter();
  const { isFirstStep, isLastStep, isCurrentStepAnswered, goBack, goNext, complete, restart } =
    useDiagnostic();

  function handleAdvance() {
    if (isLastStep) {
      complete();
      router.push('/resultado');
      return;
    }
    goNext();
  }

  return (
    <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex gap-2">
        <Button type="button" variant="outline" onClick={goBack} disabled={isFirstStep}>
          Voltar
        </Button>
        <Button type="button" variant="ghost" onClick={restart}>
          Reiniciar
        </Button>
      </div>
      <Button type="button" onClick={handleAdvance} disabled={!isCurrentStepAnswered}>
        {isLastStep ? 'Ver resultado' : 'Avançar'}
      </Button>
    </div>
  );
}
