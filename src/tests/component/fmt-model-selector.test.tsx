import { describe, expect, it } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';

import { LocaleProvider } from '@/content/i18n/locale-context';
import { FmtModelSelector } from '@/features/technology/fmt/fmt-model-selector';

function renderSelector() {
  return render(
    <LocaleProvider>
      <FmtModelSelector />
    </LocaleProvider>
  );
}

describe('FmtModelSelector — 4 modelos padronizados ativos', () => {
  it('renderiza exatamente os 4 modelos ativos como abas, e nenhum 500/1000', () => {
    renderSelector();
    expect(screen.getByRole('tab', { name: 'FMT 750/1500, basculante' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'FMT 1000/2000, basculante' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'FMT Stack Melter 1.500/3.000, tilting' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'FMT Stack Melter 3.000/6.000, tilting' })).toBeInTheDocument();
    expect(screen.queryByText(/500\/1000/)).not.toBeInTheDocument();
  });

  it('seleciona o primeiro modelo (750/1500) por padrão e mostra sua ficha técnica', () => {
    renderSelector();
    expect(screen.getByRole('tab', { name: 'FMT 750/1500, basculante' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText('750 kg/h')).toBeInTheDocument();
    expect(screen.getByText('1500 kg')).toBeInTheDocument();
  });

  it('troca a ficha técnica exibida ao selecionar outro modelo (1000/2000)', () => {
    renderSelector();
    fireEvent.click(screen.getByRole('tab', { name: 'FMT 1000/2000, basculante' }));
    expect(screen.getByRole('tab', { name: 'FMT 1000/2000, basculante' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText('1000 kg/h')).toBeInTheDocument();
    expect(screen.getByText('2000 kg')).toBeInTheDocument();
  });

  it('troca a ficha técnica ao selecionar o maior modelo (3000/6000)', () => {
    renderSelector();
    fireEvent.click(screen.getByRole('tab', { name: 'FMT Stack Melter 3.000/6.000, tilting' }));
    expect(screen.getByText('3000 kg/h')).toBeInTheDocument();
    expect(screen.getByText('6000 kg')).toBeInTheDocument();
  });
});
