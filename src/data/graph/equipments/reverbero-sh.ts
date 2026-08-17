import { equipmentSchema, type Equipment } from '@/types/graph';
import { PROVENANCE_ONDA2 } from '@/data/graph/provenances/onda2';

/**
 * Modelos da linha SH / HOR-SSSH (soleira úmida) — tabela única, fonte:
 * `Fornos Revérberos.pptx`/`.pdf`, slide 3 / página 2 (ver PROVENANCE_ONDA2.REVERBERO_PPTX_MODEL_TABLE).
 *
 * SHO.6 é mantido com grafia literal da fonte (não normalizado para "SH0.6" nem para "SHO 0.6") e
 * NÃO é reconciliado automaticamente com a família SH — cadastrado como registro próprio, sem
 * `lineage` (a relação entre SHO.6 e SH1.0-SH6.0 não está comprovada; ver
 * docs/knowledge-base/TECHNICAL_KNOWLEDGE_BASE.md, seção 5).
 *
 * Nenhum modelo desta tabela tem dado quantitativo de cobre — todos os valores documentados são
 * "kg Al" / "kg Al/h" (alumínio), conforme a própria tabela-fonte. A aplicação em cobre, quando
 * citada, fica no nível de Technology (ver technologies/onda2.ts), nunca misturada aos valores
 * numéricos por modelo.
 */
const rawEquipments: Equipment[] = [
  {
    id: 'reverbero-sh0.6',
    technologyId: 'reverbero-sh-hor-sssh',
    modelCode: 'SHO.6',
    label: 'SHO.6',
    capacityProfile: [
      { value: 600, unit: 'kg Al', condition: 'capacidade', provenance: PROVENANCE_ONDA2.REVERBERO_PPTX_MODEL_TABLE },
      { value: 200, unit: 'kg Al/h', condition: 'produção', provenance: PROVENANCE_ONDA2.REVERBERO_PPTX_MODEL_TABLE },
      { value: '1×300', unit: 'kW', condition: 'potência', provenance: PROVENANCE_ONDA2.REVERBERO_PPTX_MODEL_TABLE },
    ],
    dimensions: [],
    metals: ['aluminio'],
    processIds: [],
    benefits: [],
    options: [],
    provenance: PROVENANCE_ONDA2.REVERBERO_PPTX_MODEL_TABLE,
  },
  {
    id: 'reverbero-sh1.0',
    technologyId: 'reverbero-sh-hor-sssh',
    modelCode: 'SH1.0',
    label: 'SH1.0',
    capacityProfile: [
      { value: 1000, unit: 'kg Al', condition: 'capacidade', provenance: PROVENANCE_ONDA2.REVERBERO_PPTX_MODEL_TABLE },
      { value: 350, unit: 'kg Al/h', condition: 'produção', provenance: PROVENANCE_ONDA2.REVERBERO_PPTX_MODEL_TABLE },
      { value: '1×400', unit: 'kW', condition: 'potência', provenance: PROVENANCE_ONDA2.REVERBERO_PPTX_MODEL_TABLE },
    ],
    dimensions: [],
    metals: ['aluminio'],
    processIds: [],
    benefits: [],
    options: [],
    provenance: PROVENANCE_ONDA2.REVERBERO_PPTX_MODEL_TABLE,
  },
  {
    id: 'reverbero-sh2.0',
    technologyId: 'reverbero-sh-hor-sssh',
    modelCode: 'SH2.0',
    label: 'SH2.0',
    capacityProfile: [
      { value: 2000, unit: 'kg Al', condition: 'capacidade', provenance: PROVENANCE_ONDA2.REVERBERO_PPTX_MODEL_TABLE },
      { value: 750, unit: 'kg Al/h', condition: 'produção', provenance: PROVENANCE_ONDA2.REVERBERO_PPTX_MODEL_TABLE },
      { value: '2×400', unit: 'kW', condition: 'potência', provenance: PROVENANCE_ONDA2.REVERBERO_PPTX_MODEL_TABLE },
    ],
    dimensions: [],
    metals: ['aluminio'],
    processIds: [],
    benefits: [],
    options: [],
    provenance: PROVENANCE_ONDA2.REVERBERO_PPTX_MODEL_TABLE,
  },
  {
    id: 'reverbero-sh3.0',
    technologyId: 'reverbero-sh-hor-sssh',
    modelCode: 'SH3.0',
    label: 'SH3.0',
    capacityProfile: [
      { value: 3000, unit: 'kg Al', condition: 'capacidade', provenance: PROVENANCE_ONDA2.REVERBERO_PPTX_MODEL_TABLE },
      { value: 1000, unit: 'kg Al/h', condition: 'produção', provenance: PROVENANCE_ONDA2.REVERBERO_PPTX_MODEL_TABLE },
      { value: '2×400', unit: 'kW', condition: 'potência', provenance: PROVENANCE_ONDA2.REVERBERO_PPTX_MODEL_TABLE },
    ],
    dimensions: [],
    metals: ['aluminio'],
    processIds: [],
    benefits: [],
    options: [],
    provenance: PROVENANCE_ONDA2.REVERBERO_PPTX_MODEL_TABLE,
  },
  {
    id: 'reverbero-sh6.0',
    technologyId: 'reverbero-sh-hor-sssh',
    modelCode: 'SH6.0',
    label: 'SH6.0',
    capacityProfile: [
      { value: 6000, unit: 'kg Al', condition: 'capacidade', provenance: PROVENANCE_ONDA2.REVERBERO_PPTX_MODEL_TABLE },
      { value: 2000, unit: 'kg Al/h', condition: 'produção', provenance: PROVENANCE_ONDA2.REVERBERO_PPTX_MODEL_TABLE },
      { value: '2×800', unit: 'kW', condition: 'potência', provenance: PROVENANCE_ONDA2.REVERBERO_PPTX_MODEL_TABLE },
    ],
    dimensions: [],
    metals: ['aluminio'],
    processIds: [],
    benefits: [],
    options: [],
    provenance: PROVENANCE_ONDA2.REVERBERO_PPTX_MODEL_TABLE,
  },
];

export const reverberoShEquipments: Equipment[] = rawEquipments.map((equipment) =>
  equipmentSchema.parse(equipment)
);
