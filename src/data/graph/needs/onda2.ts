import { needSchema, type Need } from '@/types/graph';
import { PROVENANCE_ONDA2 } from '@/data/graph/provenances/onda2';

/**
 * Necessidades operacionais seguras da Onda 2 — ESCOPO: Fornos Revérberos (HORSC / SH-HOR-SSSH),
 * Forno Torre (FMT) e Fornos por Indução (Coreless/Channel). Mesmo princípio da Onda 1: `provenance` fica de fora de propósito na maioria dos
 * casos (Need é categorização própria, não citação — a proveniência do fato mora na
 * Technology/Equipment relacionados). Única exceção nesta onda: a nota sobre HOR-SH abaixo, que
 * tem provenance própria por ser uma citação direta de validação humana, não uma categorização.
 *
 * Não vinculado a HPDC/GDC automaticamente — nenhum documento lido desta família cita esses
 * processos de destino (diferente do Thermdos, na Onda 1). A necessidade de pirorrefino/fusão de
 * cobre NÃO é cadastrada aqui: o único documento de cobre lido (`HORMESA_PIROREFINACION.pdf`)
 * descreve forno rotativo, não revérbero — não há enquadramento documental suficiente para uma
 * Need própria de cobre em revérbero nesta onda (ver benefits/dataGaps em technologies/onda2.ts).
 *
 * NOTA SOBRE HOR-SH: registrada aqui, no nível de família/Need compartilhado por HORSC e SH/
 * HOR-SSSH, e não em `dataGaps` de nenhuma das duas Technologies — colocá-la em uma Technology
 * específica implicaria uma associação (HOR-SH ~ HORSC, ou HOR-SH ~ SH/HOR-SSSH) que não está
 * comprovada. Este é o nível mais neutro já existente no schema para uma nomenclatura de família
 * ainda não resolvida.
 */
const rawNeeds: Need[] = [
  {
    id: 'fusao-manutencao-reverbero',
    label: 'Fusão e manutenção de alumínio em forno revérbero',
    description:
      'Fundir e manter alumínio (lingotes, sucatas e retornos) na mesma unidade, com câmaras ' +
      'separadas para cada função, em forno revérbero de soleira seca (HORSC) ou soleira úmida ' +
      '(SH/HOR-SSSH). NOTA DE FAMÍLIA (nível neutro, não associada a nenhuma das duas variantes ' +
      'específicas): "HOR-SH" é uma nomenclatura documental mencionada em validação humana direta, ' +
      'ainda não localizada em detalhe no corpus já lido. Mantida como nomenclatura em aberto — ' +
      'nenhuma relação com HORSC ou com SH/HOR-SSSH foi inferida, e não foi criada Technology nem ' +
      'Equipment para ela.',
    relatedProcessIds: [],
    relatedTechnologyIds: ['reverbero-horsc', 'reverbero-sh-hor-sssh'],
    provenance: PROVENANCE_ONDA2.REVERBERO_TAXONOMY_HUMAN_CONFIRMED,
  },
  {
    id: 'fusao-manutencao-grande-volume-aluminio',
    label: 'Fusão e manutenção de grande volume de alumínio em forno de eixo',
    description:
      'Fundir carga sólida (lingotes, sucatas, cavacos via acessório) e manter o alumínio fundido ' +
      'em câmara de manutenção separada, conectada por canal curto, num forno de eixo (shaft ' +
      'melting furnace) de grande volume — variantes construtivas basculante (tilting) ou estática ' +
      '(static). Não vinculada a HPDC/GDC automaticamente: nenhum documento lido cita esses ' +
      'processos de destino nominalmente para esta família (diferente do Thermdos, na Onda 1) — a ' +
      'associação "alimentar injetora HPDC" aparece apenas como leitura indireta/genérica em ' +
      '`docs/knowledge-base/TAXONOMY_CANDIDATES.md`, não como citação direta da fonte.',
    relatedProcessIds: [],
    relatedTechnologyIds: ['torre-fmt'],
  },
  {
    id: 'fusao-flexivel-troca-liga',
    label: 'Fusão flexível com troca frequente de liga',
    description:
      'Fundir variedades de ligas de forma intermitente, com necessidade de esvaziamento completo ' +
      'entre trocas de liga — documentado como o uso indicado para forno de indução Coreless.',
    relatedProcessIds: [],
    relatedTechnologyIds: ['inducao-coreless'],
  },
  {
    id: 'fusao-continua-liga-unica',
    label: 'Fusão contínua de liga única em alto volume',
    description:
      'Fundir uma única liga em regime contínuo (24h, incluindo manutenção em fins de semana), ' +
      'sem troca frequente de liga — documentado como o uso indicado para forno de indução ' +
      'Channel; troca de liga é difícil nesta tecnologia (requer "wash heat").',
    relatedProcessIds: [],
    relatedTechnologyIds: ['inducao-channel'],
  },
  {
    id: 'controle-metalurgico-inducao',
    label: 'Controle metalúrgico por indução (agitação e homogeneidade do banho)',
    description:
      'Agitação eletromagnética do banho gerada pela própria força eletrodinâmica da bobina de ' +
      'indução, favorecendo homogeneidade de liga e absorção mais eficiente de adições — princípio ' +
      'físico comum às duas tecnologias de indução (Coreless e Channel), com intensidade que varia ' +
      'com densidade de potência e frequência.',
    relatedProcessIds: [],
    relatedTechnologyIds: ['inducao-coreless', 'inducao-channel'],
  },
];

export const needsOnda2: Need[] = rawNeeds.map((need) => needSchema.parse(need));
