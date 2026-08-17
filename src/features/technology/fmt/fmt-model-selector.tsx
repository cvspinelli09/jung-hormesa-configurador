'use client';

import { useState } from 'react';

import { Container } from '@/components/container';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useT } from '@/content/i18n/locale-context';
import { getFmtActiveModels } from '@/features/technology/fmt-model-specs';
import { CtaButtons } from '@/features/technology/cta-buttons';
import type { TechnicalValue } from '@/types/graph';

function formatSpec(value: TechnicalValue | undefined) {
  if (!value) return undefined;
  return `${value.value} ${value.unit}`;
}

export function FmtModelSelector() {
  const t = useT();
  const models = getFmtActiveModels();
  const [selectedId, setSelectedId] = useState(models[0]?.equipment.id);

  const selected = models.find((model) => model.equipment.id === selectedId) ?? models[0];
  const specs = t.fmtPage.models.specs;

  const rows: Array<[string, string | undefined]> = selected
    ? [
        [specs.fusionRate, formatSpec(selected.fusionRate)],
        [specs.holdingCapacity, formatSpec(selected.holdingCapacity)],
        [specs.meltEfficiency, formatSpec(selected.meltEfficiency)],
        [specs.bathTemperature, formatSpec(selected.bathTemperature)],
        [specs.totalBurnerPower, formatSpec(selected.totalBurnerPower)],
        [specs.installedPower, formatSpec(selected.installedPower)],
        [specs.tappingHeight, formatSpec(selected.tappingHeight)],
        [specs.weight, formatSpec(selected.weight)],
        [specs.noiseLevel, formatSpec(selected.noiseLevel)],
        [specs.discharge, selected.dischargeLabel],
        [specs.loadingUnit, selected.loadingUnitDescription],
      ]
    : [];

  return (
    <section id="modelos" className="scroll-mt-20 border-t border-border bg-muted/20 py-16 sm:py-20">
      <Container>
        <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-3xl">
          {t.fmtPage.models.title}
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{t.fmtPage.models.subtitle}</p>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" role="tablist" aria-label={t.fmtPage.models.selectPrompt}>
          {models.map((model) => (
            <button
              key={model.equipment.id}
              type="button"
              role="tab"
              aria-selected={model.equipment.id === selected?.equipment.id}
              onClick={() => setSelectedId(model.equipment.id)}
              className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-left text-sm font-semibold text-foreground transition aria-selected:border-[#c22f32] aria-selected:bg-[#c22f32]/5 aria-selected:text-[#c22f32] hover:border-slate-300"
            >
              {model.equipment.label}
            </button>
          ))}
        </div>

        {selected ? (
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>{selected.equipment.label}</CardTitle>
            </CardHeader>
            <CardContent>
              <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {rows
                  .filter(([, value]) => Boolean(value))
                  .map(([label, value]) => (
                    <div key={label} className="flex items-baseline justify-between gap-4 border-b border-border py-1.5 text-sm sm:border-none sm:py-0">
                      <dt className="text-muted-foreground">{label}</dt>
                      <dd className="text-right font-medium text-foreground">{value}</dd>
                    </div>
                  ))}
              </dl>
            </CardContent>
          </Card>
        ) : null}

        <div className="mt-8">
          <CtaButtons />
        </div>
      </Container>
    </section>
  );
}
