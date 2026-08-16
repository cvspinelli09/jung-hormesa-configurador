'use client';

import { questions } from '@/data/questions';
import { ContactForm } from '@/features/contact/contact-form';
import { useDiagnostic } from '@/features/diagnostic/diagnostic-context';

function buildDiagnosticSummary(
  answers: ReturnType<typeof useDiagnostic>['answers'],
  completed: boolean
): string | undefined {
  if (!completed) return undefined;

  const lines = questions.map((question) => {
    const raw = answers[question.id];
    const values = Array.isArray(raw) ? raw : raw ? [raw] : [];
    if (values.length === 0) return null;
    const labels = values.map((value) => question.options.find((o) => o.value === value)?.label ?? value);
    return `${question.title}: ${labels.join(', ')}`;
  });

  const filled = lines.filter((line): line is string => Boolean(line));
  if (filled.length === 0) return undefined;
  return `Resumo do diagnóstico:\n${filled.join('\n')}`;
}

export function ContactPageContent() {
  const { answers, completed } = useDiagnostic();
  const diagnosticSummary = buildDiagnosticSummary(answers, completed);

  return (
    <div className="space-y-6">
      {diagnosticSummary ? (
        <div className="rounded-md border border-border bg-card p-4 text-sm whitespace-pre-line text-muted-foreground">
          {diagnosticSummary}
        </div>
      ) : null}
      <ContactForm />
    </div>
  );
}
