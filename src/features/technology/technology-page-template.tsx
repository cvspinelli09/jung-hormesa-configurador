'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';

import { Container } from '@/components/container';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { useT } from '@/content/i18n/locale-context';
import type { Dictionary } from '@/content/i18n/pt';
import type { TechnologyFamilyData } from '@/features/technology/build-family-data';
import { CompatibilityBadge } from '@/features/technology/compatibility-badge';
import { WhatWeStillNeedToKnow } from '@/features/technology/what-we-still-need-to-know';
import { CtaButtons } from '@/features/technology/cta-buttons';
import { FmtConfigurator } from '@/features/technology/fmt-configurator';
import type { TechnicalValue } from '@/types/graph';

const SELECT_CLASS =
  'h-9 w-full max-w-xs rounded-md border border-input bg-background px-3 text-sm text-foreground';

function formatValue(value: TechnicalValue) {
  return `${value.value} ${value.unit}${value.condition ? ` — ${value.condition}` : ''}`;
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3 border-t border-border py-8 first:border-t-0 first:pt-0">
      <h2 className="font-display text-xl font-semibold tracking-[-0.025em] text-foreground">{title}</h2>
      {children}
    </section>
  );
}

export function TechnologyPageTemplate({ data }: { data: TechnologyFamilyData }) {
  const t = useT();
  const catalog = t.technologyCatalog[data.family.catalogKey as keyof Dictionary['technologyCatalog']];
  const s = t.technologyPage.sections;

  const [selectedMetal, setSelectedMetal] = useState('');

  const allEquipments = useMemo(
    () => Object.values(data.equipmentsByTechId).flat(),
    [data.equipmentsByTechId]
  );

  const availableMetals = useMemo(
    () => Array.from(new Set(allEquipments.flatMap((eq) => eq.metals))),
    [allEquipments]
  );

  const constructionVariants = useMemo(
    () =>
      Array.from(
        new Set(allEquipments.map((eq) => eq.constructionVariant).filter((v): v is string => Boolean(v)))
      ),
    [allEquipments]
  );

  const allOptions = useMemo(() => {
    const fromTechnologies = data.technologies.flatMap((tech) => tech.options);
    const fromEquipments = allEquipments.flatMap((eq) => eq.options);
    const seen = new Set<string>();
    return [...fromTechnologies, ...fromEquipments].filter((option) => {
      if (seen.has(option.id)) return false;
      seen.add(option.id);
      return true;
    });
  }, [data.technologies, allEquipments]);

  const documentedBenefits = useMemo(
    () =>
      data.technologies.flatMap((tech) =>
        tech.benefits.filter((benefit) => benefit.kind === 'declared_benefit' || benefit.kind === 'technical_data')
      ),
    [data.technologies]
  );

  const matchedEquipmentForMetal = selectedMetal
    ? allEquipments.find((eq) => eq.metals.includes(selectedMetal))
    : undefined;

  const isFmt = data.family.hasFullInteractiveConfig;

  return (
    <Container className="max-w-3xl py-12">
      <Link href="/explorar#tecnologias" className="text-sm text-muted-foreground hover:text-foreground">
        &larr; {t.technologyPage.backToList}
      </Link>

      {/* 1. Hero técnico */}
      <div className="mt-4 border-b border-border pb-8">
        <h1 className="font-display text-3xl font-bold tracking-[-0.035em] text-foreground">{catalog.name}</h1>
        <p className="mt-2 text-lg text-muted-foreground">{catalog.tagline}</p>
        <p className="mt-1 text-sm text-muted-foreground">{catalog.mainApplication}</p>
      </div>

      {/* 2. O que é */}
      <Section title={s.whatIsIt}>
        {data.technologies.map((tech) => (
          <div key={tech.id}>
            {data.technologies.length > 1 ? <h3 className="font-medium text-foreground">{tech.label}</h3> : null}
            {tech.summary ? <p className="text-sm text-muted-foreground">{tech.summary}</p> : null}
          </div>
        ))}
      </Section>

      {/* 3. Para quais aplicações */}
      {data.needLabels.length > 0 ? (
        <Section title={s.applications}>
          <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
            {data.needLabels.map((label) => (
              <li key={label}>{label}</li>
            ))}
          </ul>
        </Section>
      ) : null}

      {/* 5. Benefícios documentados */}
      {documentedBenefits.length > 0 ? (
        <Section title={s.benefits}>
          <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
            {documentedBenefits.map((benefit) => (
              <li key={benefit.label}>{benefit.label}</li>
            ))}
          </ul>
        </Section>
      ) : null}

      {/* 6. Metais/processos compatíveis */}
      {availableMetals.length > 0 ? (
        <Section title={s.compatibleMetals}>
          <div className="flex flex-wrap gap-2">
            {availableMetals.map((metal) => (
              <span key={metal} className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-foreground">
                {metal}
              </span>
            ))}
          </div>
        </Section>
      ) : null}

      {/* 7. Modelos/capacidades */}
      <Section title={s.modelsCapacities}>
        {allEquipments.length > 0 ? (
          <div className="space-y-4">
            {allEquipments.map((eq) => (
              <Card key={eq.id}>
                <CardHeader>
                  <CardTitle>{eq.label}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    {eq.capacityProfile.map((value, index) => (
                      <li key={index}>{formatValue(value)}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">{t.technologyPage.noModelsDocumented}</p>
        )}
      </Section>

      {/* 8. Variantes */}
      {constructionVariants.length > 0 ? (
        <Section title={s.variants}>
          <div className="flex flex-wrap gap-2">
            {constructionVariants.map((variant) => (
              <span key={variant} className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-foreground">
                {variant}
              </span>
            ))}
          </div>
        </Section>
      ) : null}

      {/* 9. Opções/acessórios */}
      {allOptions.length > 0 ? (
        <Section title={s.optionsAccessories}>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {allOptions.map((option) => (
              <li key={option.id}>
                <span className="font-medium text-foreground">{option.label}</span>
                {option.description ? ` — ${option.description}` : ''}
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {/* 10. Comparações contextuais */}
      {data.comparisonScenarios.length > 0 ? (
        <Section title={s.comparisons}>
          {data.comparisonScenarios.map((scenario) => (
            <Card key={scenario.id} className="mb-4">
              <CardHeader>
                <CardTitle>{scenario.label}</CardTitle>
                <CardDescription>{scenario.context}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </Section>
      ) : null}

      {/* 11 + 12. Área interativa de pré-configuração / Resultado preliminar */}
      {isFmt ? (
        <Section title={s.interactiveArea}>
          <FmtConfigurator />
        </Section>
      ) : availableMetals.length > 0 ? (
        <Section title={s.interactiveArea}>
          <div className="space-y-1.5">
            <Label htmlFor="metal-select">{t.technologyPage.selectMetalPrompt}</Label>
            <select
              id="metal-select"
              className={SELECT_CLASS}
              value={selectedMetal}
              onChange={(event) => setSelectedMetal(event.target.value)}
            >
              <option value="">{t.technologyPage.unknownOption}</option>
              {availableMetals.map((metal) => (
                <option key={metal} value={metal}>
                  {metal}
                </option>
              ))}
            </select>
          </div>

          {selectedMetal ? (
            <div className="mt-6 space-y-6">
              <h3 className="text-lg font-medium text-foreground">{s.preliminaryResult}</h3>
              <CompatibilityBadge documented={matchedEquipmentForMetal ? 'withDatasheet' : 'matrixOnly'} />
              <WhatWeStillNeedToKnow />
            </div>
          ) : null}
        </Section>
      ) : null}

      {/* 13. CTA comercial */}
      <div className="border-t border-border py-8">
        <CtaButtons />
      </div>
    </Container>
  );
}
