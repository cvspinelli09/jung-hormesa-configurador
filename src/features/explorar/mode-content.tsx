'use client';

import Link from 'next/link';

import { Container } from '@/components/container';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useT } from '@/content/i18n/locale-context';
import type { ExploreMode } from '@/features/explorar/entry-doors';

export function ModeContent({ mode }: { mode: ExploreMode }) {
  const t = useT();
  const content = t.modes[mode];

  return (
    <section id="modo" className="scroll-mt-20 border-y border-border bg-muted/20 py-10">
      <Container>
        <Card>
          <CardHeader>
            <CardTitle>{content.title}</CardTitle>
            <CardDescription>{content.body}</CardDescription>
          </CardHeader>
          {'legacyLinkLabel' in content ? (
            <CardContent>
              <Link
                href={mode === 'problema' ? '/diagnostico' : '/solucoes'}
                className="text-sm font-medium text-primary underline-offset-4 hover:underline"
              >
                {content.legacyLinkLabel}
              </Link>
            </CardContent>
          ) : null}
          {'highlightLabel' in content ? (
            <CardContent>
              <Link
                href="/tecnologias/inducao"
                className="text-sm font-medium text-primary underline-offset-4 hover:underline"
              >
                {content.highlightLabel}
              </Link>
            </CardContent>
          ) : null}
        </Card>
      </Container>
    </section>
  );
}
