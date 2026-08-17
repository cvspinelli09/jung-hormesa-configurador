import { configurationSchema, type Configuration } from '@/types/graph';
import { PROVENANCE_ONDA2 } from '@/data/graph/provenances/onda2';

/**
 * 2 Configurations nesta onda, ambas mono-estágio, ambas `evidenceBasis: "documental_direta"` —
 * mesmo padrão já usado na Onda 1 para STO e Thermdos (salvaguarda "mono-estágio pode existir
 * quando representa uso real documentado"). Cada uma representa a própria função de fusão +
 * manutenção documentada como integrada ao equipamento, não uma cadeia de múltiplos
 * equipamentos.
 *
 * NENHUMA Configuration composta (HORSC/SH + STO, FC, Thermdos, Torre ou Indução; nem Torre +
 * Side Well + bomba de transferência) é criada nesta onda — o fato de um forno integrar fusão e
 * manutenção internamente, ou aceitar acessórios compatíveis, NÃO significa uma Configuration
 * multi-estágio; isso violaria a regra "não criar configuração composta por plausibilidade" (ver
 * docs/12_configurador_adaptativo.md e TECHNICAL_KNOWLEDGE_BASE.md seção 5). A compatibilidade
 * Torre static + Side Well + bomba fica representada como `EquipmentOption`/`requiresOptionId` em
 * `equipments/torre-fmt.ts`, não como Configuration.
 */
const rawConfigurations: Configuration[] = [
  {
    id: 'fusao-manutencao-horsc',
    slug: 'fusao-manutencao-horsc',
    label: 'Fusão e manutenção de alumínio em forno revérbero — HORSC (soleira seca)',
    summary:
      'Uso documentado como unidade autônoma: fusão e manutenção de alumínio na mesma unidade, com ' +
      'câmaras separadas para cada função, sem depender de outro forno.',
    stages: [
      { order: 1, label: 'Fusão e manutenção de alumínio (soleira seca)', technologyId: 'reverbero-horsc' },
    ],
    needIds: ['fusao-manutencao-reverbero'],
    processIds: [],
    evidenceBasis: 'documental_direta',
    provenance: PROVENANCE_ONDA2.REVERBERO_PPTX_APPLICATION,
  },
  {
    id: 'fusao-manutencao-sh-hor-sssh',
    slug: 'fusao-manutencao-sh-hor-sssh',
    label: 'Fusão e manutenção de alumínio em forno revérbero — SH / HOR-SSSH (soleira úmida)',
    summary:
      'Uso documentado como unidade autônoma: fusão e manutenção de alumínio na mesma unidade, com ' +
      'câmaras separadas para cada função; opcional Side Well amplia a matéria-prima para cavacos e ' +
      'sobras de produção.',
    stages: [
      { order: 1, label: 'Fusão e manutenção de alumínio (soleira úmida)', technologyId: 'reverbero-sh-hor-sssh' },
    ],
    needIds: ['fusao-manutencao-reverbero'],
    processIds: [],
    evidenceBasis: 'documental_direta',
    provenance: PROVENANCE_ONDA2.REVERBERO_PPTX_APPLICATION,
  },
  {
    id: 'fusao-manutencao-torre-fmt',
    slug: 'fusao-manutencao-torre-fmt',
    label: 'Fusão e manutenção de alumínio em forno de eixo — Torre FMT',
    summary:
      'Uso documentado como unidade autônoma: fusão de carga sólida (via eixo, com pré-aquecimento ' +
      'por gases de exaustão) e manutenção de alumínio em câmaras separadas, conectadas por canal ' +
      'curto, sem depender de outro forno da linha. Acessórios (Side Well) e método de retirada de ' +
      'metal (basculamento ou tapping system) variam por variante construtiva/modelo, mas não ' +
      'alteram esta Configuration para multi-estágio — ver `equipments/torre-fmt.ts`.',
    stages: [
      { order: 1, label: 'Fusão e manutenção de alumínio em forno de eixo', technologyId: 'torre-fmt' },
    ],
    needIds: ['fusao-manutencao-grande-volume-aluminio'],
    processIds: [],
    evidenceBasis: 'documental_direta',
    provenance: PROVENANCE_ONDA2.TORRE_SHAFT_FURNACE_FMT_HE,
  },
  {
    id: 'fusao-inducao-coreless',
    slug: 'fusao-inducao-coreless',
    label: 'Fusão intermitente de ligas variadas — Indução Coreless',
    summary:
      'Uso documentado como unidade autônoma de fusão: forno de indução sem núcleo, esvaziamento ' +
      'completo entre lotes, sem depender de outro forno. O sistema documentado "450kW ' +
      '2x1000kg" (ver `Technology.systemExamples`) é um arranjo técnico específico com conversor ' +
      'compartilhado entre 2 fornos idênticos — NÃO uma Configuration composta com outra ' +
      'Technology (não há cadeia Coreless→outro-equipamento documentada).',
    stages: [
      { order: 1, label: 'Fusão em forno de indução coreless', technologyId: 'inducao-coreless' },
    ],
    needIds: ['fusao-flexivel-troca-liga'],
    processIds: [],
    evidenceBasis: 'documental_direta',
    provenance: PROVENANCE_ONDA2.INDUCAO_COMPARISON_SELECTION_TABLE,
  },
  {
    id: 'fusao-inducao-channel',
    slug: 'fusao-inducao-channel',
    label: 'Fusão contínua de liga única — Indução Channel',
    summary:
      'Uso documentado como unidade autônoma de fusão: forno de indução tipo canal, operação ' +
      'contínua 24h de uma única liga, sem depender de outro forno.',
    stages: [
      { order: 1, label: 'Fusão em forno de indução channel', technologyId: 'inducao-channel' },
    ],
    needIds: ['fusao-continua-liga-unica'],
    processIds: [],
    evidenceBasis: 'documental_direta',
    provenance: PROVENANCE_ONDA2.INDUCAO_COMPARISON_SELECTION_TABLE,
  },
];

export const configurationsOnda2: Configuration[] = rawConfigurations.map((configuration) =>
  configurationSchema.parse(configuration)
);
