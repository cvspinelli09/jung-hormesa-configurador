import { PROVENANCE_ONDA2 } from '@/data/graph/provenances/onda2';

/**
 * Envelope tecnológico máximo da família Forno Torre — FMT. NÃO é um modelo comercial, NÃO gera
 * ficha técnica, NÃO deve virar linha de `capacityMatrix` nem `Equipment` — existe só para
 * comunicar ao usuário até onde a tecnologia chega além dos 4 modelos padronizados ativos
 * (750/1500, 1000/2000, 1500/3000, 3000/6000, ver `equipments/torre-fmt.ts`).
 *
 * Ver TORRE_CAPABILITY_ENVELOPE_HUMAN_CONFIRMED_2026: substitui, como valor público, a leitura
 * anterior de holding "5t–30t" (TORRE_SHAFT_FURNACE_FMT_HE) — os 30t permanecem só como dataGap
 * interno pendente de validação (`technologies/onda2.ts`), nunca exibidos na interface.
 */
export const FMT_CAPABILITY_ENVELOPE = {
  maxFusionRateKgH: 5000,
  maxHoldingCapacityKg: 20000,
  maxSideWellChipsKgH: 2000,
  provenance: PROVENANCE_ONDA2.TORRE_CAPABILITY_ENVELOPE_HUMAN_CONFIRMED_2026,
} as const;
