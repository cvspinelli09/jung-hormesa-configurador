import { describe, expect, it, beforeEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';

import { LocaleProvider, useT } from '@/content/i18n/locale-context';
import { LanguageSwitcher } from '@/components/language-switcher';

function Probe() {
  const t = useT();
  return <p>{t.home.hero.title}</p>;
}

function Harness() {
  return (
    <LocaleProvider>
      <LanguageSwitcher />
      <Probe />
    </LocaleProvider>
  );
}

describe('LocaleProvider — troca e persistência PT/EN', () => {
  beforeEach(() => {
    window.localStorage.clear();
    cleanup();
  });

  it('renderiza em português por padrão', () => {
    render(<Harness />);
    expect(screen.getByText('Encontre a solução certa para o seu processo de fundição')).toBeInTheDocument();
  });

  it('troca para inglês ao clicar em EN e persiste no localStorage', () => {
    render(<Harness />);
    fireEvent.click(screen.getByText('EN'));
    expect(screen.getByText('Find the right solution for your foundry process')).toBeInTheDocument();
    expect(window.localStorage.getItem('jh-locale')).toBe('en');
  });

  it('respeita a preferência salva ao montar novamente', () => {
    window.localStorage.setItem('jh-locale', 'en');
    render(<Harness />);
    expect(screen.getByText('Find the right solution for your foundry process')).toBeInTheDocument();
  });

  it('volta para português ao clicar em PT', () => {
    window.localStorage.setItem('jh-locale', 'en');
    render(<Harness />);
    fireEvent.click(screen.getByText('PT'));
    expect(screen.getByText('Encontre a solução certa para o seu processo de fundição')).toBeInTheDocument();
    expect(window.localStorage.getItem('jh-locale')).toBe('pt');
  });
});
