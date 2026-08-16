import type { Metadata } from 'next';

import { Container } from '@/components/container';
import { sobre } from '@/content/copy';

export const metadata: Metadata = { title: 'Sobre | Jung-Hormesa' };

export default function SobrePage() {
  return (
    <Container className="max-w-2xl space-y-4 py-12">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">{sobre.titulo}</h1>
      {sobre.corpo.map((paragrafo) => (
        <p key={paragrafo} className="text-muted-foreground">
          {paragrafo}
        </p>
      ))}
    </Container>
  );
}
