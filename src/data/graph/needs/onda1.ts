import { needSchema, type Need } from '@/types/graph';

/**
 * Necessidades operacionais seguras da Onda 1 — fraseado literal dos exemplos aprovados no
 * briefing (evitar afirmação absoluta: nada de "zero oxidação", "sem perda", "rendimento total").
 * `provenance` fica de fora aqui de propósito: Need é uma categorização própria (agrupa uma
 * aplicação já documentada por tecnologia), não uma citação — a proveniência do fato em si mora
 * na Technology/Equipment relacionados.
 */
const rawNeeds: Need[] = [
  {
    id: 'manutencao-temperatura-aluminio',
    label: 'Manutenção de temperatura do alumínio',
    description:
      'Manter alumínio já fundido em condição de uso, recebendo metal líquido de uma etapa de fusão ' +
      'anterior, sem parar a produção.',
    relatedProcessIds: [],
    relatedTechnologyIds: ['sto-stotherm'],
  },
  {
    id: 'dosagem-automatica-maquina',
    label: 'Dosagem automática para máquina',
    description:
      'Dosar metal líquido de forma automatizada até a câmara de enchimento de uma máquina de fundição ' +
      'sob pressão ou até uma matriz de fundição por gravidade.',
    relatedProcessIds: ['hpdc', 'gdc'],
    relatedTechnologyIds: ['thermdos'],
  },
  {
    id: 'fusao-espera-flexivel-cadinho',
    label: 'Fusão/espera flexível em cadinho',
    description:
      'Fusão ou manutenção de metal em forno tipo cadinho, em configuração estacionária ou basculante, ' +
      'a gás ou elétrica.',
    relatedProcessIds: [],
    relatedTechnologyIds: ['fc-forno-cadinho'],
  },
];

export const needsOnda1: Need[] = rawNeeds.map((need) => needSchema.parse(need));
