import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { DiagnosticProvider } from '@/features/diagnostic/diagnostic-context';
import { DiagnosticProgressBar } from '@/features/diagnostic/progress-bar';
import { QuestionStep } from '@/features/diagnostic/question-step';
import { WizardNav } from '@/features/diagnostic/wizard-nav';

const push = vi.fn();
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push, back: vi.fn(), replace: vi.fn() }),
}));

function Wizard() {
  return (
    <DiagnosticProvider>
      <DiagnosticProgressBar />
      <QuestionStep />
      <WizardNav />
    </DiagnosticProvider>
  );
}

describe('Diagnostic wizard', () => {
  it('mostra o progresso da etapa 1 de 6 no início', () => {
    render(<Wizard />);
    expect(screen.getByText('Etapa 1 de 6')).toBeInTheDocument();
  });

  it('desabilita "Avançar" até selecionar uma opção, e habilita depois', async () => {
    const user = userEvent.setup();
    render(<Wizard />);

    const avancar = screen.getByRole('button', { name: 'Avançar' });
    expect(avancar).toBeDisabled();

    await user.click(screen.getByRole('checkbox', { name: 'Fundir metal' }));
    expect(avancar).toBeEnabled();
  });

  it('avança para a etapa 2 e atualiza o progresso', async () => {
    const user = userEvent.setup();
    render(<Wizard />);

    await user.click(screen.getByRole('checkbox', { name: 'Fundir metal' }));
    await user.click(screen.getByRole('button', { name: 'Avançar' }));

    expect(screen.getByText('Etapa 2 de 6')).toBeInTheDocument();
    expect(screen.getByText('Qual metal está envolvido?')).toBeInTheDocument();
  });

  it('botão "Voltar" está desabilitado na primeira etapa e habilitado depois de avançar', async () => {
    const user = userEvent.setup();
    render(<Wizard />);

    const voltar = screen.getByRole('button', { name: 'Voltar' });
    expect(voltar).toBeDisabled();

    await user.click(screen.getByRole('checkbox', { name: 'Fundir metal' }));
    await user.click(screen.getByRole('button', { name: 'Avançar' }));
    expect(voltar).toBeEnabled();

    await user.click(voltar);
    expect(screen.getByText('Etapa 1 de 6')).toBeInTheDocument();
  });

  it('"Reiniciar" volta ao estado inicial', async () => {
    const user = userEvent.setup();
    render(<Wizard />);

    await user.click(screen.getByRole('checkbox', { name: 'Fundir metal' }));
    await user.click(screen.getByRole('button', { name: 'Avançar' }));
    expect(screen.getByText('Etapa 2 de 6')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Reiniciar' }));
    expect(screen.getByText('Etapa 1 de 6')).toBeInTheDocument();
  });
});
