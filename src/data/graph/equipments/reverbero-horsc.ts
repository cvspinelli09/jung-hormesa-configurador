import { equipmentSchema, type Equipment } from '@/types/graph';

/**
 * Forno Revérbero de Soleira Seca — HORSC (ver technologies/onda2.ts).
 *
 * Nenhum modelo é cadastrado nesta onda: os documentos lidos até agora identificam HORSC como
 * identidade de variante/família (fusão + câmara de manutenção, soleira seca — ver
 * `docs/knowledge-base/TECHNICAL_KNOWLEDGE_BASE.md`, seção 5, e a menção institucional em
 * `HORMESA_2024.pdf` como "double chamber furnace"), mas nenhuma tabela de modelo, capacidade,
 * dimensão ou consumo específica de HORSC foi localizada. A tabela de modelos existente no
 * catálogo-fonte (SHO.6, SH1.0, SH2.0, SH3.0, SH6.0) pertence à variante de soleira úmida — ver
 * `equipments/reverbero-sh.ts` — e não é reaproveitada aqui por plausibilidade.
 *
 * Deliberadamente vazio. Não inventar tabela de modelos, não extrapolar capacidades a partir da
 * tabela SH, não preencher campos fictícios para "completar" o schema. Ausência de informação
 * permanece ausência — mesmo princípio já aplicado a FC na Onda 1
 * (`equipments/fc-crucible.ts`).
 */
const rawEquipments: Equipment[] = [];

export const reverberoHorscEquipments: Equipment[] = rawEquipments.map((equipment) =>
  equipmentSchema.parse(equipment)
);
