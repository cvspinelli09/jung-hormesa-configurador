import type { Metadata } from 'next';
import { Geist_Mono, IBM_Plex_Sans, Space_Grotesk } from 'next/font/google';

import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { DiagnosticProvider } from '@/features/diagnostic/diagnostic-context';
import { LocaleProvider } from '@/content/i18n/locale-context';

import './globals.css';

// Tipografia do Beta v1 (ver docs/12_configurador_adaptativo.md) — Space Grotesk para
// headlines/display, IBM Plex Sans para interface/corpo/dados técnicos. Carregadas via
// next/font/google (self-hosted no build, sem requisição a CSS externo em runtime).
const spaceGrotesk = Space_Grotesk({
  variable: '--font-display',
  subsets: ['latin'],
  weight: ['500', '600', '700'],
});

const ibmPlexSans = IBM_Plex_Sans({
  variable: '--font-sans',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Jung-Hormesa | Configurador de Soluções Industriais',
  description:
    'Responda algumas perguntas e conheça as tecnologias Jung-Hormesa mais relacionadas à sua necessidade.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={`${spaceGrotesk.variable} ${ibmPlexSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <LocaleProvider>
          <DiagnosticProvider>
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
          </DiagnosticProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
