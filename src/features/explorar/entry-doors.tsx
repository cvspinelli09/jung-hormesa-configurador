'use client';

import Link from 'next/link';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Container } from '@/components/container';
import { useT } from '@/content/i18n/locale-context';

export type ExploreMode = 'problema' | 'processo' | 'tecnologias' | 'solucao' | 'comparar';

export function EntryDoors({ activeMode }: { activeMode: ExploreMode | null }) {
  const t = useT();

  return (
    <section className="py-14">
      <Container>
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">{t.home.doors.title}</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {t.home.doors.items.map((door) => (
            <Link key={door.id} href={`/explorar?modo=${door.id}#modo`} scroll={false}>
              <Card
                data-active={activeMode === door.id}
                className="h-full transition-colors hover:ring-primary/40 data-[active=true]:ring-2 data-[active=true]:ring-primary"
              >
                <CardHeader>
                  <CardTitle>{door.title}</CardTitle>
                  <CardDescription>{door.description}</CardDescription>
                </CardHeader>
                <CardContent />
              </Card>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
