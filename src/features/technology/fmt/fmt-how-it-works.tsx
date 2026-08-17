import Image from 'next/image';

import { Container } from '@/components/container';
import { useT } from '@/content/i18n/locale-context';
import { fmtDetailAssets } from '@/data/visual-assets';

export function FmtHowItWorks() {
  const t = useT();
  const asset = fmtDetailAssets.howItWorks;

  return (
    <section className="py-16 sm:py-20">
      <Container>
        <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-3xl">
          {t.fmtPage.howItWorks.title}
        </h2>

        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <ol className="flex flex-wrap items-center gap-2 text-sm font-semibold text-foreground">
              {t.fmtPage.howItWorks.steps.map((step, index) => (
                <li key={step} className="flex items-center gap-2">
                  <span className="rounded-full bg-muted px-3 py-1.5">{step}</span>
                  {index < t.fmtPage.howItWorks.steps.length - 1 ? (
                    <span aria-hidden className="text-muted-foreground">
                      →
                    </span>
                  ) : null}
                </li>
              ))}
            </ol>

            <p className="mt-6 text-sm leading-7 text-muted-foreground">{t.fmtPage.howItWorks.description}</p>
            <p className="mt-3 text-xs text-muted-foreground">{t.fmtPage.howItWorks.recuperationNote}</p>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-xl bg-muted">
            <Image src={asset.src} alt={asset.alt} fill sizes="(min-width: 1024px) 30vw, 80vw" className="object-contain" />
          </div>
        </div>
      </Container>
    </section>
  );
}
