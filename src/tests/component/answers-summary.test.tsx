import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { AnswersSummary } from '@/features/diagnostic/answers-summary';
import { DiagnosticProvider } from '@/features/diagnostic/diagnostic-context';
import { QuestionStep } from '@/features/diagnostic/question-step';
import { WizardNav } from '@/features/diagnostic/wizard-nav';

const push = vi.fn();
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push, back: vi.fn(), replace: vi.fn() }),
}));

describe('AnswersSummary', () => {
  it('mostra "Não respondido" antes de qualquer resposta', () => {
    render(
      <DiagnosticProvider>
        <AnswersSummary />
      </DiagnosticProvider>
    );
    expect(screen.getAllByText('Não respondido').length).toBe(6);
  });

  it('reflete a resposta escolhida na etapa 1', async () => {
    const user = userEvent.setup();
    render(
      <DiagnosticProvider>
        <QuestionStep />
        <WizardNav />
        <AnswersSummary />
      </DiagnosticProvider>
    );

    await user.click(screen.getByRole('checkbox', { name: 'Fundir metal' }));
    expect(screen.getByText('Fundir metal', { selector: 'p' })).toBeInTheDocument();
  });
});
