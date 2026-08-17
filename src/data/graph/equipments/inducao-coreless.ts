import { equipmentSchema, type Equipment } from '@/types/graph';

/**
 * Forno de Indução Coreless (ver technologies/onda2.ts).
 *
 * Nenhum modelo é cadastrado nesta onda: não há tabela de modelos/capacidades por potência
 * documentada como linha comercial. O único dado quantitativo real ligado a um forno coreless
 * específico é o sistema "450kW 2x1000kg" (`450kW 2x1000kg Sample Layouts.pdf`) — registrado
 * como `Technology.systemExamples` (arranjo técnico documentado), NÃO como Equipment comercial,
 * por instrução explícita de validação humana: "ICS" não é fabricante nem modelo comercial, e o
 * layout deve ser lido como evidência técnica de sistema/configuração, não catálogo de produto.
 *
 * O cenário comparativo Coreless×Channel (250kW, latão, 1,5t/h) também NÃO gera Equipment — é
 * comparação contextual entre Technologies, registrada em
 * `comparison-scenarios/inducao.ts` (`ComparisonScenario`).
 *
 * Deliberadamente vazio. Não inventar tabela de modelos, não criar Equipment "ICS1000" nem
 * Equipment de referência a partir do cenário comparativo. Ausência de informação permanece
 * ausência — mesmo princípio já aplicado a FC (Onda 1) e HORSC (Onda 2).
 */
const rawEquipments: Equipment[] = [];

export const inducaoCorelessEquipments: Equipment[] = rawEquipments.map((equipment) =>
  equipmentSchema.parse(equipment)
);
