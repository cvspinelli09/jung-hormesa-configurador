import { equipmentSchema, type Equipment, type TechnicalValue } from '@/types/graph';
import { PROVENANCE_ONDA2 } from '@/data/graph/provenances/onda2';

/**
 * Forno Torre — FMT. A linha não tem tabela fixa de modelos: é uma matriz combinável de pares
 * [taxa de fusão kg/h] × [capacidade de manutenção kg], documentada em desenhos técnicos de
 * dimensão para duas variantes construtivas (tilting/static — ver `Equipment.constructionVariant`).
 *
 * MODELOS COMERCIAIS ATIVOS desta evolução (4): FMT 750/1500, 1000/2000, 1500/3000, 3000/6000 —
 * todos tilting, cadastrados aqui com ficha técnica completa (fontes: cotações comerciais reais
 * para 1500/3000 e 3000/6000; planilha comparativa + proposta técnica Honda para 750/1500 e
 * 1000/2000 — ver TORRE_EXCEL_MODEL_SPECS_2026 e TORRE_HONDA_1000_2000_PROPOSAL_2025).
 *
 * O modelo "500/1000" (fixo, não basculante) EXISTE na planilha-fonte (TORRE_EXCEL_MODEL_SPECS_2026)
 * mas é uma decisão de produto deliberada NÃO cadastrá-lo como Equipment aqui — não deve aparecer
 * nem ser recomendado comercialmente nesta etapa. Ver dataGap correspondente em `technologies/onda2.ts`.
 *
 * Consumo de energia (fusão/espera) é DELIBERADAMENTE OMITIDO do `capacityProfile` de todos os 4
 * modelos — as fontes divergem em unidade (m³/t na proposta Honda vs. kWh/t na planilha) e não
 * foram reconciliadas; ver dataGap na Technology. Nunca reintroduzir esse valor num campo
 * renderizável sem validação humana explícita.
 *
 * As demais combinações da matriz (~19) documentadas nos desenhos técnicos (Kippofen/ZSB-Standofen)
 * permanecem sem Equipment próprio — não há necessidade de esgotar a matriz.
 *
 * "FMT C 1000" não é usado como `modelCode` de nenhum destes registros — ver dataGap na
 * Technology sobre a ambiguidade desse código (forno vs. unidade de carregamento).
 */

function dimensions(
  provenance: (typeof PROVENANCE_ONDA2)[keyof typeof PROVENANCE_ONDA2],
  values: { A: number; B: number; C: number; D: number; E: number; F: number }
): TechnicalValue[] {
  return (Object.entries(values) as [string, number][]).map(([label, value]) => ({
    value,
    unit: label === 'F' ? 'mm (ø)' : 'mm',
    condition: `dimensão ${label}`,
    provenance,
  }));
}

/** Unidade de carregamento (elevador) — fonte: TORRE_EXCEL_MODEL_SPECS_2026. Modelada como
 * EquipmentOption `kind: 'accessory'` (a linha não tem sub-Equipment próprio para o elevador). */
function loadingUnitOption(id: string, description: string) {
  return {
    id,
    kind: 'accessory' as const,
    label: 'Unidade de carregamento (elevador)',
    description,
    compatibleConstructionVariants: [],
    dataGaps: [],
    provenance: PROVENANCE_ONDA2.TORRE_EXCEL_MODEL_SPECS_2026,
  };
}

const rawEquipments: Equipment[] = [
  // ---- Variante basculante (tilting) — os 4 modelos comerciais ativos ----
  {
    id: 'torre-fmt-750-1500-tilting',
    technologyId: 'torre-fmt',
    modelCode: 'FMT 750/1500, basculante',
    label: 'FMT 750/1500, basculante',
    constructionVariant: 'tilting',
    capacityProfile: [
      { value: 750, unit: 'kg/h', condition: 'taxa de fusão', provenance: PROVENANCE_ONDA2.TORRE_EXCEL_MODEL_SPECS_2026 },
      { value: 1500, unit: 'kg', condition: 'capacidade (manutenção)', provenance: PROVENANCE_ONDA2.TORRE_EXCEL_MODEL_SPECS_2026 },
      { value: '98,5', unit: '%', condition: 'rendimento metálico, mínimo', provenance: PROVENANCE_ONDA2.TORRE_EXCEL_MODEL_SPECS_2026 },
      { value: 760, unit: '°C', condition: 'temperatura do banho — valor específico desta coluna da planilha, distinto dos 750°C dos demais modelos', provenance: PROVENANCE_ONDA2.TORRE_EXCEL_MODEL_SPECS_2026 },
      { value: '1×630', unit: 'kW', condition: 'queimadores de fusão', provenance: PROVENANCE_ONDA2.TORRE_EXCEL_MODEL_SPECS_2026 },
      { value: '1×150', unit: 'kW', condition: 'queimador de manutenção', provenance: PROVENANCE_ONDA2.TORRE_EXCEL_MODEL_SPECS_2026 },
      { value: 780, unit: 'kW', condition: 'potência total de queimadores instalada', provenance: PROVENANCE_ONDA2.TORRE_EXCEL_MODEL_SPECS_2026 },
      { value: 25, unit: 'kVA', condition: 'potência elétrica instalada', provenance: PROVENANCE_ONDA2.TORRE_EXCEL_MODEL_SPECS_2026 },
      { value: 1000, unit: 'mm', condition: 'altura de vazamento (tapping height)', provenance: PROVENANCE_ONDA2.TORRE_EXCEL_MODEL_SPECS_2026 },
      { value: '<85', unit: 'dB(A)', condition: 'nível de ruído', provenance: PROVENANCE_ONDA2.TORRE_EXCEL_MODEL_SPECS_2026 },
      { value: 'aprox. 30', unit: 't', condition: 'peso do forno com refratário — DADO ESTRUTURAL/transporte, não é capacidade de processo', provenance: PROVENANCE_ONDA2.TORRE_EXCEL_MODEL_SPECS_2026 },
    ],
    dimensions: dimensions(PROVENANCE_ONDA2.TORRE_KIPPOFEN_TILTING_DIMENSIONS, { A: 7190, B: 3475, C: 2940, D: 750, E: 5958, F: 500 }),
    metals: ['aluminio'],
    processIds: [],
    benefits: [],
    options: [
      {
        id: 'torre-tilting-discharge-750-1500',
        kind: 'discharge_method',
        label: 'Retirada de metal por basculamento (tilting)',
        description:
          'Forno equipado com 1 cilindro de basculamento para retirada de metal, projetado para ' +
          'esvaziar o forno completamente; bico de vazamento curto com escudo térmico.',
        compatibleConstructionVariants: ['tilting'],
        dataGaps: [],
        provenance: PROVENANCE_ONDA2.TORRE_EXCEL_MODEL_SPECS_2026,
      },
      loadingUnitOption(
        'torre-loading-unit-750-1500',
        'Elevador FMT C500, capacidade máxima 500 kg, velocidade de elevação 7 m/min, ângulo 145°, ' +
          'força de frenagem 180.000 N, potência instalada 5 kVA. Carrinho FMT 500, dimensões ' +
          '800×800×592 mm, capacidade 0,35 m³, peso 134 kg.'
      ),
    ],
    provenance: PROVENANCE_ONDA2.TORRE_EXCEL_MODEL_SPECS_2026,
  },
  {
    id: 'torre-fmt-1000-2000-tilting',
    technologyId: 'torre-fmt',
    modelCode: 'FMT 1000/2000, basculante',
    label: 'FMT 1000/2000, basculante',
    constructionVariant: 'tilting',
    capacityProfile: [
      { value: 1000, unit: 'kg/h', condition: 'taxa de fusão', provenance: PROVENANCE_ONDA2.TORRE_HONDA_1000_2000_PROPOSAL_2025 },
      { value: 2000, unit: 'kg', condition: 'capacidade (manutenção)', provenance: PROVENANCE_ONDA2.TORRE_HONDA_1000_2000_PROPOSAL_2025 },
      { value: '98,5', unit: '%', condition: 'rendimento metálico, mínimo', provenance: PROVENANCE_ONDA2.TORRE_HONDA_1000_2000_PROPOSAL_2025 },
      { value: 750, unit: '°C', condition: 'temperatura do banho', provenance: PROVENANCE_ONDA2.TORRE_HONDA_1000_2000_PROPOSAL_2025 },
      { value: '2×320', unit: 'kW', condition: 'queimadores de fusão', provenance: PROVENANCE_ONDA2.TORRE_HONDA_1000_2000_PROPOSAL_2025 },
      { value: '1×230', unit: 'kW', condition: 'queimador de manutenção', provenance: PROVENANCE_ONDA2.TORRE_HONDA_1000_2000_PROPOSAL_2025 },
      { value: 870, unit: 'kW', condition: 'potência total de queimadores instalada', provenance: PROVENANCE_ONDA2.TORRE_HONDA_1000_2000_PROPOSAL_2025 },
      { value: 40, unit: 'kVA', condition: 'potência elétrica instalada', provenance: PROVENANCE_ONDA2.TORRE_HONDA_1000_2000_PROPOSAL_2025 },
      { value: 1000, unit: 'mm', condition: 'altura de vazamento (tapping height)', provenance: PROVENANCE_ONDA2.TORRE_HONDA_1000_2000_PROPOSAL_2025 },
      { value: '<85', unit: 'dB(A)', condition: 'nível de ruído', provenance: PROVENANCE_ONDA2.TORRE_HONDA_1000_2000_PROPOSAL_2025 },
      { value: 'aprox. 30', unit: 't', condition: 'peso do forno com refratário — DADO ESTRUTURAL/transporte, não é capacidade de processo', provenance: PROVENANCE_ONDA2.TORRE_HONDA_1000_2000_PROPOSAL_2025 },
    ],
    dimensions: dimensions(PROVENANCE_ONDA2.TORRE_KIPPOFEN_TILTING_DIMENSIONS, { A: 7190, B: 3795, C: 3260, D: 750, E: 5958, F: 560 }),
    metals: ['aluminio'],
    processIds: [],
    benefits: [],
    options: [
      {
        id: 'torre-tilting-discharge-1000-2000',
        kind: 'discharge_method',
        label: 'Retirada de metal por basculamento (tilting)',
        description:
          'Forno equipado com 1 cilindro de basculamento para retirada de metal, projetado para ' +
          'esvaziar o forno completamente; bico de vazamento curto com escudo térmico.',
        compatibleConstructionVariants: ['tilting'],
        dataGaps: [],
        provenance: PROVENANCE_ONDA2.TORRE_HONDA_1000_2000_PROPOSAL_2025,
      },
      loadingUnitOption(
        'torre-loading-unit-1000-2000',
        'Elevador FMT C500, capacidade máxima 500 kg, velocidade de elevação 7 m/min, ângulo 145°, ' +
          'força de frenagem 180.000 N, potência instalada 8 kVA. Carrinho FMT 500, dimensões ' +
          '800×800×592 mm, capacidade 0,35 m³, peso 134 kg.'
      ),
    ],
    provenance: PROVENANCE_ONDA2.TORRE_HONDA_1000_2000_PROPOSAL_2025,
  },
  {
    id: 'torre-fmt-1500-3000-tilting',
    technologyId: 'torre-fmt',
    modelCode: 'FMT Stack Melter 1.500/3.000, tilting',
    label: 'FMT Stack Melter 1.500/3.000, tilting',
    constructionVariant: 'tilting',
    capacityProfile: [
      { value: 3000, unit: 'kg', condition: 'capacidade (manutenção)', provenance: PROVENANCE_ONDA2.TORRE_QUOTATION_1500_3000 },
      { value: 1500, unit: 'kg/h', condition: 'taxa de fusão', provenance: PROVENANCE_ONDA2.TORRE_QUOTATION_1500_3000 },
      { value: '98,5', unit: '%', condition: 'rendimento metálico (50% lingotes, 50% retornos), mínimo', provenance: PROVENANCE_ONDA2.TORRE_QUOTATION_1500_3000 },
      { value: 750, unit: '°C', condition: 'temperatura do banho', provenance: PROVENANCE_ONDA2.TORRE_QUOTATION_1500_3000 },
      { value: '2×320', unit: 'kW', condition: 'queimadores de fusão', provenance: PROVENANCE_ONDA2.TORRE_QUOTATION_1500_3000 },
      { value: '1×230', unit: 'kW', condition: 'queimador de manutenção', provenance: PROVENANCE_ONDA2.TORRE_QUOTATION_1500_3000 },
      { value: 870, unit: 'kW', condition: 'potência total de queimadores instalada', provenance: PROVENANCE_ONDA2.TORRE_QUOTATION_1500_3000 },
      { value: '<60', unit: 'm³/t', condition: 'consumo de gás na fusão, a 720°C (50% lingotes ~600mm, 50% retorno seco/volumoso, operação contínua, carregamento do eixo 70-100%) — unidade de volume de gás, não kWh/t, não converter', provenance: PROVENANCE_ONDA2.TORRE_QUOTATION_1500_3000 },
      { value: '<4', unit: 'm³/(h·t)', condition: 'consumo de gás na manutenção, com defletor fechado — unidade de volume de gás, não kWh/t, não converter', provenance: PROVENANCE_ONDA2.TORRE_QUOTATION_1500_3000 },
      { value: 40, unit: 'kVA', condition: 'potência requerida', provenance: PROVENANCE_ONDA2.TORRE_QUOTATION_1500_3000 },
      { value: 1000, unit: 'mm', condition: 'altura de vazamento (tapping height)', provenance: PROVENANCE_ONDA2.TORRE_QUOTATION_1500_3000 },
      { value: '<85', unit: 'dB(A)', condition: 'nível de ruído, DIN 45635, 1m, queimadores no máximo, sem carregamento', provenance: PROVENANCE_ONDA2.TORRE_QUOTATION_1500_3000 },
      { value: 'aprox. 30', unit: 't', condition: 'peso de embarque do corpo do forno com refratário — DADO ESTRUTURAL/transporte, não é capacidade de processo', provenance: PROVENANCE_ONDA2.TORRE_QUOTATION_1500_3000 },
    ],
    dimensions: dimensions(PROVENANCE_ONDA2.TORRE_KIPPOFEN_TILTING_DIMENSIONS, { A: 7190, B: 4525, C: 3990, D: 750, E: 5958, F: 630 }),
    metals: ['aluminio'],
    processIds: [],
    benefits: [],
    options: [
      {
        id: 'torre-tilting-discharge-1500-3000',
        kind: 'discharge_method',
        label: 'Retirada de metal por basculamento (tilting)',
        description:
          'Forno equipado com 1 cilindro de basculamento para retirada de metal, projetado para ' +
          'esvaziar o forno completamente; bico de vazamento curto com escudo térmico.',
        compatibleConstructionVariants: ['tilting'],
        dataGaps: [],
        provenance: PROVENANCE_ONDA2.TORRE_QUOTATION_1500_3000,
      },
      loadingUnitOption(
        'torre-loading-unit-1500-3000',
        'Elevador FMT C1000, capacidade máxima 1.000 kg, velocidade de elevação 7 m/min, ângulo ' +
          '145°, força de frenagem 180.000 N, potência instalada 8 kVA. Carrinho FMT 1000 — ' +
          'dimensões, volume e peso do carrinho não documentados na fonte para este modelo.'
      ),
    ],
    provenance: PROVENANCE_ONDA2.TORRE_QUOTATION_1500_3000,
  },
  {
    id: 'torre-fmt-3000-6000-tilting',
    technologyId: 'torre-fmt',
    modelCode: 'FMT Stack Melter 3.000/6.000, tilting',
    label: 'FMT Stack Melter 3.000/6.000, tilting',
    constructionVariant: 'tilting',
    capacityProfile: [
      { value: 6000, unit: 'kg', condition: 'capacidade (manutenção)', provenance: PROVENANCE_ONDA2.TORRE_QUOTATION_3000_6000 },
      { value: 3000, unit: 'kg/h', condition: 'taxa de fusão', provenance: PROVENANCE_ONDA2.TORRE_QUOTATION_3000_6000 },
      { value: '98,5', unit: '%', condition: 'rendimento metálico (50% lingotes, 50% retornos), mínimo', provenance: PROVENANCE_ONDA2.TORRE_QUOTATION_3000_6000 },
      { value: 750, unit: '°C', condition: 'temperatura do banho', provenance: PROVENANCE_ONDA2.TORRE_QUOTATION_3000_6000 },
      { value: '3×630', unit: 'kW', condition: 'queimadores de fusão', provenance: PROVENANCE_ONDA2.TORRE_QUOTATION_3000_6000 },
      { value: '2×320', unit: 'kW', condition: 'queimadores de manutenção', provenance: PROVENANCE_ONDA2.TORRE_QUOTATION_3000_6000 },
      { value: 2210, unit: 'kW', condition: 'potência total de queimadores instalada', provenance: PROVENANCE_ONDA2.TORRE_QUOTATION_3000_6000 },
      { value: '<60', unit: 'm³/t', condition: 'consumo de gás na fusão, a 720°C (50% lingotes ~600mm, 50% retorno seco/volumoso, operação contínua, carregamento do eixo 70-100%) — unidade de volume de gás, não kWh/t, não converter', provenance: PROVENANCE_ONDA2.TORRE_QUOTATION_3000_6000 },
      { value: '<4', unit: 'm³/(h·t)', condition: 'consumo de gás na manutenção, com defletor fechado — unidade de volume de gás, não kWh/t, não converter', provenance: PROVENANCE_ONDA2.TORRE_QUOTATION_3000_6000 },
      { value: 40, unit: 'kVA', condition: 'potência requerida', provenance: PROVENANCE_ONDA2.TORRE_QUOTATION_3000_6000 },
      { value: 1000, unit: 'mm', condition: 'altura de vazamento (tapping height)', provenance: PROVENANCE_ONDA2.TORRE_QUOTATION_3000_6000 },
      { value: '<85', unit: 'dB(A)', condition: 'nível de ruído, DIN 45635, 1m, queimadores no máximo, sem carregamento', provenance: PROVENANCE_ONDA2.TORRE_QUOTATION_3000_6000 },
      { value: 'aprox. 30', unit: 't', condition: 'peso de embarque do corpo do forno com refratário — DADO ESTRUTURAL/transporte, não é capacidade de processo; mesmo valor da cotação 1.500/3.000, possível arredondamento de template não confirmado', provenance: PROVENANCE_ONDA2.TORRE_QUOTATION_3000_6000 },
    ],
    dimensions: dimensions(PROVENANCE_ONDA2.TORRE_KIPPOFEN_TILTING_DIMENSIONS, { A: 7190, B: 6645, C: 6110, D: 1100, E: 6308, F: 800 }),
    metals: ['aluminio'],
    processIds: [],
    benefits: [],
    options: [
      {
        id: 'torre-tilting-discharge-3000-6000',
        kind: 'discharge_method',
        label: 'Retirada de metal por basculamento (tilting)',
        description:
          'Forno equipado com 1 cilindro de basculamento para retirada de metal, projetado para ' +
          'esvaziar o forno completamente; bico de vazamento curto com escudo térmico.',
        compatibleConstructionVariants: ['tilting'],
        dataGaps: [],
        provenance: PROVENANCE_ONDA2.TORRE_QUOTATION_3000_6000,
      },
      loadingUnitOption(
        'torre-loading-unit-3000-6000',
        'Elevador FMT C1000, capacidade máxima 1.000 kg, velocidade de elevação 7 m/min, ângulo ' +
          '145°, força de frenagem 180.000 N, potência instalada 8 kVA. Carrinho FMT 1000 — ' +
          'dimensões, volume e peso do carrinho não documentados na fonte para este modelo.'
      ),
    ],
    provenance: PROVENANCE_ONDA2.TORRE_QUOTATION_3000_6000,
  },
  // ---- Variante estática (static) — mesma combinação de capacidade, só dimensões documentadas
  // (sem cotação comercial correspondente lida nesta onda) ----
  {
    id: 'torre-fmt-1500-3000-static',
    technologyId: 'torre-fmt',
    modelCode: 'FMT Stack Melter 1.500/3.000, static',
    label: 'FMT Stack Melter 1.500/3.000, static',
    constructionVariant: 'static',
    capacityProfile: [
      { value: 3000, unit: 'kg', condition: 'capacidade (manutenção)', provenance: PROVENANCE_ONDA2.TORRE_ZSB_STATIC_DIMENSIONS },
      { value: 1500, unit: 'kg/h', condition: 'taxa de fusão', provenance: PROVENANCE_ONDA2.TORRE_ZSB_STATIC_DIMENSIONS },
    ],
    dimensions: dimensions(PROVENANCE_ONDA2.TORRE_ZSB_STATIC_DIMENSIONS, { A: 3555, B: 4270, C: 3950, D: 750, E: 6554.5, F: 630 }),
    metals: ['aluminio'],
    processIds: [],
    benefits: [],
    options: [
      {
        id: 'torre-tapping-system-1500-3000-static',
        kind: 'discharge_method',
        label: 'Retirada de metal por tapping system',
        description:
          'Forno permanece fixo; a solução mais comum de retirada de metal na variante static é o ' +
          'tapping system — confirmado por validação humana direta e consistente com a ficha ' +
          'primária FMT, que lista "Manual/automatic tapping system" como opção de retirada de ' +
          'metal ao lado de "Tilting Furnace".',
        compatibleConstructionVariants: ['static'],
        dataGaps: [],
        provenance: PROVENANCE_ONDA2.TORRE_STATIC_SIDEWELL_PUMP_HUMAN_CONFIRMED,
      },
      {
        id: 'torre-transfer-pump-1500-3000-static',
        kind: 'accessory',
        label: 'Sistema de bomba de transferência (compatível com Side Well)',
        description:
          'Quando este forno static estiver equipado com o acessório Side Well (ver ' +
          '`Technology.options`, id "torre-side-well"), pode trabalhar com sistema de bomba de ' +
          'transferência — compatibilidade tecnicamente válida, confirmada por validação humana ' +
          'direta. Não é Configuration composta obrigatória, nem Equipment de bomba cadastrado ' +
          'nesta onda (dados insuficientes para uma ficha própria de bomba — ver dataGaps).',
        compatibleConstructionVariants: ['static'],
        requiresOptionId: 'torre-side-well',
        dataGaps: [
          {
            description:
              'Nenhum Equipment de bomba de transferência específico é cadastrado nesta onda. O ' +
              'acervo documenta bombas de transferência/circulação de metal líquido de forma geral ' +
              '(fabricante T. Masters & Sons Ltd, ver TECHNICAL_KNOWLEDGE_BASE.md seção 8), mas sem ' +
              'ficha técnica ligada especificamente a este forno — não presumir modelo/capacidade.',
          },
        ],
        provenance: PROVENANCE_ONDA2.TORRE_STATIC_SIDEWELL_PUMP_HUMAN_CONFIRMED,
      },
    ],
    provenance: PROVENANCE_ONDA2.TORRE_ZSB_STATIC_DIMENSIONS,
  },
  {
    id: 'torre-fmt-3000-6000-static',
    technologyId: 'torre-fmt',
    modelCode: 'FMT Stack Melter 3.000/6.000, static',
    label: 'FMT Stack Melter 3.000/6.000, static',
    constructionVariant: 'static',
    capacityProfile: [
      { value: 6000, unit: 'kg', condition: 'capacidade (manutenção)', provenance: PROVENANCE_ONDA2.TORRE_ZSB_STATIC_DIMENSIONS },
      { value: 3000, unit: 'kg/h', condition: 'taxa de fusão', provenance: PROVENANCE_ONDA2.TORRE_ZSB_STATIC_DIMENSIONS },
    ],
    dimensions: dimensions(PROVENANCE_ONDA2.TORRE_ZSB_STATIC_DIMENSIONS, { A: 3555, B: 6110, C: 5790, D: 1100, E: 6904.5, F: 800 }),
    metals: ['aluminio'],
    processIds: [],
    benefits: [],
    options: [
      {
        id: 'torre-tapping-system-3000-6000-static',
        kind: 'discharge_method',
        label: 'Retirada de metal por tapping system',
        description:
          'Forno permanece fixo; a solução mais comum de retirada de metal na variante static é o ' +
          'tapping system — confirmado por validação humana direta e consistente com a ficha ' +
          'primária FMT, que lista "Manual/automatic tapping system" como opção de retirada de ' +
          'metal ao lado de "Tilting Furnace".',
        compatibleConstructionVariants: ['static'],
        dataGaps: [],
        provenance: PROVENANCE_ONDA2.TORRE_STATIC_SIDEWELL_PUMP_HUMAN_CONFIRMED,
      },
      {
        id: 'torre-transfer-pump-3000-6000-static',
        kind: 'accessory',
        label: 'Sistema de bomba de transferência (compatível com Side Well)',
        description:
          'Quando este forno static estiver equipado com o acessório Side Well (ver ' +
          '`Technology.options`, id "torre-side-well"), pode trabalhar com sistema de bomba de ' +
          'transferência — compatibilidade tecnicamente válida, confirmada por validação humana ' +
          'direta. Não é Configuration composta obrigatória, nem Equipment de bomba cadastrado ' +
          'nesta onda (dados insuficientes para uma ficha própria de bomba — ver dataGaps).',
        compatibleConstructionVariants: ['static'],
        requiresOptionId: 'torre-side-well',
        dataGaps: [
          {
            description:
              'Nenhum Equipment de bomba de transferência específico é cadastrado nesta onda. O ' +
              'acervo documenta bombas de transferência/circulação de metal líquido de forma geral ' +
              '(fabricante T. Masters & Sons Ltd, ver TECHNICAL_KNOWLEDGE_BASE.md seção 8), mas sem ' +
              'ficha técnica ligada especificamente a este forno — não presumir modelo/capacidade.',
          },
        ],
        provenance: PROVENANCE_ONDA2.TORRE_STATIC_SIDEWELL_PUMP_HUMAN_CONFIRMED,
      },
    ],
    provenance: PROVENANCE_ONDA2.TORRE_ZSB_STATIC_DIMENSIONS,
  },
];

export const torreFmtEquipments: Equipment[] = rawEquipments.map((equipment) =>
  equipmentSchema.parse(equipment)
);
