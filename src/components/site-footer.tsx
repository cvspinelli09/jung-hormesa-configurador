import Link from 'next/link';

import { Container } from '@/components/container';
import { brandName } from '@/content/copy';

const FOOTER_LINKS = [
  { href: '/solucoes', label: 'Soluções' },
  { href: '/sobre', label: 'Sobre' },
  { href: '/contato', label: 'Contato' },
  { href: '/politica-de-privacidade', label: 'Política de Privacidade' },
];

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border bg-card">
      <Container className="flex flex-col gap-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          {brandName} — Configurador de soluções industriais. Identidade visual provisória.
        </p>
        <nav aria-label="Links do rodapé" className="flex flex-wrap gap-4">
          {FOOTER_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-foreground">
              {link.label}
            </Link>
          ))}
        </nav>
      </Container>
    </footer>
  );
}
