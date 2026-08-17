import { torreFmtEquipments } from '@/data/graph/equipments/torre-fmt';
import { FMT_ACTIVE_MODEL_IDS } from '@/data/graph/fmt-active-models';
import type { Equipment, TechnicalValue } from '@/types/graph';

/**
 * Leitura tolerante do `capacityProfile` de um Equipment FMT — os `condition` são texto livre da
 * fonte (nunca normalizados, ver nota de metrologia em `types/graph.ts`) e variam ligeiramente
 * entre os modelos mais antigos (cotações reais) e os mais novos (planilha/proposta Honda). Por
 * isso a busca é por substring/unidade, nunca por igualdade estrita de string.
 */
function bySubstring(profile: TechnicalValue[], substring: string) {
  return profile.find((value) => (value.condition ?? '').toLowerCase().includes(substring));
}

function byUnit(profile: TechnicalValue[], unit: string) {
  return profile.find((value) => value.unit === unit);
}

export type FmtModelSpecs = {
  equipment: Equipment;
  fusionRate?: TechnicalValue;
  holdingCapacity?: TechnicalValue;
  meltEfficiency?: TechnicalValue;
  bathTemperature?: TechnicalValue;
  totalBurnerPower?: TechnicalValue;
  installedPower?: TechnicalValue;
  tappingHeight?: TechnicalValue;
  weight?: TechnicalValue;
  noiseLevel?: TechnicalValue;
  loadingUnitDescription?: string;
  dischargeLabel?: string;
};

export function getFmtModelSpecs(equipment: Equipment): FmtModelSpecs {
  const profile = equipment.capacityProfile;
  return {
    equipment,
    fusionRate: bySubstring(profile, 'taxa de fusão'),
    holdingCapacity: bySubstring(profile, 'capacidade (manutenção)'),
    meltEfficiency: bySubstring(profile, 'rendimento metálico'),
    bathTemperature: bySubstring(profile, 'temperatura do banho'),
    totalBurnerPower: bySubstring(profile, 'potência total de queimadores'),
    installedPower: byUnit(profile, 'kVA'),
    tappingHeight: bySubstring(profile, 'altura de vazamento'),
    weight: byUnit(profile, 't'),
    noiseLevel: bySubstring(profile, 'nível de ruído'),
    loadingUnitDescription: equipment.options.find((option) => option.id.includes('loading-unit'))?.description,
    dischargeLabel: equipment.options.find((option) => option.kind === 'discharge_method')?.label,
  };
}

/** Os 4 modelos comerciais ativos, na ordem de exibição definida em `FMT_ACTIVE_MODEL_IDS`. */
export function getFmtActiveModels(): FmtModelSpecs[] {
  return FMT_ACTIVE_MODEL_IDS.map((id) => torreFmtEquipments.find((equipment) => equipment.id === id))
    .filter((equipment): equipment is Equipment => Boolean(equipment))
    .map(getFmtModelSpecs);
}
