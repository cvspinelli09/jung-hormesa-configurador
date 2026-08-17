'use client';

import { useMemo, useState } from 'react';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { useT } from '@/content/i18n/locale-context';
import { CompatibilityBadge } from '@/features/technology/compatibility-badge';
import { WhatWeStillNeedToKnow } from '@/features/technology/what-we-still-need-to-know';
import { CtaButtons } from '@/features/technology/cta-buttons';
import { getTechnologyById } from '@/data/graph';
import { torreFmtEquipments } from '@/data/graph/equipments/torre-fmt';

type ConstructionVariant = 'tilting' | 'static';

const SELECT_CLASS =
  'h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground disabled:cursor-not-allowed disabled:opacity-50';

export function FmtConfigurator() {
  const t = useT();
  const technology = getTechnologyById('torre-fmt');
  const capacityMatrix = useMemo(() => technology?.capacityMatrix ?? [], [technology]);

  const [variant, setVariant] = useState<ConstructionVariant | ''>('');
  const [fusao, setFusao] = useState<number | ''>('');
  const [manutencao, setManutencao] = useState<number | ''>('');
  const [sideWell, setSideWell] = useState(false);

  const fusaoOptions = useMemo(() => {
    if (!variant) return [];
    const values = capacityMatrix
      .filter((option) => option.constructionVariant === variant)
      .map((option) => Number(option.capacityProfile[0]?.value));
    return Array.from(new Set(values)).sort((a, b) => a - b);
  }, [capacityMatrix, variant]);

  const manutencaoOptions = useMemo(() => {
    if (!variant || fusao === '') return [];
    const values = capacityMatrix
      .filter((option) => option.constructionVariant === variant && Number(option.capacityProfile[0]?.value) === fusao)
      .map((option) => Number(option.capacityProfile[1]?.value));
    return Array.from(new Set(values)).sort((a, b) => a - b);
  }, [capacityMatrix, variant, fusao]);

  const selectedOption = useMemo(() => {
    if (!variant || fusao === '' || manutencao === '') return undefined;
    return capacityMatrix.find(
      (option) =>
        option.constructionVariant === variant &&
        Number(option.capacityProfile[0]?.value) === fusao &&
        Number(option.capacityProfile[1]?.value) === manutencao
    );
  }, [capacityMatrix, variant, fusao, manutencao]);

  const matchedEquipment = useMemo(
    () => (selectedOption?.equipmentId ? torreFmtEquipments.find((eq) => eq.id === selectedOption.equipmentId) : undefined),
    [selectedOption]
  );

  const dischargeOptions = matchedEquipment?.options.filter((option) => option.kind === 'discharge_method') ?? [];
  const transferPumpOption = matchedEquipment?.options.find((option) => option.id.includes('transfer-pump'));
  const transferPumpAvailable = variant === 'static' && sideWell && Boolean(transferPumpOption);

  function handleVariantChange(next: ConstructionVariant | '') {
    setVariant(next);
    setFusao('');
    setManutencao('');
  }

  function handleFusaoChange(next: number | '') {
    setFusao(next);
    setManutencao('');
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>{t.fmt.selectCombination}</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="fmt-variant">{t.fmt.variantLabel}</Label>
            <select
              id="fmt-variant"
              className={SELECT_CLASS}
              value={variant}
              onChange={(event) => handleVariantChange(event.target.value as ConstructionVariant | '')}
            >
              <option value="">{t.technologyPage.unknownOption}</option>
              <option value="tilting">{t.fmt.variantTilting}</option>
              <option value="static">{t.fmt.variantStatic}</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="fmt-fusao">{t.fmt.fusionRateLabel}</Label>
            <select
              id="fmt-fusao"
              className={SELECT_CLASS}
              value={fusao}
              disabled={!variant}
              onChange={(event) => handleFusaoChange(event.target.value ? Number(event.target.value) : '')}
            >
              <option value="">{t.technologyPage.unknownOption}</option>
              {fusaoOptions.map((value) => (
                <option key={value} value={value}>
                  {value} kg/h
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="fmt-manutencao">{t.fmt.holdingCapacityLabel}</Label>
            <select
              id="fmt-manutencao"
              className={SELECT_CLASS}
              value={manutencao}
              disabled={fusao === ''}
              onChange={(event) => setManutencao(event.target.value ? Number(event.target.value) : '')}
            >
              <option value="">{t.technologyPage.unknownOption}</option>
              {manutencaoOptions.map((value) => (
                <option key={value} value={value}>
                  {value} kg
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="fmt-sidewell" className="flex items-center gap-2">
              <input
                id="fmt-sidewell"
                type="checkbox"
                checked={sideWell}
                onChange={(event) => setSideWell(event.target.checked)}
                className="size-4"
              />
              {t.fmt.sideWellLabel}
            </Label>
            <p className="text-xs text-muted-foreground">{t.fmt.sideWellDescription}</p>
          </div>
        </CardContent>
      </Card>

      {selectedOption ? (
        <>
          <Card>
            <CardHeader>
              <CardTitle>{t.fmt.summaryTitle}</CardTitle>
              <CardDescription>{selectedOption.label}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-muted-foreground">
              <p>
                {t.fmt.variantLabel}: {variant === 'tilting' ? t.fmt.variantTilting : t.fmt.variantStatic}
              </p>
              <p>
                {t.fmt.dischargeLabel}:{' '}
                {dischargeOptions.length > 0
                  ? dischargeOptions.map((option) => option.label).join(', ')
                  : t.compatibility.notDocumented}
              </p>
              <p>
                {t.fmt.sideWellLabel}: {sideWell ? t.common.yes : t.common.no}
              </p>
              <p>
                {t.fmt.transferPumpLabel}:{' '}
                {variant !== 'static'
                  ? t.compatibility.notApplicable
                  : transferPumpAvailable
                    ? transferPumpOption?.label
                    : t.fmt.transferPumpUnavailable}
              </p>
            </CardContent>
          </Card>

          <CompatibilityBadge documented={selectedOption.equipmentId ? 'withDatasheet' : 'matrixOnly'} />
          <WhatWeStillNeedToKnow />
          <CtaButtons />
        </>
      ) : null}
    </div>
  );
}
