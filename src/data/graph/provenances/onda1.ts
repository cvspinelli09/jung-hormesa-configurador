import type { ProvenanceRef } from '@/types/graph';

/**
 * Registro central de proveniência da Onda 1 (STO/STOTHERM, FC, Thermdos). Cada entrada aqui
 * corresponde a uma leitura verificada em docs/knowledge-base/TECHNICAL_KNOWLEDGE_BASE.md — os
 * demais arquivos de `src/data/graph/` referenciam estas constantes em vez de repetir strings de
 * caminho/seção, para evitar divergência de transcrição entre arquivos de dado.
 *
 * `sourceDocument` é relativo à raiz do acervo somente-leitura
 * `C:\Users\Spinelli\Documents\HORMESA - JUNG\`.
 */
export const PROVENANCE_ONDA1 = {
  STO_PPTX_CAPACITY_TABLE: {
    sourceDocument: 'material/CATÁLOGOS LINHAS JUNG-HORMESA EM PPTX/Fornos Espera STO.pptx',
    section: 'slide 4 — tabela "Fornos de manutenção/espera de alumínio fundido – LINHA STO" (imagem image5.png)',
    knowledgeBaseRef: 'TECHNICAL_KNOWLEDGE_BASE.md#4-forno-de-espera--manutenção--linha-sto',
    confidence: 'primary',
    note: 'Conferido novamente na Onda 1 diretamente contra a imagem-fonte (image5.png) para precisão de unidade literal ("kW/h").',
  },
  STOTHERM_PPTX_CAPACITY_TABLE: {
    sourceDocument: 'material/CATÁLOGOS LINHAS JUNG-HORMESA EM PPTX/Fornos Espera STO.pptx',
    section: 'imagem embutida separada (image6.png), tabela em espanhol "Horno/Capac./Potencia/Consumo/Dimensiones"',
    knowledgeBaseRef: 'TECHNICAL_KNOWLEDGE_BASE.md#4-forno-de-espera--manutenção--linha-sto',
    confidence: 'primary',
    note:
      'Diverge da tabela STO no modelo de 2000kg (consumo e dimensões) — ver SOURCE_CONFLICTS.md item 2. ' +
      'Conferido novamente na Onda 1 diretamente contra a imagem-fonte (image6.png): unidade literal é "kWh/h", ' +
      'diferente de "kW/h" da tabela STO — preservada a diferença, não normalizada.',
  },
  STO_PPTX_BENEFITS_NORMS: {
    sourceDocument: 'material/CATÁLOGOS LINHAS JUNG-HORMESA EM PPTX/Fornos Espera STO.pptx',
    section: 'slides 2-3 — "Principais diferenciais" e "Todas as Normas de Segurança atendidas"',
    knowledgeBaseRef: 'TECHNICAL_KNOWLEDGE_BASE.md#4-forno-de-espera--manutenção--linha-sto',
    confidence: 'primary',
  },
  STO_STOTHERM_SHARED_LINEAGE: {
    sourceDocument: 'material/DO GONZALO/STO800-1200-2000 OUTPUT STUDY.pdf',
    section: 'desenho técnico HORMESA, datado 4-10-18, título "STOTHERM HOLDING FURNACE OUTPUT STUDY"',
    knowledgeBaseRef: 'TECHNICAL_KNOWLEDGE_BASE.md#26-sto--stotherm',
    confidence: 'validated',
    note:
      'Estabelece que STO e STOTHERM pertencem à mesma linhagem/família tecnológica (o desenho usa os ' +
      'nomes de modelo "STO" nos desenhos, mas o título de corpo do documento é "STOTHERM Holding ' +
      'Furnace"). A NATUREZA exata dessa relação (derivação/adaptação, não sinonímia) foi precisada ' +
      'posteriormente por validação humana direta — ver STO_STOTHERM_LINEAGE_HUMAN_CONFIRMED.',
  },
  STO_STOTHERM_LINEAGE_HUMAN_CONFIRMED: {
    sourceDocument: 'validação humana direta — Cristian Spinelli, sessão de 2026-08-16 (Fundação de Dados, Onda 1)',
    section: 'Correção conceitual STO/STOTHERM registrada nesta sessão de implementação',
    confidence: 'human_confirmed',
    note:
      'STOTHERM é o produto/base original (Hormesa Espanha); STO é a versão adaptada/fabricada no ' +
      'Brasil pela JUNG a partir do STOTHERM — não são sinônimos perfeitos, mas também não são ' +
      'famílias tecnológicas independentes sem relação: compartilham a mesma linhagem. Esta validação ' +
      'humana confirma a NATUREZA da relação (derivação/adaptação regional); ela não prova, por si só, ' +
      'a causa técnica exata de nenhuma divergência numérica específica entre as duas tabelas de ' +
      'especificação — essas divergências continuam registradas sem inferência de causa (ver ' +
      'equipments/sto.ts).',
  },
  HORMESA_2024_CRUCIBLE_FURNACE_MENTION: {
    sourceDocument: 'material/HORMESA_2024.pdf',
    section: 'lâmina institucional "Tecnologias mencionadas mas não detalhadas"',
    knowledgeBaseRef: 'TECHNICAL_KNOWLEDGE_BASE.md#1-grupo-hormesa--perfil-institucional',
    confidence: 'unconfirmed',
    note:
      'Única menção ao forno cadinho (FC) em todo o levantamento até a Onda 1 — categoria e variantes ' +
      'construtivas citadas, sem tabela de modelo, capacidade ou fabricante específico.',
  },
  THERMDOS_PDF_INTRO: {
    sourceDocument: 'material/Fornos Dosadores Thermdos Foundry4.pdf',
    section: 'páginas 2-3 — identidade do fabricante e aplicação',
    knowledgeBaseRef: 'TECHNICAL_KNOWLEDGE_BASE.md#7-forno-dosador--thermdos-foundry4-thermdos-gmbh',
    confidence: 'primary',
  },
  THERMDOS_PDF_CAPACITY_TABLE: {
    sourceDocument: 'material/Fornos Dosadores Thermdos Foundry4.pdf',
    section: 'página 4 — tabela "Capacidades" (trilíngue PT/EN/IT), colunas 550 a 3150',
    knowledgeBaseRef: 'TECHNICAL_KNOWLEDGE_BASE.md#7-forno-dosador--thermdos-foundry4-thermdos-gmbh',
    confidence: 'validated',
    note:
      'Conferido novamente na Onda 1 por leitura visual direta da tabela-fonte (página 4). Unidades literais ' +
      'confirmadas: "kg Al", "kN", "kg/sec.", "kW", "kW/h". Texto da página 3 cita "10 variantes diferentes" ' +
      'mas a tabela documenta apenas 7 (550/850/1100/1400/1800/2450/3150) — as outras 3 não são presumidas.',
  },
  THERMDOS_PDF_MODEL_PLATE_PHOTO: {
    sourceDocument: 'material/Fornos Dosadores Thermdos Foundry4.pdf',
    section: 'página 2 — foto de produto, placa de identificação visível "ThermDos TD 1400 DC"',
    knowledgeBaseRef: 'TECHNICAL_KNOWLEDGE_BASE.md#7-forno-dosador--thermdos-foundry4-thermdos-gmbh',
    confidence: 'primary',
    note: 'Único exemplo de código de modelo completo observado (placa do equipamento na foto), correspondente à variante de 1400 kg.',
  },
  THERMDOS_PDF_APPLICATION: {
    sourceDocument: 'material/Fornos Dosadores Thermdos Foundry4.pdf',
    section: 'página 3 — aplicação em fundição sob pressão e por gravidade',
    knowledgeBaseRef: 'TECHNICAL_KNOWLEDGE_BASE.md#7-forno-dosador--thermdos-foundry4-thermdos-gmbh',
    confidence: 'primary',
  },
  THERMDOS_PDF_BENEFITS: {
    sourceDocument: 'material/Fornos Dosadores Thermdos Foundry4.pdf',
    section: 'páginas 3-5 — benefícios e acessórios declarados',
    knowledgeBaseRef: 'TECHNICAL_KNOWLEDGE_BASE.md#7-forno-dosador--thermdos-foundry4-thermdos-gmbh',
    confidence: 'primary',
  },
} as const satisfies Record<string, ProvenanceRef>;
