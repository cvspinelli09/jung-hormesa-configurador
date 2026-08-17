/**
 * IDs dos 4 modelos comerciais ativos da FMT (`Equipment.id`, ver `equipments/torre-fmt.ts`) —
 * fonte única, usada tanto pela classificação de capacidade (`fmt-classification.ts`) quanto pela
 * página dedicada FMT (`features/technology/fmt/`), para nunca divergir a lista em dois lugares.
 * Ordem = ordem de exibição (crescente por capacidade).
 */
export const FMT_ACTIVE_MODEL_IDS = [
  'torre-fmt-750-1500-tilting',
  'torre-fmt-1000-2000-tilting',
  'torre-fmt-1500-3000-tilting',
  'torre-fmt-3000-6000-tilting',
] as const;
