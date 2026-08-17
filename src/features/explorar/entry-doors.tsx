'use client';

import Link from 'next/link';
import { CircleHelp, Workflow, LayoutGrid, PackageCheck, Scale } from 'lucide-react';

import { useT } from '@/content/i18n/locale-context';

export type ExploreMode = 'problema' | 'processo' | 'tecnologias' | 'solucao' | 'comparar';

const DOOR_ICONS: Record<ExploreMode, typeof CircleHelp> = {
  problema: CircleHelp,
  processo: Workflow,
  tecnologias: LayoutGrid,
  solucao: PackageCheck,
  comparar: Scale,
};

export function EntryDoors({ activeMode }: { activeMode: ExploreMode | null }) {
  const t = useT();

  return (
    <section className="bg-[#f6f7f9] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-[#12263f] sm:text-3xl">
          {t.home.doors.title}
        </h2>
        <p className="mt-2 text-sm text-slate-600">{t.home.doors.subtitle}</p>

        <div className="mt-9 grid items-stretch gap-4 md:grid-cols-2 xl:grid-cols-5">
          {t.home.doors.items.map((door) => {
            const Icon = DOOR_ICONS[door.id as ExploreMode];
            return (
              <Link
                key={door.id}
                href={`/explorar?modo=${door.id}#modo`}
                scroll={false}
                data-active={activeMode === door.id}
                className="group relative flex h-full min-h-0 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white p-5 no-underline transition-all duration-200 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg data-[active=true]:-translate-y-1 data-[active=true]:border-slate-300 data-[active=true]:shadow-lg md:min-h-[230px]"
              >
                <div className="absolute inset-x-0 top-0 h-[3px] bg-[#c22f32] opacity-0 transition-opacity group-hover:opacity-100 group-data-[active=true]:opacity-100" />

                <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-lg bg-[#edf1f5] text-[#12263f] transition group-hover:bg-[#12263f] group-hover:text-white group-data-[active=true]:bg-[#12263f] group-data-[active=true]:text-white">
                  <Icon className="size-5" />
                </div>

                <div className="flex flex-1 flex-col">
                  <h3 className="min-h-[44px] text-[15px] font-semibold leading-[1.35] text-[#12263f]">
                    {door.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600">{door.description}</p>

                  <span className="mt-auto pt-5 text-xs font-semibold text-[#c22f32] transition group-hover:translate-x-0.5 group-data-[active=true]:translate-x-0.5">
                    {t.home.doors.startLabel}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
