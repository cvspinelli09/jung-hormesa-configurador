import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { useT } from '@/content/i18n/locale-context';

export function ExplorarHero() {
  const t = useT();

  return (
    <section className="border-b border-border bg-muted/30 py-16 text-center">
      <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
        {t.home.hero.title}
      </h1>
      <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">{t.home.hero.subtitle}</p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button
          nativeButton={false}
          size="lg"
          render={<Link href="/explorar?modo=tecnologias#tecnologias">{t.home.hero.ctaPrimary}</Link>}
        />
        <Button
          variant="outline"
          size="lg"
          nativeButton={false}
          render={<Link href="#tecnologias">{t.home.hero.ctaSecondary}</Link>}
        />
      </div>
    </section>
  );
}
