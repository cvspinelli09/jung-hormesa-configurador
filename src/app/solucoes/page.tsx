import type { Metadata } from 'next';
import Link from 'next/link';

import { Container } from '@/components/container';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { solutions } from '@/data/solutions';

export const metadata: Metadata = { title: 'Soluções | Jung-Hormesa' };

export default function SolucoesPage() {
  const publicaveis = solutions.filter((solution) => solution.statusPublicavel);

  return (
    <Container className="py-12">
      <h1 className="text-3xl font-bold tracking-tight text-foreground">Famílias de soluções</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        Conheça as famílias de tecnologia Jung-Hormesa. Para uma recomendação personalizada,
        responda ao{' '}
        <Link href="/diagnostico" className="font-medium text-primary underline-offset-4 hover:underline">
          diagnóstico
        </Link>
        .
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {publicaveis.map((solution) => (
          <Link key={solution.id} href={`/solucoes/${solution.slug}`} className="block">
            <Card className="h-full transition-shadow hover:shadow-md">
              <CardHeader>
                <CardTitle className="text-base">{solution.nome}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{solution.resumo}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </Container>
  );
}
