import { equipmentSchema, type Equipment, type TechnicalValue } from '@/types/graph';
import { PROVENANCE_ONDA1 } from '@/data/graph/provenances/onda1';

/**
 * Modelos das linhas STO e STOTHERM. Conferidos diretamente contra as imagens-fonte
 * (image5.png = STO, image6.png = STOTHERM, dentro de
 * "Fornos Espera STO.pptx") na Onda 1, para precisão de unidade literal.
 *
 * CORREÇÃO CONCEITUAL (validação humana direta, ver provenance
 * STO_STOTHERM_LINEAGE_HUMAN_CONFIRMED): STOTHERM é o produto/base original (Hormesa Espanha); STO
 * é a versão adaptada/fabricada no Brasil pela JUNG a partir do STOTHERM. Não são sinônimos
 * perfeitos, mas compartilham a mesma linhagem/família tecnológica (`sto-stotherm`). A relação de
 * derivação por modelo específico é registrada em `Equipment.lineage` (campo genérico, não
 * exclusivo desta família) onde há contraparte documentada nas duas tabelas: sto-800↔stotherm-800,
 * sto-1200↔stotherm-1200, sto-2000↔stotherm-2000. Os modelos sto-500 e sto-3000 não têm
 * contraparte na tabela STOTHERM — sem `lineage`, para não inferir uma origem não documentada.
 *
 * As duas tabelas-fonte divergem no modelo de 2000 kg (consumo e dimensões). Essa divergência NÃO
 * é classificada automaticamente como erro — pode decorrer justamente da adaptação regional — mas
 * a causa técnica exata também não está comprovada. Por isso ambas são cadastradas como registros
 * de equipamento SEPARADOS (`sto-2000` e `stotherm-2000`), cada uma fiel à sua própria
 * tabela-fonte, sem reconciliação nem inferência de causa — ver SOURCE_CONFLICTS.md, item 2, e
 * technologies/onda1.ts (dataGaps).
 *
 * Unidades literais preservadas exatamente como aparecem em cada tabela — note que a tabela STO
 * usa "kW/h" para consumo, e a tabela STOTHERM usa "kWh/h" — são strings de unidade DIFERENTES na
 * fonte, não a mesma unidade escrita de dois jeitos, e não devem ser unificadas.
 */

function dimensions(
  provenance: (typeof PROVENANCE_ONDA1)[keyof typeof PROVENANCE_ONDA1],
  values: { A: number; B: number; C: number; E: number; F: number; G: number; H: number }
): TechnicalValue[] {
  return (Object.entries(values) as [string, number][]).map(([label, value]) => ({
    value,
    unit: 'mm',
    condition: `dimensão ${label}`,
    provenance,
  }));
}

const rawEquipments: Equipment[] = [
  // ---- Linha STO (tabela em português, image5.png) ----
  {
    id: 'sto-500',
    technologyId: 'sto-stotherm',
    modelCode: 'STO500',
    label: 'STO500',
    capacityProfile: [
      { value: 500, unit: 'kg', condition: 'capacidade de alumínio', provenance: PROVENANCE_ONDA1.STO_PPTX_CAPACITY_TABLE },
      { value: '19,5', unit: 'kW', condition: 'potência instalada', provenance: PROVENANCE_ONDA1.STO_PPTX_CAPACITY_TABLE },
      { value: '5-9', unit: 'kW/h', condition: 'consumo', provenance: PROVENANCE_ONDA1.STO_PPTX_CAPACITY_TABLE },
    ],
    dimensions: dimensions(PROVENANCE_ONDA1.STO_PPTX_CAPACITY_TABLE, { A: 400, B: 300, C: 454, E: 1500, F: 2060, G: 980, H: 1425 }),
    metals: ['aluminio'],
    processIds: [],
    benefits: [],
    options: [],
    provenance: PROVENANCE_ONDA1.STO_PPTX_CAPACITY_TABLE,
  },
  {
    id: 'sto-800',
    technologyId: 'sto-stotherm',
    modelCode: 'STO800',
    label: 'STO800',
    capacityProfile: [
      { value: 800, unit: 'kg', condition: 'capacidade de alumínio', provenance: PROVENANCE_ONDA1.STO_PPTX_CAPACITY_TABLE },
      { value: '19,5', unit: 'kW', condition: 'potência instalada', provenance: PROVENANCE_ONDA1.STO_PPTX_CAPACITY_TABLE },
      { value: '6-10', unit: 'kW/h', condition: 'consumo', provenance: PROVENANCE_ONDA1.STO_PPTX_CAPACITY_TABLE },
    ],
    dimensions: dimensions(PROVENANCE_ONDA1.STO_PPTX_CAPACITY_TABLE, { A: 490, B: 395, C: 473, E: 1580, F: 2557, G: 980, H: 1425 }),
    metals: ['aluminio'],
    processIds: [],
    benefits: [],
    options: [],
    lineage: {
      derivedFromEquipmentId: 'stotherm-800',
      relationType: 'adaptacao_regional',
      note: 'Mesma capacidade nominal (800 kg) documentada em ambas as tabelas — potência e consumo idênticos entre as duas.',
      provenance: PROVENANCE_ONDA1.STO_STOTHERM_LINEAGE_HUMAN_CONFIRMED,
    },
    provenance: PROVENANCE_ONDA1.STO_PPTX_CAPACITY_TABLE,
  },
  {
    id: 'sto-1200',
    technologyId: 'sto-stotherm',
    modelCode: 'STO1200',
    label: 'STO1200',
    capacityProfile: [
      { value: 1200, unit: 'kg', condition: 'capacidade de alumínio', provenance: PROVENANCE_ONDA1.STO_PPTX_CAPACITY_TABLE },
      { value: '19,5', unit: 'kW', condition: 'potência instalada', provenance: PROVENANCE_ONDA1.STO_PPTX_CAPACITY_TABLE },
      { value: '8-12', unit: 'kW/h', condition: 'consumo', provenance: PROVENANCE_ONDA1.STO_PPTX_CAPACITY_TABLE },
    ],
    dimensions: dimensions(PROVENANCE_ONDA1.STO_PPTX_CAPACITY_TABLE, { A: 500, B: 495, C: 473, E: 1580, F: 3057, G: 980, H: 1425 }),
    metals: ['aluminio'],
    processIds: [],
    benefits: [],
    options: [],
    lineage: {
      derivedFromEquipmentId: 'stotherm-1200',
      relationType: 'adaptacao_regional',
      note: 'Mesma capacidade nominal (1200 kg) documentada em ambas as tabelas — potência e consumo idênticos entre as duas.',
      provenance: PROVENANCE_ONDA1.STO_STOTHERM_LINEAGE_HUMAN_CONFIRMED,
    },
    provenance: PROVENANCE_ONDA1.STO_PPTX_CAPACITY_TABLE,
  },
  {
    id: 'sto-2000',
    technologyId: 'sto-stotherm',
    modelCode: 'STO2000',
    label: 'STO2000',
    capacityProfile: [
      { value: 2000, unit: 'kg', condition: 'capacidade de alumínio', provenance: PROVENANCE_ONDA1.STO_PPTX_CAPACITY_TABLE },
      { value: 39, unit: 'kW', condition: 'potência instalada', provenance: PROVENANCE_ONDA1.STO_PPTX_CAPACITY_TABLE },
      { value: '16-24', unit: 'kW/h', condition: 'consumo (fonte: tabela STO)', provenance: PROVENANCE_ONDA1.STO_PPTX_CAPACITY_TABLE },
    ],
    dimensions: dimensions(PROVENANCE_ONDA1.STO_PPTX_CAPACITY_TABLE, { A: 772, B: 695, C: 628, E: 1580, F: 3175, G: 920, H: 1425 }),
    metals: ['aluminio'],
    processIds: [],
    benefits: [],
    options: [],
    lineage: {
      derivedFromEquipmentId: 'stotherm-2000',
      relationType: 'adaptacao_regional',
      note:
        'Mesma capacidade nominal (2000 kg), mas consumo e dimensões A/C/H divergem da tabela STOTHERM ' +
        '— pode refletir a adaptação regional (ou outra causa não comprovada, ex.: tipo de quadro ' +
        'elétrico). Nenhuma das duas leituras foi ajustada para coincidir com a outra.',
      provenance: PROVENANCE_ONDA1.STO_STOTHERM_LINEAGE_HUMAN_CONFIRMED,
    },
    provenance: PROVENANCE_ONDA1.STO_PPTX_CAPACITY_TABLE,
  },
  {
    id: 'sto-3000',
    technologyId: 'sto-stotherm',
    modelCode: 'STO3000',
    label: 'STO3000',
    capacityProfile: [
      { value: 3000, unit: 'kg', condition: 'capacidade de alumínio', provenance: PROVENANCE_ONDA1.STO_PPTX_CAPACITY_TABLE },
      { value: 56, unit: 'kW', condition: 'potência instalada', provenance: PROVENANCE_ONDA1.STO_PPTX_CAPACITY_TABLE },
      { value: '25-34', unit: 'kW/h', condition: 'consumo', provenance: PROVENANCE_ONDA1.STO_PPTX_CAPACITY_TABLE },
    ],
    dimensions: dimensions(PROVENANCE_ONDA1.STO_PPTX_CAPACITY_TABLE, { A: 980, B: 695, C: 628, E: 2100, F: 3850, G: 920, H: 1700 }),
    metals: ['aluminio'],
    processIds: [],
    benefits: [],
    options: [],
    provenance: PROVENANCE_ONDA1.STO_PPTX_CAPACITY_TABLE,
  },
  // ---- Linha STOTHERM (tabela em espanhol, image6.png) — coexiste com a linha STO acima ----
  {
    id: 'stotherm-800',
    technologyId: 'sto-stotherm',
    modelCode: 'STOTHERM 800',
    label: 'STOTHERM 800',
    capacityProfile: [
      { value: 800, unit: 'kg Al', condition: 'capacidade', provenance: PROVENANCE_ONDA1.STOTHERM_PPTX_CAPACITY_TABLE },
      { value: '19.5', unit: 'kW', condition: 'potência', provenance: PROVENANCE_ONDA1.STOTHERM_PPTX_CAPACITY_TABLE },
      { value: '6-10', unit: 'kWh/h', condition: 'consumo', provenance: PROVENANCE_ONDA1.STOTHERM_PPTX_CAPACITY_TABLE },
    ],
    dimensions: dimensions(PROVENANCE_ONDA1.STOTHERM_PPTX_CAPACITY_TABLE, { A: 500, B: 400, C: 450, E: 1580, F: 2557, G: 980, H: 1425 }),
    metals: ['aluminio'],
    processIds: [],
    benefits: [],
    options: [],
    provenance: PROVENANCE_ONDA1.STOTHERM_PPTX_CAPACITY_TABLE,
  },
  {
    id: 'stotherm-1200',
    technologyId: 'sto-stotherm',
    modelCode: 'STOTHERM 1200',
    label: 'STOTHERM 1200',
    capacityProfile: [
      { value: 1200, unit: 'kg Al', condition: 'capacidade', provenance: PROVENANCE_ONDA1.STOTHERM_PPTX_CAPACITY_TABLE },
      { value: '19.5', unit: 'kW', condition: 'potência', provenance: PROVENANCE_ONDA1.STOTHERM_PPTX_CAPACITY_TABLE },
      { value: '8-12', unit: 'kWh/h', condition: 'consumo', provenance: PROVENANCE_ONDA1.STOTHERM_PPTX_CAPACITY_TABLE },
    ],
    dimensions: dimensions(PROVENANCE_ONDA1.STOTHERM_PPTX_CAPACITY_TABLE, { A: 500, B: 500, C: 450, E: 1580, F: 3057, G: 980, H: 1425 }),
    metals: ['aluminio'],
    processIds: [],
    benefits: [],
    options: [],
    provenance: PROVENANCE_ONDA1.STOTHERM_PPTX_CAPACITY_TABLE,
  },
  {
    id: 'stotherm-2000',
    technologyId: 'sto-stotherm',
    modelCode: 'STOTHERM 2000',
    label: 'STOTHERM 2000',
    capacityProfile: [
      { value: 2000, unit: 'kg Al', condition: 'capacidade', provenance: PROVENANCE_ONDA1.STOTHERM_PPTX_CAPACITY_TABLE },
      { value: 39, unit: 'kW', condition: 'potência', provenance: PROVENANCE_ONDA1.STOTHERM_PPTX_CAPACITY_TABLE },
      { value: '10-14', unit: 'kWh/h', condition: 'consumo (fonte: tabela STOTHERM — valor diverge do registrado em sto-2000 para o mesmo patamar de capacidade; ver lineage e SOURCE_CONFLICTS.md item 2, causa não comprovada)', provenance: PROVENANCE_ONDA1.STOTHERM_PPTX_CAPACITY_TABLE },
    ],
    dimensions: dimensions(PROVENANCE_ONDA1.STOTHERM_PPTX_CAPACITY_TABLE, { A: 750, B: 690, C: 620, E: 1580, F: 3175, G: 920, H: 1365 }),
    metals: ['aluminio'],
    processIds: [],
    benefits: [],
    options: [],
    provenance: PROVENANCE_ONDA1.STOTHERM_PPTX_CAPACITY_TABLE,
  },
];

export const stoEquipments: Equipment[] = rawEquipments.map((equipment) => equipmentSchema.parse(equipment));
