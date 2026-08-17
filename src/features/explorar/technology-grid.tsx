'use client';

import Link from 'next/link';

import { Container } from '@/components/container';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useT } from '@/content/i18n/locale-context';
import { technologyFamilies } from '@/data/technology-families';

export function TechnologyGrid() {
  const t = useT();

  return (
    <section id="tecnologias" className="scroll-mt-20 py-16">
      <Container>
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">{t.home.technologies.title}</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {technologyFamilies.map((family) => {
            const catalog = t.technologyCatalog[family.catalogKey];
            return (
              <Card key={family.slug} className="flex h-full flex-col justify-between">
                <CardHeader>
                  <CardTitle>{catalog.name}</CardTitle>
                  <CardDescription>{catalog.tagline}</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col justify-between gap-4">
                  <p className="text-sm text-muted-foreground">{catalog.mainApplication}</p>
                  <Button
                    variant="outline"
                    nativeButton={false}
                    render={<Link href={`/tecnologias/${family.slug}`}>{t.home.technologies.cta}</Link>}
                  />
                </CardContent>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
