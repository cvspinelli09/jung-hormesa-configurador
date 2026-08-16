import type { Metadata } from 'next';

import { Container } from '@/components/container';
import { politicaPrivacidade } from '@/content/copy';

export const metadata: Metadata = { title: 'Política de Privacidade | Jung-Hormesa' };

export default function PoliticaDePrivacidadePage() {
  return (
    <Container className="max-w-2xl space-y-4 py-12">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">
        {politicaPrivacidade.titulo}
      </h1>
      <p className="rounded-md bg-muted p-4 text-sm text-muted-foreground">
        {politicaPrivacidade.aviso}
      </p>
      {politicaPrivacidade.corpo.map((paragrafo) => (
        <p key={paragrafo} className="text-muted-foreground">
          {paragrafo}
        </p>
      ))}
    </Container>
  );
}
