'use client';

import { useMemo, useState } from 'react';

import { Container } from '@/components/container';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { useT } from '@/content/i18n/locale-context';
import { classifyFmtCapacity } from '@/features/technology/fmt-classification';

const INPUT_CLASS =
  'h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground';

export function FmtSpecialConfiguration() {
  const t = useT();
  const s = t.fmtPage.special;

  const [fusion, setFusion] = useState('');
  const [holding, setHolding] = useState('');
  const [needsChips, setNeedsChips] = useState(false);

  const result = useMemo(() => {
    const fusionValue = Number(fusion);
    const holdingValue = Number(holding);
    if (!fusion || !holding || Number.isNaN(fusionValue) || Number.isNaN(holdingValue)) return null;
    return classifyFmtCapacity({
      fusionRateKgH: fusionValue,
      holdingCapacityKg: holdingValue,
      chipRateKgH: needsChips ? 1 : undefined,
    });
  }, [fusion, holding, needsChips]);

  const resultMessage =
    result === 'standard-model'
      ? s.resultStandard
      : result === 'special-configuration'
        ? s.resultSpecial
        : result === 'beyond-envelope'
          ? s.resultBeyondEnvelope
          : null;

  return (
    <section className="border-t border-border py-16 sm:py-20">
      <Container className="max-w-3xl">
        <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-3xl">
          {s.title}
        </h2>
        <p className="mt-3 text-sm leading-7 text-muted-foreground">{s.body}</p>
        <p className="mt-2 text-xs text-muted-foreground">{s.note}</p>

        <Card className="mt-8">
          <CardHeader>
            <CardTitle>{s.checkTitle}</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="fmt-special-fusion">{s.fusionInputLabel}</Label>
              <input
                id="fmt-special-fusion"
                type="number"
                min={0}
                className={INPUT_CLASS}
                value={fusion}
                onChange={(event) => setFusion(event.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="fmt-special-holding">{s.holdingInputLabel}</Label>
              <input
                id="fmt-special-holding"
                type="number"
                min={0}
                className={INPUT_CLASS}
                value={holding}
                onChange={(event) => setHolding(event.target.value)}
              />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="fmt-special-chips" className="flex items-center gap-2">
                <input
                  id="fmt-special-chips"
                  type="checkbox"
                  checked={needsChips}
                  onChange={(event) => setNeedsChips(event.target.checked)}
                  className="size-4"
                />
                {s.chipsCheckboxLabel}
              </Label>
            </div>
          </CardContent>
          {resultMessage ? (
            <CardContent>
              <CardDescription className="text-base font-medium text-foreground">{resultMessage}</CardDescription>
            </CardContent>
          ) : null}
        </Card>
      </Container>
    </section>
  );
}
