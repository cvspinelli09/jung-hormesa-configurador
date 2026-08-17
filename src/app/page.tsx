import { Factory, Gauge, Recycle, Settings2 } from 'lucide-react';
import Link from 'next/link';

import { Container } from '@/components/container';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { home } from '@/content/copy';

const HIGHLIGHTS = [
  { icon: Factory, label: 'Fusão e manutenção de metal' },
  { icon: Gauge, label: 'Dosagem e transferência' },
  { icon: Recycle, label: 'Reciclagem e recuperação' },
  { icon: Settings2, label: 'Automação e modernização' },
];

export default function HomePage() {
  return (
    <>
      <section className="border-b border-border bg-card">
        <Container className="flex flex-col items-start gap-6 py-16 sm:py-24">
          <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
            {home.titulo}
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground">{home.subtitulo}</p>
          <Button
            size="lg"
            className="h-11 px-6 text-base"
            nativeButton={false}
            render={<Link href="/diagnostico">{home.cta}</Link>}
          />
        </Container>
      </section>

      <section>
        <Container className="grid gap-6 py-12 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map(({ icon: Icon, label }) => (
            <Card key={label}>
              <CardContent className="flex flex-col items-start gap-3 pt-6">
                <Icon className="size-8 text-primary" aria-hidden />
                <p className="text-sm font-medium text-foreground">{label}</p>
              </CardContent>
            </Card>
          ))}
        </Container>
      </section>

      <section className="bg-card">
        <Container className="py-12">
          <p className="max-w-2xl text-base text-muted-foreground">{home.textoExplicativo}</p>
        </Container>
      </section>
    </>
  );
}
