import type { Metadata } from 'next';

import { Container } from '@/components/container';
import { comoFunciona } from '@/content/copy';

export const metadata: Metadata = { title: 'Como funciona | Jung-Hormesa' };

export default function ComoFuncionaPage() {
  return (
    <Container className="max-w-3xl py-12">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">{comoFunciona.titulo}</h1>
      <ol className="mt-8 space-y-6">
        {comoFunciona.passos.map((passo) => (
          <li key={passo.titulo} className="rounded-lg border border-border bg-card p-5">
            <h2 className="text-lg font-semibold text-foreground">{passo.titulo}</h2>
            <p className="mt-1 text-muted-foreground">{passo.descricao}</p>
          </li>
        ))}
      </ol>
    </Container>
  );
}
