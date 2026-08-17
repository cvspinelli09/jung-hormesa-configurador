import { technologySchema, type Technology } from '@/types/graph';
import { PROVENANCE_ONDA1 } from '@/data/graph/provenances/onda1';

/**
 * As 3 tecnologias da Onda 1. Todas `kind: 'portfolio'` — nenhuma tecnologia de referência
 * (concorrente/legado) é modelada nesta onda; isso só entra quando a Etapa "Comparar" for
 * implementada, e nunca com marca real (ver docs/12_configurador_adaptativo.md, invariante 4).
 *
 * IMPORTANTE — retrofit: a ficha-fonte do Thermdos documenta uma oferta de "atualização de
 * fornos de dosagem antigos" (Serviços, ver TECHNICAL_KNOWLEDGE_BASE.md §7, seção RELAÇÕES).
 * Deliberadamente NÃO modelada aqui como benefício/serviço de portfólio — Jung-Hormesa não
 * oferece retrofit/reforma de forno existente (salvaguarda obrigatória do briefing da Fundação
 * de Dados). Se uma oferta de modernização precisar ser representada no futuro, deve ser como
 * "substituição por equipamento novo" ou "integração de equipamento novo", nunca como reforma.
 */
const rawTechnologies: Technology[] = [
  {
    id: 'sto-stotherm',
    slug: 'sto-stotherm',
    kind: 'portfolio',
    label: 'Forno de Espera / Manutenção — STO / STOTHERM',
    summary:
      'Forno de manutenção/espera de alumínio já fundido — recebe metal líquido de uma etapa de fusão ' +
      'anterior (não documentada nesta onda) e mantém condição de uso sem parar a produção. ' +
      'STOTHERM é o produto/base original (Hormesa Espanha); STO é a versão adaptada/fabricada no ' +
      'Brasil pela JUNG a partir do STOTHERM — mesma linhagem tecnológica, não sinônimos perfeitos e ' +
      'não famílias independentes (validação humana direta, ver provenance ' +
      'STO_STOTHERM_LINEAGE_HUMAN_CONFIRMED). A relação de derivação entre modelos específicos está ' +
      'em `Equipment.lineage`, quando comprovada. Proteção de carga/descarga (cercas, barreiras de ' +
      'luz) não vem de série — depende de análise específica do processo do cliente, conforme o ' +
      'próprio catálogo declara.',
    manufacturer: { name: 'HORMESA (Hornos y Metales S.A.)', role: 'fabricante', country: 'Espanha' },
    partner: { name: 'Jung-Hormesa', role: 'parceiro_distribuidor', country: 'Brasil' },
    needIds: ['manutencao-temperatura-aluminio'],
    processIds: [],
    benefits: [
      {
        kind: 'declared_benefit',
        label: 'Controlador de temperatura automático com mostrador digital e sistema PID',
        provenance: PROVENANCE_ONDA1.STO_PPTX_BENEFITS_NORMS,
      },
      {
        kind: 'declared_benefit',
        label: 'Resistências acionadas por Relé de Estado Sólido (RES) para melhor desempenho',
        provenance: PROVENANCE_ONDA1.STO_PPTX_BENEFITS_NORMS,
      },
      {
        kind: 'declared_benefit',
        label: 'Refratário importado não molhável, evitando aderência do alumínio',
        provenance: PROVENANCE_ONDA1.STO_PPTX_BENEFITS_NORMS,
      },
      {
        kind: 'declared_benefit',
        label: 'Abastecimento do forno com metal líquido sem parar a produção',
        provenance: PROVENANCE_ONDA1.STO_PPTX_BENEFITS_NORMS,
      },
      {
        kind: 'technical_data',
        label:
          'Atende às normas NR10, NR12, NR14, NBR 5410, ABNT NBR 14153, NBR 13759, ISO 12100 ' +
          '(adequação aos requisitos básicos de NR10/NR12 prevista; cercas/barreiras de luz não incluídas de série)',
        provenance: PROVENANCE_ONDA1.STO_PPTX_BENEFITS_NORMS,
      },
      {
        kind: 'commercial_claim',
        label: '"Melhor qualidade de alumínio e produto final" — alegação qualitativa, sem métrica associada na fonte',
        provenance: PROVENANCE_ONDA1.STO_PPTX_BENEFITS_NORMS,
      },
      {
        kind: 'commercial_claim',
        label: '"Forno 100% testado com Selo de Qualidade JUNG-HORMESA"',
        provenance: PROVENANCE_ONDA1.STO_PPTX_BENEFITS_NORMS,
      },
      {
        kind: 'technical_data',
        label: 'Temperatura máxima na câmara: 850°C (declarada uma vez para toda a linha STO, não por modelo)',
        technicalValue: {
          value: 850,
          unit: '°C',
          condition: 'temperatura máxima na câmara — linha STO; não confirmada para a linha STOTHERM',
          provenance: PROVENANCE_ONDA1.STO_PPTX_CAPACITY_TABLE,
        },
      },
      {
        kind: 'technical_data',
        label: 'Temperatura máxima no banho: 720°C (declarada uma vez para toda a linha STO, não por modelo)',
        technicalValue: {
          value: 720,
          unit: '°C',
          condition: 'temperatura máxima no banho — linha STO; não confirmada para a linha STOTHERM',
          provenance: PROVENANCE_ONDA1.STO_PPTX_CAPACITY_TABLE,
        },
      },
    ],
    dataGaps: [
      {
        description:
          'Divergência numérica entre a tabela "STO" e a tabela "STOTHERM" no modelo de 2000 kg (consumo: ' +
          '16-24 kW/h vs. 10-14 kWh/h; dimensões A/C/H também divergem). Não classificada automaticamente ' +
          'como erro: pode decorrer da adaptação regional (STO = versão brasileira derivada do STOTHERM, ' +
          'ver STO_STOTHERM_LINEAGE_HUMAN_CONFIRMED) e/ou de configurações de quadro elétrico diferentes ' +
          '(hipótese registrada em SOURCE_CONFLICTS.md item 2 — quadro Standard vs. Tiristores). Nenhuma ' +
          'causa foi comprovada para esta divergência numérica específica — ambas as leituras seguem ' +
          'preservadas como registros de equipamento separados (sto-2000 e stotherm-2000), sem inferência.',
        provenance: PROVENANCE_ONDA1.STOTHERM_PPTX_CAPACITY_TABLE,
      },
      {
        description:
          'Não documentado nesta onda: qual equipamento de fusão alimenta o STO/STOTHERM (a ficha-fonte ' +
          'menciona apenas "uma etapa de fusão anterior", sem nomear o equipamento).',
      },
      {
        description:
          'A relação de derivação entre STO e STOTHERM foi confirmada por validação humana quanto à sua ' +
          'NATUREZA (adaptação regional Brasil, feita pela JUNG a partir do produto-base da Hormesa ' +
          'Espanha), não por documento do acervo. Os modelos sto-500 e sto-3000 não têm contraparte ' +
          'documentada na tabela STOTHERM — não presumido se são exclusivos da adaptação brasileira ou ' +
          'apenas não documentados do lado STOTHERM.',
        provenance: PROVENANCE_ONDA1.STO_STOTHERM_LINEAGE_HUMAN_CONFIRMED,
      },
    ],
    options: [],
    capacityMatrix: [],
    systemExamples: [],
    ctaOrcamento: false,
    provenance: PROVENANCE_ONDA1.STO_STOTHERM_SHARED_LINEAGE,
  },
  {
    id: 'fc-forno-cadinho',
    slug: 'fc-forno-cadinho',
    kind: 'portfolio',
    label: 'Forno a Cadinho (FC)',
    summary:
      'Forno tipo cadinho (crucible furnace): estacionário ou basculante, a gás ou elétrico. Categoria ' +
      'citada no catálogo institucional do grupo HORMESA, dentro de uma lista de tecnologias mencionadas ' +
      'mas não detalhadas — sem ficha técnica, tabela de modelos, capacidade ou fabricante específico ' +
      'documentados até esta onda. Família tratada como PARCIALMENTE DOCUMENTADA: nenhum modelo é ' +
      'cadastrado (ver src/data/graph/equipments/fc-crucible.ts).',
    manufacturer: { name: 'HORMESA', role: 'fabricante' },
    needIds: ['fusao-espera-flexivel-cadinho'],
    processIds: [],
    benefits: [],
    dataGaps: [
      {
        description:
          'Nenhum modelo, capacidade, dimensão, consumo ou fabricante específico documentado. Apenas a ' +
          'existência da categoria e duas variantes construtivas (estacionário/basculante) e duas fontes ' +
          'de energia (gás/elétrico) foram citadas, sem detalhamento técnico. Não presumir tabela de modelos.',
        provenance: PROVENANCE_ONDA1.HORMESA_2024_CRUCIBLE_FURNACE_MENTION,
      },
    ],
    options: [],
    capacityMatrix: [],
    systemExamples: [],
    ctaOrcamento: false,
    provenance: PROVENANCE_ONDA1.HORMESA_2024_CRUCIBLE_FURNACE_MENTION,
  },
  {
    id: 'thermdos',
    slug: 'thermdos',
    kind: 'portfolio',
    label: 'Forno Dosador — Thermdos',
    summary:
      'Forno de retenção e dosagem de metais não ferrosos (especialmente alumínio), com alta flexibilidade ' +
      'para uso em fundição sob pressão (HPDC) e por gravidade (GDC). Metal líquido dosado por ar comprimido ' +
      'e transportado por tubo cerâmico ascendente até a câmara de enchimento da máquina ou até uma matriz ' +
      'de gravidade.',
    manufacturer: { name: 'Foundry4 Thermdos GmbH', role: 'fabricante', country: 'Alemanha' },
    partner: { name: 'Jung-Hormesa', role: 'parceiro_distribuidor', country: 'Brasil' },
    needIds: ['dosagem-automatica-maquina'],
    processIds: ['hpdc', 'gdc'],
    benefits: [
      {
        kind: 'declared_benefit',
        label:
          'Enchimento realizado exclusivamente com metal líquido; devido ao desenho do dispositivo de ' +
          'enchimento, ocorre praticamente sem contaminação do metal',
        provenance: PROVENANCE_ONDA1.THERMDOS_PDF_BENEFITS,
      },
      {
        kind: 'declared_benefit',
        label: 'Tecnologia anti-porosidade: melhorando o índice de densidade do fundido (acessório/opcional)',
        provenance: PROVENANCE_ONDA1.THERMDOS_PDF_BENEFITS,
      },
      {
        kind: 'declared_benefit',
        label:
          'Alta precisão de dosagem e tempos de ciclo mais curtos, com correção integrada que mantém a ' +
          'quantidade desejada mesmo durante enchimento simultâneo',
        provenance: PROVENANCE_ONDA1.THERMDOS_PDF_BENEFITS,
      },
      {
        kind: 'commercial_claim',
        label:
          '"Em comparação com sistemas de fornos tipo panela, ganhos de até 60% ou mais são alcançados" — ' +
          'a fonte não especifica a qual métrica exatamente o ganho se refere (energia, tempo de ciclo ou custo)',
        provenance: PROVENANCE_ONDA1.THERMDOS_PDF_BENEFITS,
      },
      {
        kind: 'commercial_claim',
        label:
          'Peças de desgaste e reposição "compatíveis com muitas peças de outros fabricantes de fornos dosadores"',
        provenance: PROVENANCE_ONDA1.THERMDOS_PDF_BENEFITS,
      },
    ],
    dataGaps: [
      {
        description:
          'O texto do catálogo afirma "10 variantes diferentes" de capacidade (550 a 3150 kg), mas a tabela ' +
          'de especificações documenta apenas 7 variantes nomeadas (550/850/1100/1400/1800/2450/3150). As ' +
          'outras 3 variantes citadas no texto não têm ficha própria e não são presumidas nesta onda.',
        provenance: PROVENANCE_ONDA1.THERMDOS_PDF_CAPACITY_TABLE,
      },
    ],
    options: [],
    capacityMatrix: [],
    systemExamples: [],
    ctaOrcamento: false,
    provenance: PROVENANCE_ONDA1.THERMDOS_PDF_INTRO,
  },
];

export const technologiesOnda1: Technology[] = rawTechnologies.map((technology) =>
  technologySchema.parse(technology)
);
