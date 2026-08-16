'use client';

import { useRouter } from 'next/navigation';

import { Button } from '@/components/ui/button';
import { questions } from '@/data/questions';
import { useDiagnostic } from '@/features/diagnostic/diagnostic-context';
import type { DiagnosticAnswers } from '@/types/diagnostic';

function formatAnswer(question: (typeof questions)[number], answers: DiagnosticAnswers): string {
  const raw = answers[question.id];
  const values = Array.isArray(raw) ? raw : raw ? [raw] : [];
  if (values.length === 0) return 'Não respondido';
  const labels = values.map((value) => question.options.find((o) => o.value === value)?.label ?? value);
  return labels.join(', ');
}

export function AnswersSummary() {
  const router = useRouter();
  const { answers, goToStep } = useDiagnostic();

  function handleEdit(stepIndex: number) {
    goToStep(stepIndex);
    router.push('/diagnostico');
  }

  return (
    <ul className="divide-y divide-border rounded-lg border border-border bg-card">
      {questions.map((question, index) => (
        <li key={question.id} className="flex items-center justify-between gap-4 p-4">
          <div>
            <p className="text-sm font-medium text-foreground">{question.title}</p>
            <p className="text-sm text-muted-foreground">{formatAnswer(question, answers)}</p>
          </div>
          <Button type="button" variant="outline" size="sm" onClick={() => handleEdit(index)}>
            Alterar
          </Button>
        </li>
      ))}
    </ul>
  );
}
