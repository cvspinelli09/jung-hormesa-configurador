import { torreFmtEquipments } from '@/data/graph/equipments/torre-fmt';
import { FMT_CAPABILITY_ENVELOPE } from '@/data/graph/fmt-capability-envelope';
import { FMT_ACTIVE_MODEL_IDS } from '@/data/graph/fmt-active-models';

/**
 * Classificação pura e determinística de uma necessidade de capacidade FMT — NÃO é um
 * recomendador (não decide se a FMT é adequada; isso continua sendo papel do diagnóstico/futuro
 * recomendador generalizado). Só reconhece, uma vez que a FMT já está sendo considerada:
 *
 * - `standard-model`: a necessidade cabe em algum dos 4 modelos comerciais ativos (750/1500,
 *   1000/2000, 1500/3000, 3000/6000 — lidos diretamente de `torreFmtEquipments`, nunca duplicados
 *   aqui como números soltos).
 * - `special-configuration`: excede os modelos padronizados mas permanece dentro do envelope
 *   tecnológico conhecido da família (`FMT_CAPABILITY_ENVELOPE`) — nunca gera nome de modelo novo.
 * - `beyond-envelope`: excede até o envelope máximo conhecido — fora do que pode ser comunicado
 *   com segurança nesta etapa.
 */
export type FmtCapacityClassification = 'standard-model' | 'special-configuration' | 'beyond-envelope';

export type FmtCapacityRequest = {
  fusionRateKgH: number;
  holdingCapacityKg: number;
  /** Presente só quando a aplicação envolve fusão/processamento de cavacos via side well. */
  chipRateKgH?: number;
};

function getActiveModelCapacities() {
  return FMT_ACTIVE_MODEL_IDS.map((id) => {
    const equipment = torreFmtEquipments.find((eq) => eq.id === id);
    const fusion = Number(equipment?.capacityProfile.find((v) => v.condition === 'taxa de fusão')?.value);
    const holding = Number(equipment?.capacityProfile.find((v) => v.condition === 'capacidade (manutenção)')?.value);
    return { id, fusion, holding };
  });
}

export function classifyFmtCapacity(request: FmtCapacityRequest): FmtCapacityClassification {
  const { fusionRateKgH, holdingCapacityKg, chipRateKgH } = request;

  const withinEnvelope =
    fusionRateKgH <= FMT_CAPABILITY_ENVELOPE.maxFusionRateKgH &&
    holdingCapacityKg <= FMT_CAPABILITY_ENVELOPE.maxHoldingCapacityKg &&
    (chipRateKgH === undefined || chipRateKgH <= FMT_CAPABILITY_ENVELOPE.maxSideWellChipsKgH);

  if (!withinEnvelope) return 'beyond-envelope';

  const models = getActiveModelCapacities();
  const matchesStandardModel = models.some(
    (model) => fusionRateKgH <= model.fusion && holdingCapacityKg <= model.holding
  );

  // Necessidade de side well para cavacos não é opção documentada em nenhum dos 4 Equipment
  // ativos — mesmo cabendo em fusão/holding de um modelo padronizado, isso torna a aplicação uma
  // configuração especial (não força criação de modelo novo, só muda a classificação).
  if (matchesStandardModel && chipRateKgH === undefined) return 'standard-model';

  return 'special-configuration';
}
