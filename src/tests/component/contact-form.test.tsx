import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { ContactForm } from '@/features/contact/contact-form';

describe('ContactForm', () => {
  it('mostra erros de validação ao enviar vazio', async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    await user.click(screen.getByRole('button', { name: 'Enviar' }));

    expect(await screen.findByText('Informe seu nome.')).toBeInTheDocument();
    expect(screen.getByText('Informe sua empresa.')).toBeInTheDocument();
    expect(screen.getByText('Informe um e-mail válido.')).toBeInTheDocument();
    expect(
      screen.getByText('É necessário autorizar o contato para enviar o formulário.')
    ).toBeInTheDocument();
  });

  it('exibe confirmação demonstrativa ao enviar um formulário válido', async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    await user.type(screen.getByLabelText('Nome'), 'Maria Silva');
    await user.type(screen.getByLabelText('Empresa'), 'Fundição Silva Ltda');
    await user.type(screen.getByLabelText('E-mail'), 'maria@example.com');
    await user.click(screen.getByRole('checkbox', { name: /Autorizo a Jung-Hormesa/ }));
    await user.click(screen.getByRole('button', { name: 'Enviar' }));

    expect(
      await screen.findByText(
        'Formulário demonstrativo concluído. O envio real será habilitado em uma próxima etapa.'
      )
    ).toBeInTheDocument();
  });
});
