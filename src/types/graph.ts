import { z } from 'zod';

/**
 * Tipos do "grafo" da Fase 2 (Configurador Adaptativo) — ver docs/12_configurador_adaptativo.md
 * e docs/adr/0004-persistencia-contexto-tecnico.md.
 *
 * Estes tipos são aditivos: não substituem `src/types/diagnostic.ts`/`solution.ts`, que
 * continuam sendo a fonte de verdade do quiz atual (`/diagnostico`, `/resultado`).
 *
 * Regra de metrologia (obrigatória em todo o grafo): nenhum valor quantitativo é normalizado ou
 * convertido. `TechnicalValue.unit` é sempre a unidade literal exatamente como aparece na fonte
 * (ex.: "kW/h" e "kWh/h" são unidades DIFERENTES — não a mesma coisa escrita de dois jeitos —
 * porque aparecem assim, distintamente, em documentos-fonte diferentes; ver
 * docs/knowledge-base/SOURCE_CONFLICTS.md, item 2). Duas fontes que divergem sobre o mesmo
 * equipamento coexistem como dois `TechnicalValue` distintos — nunca reconciliadas aqui.
 */

// ---------------------------------------------------------------------------------------------
// Proveniência
// ---------------------------------------------------------------------------------------------

/**
 * Espelha as classes de confiança já usadas em docs/knowledge-base/MATERIAL_CORPUS_MAP.md, mais
 * uma quinta classe para conhecimento confirmado diretamente por um humano com autoridade sobre o
 * domínio (não extraído de um documento do acervo):
 * - validated: número conferido contra fonte primária (ex.: validação cruzada do Lote 3)
 * - primary: fonte primária do fabricante/parceiro, não cruzada com uma segunda fonte
 * - derived_J: documento derivado/sintetizado (classe J), proveniência de autoria não confirmada
 * - unconfirmed: dado citado no texto mas sem ficha própria (ex.: variantes Thermdos não detalhadas)
 * - human_confirmed: fato confirmado diretamente por validação humana registrada em conversa,
 *   não extraído de nenhum documento do acervo — usar `sourceDocument` para descrever a origem da
 *   validação (ex.: "validação humana direta — Cristian Spinelli, 2026-08-16").
 */
export const provenanceConfidenceSchema = z.enum([
  'validated',
  'primary',
  'derived_J',
  'unconfirmed',
  'human_confirmed',
]);
export type ProvenanceConfidence = z.infer<typeof provenanceConfidenceSchema>;

export const provenanceRefSchema = z.object({
  /** Caminho relativo à raiz do acervo somente-leitura, ex.: "material/Fornos Espera STO Jung-Homrmesa.pdf" */
  sourceDocument: z.string().min(1),
  /** Localização dentro do documento, quando identificável (slide, página, seção, tabela). */
  section: z.string().optional(),
  /** Âncora para a seção correspondente em docs/knowledge-base/TECHNICAL_KNOWLEDGE_BASE.md. */
  knowledgeBaseRef: z.string().optional(),
  confidence: provenanceConfidenceSchema,
  /** Ressalva livre — ex.: aponta para um item específico de SOURCE_CONFLICTS.md. */
  note: z.string().optional(),
});
export type ProvenanceRef = z.infer<typeof provenanceRefSchema>;

// ---------------------------------------------------------------------------------------------
// TechnicalValue — valor quantitativo com unidade literal, nunca normalizado
// ---------------------------------------------------------------------------------------------

export const technicalValueSchema = z.object({
  /**
   * String quando o valor-fonte é uma faixa, desigualdade ou usa vírgula decimal, exatamente como
   * escrito (ex.: "16-24", ">2600", "5,0") — number só quando a fonte já é um único número limpo.
   * Nunca decompor faixas em min/max: isso seria uma transformação interpretativa do dado-fonte.
   */
  value: z.union([z.number(), z.string().min(1)]),
  /** Unidade literal da fonte — nunca normalizada (ver nota de metrologia no topo do arquivo). */
  unit: z.string().min(1),
  /** Condição de medição declarada na fonte, quando houver (ex.: "a 720°C", "carregamento 70-100%"). */
  condition: z.string().optional(),
  provenance: provenanceRefSchema,
});
export type TechnicalValue = z.infer<typeof technicalValueSchema>;

// ---------------------------------------------------------------------------------------------
// Benefit — separa dado técnico de alegação comercial
// ---------------------------------------------------------------------------------------------

export const benefitKindSchema = z.enum(['technical_data', 'declared_benefit', 'commercial_claim']);
export type BenefitKind = z.infer<typeof benefitKindSchema>;

export const benefitSchema = z
  .object({
    kind: benefitKindSchema,
    label: z.string().min(1),
    /** Presente quando o benefício tem um valor numérico/faixa associado (preserva unidade literal). */
    technicalValue: technicalValueSchema.optional(),
    /** Proveniência do benefício quando não há `technicalValue` embutido (ele já traz a sua própria). */
    provenance: provenanceRefSchema.optional(),
  })
  .superRefine((benefit, ctx) => {
    if (benefit.kind === 'technical_data' && !benefit.technicalValue && !benefit.provenance) {
      ctx.addIssue({
        code: 'custom',
        message: 'benefit kind="technical_data" exige provenance (via technicalValue ou provenance).',
        path: ['provenance'],
      });
    }
  });
export type Benefit = z.infer<typeof benefitSchema>;

// ---------------------------------------------------------------------------------------------
// Need
// ---------------------------------------------------------------------------------------------

export const needSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  description: z.string().optional(),
  relatedProcessIds: z.array(z.string()).default([]),
  relatedTechnologyIds: z.array(z.string()).default([]),
  /** Opcional: necessidade é categorização própria, não uma citação literal de fonte. */
  provenance: provenanceRefSchema.optional(),
});
export type Need = z.infer<typeof needSchema>;

// ---------------------------------------------------------------------------------------------
// Process
// ---------------------------------------------------------------------------------------------

export const processSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  description: z.string().optional(),
  provenance: provenanceRefSchema.optional(),
});
export type Process = z.infer<typeof processSchema>;

// ---------------------------------------------------------------------------------------------
// Technology
// ---------------------------------------------------------------------------------------------

export const technologyKindSchema = z.enum(['portfolio', 'reference']);
export type TechnologyKind = z.infer<typeof technologyKindSchema>;

export const manufacturerRoleSchema = z.enum(['fabricante', 'parceiro_distribuidor', 'representante']);

export const manufacturerRefSchema = z.object({
  name: z.string().min(1),
  role: manufacturerRoleSchema.optional(),
  country: z.string().optional(),
});
export type ManufacturerRef = z.infer<typeof manufacturerRefSchema>;

/** Lacuna de dado conhecida e registrada como tal — nunca preenchida ficticiamente. */
export const dataGapSchema = z.object({
  description: z.string().min(1),
  provenance: provenanceRefSchema.optional(),
});
export type DataGap = z.infer<typeof dataGapSchema>;

// ---------------------------------------------------------------------------------------------
// EquipmentOption — módulo opcional, acessório ou método de retirada/descarga, representado de
// forma GENÉRICA (não exclusiva de nenhuma família/fabricante) para ser reutilizável por
// Technology ou Equipment de qualquer linha futura. Motivado pelo caso Forno Torre FMT (Side Well
// como acessório opcional; tapping system como método de retirada de metal da variante static),
// mas deliberadamente sem nenhum campo nomeado por marca/família específica. Definido aqui (antes
// de `technologySchema`) porque `Technology.options` referencia este schema.
// ---------------------------------------------------------------------------------------------

/**
 * - accessory: módulo/componente físico opcional, acoplável ao equipamento (ex.: Side Well, bomba
 *   de transferência) — nunca modelado como Technology nem Equipment próprio a menos que haja
 *   dados suficientes para virar um registro de Equipment com sua própria ficha técnica.
 * - discharge_method: método de retirada/descarga do metal fundido do equipamento (ex.: tapping
 *   system, basculamento) — descreve um MODO DE OPERAÇÃO, nunca um produto vendável isolado.
 */
export const equipmentOptionKindSchema = z.enum(['accessory', 'discharge_method']);
export type EquipmentOptionKind = z.infer<typeof equipmentOptionKindSchema>;

export const equipmentOptionSchema = z.object({
  id: z.string().min(1),
  kind: equipmentOptionKindSchema,
  label: z.string().min(1),
  description: z.string().optional(),
  /**
   * Variante(s) construtiva(s) (ver `Equipment.constructionVariant`) às quais esta opção é
   * documentada como compatível — vazio significa "não restringido pela fonte", não "compatível
   * com todas": ver `dataGaps` quando a compatibilidade completa não é conhecida.
   */
  compatibleConstructionVariants: z.array(z.string()).default([]),
  /**
   * Id de outra `EquipmentOption` da qual esta depende (ex.: um sistema de bomba de transferência
   * só documentado em combinação com Side Well) — representa compatibilidade condicional, nunca
   * uma Configuration composta obrigatória.
   */
  requiresOptionId: z.string().optional(),
  dataGaps: z.array(dataGapSchema).default([]),
  provenance: provenanceRefSchema,
});
export type EquipmentOption = z.infer<typeof equipmentOptionSchema>;

// ---------------------------------------------------------------------------------------------
// CapacityMatrixOption — combinação homologada de capacidade dentro de uma linha configurável,
// representada de forma GENÉRICA (não exclusiva de nenhuma família/fabricante), para linhas cujo
// portfólio é uma matriz combinável (ex.: taxa de fusão × capacidade de manutenção) em vez de uma
// tabela fixa de SKUs. Motivado pelo caso Forno Torre FMT (matriz de dimensão por par [fusão,
// manutenção] × [variante construtiva]), mas reutilizável por qualquer linha futura com o mesmo
// padrão de engenharia sob encomenda. Cada opção da matriz NÃO é, por si só, um Equipment
// conceitualmente independente — é uma combinação documentada de capacidade, com dimensões físicas
// quando disponíveis; só recebe ficha técnica comercial completa (potência, consumo, temperatura,
// queimadores, rendimento) quando existe fonte específica para aquela combinação — nesse caso, um
// `Equipment` próprio é cadastrado e referenciado por `equipmentId`.
// ---------------------------------------------------------------------------------------------

export const capacityMatrixOptionSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  /** Variante construtiva desta combinação (mesmo texto livre de `Equipment.constructionVariant`). */
  constructionVariant: z.string().optional(),
  /**
   * Perfil de capacidade da combinação — mesma disciplina de `Equipment.capacityProfile` (formato
   * livre, unidade literal). Aqui contém SÓ os eixos que definem a combinação (ex.: taxa de fusão,
   * capacidade de manutenção) — nunca potência/consumo/temperatura/queimadores/rendimento sem
   * fonte específica para esta combinação exata.
   */
  capacityProfile: z.array(technicalValueSchema).min(1),
  /** Dimensões físicas da combinação, quando documentadas (mesma disciplina de unidade literal). */
  dimensions: z.array(technicalValueSchema).default([]),
  /**
   * Id do `Equipment` com ficha técnica comercial completa para esta combinação exata, quando
   * existir — não presumir que toda combinação da matriz tem um Equipment correspondente.
   */
  equipmentId: z.string().optional(),
  dataGaps: z.array(dataGapSchema).default([]),
  provenance: provenanceRefSchema,
});
export type CapacityMatrixOption = z.infer<typeof capacityMatrixOptionSchema>;

// ---------------------------------------------------------------------------------------------
// DocumentedSystemExample — arranjo técnico/sistema documentado por uma fonte primária, que NÃO é
// um produto comercial padrão nem um Equipment vendável isoladamente (ex.: um projeto real com
// múltiplas unidades compartilhando infraestrutura — conversor, resfriamento etc.). Representado
// de forma GENÉRICA (não exclusiva de nenhuma família/fabricante), motivado pelo caso do sistema
// "450kW 2x1000kg" de Fornos por Indução, mas reutilizável por qualquer linha futura que tenha
// exemplos de projeto documentados sem virar catálogo de modelo comercial.
// ---------------------------------------------------------------------------------------------

export const documentedSystemExampleSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  /** Explica o que o exemplo mostra e por que NÃO é modelo/produto comercial padrão. */
  description: z.string().min(1),
  values: z.array(technicalValueSchema).default([]),
  dataGaps: z.array(dataGapSchema).default([]),
  provenance: provenanceRefSchema,
});
export type DocumentedSystemExample = z.infer<typeof documentedSystemExampleSchema>;

export const technologySchema = z
  .object({
    id: z.string().min(1),
    slug: z.string().regex(/^[a-z0-9-]+$/, 'slug deve ser kebab-case'),
    kind: technologyKindSchema,
    label: z.string().min(1),
    summary: z.string().optional(),
    manufacturer: manufacturerRefSchema.optional(),
    partner: manufacturerRefSchema.optional(),
    needIds: z.array(z.string()).default([]),
    processIds: z.array(z.string()).default([]),
    benefits: z.array(benefitSchema).default([]),
    /** Lacunas de documentação conhecidas (ex.: "10 variantes citadas, 7 detalhadas"). */
    dataGaps: z.array(dataGapSchema).default([]),
    /**
     * Módulos opcionais/acessórios documentados ao nível da família inteira (ex.: Side Well,
     * quando compatível com múltiplos modelos/variantes construtivas, não um Equipment
     * específico). Ver `Equipment.options` para opções específicas de um modelo.
     */
    options: z.array(equipmentOptionSchema).default([]),
    /**
     * Matriz de combinações homologadas de capacidade, para linhas configuráveis/engenheiradas sob
     * encomenda (ver `capacityMatrixOptionSchema`). Vazio para famílias com tabela fixa de modelos
     * (ex.: STO, Thermdos, SH/HOR-SSSH) — usado só quando a fonte documenta a linha como uma
     * matriz combinável em vez de SKUs fixos.
     */
    capacityMatrix: z.array(capacityMatrixOptionSchema).default([]),
    /**
     * Arranjos/sistemas técnicos documentados (ver `documentedSystemExampleSchema`) que NÃO são
     * produto comercial padrão — ex.: um projeto real específico. Distinto de `Equipment`
     * (catálogo vendável) e de `capacityMatrix` (combinações homologadas de uma linha
     * configurável).
     */
    systemExamples: z.array(documentedSystemExampleSchema).default([]),
    /** kind="reference" nunca pode ter CTA comercial — ver refine abaixo. */
    ctaOrcamento: z.boolean().default(false),
    provenance: provenanceRefSchema,
  })
  .superRefine((tech, ctx) => {
    if (tech.kind === 'reference' && tech.ctaOrcamento) {
      ctx.addIssue({
        code: 'custom',
        message: 'Technology kind="reference" nunca pode ter ctaOrcamento=true (não é recomendável como produto).',
        path: ['ctaOrcamento'],
      });
    }
  });
export type Technology = z.infer<typeof technologySchema>;

// ---------------------------------------------------------------------------------------------
// EquipmentLineage — relação de derivação/adaptação entre registros de equipamento, genérica
// (não específica de nenhuma família) — ver docs/knowledge-base para o caso STO/STOTHERM que
// motivou este campo, mas aplicável a qualquer par de equipamentos com relação semelhante.
// ---------------------------------------------------------------------------------------------

/**
 * Tipo de relação entre um equipamento e o registro do qual ele deriva. Deliberadamente genérico
 * — nenhum valor é nomeado por família específica (ex.: nada de "sto_de_stotherm").
 */
export const equipmentLineageRelationTypeSchema = z.enum([
  /** Versão adaptada/fabricada para outro mercado ou região a partir de um produto-base. */
  'adaptacao_regional',
  /** Variante da mesma geração/linha, sem relação de origem clara entre as duas. */
  'variante_mesma_geracao',
  /** Nova geração/sucessora do mesmo modelo. */
  'sucessora',
]);
export type EquipmentLineageRelationType = z.infer<typeof equipmentLineageRelationTypeSchema>;

export const equipmentLineageSchema = z.object({
  /**
   * Id do Equipment do qual este é derivado/adaptado. Só a direção "derivado de" é modelada
   * (não um campo reverso "deu origem a") — evita duplicar a mesma relação em dois lugares.
   * Ausente quando a relação de origem não é conhecida/comprovada — não inferir.
   */
  derivedFromEquipmentId: z.string().min(1).optional(),
  relationType: equipmentLineageRelationTypeSchema.optional(),
  /** Explicação livre da relação — nunca reformular como certeza além do que a fonte sustenta. */
  note: z.string().optional(),
  provenance: provenanceRefSchema.optional(),
});
export type EquipmentLineage = z.infer<typeof equipmentLineageSchema>;

// ---------------------------------------------------------------------------------------------
// Equipment
// ---------------------------------------------------------------------------------------------

export const equipmentSchema = z.object({
  id: z.string().min(1),
  technologyId: z.string().min(1),
  /** Código/nome do modelo tal como aparece na fonte (ex.: "STO500", "ThermDos TD 1400 DC"). */
  modelCode: z.string().optional(),
  label: z.string().min(1),
  /**
   * Variante construtiva documentada, texto livre (ex.: "tilting", "static") — genérico, não
   * restrito a nenhuma família específica. Ausente quando a fonte não distingue variantes.
   */
  constructionVariant: z.string().optional(),
  /**
   * Perfil de capacidade CONTEXTUAL — formato livre por tipo de equipamento (kg/h, capacidade de
   * banho, massa por lote etc.). Nunca uma faixa genérica universal aplicada a todos os tipos.
   */
  capacityProfile: z.array(technicalValueSchema).default([]),
  /** Dimensões físicas, quando documentadas (mesma disciplina de unidade literal). */
  dimensions: z.array(technicalValueSchema).default([]),
  metals: z.array(z.string()).default([]),
  processIds: z.array(z.string()).default([]),
  benefits: z.array(benefitSchema).default([]),
  /**
   * Módulos opcionais, acessórios e métodos de retirada de metal documentados para este
   * Equipment especificamente (ver `equipmentOptionSchema`). Distinto de
   * `Technology.options`, que representa opções ao nível da família inteira.
   */
  options: z.array(equipmentOptionSchema).default([]),
  /**
   * Relação de derivação/adaptação com outro Equipment, quando comprovada (ver
   * `equipmentLineageSchema`). Duas especificações que divergem entre si NÃO devem ser inferidas
   * como a mesma linhagem apenas por conveniência — este campo só é preenchido quando há
   * comprovação (documental ou validação humana registrada) da relação de origem.
   */
  lineage: equipmentLineageSchema.optional(),
  provenance: provenanceRefSchema,
});
export type Equipment = z.infer<typeof equipmentSchema>;

// ---------------------------------------------------------------------------------------------
// Configuration / ConfigurationStage
// ---------------------------------------------------------------------------------------------

export const configurationStageSchema = z
  .object({
    order: z.number().int().min(1),
    label: z.string().min(1),
    equipmentId: z.string().optional(),
    technologyId: z.string().optional(),
  })
  .refine((stage) => Boolean(stage.equipmentId || stage.technologyId), {
    message: 'stage precisa referenciar equipmentId ou technologyId.',
  });
export type ConfigurationStage = z.infer<typeof configurationStageSchema>;

/**
 * Base de evidência exigida para uma Configuration existir — nunca criada por plausibilidade
 * (ver docs/knowledge-base/TAXONOMY_CANDIDATES.md e a salvaguarda correspondente do briefing).
 */
export const configurationEvidenceBasisSchema = z.enum(['documental_direta', 'validacao_humana_registrada']);

export const configurationSchema = z.object({
  id: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9-]+$/, 'slug deve ser kebab-case'),
  label: z.string().min(1),
  summary: z.string().optional(),
  /** Mono-estágio é permitido quando representa uso real documentado (não é atalho de schema). */
  stages: z.array(configurationStageSchema).min(1),
  needIds: z.array(z.string()).default([]),
  processIds: z.array(z.string()).default([]),
  evidenceBasis: configurationEvidenceBasisSchema,
  provenance: provenanceRefSchema,
});
export type Configuration = z.infer<typeof configurationSchema>;

// ---------------------------------------------------------------------------------------------
// ComparisonCriterion
// ---------------------------------------------------------------------------------------------

export const comparisonCriterionIdSchema = z.enum([
  'eficiencia_energetica',
  'rendimento_metalico',
  'perdas_dross',
  'produtividade',
  'controle_termico',
  'automacao',
  'integracao',
  'manutencao',
  'layout',
  'operacao',
]);
export type ComparisonCriterionId = z.infer<typeof comparisonCriterionIdSchema>;

export const comparisonCriterionSchema = z.object({
  id: comparisonCriterionIdSchema,
  label: z.string().min(1),
  description: z.string().optional(),
});
export type ComparisonCriterion = z.infer<typeof comparisonCriterionSchema>;

/**
 * Valor de um critério de comparação para um Equipment/Technology específico. Sempre exige
 * provenance — é uma afirmação técnica pública (briefing, item 5). Quando não há dado
 * quantitativo confiável, usar `qualitativeNote` direcional em vez de inventar um número.
 */
export const comparisonCriterionValueSchema = z
  .object({
    criterionId: comparisonCriterionIdSchema,
    technicalValue: technicalValueSchema.optional(),
    qualitativeNote: z.string().optional(),
    provenance: provenanceRefSchema,
  })
  .refine((v) => Boolean(v.technicalValue || v.qualitativeNote), {
    message: 'comparisonCriterionValue precisa de technicalValue ou qualitativeNote.',
  });
export type ComparisonCriterionValue = z.infer<typeof comparisonCriterionValueSchema>;

// ---------------------------------------------------------------------------------------------
// ComparisonScenario — comparação técnica CONTEXTUAL entre duas ou mais Technologies, sob um
// cenário específico (metal, potência, regime, temperatura etc.) documentado por uma única fonte
// primária de engenharia. GENÉRICO — não específico de nenhuma família. Motivado pelo comparativo
// Coreless×Channel de Fornos por Indução, mas reutilizável por qualquer par de Technologies com
// comparativo técnico documentado.
//
// REGRA OBRIGATÓRIA: nenhum valor dentro de um ComparisonScenario pode ser lido como propriedade
// universal das Technologies referenciadas — só é válido dentro do `context` textual declarado
// (ex.: "latão, 250 kW, 1,5 t/h"). Não cria Equipment nem Configuration.
// ---------------------------------------------------------------------------------------------

export const comparisonScenarioValueSchema = z.object({
  technologyId: z.string().min(1),
  /** Métricas do cenário para esta Technology — cada TechnicalValue já carrega unidade+condition+provenance. */
  metrics: z.array(technicalValueSchema).min(1),
});
export type ComparisonScenarioValue = z.infer<typeof comparisonScenarioValueSchema>;

export const comparisonScenarioSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  /** Descrição textual do cenário exato (metal, potência, taxa, temperatura etc.) — obrigatória: nenhum valor de `values` é válido fora dela. */
  context: z.string().min(1),
  technologyIds: z.array(z.string()).min(2),
  values: z.array(comparisonScenarioValueSchema).min(2),
  dataGaps: z.array(dataGapSchema).default([]),
  provenance: provenanceRefSchema,
});
export type ComparisonScenario = z.infer<typeof comparisonScenarioSchema>;

// ---------------------------------------------------------------------------------------------
// ContextQuestion — mesmo shape conceitual de `questionSchema` (src/types/diagnostic.ts), mas
// referenciada por contexto (Need/Process/Technology) em vez de um array fixo de 6 etapas.
// ---------------------------------------------------------------------------------------------

export const contextQuestionOptionSchema = z.object({
  value: z.string().min(1),
  label: z.string().min(1),
});
export type ContextQuestionOption = z.infer<typeof contextQuestionOptionSchema>;

export const contextQuestionSchema = z.object({
  id: z.string().min(1),
  /** id de Need, Process ou Technology ao qual esta pergunta pertence. */
  contextRef: z.string().min(1),
  title: z.string().min(1),
  helpText: z.string().optional(),
  multiple: z.boolean(),
  allowUnknown: z.boolean(),
  unknownValue: z.string().min(1).optional(),
  options: z.array(contextQuestionOptionSchema).min(1),
});
export type ContextQuestion = z.infer<typeof contextQuestionSchema>;
