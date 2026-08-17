import { describe, expect, it } from 'vitest';

import {
  benefitSchema,
  comparisonCriterionValueSchema,
  configurationSchema,
  configurationStageSchema,
  contextQuestionSchema,
  equipmentLineageSchema,
  equipmentSchema,
  needSchema,
  processSchema,
  provenanceRefSchema,
  technicalValueSchema,
  technologySchema,
} from '@/types/graph';

const validProvenance = {
  sourceDocument: 'material/Fornos Espera STO Jung-Homrmesa.pdf',
  section: 'tabela de capacidades',
  confidence: 'primary' as const,
};

describe('graph schemas — casos válidos', () => {
  it('valida um ProvenanceRef mínimo', () => {
    expect(() => provenanceRefSchema.parse(validProvenance)).not.toThrow();
  });

  it('valida um TechnicalValue com unidade literal e provenance', () => {
    expect(() =>
      technicalValueSchema.parse({ value: '16-24', unit: 'kW/h', provenance: validProvenance })
    ).not.toThrow();
  });

  it('valida um Need mínimo', () => {
    expect(() => needSchema.parse({ id: 'manutencao-temperatura-aluminio', label: 'Manutenção de temperatura' })).not.toThrow();
  });

  it('valida um Process mínimo', () => {
    expect(() => processSchema.parse({ id: 'hpdc', label: 'Fundição sob pressão (HPDC)' })).not.toThrow();
  });

  it('valida uma Technology kind=portfolio mínima', () => {
    expect(() =>
      technologySchema.parse({
        id: 'sto-stotherm',
        slug: 'sto-stotherm',
        kind: 'portfolio',
        label: 'Forno de Espera STO',
        provenance: validProvenance,
      })
    ).not.toThrow();
  });

  it('valida uma Technology kind=reference sem CTA', () => {
    expect(() =>
      technologySchema.parse({
        id: 'forno-barril-concorrente',
        slug: 'forno-barril-concorrente',
        kind: 'reference',
        label: 'Forno barril (tecnologia concorrente)',
        ctaOrcamento: false,
        provenance: validProvenance,
      })
    ).not.toThrow();
  });

  it('valida um EquipmentLineage genérico (não é um campo específico de nenhuma família)', () => {
    expect(() =>
      equipmentLineageSchema.parse({
        derivedFromEquipmentId: 'qualquer-equipamento-base',
        relationType: 'adaptacao_regional',
        note: 'Campo genérico — aplicável a qualquer par de equipamentos com relação de derivação comprovada.',
        provenance: validProvenance,
      })
    ).not.toThrow();
  });

  it('valida um Equipment sem lineage (relação de origem não conhecida/não inferida)', () => {
    expect(() =>
      equipmentSchema.parse({
        id: 'equip-sem-lineage',
        technologyId: 'sto-stotherm',
        label: 'Equipamento sem relação de origem documentada',
        provenance: validProvenance,
      })
    ).not.toThrow();
  });

  it('valida um Equipment mínimo', () => {
    expect(() =>
      equipmentSchema.parse({
        id: 'sto-500',
        technologyId: 'sto-stotherm',
        label: 'STO500',
        provenance: validProvenance,
      })
    ).not.toThrow();
  });

  it('valida uma ConfigurationStage referenciando technologyId', () => {
    expect(() =>
      configurationStageSchema.parse({ order: 1, label: 'Dosagem', technologyId: 'thermdos' })
    ).not.toThrow();
  });

  it('valida uma Configuration mono-estágio com evidenceBasis documental', () => {
    expect(() =>
      configurationSchema.parse({
        id: 'dosagem-thermdos-maquina',
        slug: 'dosagem-thermdos-maquina',
        label: 'Dosagem Thermdos',
        stages: [{ order: 1, label: 'Dosagem', technologyId: 'thermdos' }],
        evidenceBasis: 'documental_direta',
        provenance: validProvenance,
      })
    ).not.toThrow();
  });

  it('valida um ContextQuestion mínimo', () => {
    expect(() =>
      contextQuestionSchema.parse({
        id: 'sto-capacidade',
        contextRef: 'sto-stotherm',
        title: 'Qual capacidade?',
        multiple: false,
        allowUnknown: true,
        unknownValue: 'ainda-nao-sei',
        options: [
          { value: '500', label: 'Até 500 kg' },
          { value: 'ainda-nao-sei', label: 'Ainda não sei' },
        ],
      })
    ).not.toThrow();
  });

  it('valida um ComparisonCriterionValue com nota qualitativa (sem número inventado)', () => {
    expect(() =>
      comparisonCriterionValueSchema.parse({
        criterionId: 'eficiencia_energetica',
        qualitativeNote: 'Tende a ter maior eficiência térmica que o forno de referência informado pelo usuário.',
        provenance: validProvenance,
      })
    ).not.toThrow();
  });
});

describe('graph schemas — salvaguardas obrigatórias (casos que devem falhar)', () => {
  it('TechnicalValue quantitativo sem provenance deve falhar', () => {
    expect(() => technicalValueSchema.parse({ value: 500, unit: 'kg' })).toThrow();
  });

  it('benefit kind="technical_data" sem provenance (e sem technicalValue) deve falhar', () => {
    expect(() => benefitSchema.parse({ kind: 'technical_data', label: 'Consumo de energia' })).toThrow();
  });

  it('benefit kind="technical_data" com technicalValue (que já embute provenance) é válido', () => {
    expect(() =>
      benefitSchema.parse({
        kind: 'technical_data',
        label: 'Temperatura máxima no banho: 720°C',
        technicalValue: { value: 720, unit: '°C', provenance: validProvenance },
      })
    ).not.toThrow();
  });

  it('benefit kind="declared_benefit" sem provenance não falha (não é technical_data)', () => {
    expect(() =>
      benefitSchema.parse({ kind: 'declared_benefit', label: 'Fácil manutenção' })
    ).not.toThrow();
  });

  it('Technology kind="reference" com ctaOrcamento=true deve falhar', () => {
    expect(() =>
      technologySchema.parse({
        id: 'forno-barril-concorrente',
        slug: 'forno-barril-concorrente',
        kind: 'reference',
        label: 'Forno barril (tecnologia concorrente)',
        ctaOrcamento: true,
        provenance: validProvenance,
      })
    ).toThrow();
  });

  it('ConfigurationStage sem equipmentId nem technologyId deve falhar', () => {
    expect(() => configurationStageSchema.parse({ order: 1, label: 'Etapa sem referência' })).toThrow();
  });

  it('slug fora do padrão kebab-case deve falhar em Technology', () => {
    expect(() =>
      technologySchema.parse({
        id: 'sto',
        slug: 'STO Inválido!',
        kind: 'portfolio',
        label: 'STO',
        provenance: validProvenance,
      })
    ).toThrow();
  });
});
