'use client';

import Image from 'next/image';
import Link from 'next/link';

import { useT } from '@/content/i18n/locale-context';
import { technologyFamilies } from '@/data/technology-families';
import { getTechnologyVisualAsset } from '@/data/visual-assets';

export function TechnologyGrid() {
  const t = useT();

  return (
    <section id="tecnologias" className="scroll-mt-20 bg-white py-18 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c22f32]">
          {t.home.technologies.eyebrow}
        </p>
        <h2 className="font-display mt-3 text-3xl font-semibold tracking-[-0.025em] text-[#12263f] sm:text-4xl">
          {t.home.technologies.title}
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">{t.home.technologies.subtitle}</p>

        <div className="mt-10 grid items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3">
          {technologyFamilies.map((family) => {
            const catalog = t.technologyCatalog[family.catalogKey];
            const asset = getTechnologyVisualAsset(family.slug);

            return (
              <Link key={family.slug} href={`/tecnologias/${family.slug}`} className="flex h-full no-underline">
                <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
                    {asset ? (
                      <Image
                        src={asset.src}
                        alt={asset.alt}
                        fill
                        sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.035]"
                      />
                    ) : (
                      <div className="h-full w-full bg-[linear-gradient(135deg,#12263f_0%,#1c3757_45%,#c22f32_130%)]" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/5 to-transparent" />
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#c22f32]">
                      {catalog.tagline}
                    </p>
                    <h3 className="mt-2 min-h-[30px] text-xl font-semibold tracking-[-0.015em] text-[#12263f]">
                      {catalog.name}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-slate-600">{catalog.mainApplication}</p>

                    <span className="mt-auto inline-flex items-center pt-6 text-sm font-semibold text-[#12263f] no-underline transition group-hover:text-[#c22f32]">
                      {t.home.technologies.cta}
                    </span>
                  </div>
                </article>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
