import { configurationSchema, type Configuration } from '@/types/graph';
import { PROVENANCE_ONDA1 } from '@/data/graph/provenances/onda1';

/**
 * Apenas 2 Configurations nesta onda, ambas mono-estágio, ambas com `evidenceBasis:
 * "documental_direta"` — representam uso real documentado de um único equipamento (permitido pela
 * salvaguarda "Configurações mono-estágio podem existir quando representam uso real documentado").
 *
 * Nenhuma Configuration multi-estágio (ex.: "Torre → Espera → Dosagem → Máquina") é criada nesta
 * onda: isso exigiria equipamento da Onda 2 (Forno Torre) ainda não modelado, e criar essa cadeia
 * por plausibilidade violaria a regra "não criar configuração composta por plausibilidade".
 *
 * FC não tem nenhuma Configuration: não há lastro documental de como o forno cadinho é implantado
 * além da categoria genérica (ver equipments/fc-crucible.ts).
 */
const rawConfigurations: Configuration[] = [
  {
    id: 'manutencao-espera-sto',
    slug: 'manutencao-espera-sto',
    label: 'Manutenção/espera de alumínio fundido — STO/STOTHERM',
    summary:
      'Uso documentado como unidade autônoma: recebe metal líquido de uma etapa de fusão anterior (não ' +
      'especificada nesta onda) e mantém o alumínio em condição de uso, "sem parar a produção".',
    stages: [
      { order: 1, label: 'Manutenção/espera de alumínio fundido', technologyId: 'sto-stotherm' },
    ],
    needIds: ['manutencao-temperatura-aluminio'],
    processIds: [],
    evidenceBasis: 'documental_direta',
    provenance: PROVENANCE_ONDA1.STO_PPTX_CAPACITY_TABLE,
  },
  {
    id: 'dosagem-thermdos-maquina',
    slug: 'dosagem-thermdos-maquina',
    label: 'Dosagem automática para máquina de fundição — Thermdos',
    summary:
      'Uso documentado como unidade autônoma de dosagem: metal líquido dosado por ar comprimido e ' +
      'transportado por tubo cerâmico ascendente até a câmara de enchimento de uma máquina de fundição ' +
      'sob pressão, ou até uma matriz de fundição por gravidade.',
    stages: [
      { order: 1, label: 'Dosagem automática de metal líquido', technologyId: 'thermdos' },
    ],
    needIds: ['dosagem-automatica-maquina'],
    processIds: ['hpdc', 'gdc'],
    evidenceBasis: 'documental_direta',
    provenance: PROVENANCE_ONDA1.THERMDOS_PDF_APPLICATION,
  },
];

export const configurationsOnda1: Configuration[] = rawConfigurations.map((configuration) =>
  configurationSchema.parse(configuration)
);
