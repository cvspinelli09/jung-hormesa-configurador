import { processSchema, type Process } from '@/types/graph';
import { PROVENANCE_ONDA1 } from '@/data/graph/provenances/onda1';

/**
 * Processos de destino citados explicitamente na Onda 1 — só os dois que o Thermdos referencia
 * diretamente ("alta flexibilidade para uso em fundição sob pressão e por gravidade"). STO e FC
 * não têm processo de destino específico documentado nesta onda — não vinculados a nenhum
 * `Process` aqui, para não presumir.
 *
 * IDs mantidos estáveis e genéricos (não prefixados por "onda1") porque Onda 2 (Torre FMT,
 * Combimelter) e Onda 3 também referenciam HPDC/GDC — ver docs/knowledge-base/TAXONOMY_CANDIDATES.md,
 * seção 6, sobre "processo de destino" ser um eixo transversal, não exclusivo de uma família.
 *
 * Regra permanente (não aplicável ainda nesta onda, registrada para as próximas): lingotamento
 * nunca se torna uma entrada própria em `Process` como solução autônoma — só pode existir como
 * `ConfigurationStage` dentro de uma `Configuration` maior, quando/se documentado.
 */
const rawProcesses: Process[] = [
  {
    id: 'hpdc',
    label: 'Fundição sob pressão (HPDC)',
    description:
      'Processo de destino citado explicitamente para o Thermdos: "alta flexibilidade para uso em ' +
      'fundição sob pressão e por gravidade" — metal dosado até a câmara de enchimento da máquina de fundição.',
    provenance: PROVENANCE_ONDA1.THERMDOS_PDF_APPLICATION,
  },
  {
    id: 'gdc',
    label: 'Fundição por gravidade (GDC)',
    description:
      'Processo de destino citado explicitamente para o Thermdos, como alternativa ao HPDC: metal dosado ' +
      'até uma matriz de gravidade.',
    provenance: PROVENANCE_ONDA1.THERMDOS_PDF_APPLICATION,
  },
];

export const processesOnda1: Process[] = rawProcesses.map((process) => processSchema.parse(process));
