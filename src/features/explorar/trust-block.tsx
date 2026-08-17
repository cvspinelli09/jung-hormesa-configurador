import { Check } from 'lucide-react';

import { useT } from '@/content/i18n/locale-context';

export function TrustBlock() {
  const t = useT();

  return (
    <section className="border-y border-slate-800 bg-[#0b1b2b] py-12 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:px-8">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-[-0.025em]">{t.home.trust.title}</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">{t.home.trust.description}</p>
        </div>

        <div className="space-y-3">
          {t.home.trust.items.map((item) => (
            <div key={item} className="flex items-center gap-3">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-white">
                <Check className="size-3.5" />
              </span>
              <span className="text-sm text-slate-200">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
