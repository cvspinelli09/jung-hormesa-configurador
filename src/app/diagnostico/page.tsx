import type { Metadata } from 'next';

import { Container } from '@/components/container';
import { DiagnosticProgressBar } from '@/features/diagnostic/progress-bar';
import { QuestionStep } from '@/features/diagnostic/question-step';
import { WizardNav } from '@/features/diagnostic/wizard-nav';

export const metadata: Metadata = { title: 'Diagnóstico | Jung-Hormesa' };

export default function DiagnosticoPage() {
  return (
    <Container className="max-w-2xl space-y-8 py-12">
      <DiagnosticProgressBar />
      <QuestionStep />
      <WizardNav />
    </Container>
  );
}
