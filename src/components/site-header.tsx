'use client';

import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

import { Container } from '@/components/container';
import { Button } from '@/components/ui/button';
import { LanguageSwitcher } from '@/components/language-switcher';
import { brandName } from '@/content/copy';
import { useT } from '@/content/i18n/locale-context';

const NAV_LINKS = [
  { href: '/', label: 'Início' },
  { href: '/como-funciona', label: 'Como funciona' },
  { href: '/diagnostico', label: 'Diagnóstico' },
  { href: '/solucoes', label: 'Soluções' },
  { href: '/sobre', label: 'Sobre' },
  { href: '/contato', label: 'Contato' },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const t = useT();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link href="/" className="text-lg font-bold tracking-tight text-primary">
          {brandName}
        </Link>

        <nav className="hidden gap-6 md:flex" aria-label="Navegação principal">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/explorar"
            className="text-sm font-medium text-primary transition-colors hover:text-primary/80"
          >
            {t.header.exploreLink}
          </Link>
        </nav>

        <div className="ml-auto flex items-center gap-2 md:ml-0">
          <LanguageSwitcher className="hidden gap-1 md:flex" />

          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </Container>

      {menuOpen ? (
        <nav
          aria-label="Navegação principal (móvel)"
          className="border-t border-border bg-background md:hidden"
        >
          <Container className="flex flex-col py-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-md px-2 py-3 text-sm font-medium text-foreground hover:bg-muted"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/explorar"
              onClick={() => setMenuOpen(false)}
              className="rounded-md px-2 py-3 text-sm font-medium text-primary hover:bg-muted"
            >
              {t.header.exploreLink}
            </Link>
            <LanguageSwitcher className="flex gap-1 px-2 py-2" />
          </Container>
        </nav>
      ) : null}
    </header>
  );
}
