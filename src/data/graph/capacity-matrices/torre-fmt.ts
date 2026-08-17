import { capacityMatrixOptionSchema, type CapacityMatrixOption, type TechnicalValue } from '@/types/graph';
import { PROVENANCE_ONDA2 } from '@/data/graph/provenances/onda2';

/**
 * Matriz completa de combinações homologadas da linha Forno Torre — FMT (documentada nos
 * desenhos técnicos "Kippofen Abmaße-0000" [tilting] e "ZSB-Standofen-0000" [static]).
 *
 * NÃO transforma cada combinação em um `Equipment` conceitualmente independente. A modelagem
 * oficial da linha continua sendo: Technology "torre-fmt", variantes construtivas "tilting"/
 * "static" (ver `Equipment.constructionVariant`). Cada item aqui é uma OPÇÃO DE CAPACIDADE
 * homologada (par taxa de fusão × capacidade de manutenção), com suas dimensões físicas — nunca
 * potência, consumo, temperatura, queimadores ou rendimento, que só existem para as 2
 * combinações com ficha técnica comercial completa (ver `equipmentId` abaixo e
 * `equipments/torre-fmt.ts`).
 *
 * 12 combinações da variante TILTING (Kippofen) + 13 combinações da variante STATIC
 * (ZSB-Standofen) = 25 no total. Nenhuma faixa intermediária é inventada — só as combinações
 * literalmente presentes nas tabelas-fonte.
 */

type CapacityRow = {
  fusao: number; // kg/h
  manutencao: number; // kg
  A: number;
  B: number;
  C: number;
  D: number;
  E: number;
  F: number; // ø, mm
  equipmentId?: string;
};

// Fonte: material/FORNO TORRE/Kippofen Abmaße-0000_TILTING MODELS.PDF
const tiltingRows: CapacityRow[] = [
  { fusao: 750, manutencao: 1500, A: 7190, B: 3475, C: 2940, D: 750, E: 5958, F: 500, equipmentId: 'torre-fmt-750-1500-tilting' },
  { fusao: 1000, manutencao: 1500, A: 7190, B: 3475, C: 2940, D: 750, E: 5958, F: 560 },
  { fusao: 1000, manutencao: 2000, A: 7190, B: 3795, C: 3260, D: 750, E: 5958, F: 560, equipmentId: 'torre-fmt-1000-2000-tilting' },
  { fusao: 1500, manutencao: 2000, A: 7190, B: 3995, C: 3460, D: 750, E: 5958, F: 630 },
  { fusao: 1500, manutencao: 3000, A: 7190, B: 4525, C: 3990, D: 750, E: 5958, F: 630, equipmentId: 'torre-fmt-1500-3000-tilting' },
  { fusao: 2000, manutencao: 1500, A: 7190, B: 3675, C: 3140, D: 950, E: 6158, F: 710 },
  { fusao: 2000, manutencao: 3000, A: 7190, B: 4525, C: 3990, D: 950, E: 6158, F: 710 },
  { fusao: 2000, manutencao: 4000, A: 7190, B: 5495, C: 4960, D: 950, E: 6158, F: 710 },
  { fusao: 2500, manutencao: 4000, A: 7190, B: 6245, C: 5710, D: 1100, E: 6308, F: 800 },
  { fusao: 3000, manutencao: 4000, A: 7190, B: 5495, C: 4960, D: 1100, E: 6308, F: 800 },
  { fusao: 3000, manutencao: 6000, A: 7190, B: 6645, C: 6110, D: 1100, E: 6308, F: 800, equipmentId: 'torre-fmt-3000-6000-tilting' },
  { fusao: 4000, manutencao: 6000, A: 7190, B: 7045, C: 6510, D: 1100, E: 6308, F: 900 },
];

// Fonte: material/FORNO TORRE/ZSB-Standofen-0000_STATIC FURNACES.pdf
const staticRows: CapacityRow[] = [
  { fusao: 750, manutencao: 1500, A: 3555, B: 3220, C: 2900, D: 750, E: 6554.5, F: 500 },
  { fusao: 1000, manutencao: 1500, A: 3555, B: 3220, C: 2900, D: 750, E: 6554.5, F: 560 },
  { fusao: 1000, manutencao: 2000, A: 3555, B: 3490, C: 3170, D: 750, E: 6554.5, F: 560 },
  { fusao: 1500, manutencao: 2000, A: 3555, B: 3690, C: 3370, D: 750, E: 6554.5, F: 630 },
  { fusao: 1500, manutencao: 3000, A: 3555, B: 4270, C: 3950, D: 750, E: 6554.5, F: 630, equipmentId: 'torre-fmt-1500-3000-static' },
  { fusao: 2000, manutencao: 1500, A: 3555, B: 3420, C: 3100, D: 950, E: 6754.5, F: 710 },
  { fusao: 2000, manutencao: 3000, A: 3555, B: 4240, C: 3920, D: 950, E: 6754.5, F: 710 },
  { fusao: 2000, manutencao: 4000, A: 3555, B: 4790, C: 4470, D: 950, E: 6754.5, F: 710 },
  { fusao: 2000, manutencao: 6000, A: 3555, B: 5890, C: 5570, D: 950, E: 6754.5, F: 710 },
  { fusao: 2500, manutencao: 4000, A: 3555, B: 5190, C: 4870, D: 1100, E: 6904.5, F: 800 },
  { fusao: 3000, manutencao: 4000, A: 3555, B: 5280, C: 4960, D: 1100, E: 6904.5, F: 800 },
  { fusao: 3000, manutencao: 6000, A: 3555, B: 6110, C: 5790, D: 1100, E: 6904.5, F: 800, equipmentId: 'torre-fmt-3000-6000-static' },
  { fusao: 4000, manutencao: 6000, A: 3555, B: 6690, C: 6370, D: 1100, E: 6904.5, F: 900 },
];

function toDimensions(
  provenance: (typeof PROVENANCE_ONDA2)[keyof typeof PROVENANCE_ONDA2],
  row: CapacityRow
): TechnicalValue[] {
  const { A, B, C, D, E, F } = row;
  return (Object.entries({ A, B, C, D, E, F }) as [string, number][]).map(([label, value]) => ({
    value,
    unit: label === 'F' ? 'mm (ø)' : 'mm',
    condition: `dimensão ${label}`,
    provenance,
  }));
}

function toMatrixOption(
  row: CapacityRow,
  constructionVariant: 'tilting' | 'static',
  provenance: (typeof PROVENANCE_ONDA2)[keyof typeof PROVENANCE_ONDA2]
): CapacityMatrixOption {
  return {
    id: `torre-fmt-capacity-${row.fusao}-${row.manutencao}-${constructionVariant}`,
    label: `${row.fusao} kg/h / ${row.manutencao} kg (${constructionVariant})`,
    constructionVariant,
    capacityProfile: [
      { value: row.fusao, unit: 'kg/h', condition: 'taxa de fusão', provenance },
      { value: row.manutencao, unit: 'kg', condition: 'capacidade de manutenção', provenance },
    ],
    dimensions: toDimensions(provenance, row),
    equipmentId: row.equipmentId,
    dataGaps: row.equipmentId
      ? []
      : [
          {
            description:
              'Combinação documentada apenas por dimensão (desenho técnico) — sem ficha técnica ' +
              'comercial (potência, consumo, temperatura, queimadores, rendimento) específica para ' +
              'esta combinação exata. Não presumir valores a partir de outras combinações da matriz.',
          },
        ],
    provenance,
  };
}

const rawCapacityMatrix: CapacityMatrixOption[] = [
  ...tiltingRows.map((row) => toMatrixOption(row, 'tilting', PROVENANCE_ONDA2.TORRE_KIPPOFEN_TILTING_DIMENSIONS)),
  ...staticRows.map((row) => toMatrixOption(row, 'static', PROVENANCE_ONDA2.TORRE_ZSB_STATIC_DIMENSIONS)),
];

export const torreFmtCapacityMatrix: CapacityMatrixOption[] = rawCapacityMatrix.map((option) =>
  capacityMatrixOptionSchema.parse(option)
);
