'use client';

import Link from 'next/link';

import { Container } from '@/components/container';
import { useT } from '@/content/i18n/locale-context';
import { FmtHero } from '@/features/technology/fmt/fmt-hero';
import { FmtCapacityHighlights } from '@/features/technology/fmt/fmt-capacity-highlights';
import { FmtHowItWorks } from '@/features/technology/fmt/fmt-how-it-works';
import { FmtModelSelector } from '@/features/technology/fmt/fmt-model-selector';
import { FmtSpecialConfiguration } from '@/features/technology/fmt/fmt-special-configuration';
import { FmtSubsystems } from '@/features/technology/fmt/fmt-subsystems';
import { FmtConfigurator } from '@/features/technology/fmt-configurator';

/**
 * Página dedicada da FMT — substitui o `TechnologyPageTemplate` genérico só para `torre-fmt`
 * (ver `src/app/tecnologias/[slug]/page.tsx`). As outras 5 famílias continuam no template
 * genérico, intocado.
 */
export function FmtPage() {
  const t = useT();

  return (
    <>
      <FmtHero />
      <FmtCapacityHighlights />
      <FmtHowItWorks />
      <FmtModelSelector />
      <FmtSpecialConfiguration />
      <FmtSubsystems />

      <section className="border-t border-border py-16 sm:py-20">
        <Container className="max-w-3xl">
          <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-3xl">
            {t.technologyPage.sections.interactiveArea}
          </h2>
          <p className="mt-2 mb-8 max-w-2xl text-sm text-muted-foreground">{t.fmt.selectCombination}</p>
          <FmtConfigurator />
        </Container>
      </section>

      <Container className="max-w-3xl py-8">
        <Link href="/explorar#tecnologias" className="text-sm text-muted-foreground hover:text-foreground">
          &larr; {t.technologyPage.backToList}
        </Link>
      </Container>
    </>
  );
}
