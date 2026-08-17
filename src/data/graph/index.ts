import { comparisonCriterionSchema, type ComparisonCriterion } from '@/types/graph';

import { needsOnda1 } from '@/data/graph/needs/onda1';
import { processesOnda1 } from '@/data/graph/processes/onda1';
import { technologiesOnda1 } from '@/data/graph/technologies/onda1';
import { stoEquipments } from '@/data/graph/equipments/sto';
import { fcCrucibleEquipments } from '@/data/graph/equipments/fc-crucible';
import { thermdosEquipments } from '@/data/graph/equipments/thermdos';
import { configurationsOnda1 } from '@/data/graph/configurations/onda1';
import { questionsOnda1 } from '@/data/graph/questions/onda1';

import { needsOnda2 } from '@/data/graph/needs/onda2';
import { technologiesOnda2 } from '@/data/graph/technologies/onda2';
import { reverberoHorscEquipments } from '@/data/graph/equipments/reverbero-horsc';
import { reverberoShEquipments } from '@/data/graph/equipments/reverbero-sh';
import { torreFmtEquipments } from '@/data/graph/equipments/torre-fmt';
import { inducaoCorelessEquipments } from '@/data/graph/equipments/inducao-coreless';
import { inducaoChannelEquipments } from '@/data/graph/equipments/inducao-channel';
import { configurationsOnda2 } from '@/data/graph/configurations/onda2';
import { questionsOnda2 } from '@/data/graph/questions/onda2';
import { inducaoComparisonScenarios } from '@/data/graph/comparison-scenarios/inducao';

/**
 * Ponto único de agregação do grafo (Fundação de Dados — Onda 1: STO/STOTHERM, FC, Thermdos;
 * Onda 2: Fornos Revérberos — HORSC / SH-HOR-SSSH; Forno Torre — FMT; Fornos por Indução —
 * Coreless / Channel. Sistemas de reciclagem e Indutherm, previstos para a Onda 3, não estão
 * incluídos aqui).
 *
 * IMPORTANTE: este módulo não é importado por nenhuma rota, componente ou pelo motor de
 * recomendação atual (`src/lib/recommender.ts`). É a fundação de dados da Fase 2
 * (docs/12_configurador_adaptativo.md), aditiva e isolada do quiz/recommender em produção.
 */

const rawComparisonCriteria: ComparisonCriterion[] = [
  { id: 'eficiencia_energetica', label: 'Eficiência energética' },
  { id: 'rendimento_metalico', label: 'Rendimento metálico' },
  { id: 'perdas_dross', label: 'Perdas / dross' },
  { id: 'produtividade', label: 'Produtividade' },
  { id: 'controle_termico', label: 'Controle térmico' },
  { id: 'automacao', label: 'Automação' },
  { id: 'integracao', label: 'Integração' },
  { id: 'manutencao', label: 'Manutenção' },
  { id: 'layout', label: 'Layout' },
  { id: 'operacao', label: 'Operação' },
];

export const comparisonCriteria: ComparisonCriterion[] = rawComparisonCriteria.map((criterion) =>
  comparisonCriterionSchema.parse(criterion)
);

export const needs = [...needsOnda1, ...needsOnda2];
export const processes = processesOnda1;
export const technologies = [...technologiesOnda1, ...technologiesOnda2];
export const equipments = [
  ...stoEquipments,
  ...fcCrucibleEquipments,
  ...thermdosEquipments,
  ...reverberoHorscEquipments,
  ...reverberoShEquipments,
  ...torreFmtEquipments,
  ...inducaoCorelessEquipments,
  ...inducaoChannelEquipments,
];
export const configurations = [...configurationsOnda1, ...configurationsOnda2];
export const contextQuestions = [...questionsOnda1, ...questionsOnda2];
export const comparisonScenarios = inducaoComparisonScenarios;

export function getTechnologyById(id: string) {
  return technologies.find((technology) => technology.id === id);
}

export function getEquipmentsByTechnologyId(technologyId: string) {
  return equipments.filter((equipment) => equipment.technologyId === technologyId);
}

export function getConfigurationsByTechnologyId(technologyId: string) {
  return configurations.filter((configuration) =>
    configuration.stages.some((stage) => stage.technologyId === technologyId)
  );
}
