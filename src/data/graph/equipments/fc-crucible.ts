import { equipmentSchema, type Equipment } from '@/types/graph';

/**
 * Forno a Cadinho (FC) — família PARCIALMENTE DOCUMENTADA (ver technologies/onda1.ts).
 *
 * Nenhum modelo é cadastrado nesta onda: o único documento lido até agora (`HORMESA_2024.pdf`)
 * cita a categoria "forno cadinho (crucible furnace): estacionário ou basculante, a gás ou
 * elétrico" dentro de uma lista institucional de tecnologias mencionadas mas não detalhadas —
 * sem tabela de modelo, capacidade, dimensão ou fabricante específico.
 *
 * Deliberadamente vazio. Não inventar tabela de modelos, não extrapolar capacidades a partir de
 * outras famílias (STO, Thermdos), não preencher campos fictícios para "completar" o schema.
 * Ausência de informação permanece ausência — ver docs/knowledge-base/TAXONOMY_CANDIDATES.md e
 * docs/knowledge-base/MATERIAL_CORPUS_MAP.md (candidatos ainda não lidos: `OFERTAS/OFERTAS
 * RAIZ/FC Elétrico basculante hidráulico.odt`, `FC Elétrico fixo - Alumínio.odt`, `FC HORCB a gás
 * basculante.odt`, `FC DUAS BICAS GENERICO.pdf` — templates genéricos que poderiam, se lidos e
 * validados numa etapa futura, sustentar o cadastro de modelos reais).
 */
const rawEquipments: Equipment[] = [];

export const fcCrucibleEquipments: Equipment[] = rawEquipments.map((equipment) => equipmentSchema.parse(equipment));
