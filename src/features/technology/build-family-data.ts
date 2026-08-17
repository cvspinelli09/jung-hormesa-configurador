import type { Equipment, Technology } from '@/types/graph';
import { getTechnologyById, getEquipmentsByTechnologyId, needs, comparisonScenarios } from '@/data/graph';
import { getTechnologyFamilyBySlug, type TechnologyFamily } from '@/data/technology-families';

export type TechnologyFamilyData = {
  family: TechnologyFamily;
  technologies: Technology[];
  equipmentsByTechId: Record<string, Equipment[]>;
  needLabels: string[];
  comparisonScenarios: typeof comparisonScenarios;
};

/**
 * Adaptador puro (sem `use client`) entre o grafo (`src/data/graph`) e o template de página de
 * tecnologia. Não inventa dado: só resolve referências (needId → Need.label) e agrupa o que já
 * existe no grafo por família.
 */
export function buildTechnologyFamilyData(slug: string): TechnologyFamilyData | null {
  const family = getTechnologyFamilyBySlug(slug);
  if (!family) return null;

  const technologies = family.technologyIds
    .map((id) => getTechnologyById(id))
    .filter((tech): tech is Technology => Boolean(tech));
  if (technologies.length === 0) return null;

  const equipmentsByTechId: Record<string, Equipment[]> = {};
  for (const tech of technologies) {
    equipmentsByTechId[tech.id] = getEquipmentsByTechnologyId(tech.id);
  }

  const needLabelSet = new Set<string>();
  for (const tech of technologies) {
    for (const needId of tech.needIds) {
      const need = needs.find((n) => n.id === needId);
      if (need) needLabelSet.add(need.label);
    }
  }

  const technologyIdSet = new Set(technologies.map((tech) => tech.id));
  const relevantComparisonScenarios = comparisonScenarios.filter((scenario) =>
    scenario.technologyIds.some((id) => technologyIdSet.has(id))
  );

  return {
    family,
    technologies,
    equipmentsByTechId,
    needLabels: Array.from(needLabelSet),
    comparisonScenarios: relevantComparisonScenarios,
  };
}
