import { equipmentSchema, type Equipment } from '@/types/graph';

/**
 * Forno de Indução Channel (ver technologies/onda2.ts).
 *
 * Nenhum modelo é cadastrado nesta onda: não há tabela de modelos/capacidades por potência
 * documentada como linha comercial para Channel. O único dado quantitativo com ficha completa
 * (comparativo 250kW/latão/1,5t/h) é um cenário contextual entre Coreless e Channel, registrado
 * em `comparison-scenarios/inducao.ts` (`ComparisonScenario`) — NÃO um Equipment de referência.
 *
 * Deliberadamente vazio. Não inventar tabela de modelos. Ausência de informação permanece
 * ausência — mesmo princípio já aplicado a FC (Onda 1), HORSC (Onda 2) e Coreless (Onda 2).
 */
const rawEquipments: Equipment[] = [];

export const inducaoChannelEquipments: Equipment[] = rawEquipments.map((equipment) =>
  equipmentSchema.parse(equipment)
);
