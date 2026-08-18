import Image from 'next/image';
import Link from 'next/link';
import { assetPath } from "@/lib/asset-path";

import { Container } from '@/components/container';
import { brandName } from '@/content/copy';

const FOOTER_LINKS = [
  { href: '/solucoes', label: 'Soluções' },
  { href: '/sobre', label: 'Sobre' },
  { href: '/contato', label: 'Contato' },
  { href: '/politica-de-privacidade', label: 'Política de Privacidade' },
];

// Mesmas dimensões intrínsecas do arquivo-fonte usadas no header (ver site-header.tsx) —
// preserva a proporção original, tamanho visual só via CSS.
const LOGO_WIDTH = 411;
const LOGO_HEIGHT = 182;

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border bg-card">
      <Container className="flex flex-col gap-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Image
            src={assetPath("/images/brand/jung-hormesa-logo.jpg")}
            alt="Jung-Hormesa"
            width={LOGO_WIDTH}
            height={LOGO_HEIGHT}
            className="h-8 w-auto shrink-0"
          />
          <p>
            {brandName} — Configurador de soluções industriais. Identidade visual provisória.
          </p>
        </div>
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
