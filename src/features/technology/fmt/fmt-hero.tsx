import Image from 'next/image';

import { useT } from '@/content/i18n/locale-context';
import { fmtDetailAssets } from '@/data/visual-assets';

export function FmtHero() {
  const t = useT();
  const asset = fmtDetailAssets.heroMain;

  return (
    <section className="relative overflow-hidden border-b border-slate-800 bg-[#081522] text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 py-16 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <div>
          <h1 className="font-display max-w-xl text-4xl font-bold leading-[1.05] tracking-[-0.035em] text-white sm:text-5xl">
            {t.fmtPage.hero.title}
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-slate-300 sm:text-lg">{t.fmtPage.hero.subtitle}</p>
        </div>

        <div className="relative mx-auto aspect-[4/3] w-full max-w-md overflow-hidden rounded-xl">
          <Image
            src={asset.src}
            alt={asset.alt}
            fill
            priority
            sizes="(min-width: 1024px) 40vw, 80vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
