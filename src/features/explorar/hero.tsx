import Image from 'next/image';
import Link from 'next/link';

import { useT } from '@/content/i18n/locale-context';
import { HERO_BACKGROUND } from '@/data/visual-assets';

export function ExplorarHero() {
  const t = useT();

  return (
    <section className="relative min-h-[520px] overflow-hidden border-b border-slate-800 bg-[#081522] text-white">
      <Image
        src={HERO_BACKGROUND.src}
        alt={HERO_BACKGROUND.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,17,29,0.98)_0%,rgba(5,17,29,0.92)_38%,rgba(5,17,29,0.58)_70%,rgba(5,17,29,0.35)_100%)]" />

      <div className="pointer-events-none absolute right-[8%] top-[15%] h-[380px] w-[380px] rounded-full bg-red-700/10 blur-[120px]" />

      <div className="relative z-10 mx-auto flex min-h-[520px] max-w-7xl items-center px-6 py-20 lg:px-8">
        <div className="max-w-3xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-red-400">
            JUNG-HORMESA | CONFIGURADOR TÉCNICO
          </p>

          <h1 className="font-display max-w-3xl text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl">
            {t.home.hero.title}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">{t.home.hero.subtitle}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/explorar?modo=tecnologias#tecnologias"
              className="inline-flex items-center justify-center rounded-md bg-[#c22f32] px-5 py-3 text-sm font-semibold text-white no-underline transition hover:bg-[#a9272a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
            >
              {t.home.hero.ctaPrimary}
            </Link>
            <Link
              href="#tecnologias"
              className="inline-flex items-center justify-center rounded-md border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white no-underline backdrop-blur-sm transition hover:bg-white/10"
            >
              {t.home.hero.ctaSecondary}
            </Link>
          </div>

          <p className="mt-7 text-xs tracking-wide text-slate-400">{t.home.hero.trustLine}</p>
        </div>
      </div>
    </section>
  );
}
