import { technologySchema, type Technology } from '@/types/graph';
import { PROVENANCE_ONDA2 } from '@/data/graph/provenances/onda2';
import { torreFmtCapacityMatrix } from '@/data/graph/capacity-matrices/torre-fmt';

/**
 * As 2 tecnologias da Onda 2 (ESCOPO DESTA ONDA: apenas Fornos Revérberos). Ambas
 * `kind: 'portfolio'`.
 *
 * CORREÇÃO CONCEITUAL (validação humana direta, ver provenance REVERBERO_TAXONOMY_HUMAN_CONFIRMED,
 * substituindo a leitura provisória anterior registrada em SOURCE_CONFLICTS.md item 3): o mesmo
 * catálogo-fonte se autodenomina "SHO" numa versão (pptx) e "HORSC" noutra (pdf) — não é uma
 * hierarquia família/modelo nem nomenclaturas concorrentes/desatualizadas da mesma coisa. São
 * DUAS variantes tecnológicas distintas (soleira seca vs. soleira úmida) dentro da mesma família
 * comercial "Fornos Revérberos". HORSC e SH/HOR-SSSH NUNCA devem ser tratados como sinônimos.
 *
 * HOR-SH: nomenclatura documental mencionada na validação humana, ainda não localizada em detalhe
 * no corpus já lido. Deliberadamente NÃO modelada como Technology nem Equipment nesta onda. O
 * registro dessa lacuna NÃO fica no dataGaps de nenhuma das duas Technologies abaixo (isso
 * implicaria uma associação com HORSC ou com SH/HOR-SSSH que não está comprovada) — fica no nível
 * neutro da Need de família `fusao-manutencao-reverbero` (ver needs/onda2.ts), compartilhada pelas
 * duas.
 *
 * COBRE: aplicação/metal suportado, não um benefício declarado (marketing) — modelado como
 * `benefit.kind: 'technical_data'` SEM `technicalValue` (o schema permite `technical_data` apoiado
 * só em `provenance`, quando não há número associado — ver `benefitSchema` em `src/types/graph.ts`).
 * Confirma apenas a aplicabilidade ao metal cobre, por validação humana direta; NÃO autoriza (e não
 * cria) nenhum dado quantitativo de cobre — capacidade, produção, pureza, tempo de processo etc.
 * continuam documentados apenas para alumínio nos `Equipment` desta onda (ver dataGaps abaixo e
 * `equipments/reverbero-sh.ts`).
 */
const rawTechnologies: Technology[] = [
  {
    id: 'reverbero-horsc',
    slug: 'reverbero-horsc',
    kind: 'portfolio',
    label: 'Forno Revérbero de Soleira Seca — HORSC',
    summary:
      'Variante de soleira seca da família Fornos Revérberos: forno de fusão com câmara de ' +
      'manutenção integradas na mesma unidade (uma, duas ou até três câmaras combinadas, "câmara ' +
      'sem cadinho a gás"). NÃO é forno a cadinho — fotos de forno a cadinho presentes em pastas ' +
      'de acervo relacionadas (ex.: horcbg.png, "forno tipo cadinho.png") não são evidência de ' +
      'identidade entre esta família e a família de fornos a cadinho (FC). Não é sinônimo da ' +
      'variante de soleira úmida (SH/HOR-SSSH, ver reverbero-sh-hor-sssh) — validação humana ' +
      'direta precisou essa distinção antes desta modelagem.',
    manufacturer: { name: 'Jung-Hormesa', role: 'fabricante' },
    needIds: ['fusao-manutencao-reverbero'],
    processIds: [],
    benefits: [
      {
        kind: 'declared_benefit',
        label:
          'Revestimento refratário e isolante especial de alta eficiência, material importado não ' +
          'molhável; baixo consumo de combustível',
        provenance: PROVENANCE_ONDA2.REVERBERO_PPTX_BENEFITS,
      },
      {
        kind: 'declared_benefit',
        label: 'Sistema basculante hidráulico ou estático, "de acordo com a aplicação"',
        provenance: PROVENANCE_ONDA2.REVERBERO_PPTX_BENEFITS,
      },
      {
        kind: 'declared_benefit',
        label: 'Controlador automático PID de tempo e temperatura',
        provenance: PROVENANCE_ONDA2.REVERBERO_PPTX_BENEFITS,
      },
      {
        kind: 'declared_benefit',
        label:
          'Sistema de combustão Kromschröder (marca alemã, fornecedor de componente — não é o ' +
          'fabricante do forno)',
        provenance: PROVENANCE_ONDA2.REVERBERO_PPTX_BENEFITS,
      },
      {
        kind: 'declared_benefit',
        label: 'Chassi próprio de alta resistência, "sem necessidade de obras civis"',
        provenance: PROVENANCE_ONDA2.REVERBERO_PPTX_BENEFITS,
      },
      {
        kind: 'technical_data',
        label:
          'Metal suportado: cobre, além do alumínio (aplicação principal, sustentada pelos ' +
          'documentos técnicos com tabela/capacidade) — sem dado quantitativo (capacidade, ' +
          'produção, pureza, tempo de processo) associado a este metal nesta onda',
        provenance: PROVENANCE_ONDA2.REVERBERO_TAXONOMY_HUMAN_CONFIRMED,
      },
    ],
    dataGaps: [
      {
        description:
          'Nenhum modelo, capacidade, dimensão, consumo ou tabela técnica específicos de HORSC foi ' +
          'localizado nos documentos lidos até esta onda — apenas a identidade da variante (fusão + ' +
          'câmara de manutenção, soleira seca) e a menção institucional breve como "double chamber ' +
          'furnace". Nenhum Equipment é cadastrado para HORSC nesta onda (ver ' +
          'equipments/reverbero-horsc.ts) — não presumir tabela de modelos.',
        provenance: PROVENANCE_ONDA2.HORMESA_2024_HORSC_MENTION,
      },
      {
        description:
          'A faixa "capacidades de fusão de 5 a 500 ton/h" citada no mesmo catálogo-fonte (slide 5) ' +
          'é 250× maior que qualquer modelo documentado na família de Fornos Revérberos e não é ' +
          'usada como especificação válida de HORSC nesta onda — permanece registrada apenas como ' +
          'conflito (ver SOURCE_CONFLICTS.md item 4).',
        provenance: PROVENANCE_ONDA2.REVERBERO_PPTX_CAPACITY_RANGE_UNRELIABLE,
      },
      {
        description:
          'Aplicação em cobre confirmada por validação humana direta (ver benefit acima), mas ' +
          'nenhum documento do corpus liga tecnicamente HORSC (ou SH/HOR-SSSH) a um dado quantitativo ' +
          'de cobre — o único documento de cobre lido (HORMESA_PIROREFINACION.pdf) descreve forno ' +
          'rotativo, equipamento distinto. Nenhum dado quantitativo de cobre é atribuído a este ' +
          'Equipment/Technology nesta onda.',
        provenance: PROVENANCE_ONDA2.HORMESA_PIROREFINACION_COBRE_CONTEXT,
      },
    ],
    options: [],
    capacityMatrix: [],
    systemExamples: [],
    ctaOrcamento: false,
    provenance: PROVENANCE_ONDA2.REVERBERO_PDF_TITLE_HORSC,
  },
  {
    id: 'reverbero-sh-hor-sssh',
    slug: 'reverbero-sh-hor-sssh',
    kind: 'portfolio',
    label: 'Forno Revérbero de Soleira Úmida — SH / HOR-SSSH',
    summary:
      'Variante de soleira úmida da família Fornos Revérberos, também referida como HOR-SSSH. ' +
      'Modelos documentados: SHO.6, SH1.0, SH2.0, SH3.0, SH6.0 (ver equipments/reverbero-sh.ts). ' +
      'Fusão e manutenção de alumínio (lingotes, sucatas e retornos) na mesma unidade, com opcional ' +
      '"Side Well" (bomba vortex) para fusão de cavacos e sobras de produção. Não é sinônimo da ' +
      'variante de soleira seca (HORSC, ver reverbero-horsc) — validação humana direta precisou ' +
      'essa distinção antes desta modelagem.',
    manufacturer: { name: 'Jung-Hormesa', role: 'fabricante' },
    needIds: ['fusao-manutencao-reverbero'],
    processIds: [],
    benefits: [
      {
        kind: 'declared_benefit',
        label:
          'Revestimento refratário e isolante especial de alta eficiência, material importado não ' +
          'molhável; baixo consumo de combustível',
        provenance: PROVENANCE_ONDA2.REVERBERO_PPTX_BENEFITS,
      },
      {
        kind: 'declared_benefit',
        label: 'Sistema basculante hidráulico ou estático, "de acordo com a aplicação"',
        provenance: PROVENANCE_ONDA2.REVERBERO_PPTX_BENEFITS,
      },
      {
        kind: 'declared_benefit',
        label: 'Controlador automático PID de tempo e temperatura',
        provenance: PROVENANCE_ONDA2.REVERBERO_PPTX_BENEFITS,
      },
      {
        kind: 'declared_benefit',
        label:
          'Sistema de combustão Kromschröder (marca alemã, fornecedor de componente — não é o ' +
          'fabricante do forno)',
        provenance: PROVENANCE_ONDA2.REVERBERO_PPTX_BENEFITS,
      },
      {
        kind: 'declared_benefit',
        label:
          'Opcional "Side Well" (bomba vortex) para fusão de cavacos e sobras de produção (canais, ' +
          'bolachas, bolsas)',
        provenance: PROVENANCE_ONDA2.REVERBERO_PPTX_APPLICATION,
      },
      {
        kind: 'technical_data',
        label:
          'Metal suportado: cobre, além do alumínio (aplicação principal, sustentada pelos ' +
          'documentos técnicos com tabela/capacidade) — sem dado quantitativo (capacidade, ' +
          'produção, pureza, tempo de processo) associado a este metal nesta onda',
        provenance: PROVENANCE_ONDA2.REVERBERO_TAXONOMY_HUMAN_CONFIRMED,
      },
    ],
    dataGaps: [
      {
        description:
          'SHO.6 aparece na mesma tabela de modelos que SH1.0/SH2.0/SH3.0/SH6.0, mas a grafia ' +
          '("SHO", não "SH") é preservada literalmente e NÃO reconciliada automaticamente com esta ' +
          'família — permanece cadastrado com seu próprio id/label, sem afirmar que é, ou não é, o ' +
          'mesmo tipo de modelo que SH1.0-SH6.0.',
        provenance: PROVENANCE_ONDA2.REVERBERO_PPTX_MODEL_TABLE,
      },
      {
        description:
          'A faixa "capacidades de fusão de 5 a 500 ton/h" citada no mesmo catálogo-fonte (slide 5) ' +
          'é muito maior que qualquer modelo desta tabela (máximo 2000 kg/h no SH6.0) e não é usada ' +
          'como especificação válida nesta onda — permanece registrada apenas como conflito (ver ' +
          'SOURCE_CONFLICTS.md item 4).',
        provenance: PROVENANCE_ONDA2.REVERBERO_PPTX_CAPACITY_RANGE_UNRELIABLE,
      },
      {
        description:
          'Aplicação em cobre confirmada por validação humana direta (ver benefit acima), mas ' +
          'nenhum documento do corpus liga tecnicamente esta família a um dado quantitativo de cobre ' +
          '— o único documento de cobre lido (HORMESA_PIROREFINACION.pdf) descreve forno rotativo, ' +
          'equipamento distinto. Nenhum dado quantitativo de cobre é atribuído a nenhum Equipment ' +
          'desta Technology nesta onda.',
        provenance: PROVENANCE_ONDA2.HORMESA_PIROREFINACION_COBRE_CONTEXT,
      },
    ],
    options: [],
    capacityMatrix: [],
    systemExamples: [],
    ctaOrcamento: false,
    provenance: PROVENANCE_ONDA2.REVERBERO_PPTX_TITLE_SHO,
  },
  {
    id: 'torre-fmt',
    slug: 'torre-fmt',
    kind: 'portfolio',
    label: 'Forno Torre — FMT (Shaft Melting Furnace)',
    summary:
      'Forno de eixo (shaft melting furnace) sem cadinho, com câmaras de fusão e manutenção ' +
      'separadas e conectadas por um canal curto; o eixo pré-aquece a carga com os gases de ' +
      'exaustão da câmara de retenção antes da fusão. Comercializado no Brasil como "Forno Torre" ' +
      '(marca composta "FORNOS TIPO TORRE FMT HORMESA"); nome comercial de fábrica confirmado por ' +
      'cotação real: "FMT Stack Melter [taxa de fusão]/[capacidade de manutenção], [variante ' +
      'construtiva]". Não é uma tabela fixa de SKUs — é uma matriz combinável de pares fusão×' +
      'manutenção (ver equipments/torre-fmt.ts), documentada em desenhos técnicos de dimensão para ' +
      'duas variantes construtivas: basculante (tilting) e estática (static) — ver ' +
      '`Equipment.constructionVariant`. "FMT C 1000" NÃO é usado aqui como id/modelCode de forno: ' +
      'duas cotações comerciais reais mostram esse código designando especificamente a UNIDADE DE ' +
      'CARREGAMENTO (elevador), com a mesma especificação em fornos de tamanhos diferentes — a ' +
      'identidade exata do que "FMT C 1000" designa continua em aberto (ver dataGaps).',
    manufacturer: { name: 'FMT — Future Metals Technologies GmbH', role: 'fabricante', country: 'Alemanha' },
    partner: { name: 'Jung-Hormesa', role: 'parceiro_distribuidor', country: 'Brasil' },
    needIds: ['fusao-manutencao-grande-volume-aluminio'],
    processIds: [],
    benefits: [
      {
        kind: 'technical_data',
        label:
          'Rendimento metálico ≥ 98,5% (corroborado por múltiplas fontes independentes da FMT: ' +
          'catálogo genérico Jung-Hormesa versão PPTX, ficha primária "Shaft Furnace_FMT-HE.pdf", ' +
          'apresentação institucional FMT 2022, e as duas cotações comerciais reais)',
        technicalValue: {
          value: '98,5',
          unit: '%',
          condition: 'rendimento metálico (metal recovery), valor mínimo declarado consistentemente entre fontes',
          provenance: PROVENANCE_ONDA2.TORRE_SHAFT_FURNACE_FMT_HE,
        },
      },
      {
        kind: 'declared_benefit',
        label:
          'Eixo cônico pré-aquece a carga com gases de exaustão da câmara de retenção antes da ' +
          'fusão, reduzindo uso do queimador principal e consumo de energia',
        provenance: PROVENANCE_ONDA2.TORRE_SHAFT_FURNACE_FMT_HE,
      },
      {
        kind: 'declared_benefit',
        label:
          'Sistema de porta com vedação "macho/fêmea", operada hidraulicamente, reduz perda de ' +
          'calor e entrada de oxigênio (evita formação de coríndon no revestimento refratário)',
        provenance: PROVENANCE_ONDA2.TORRE_QUOTATION_1500_3000,
      },
      {
        kind: 'declared_benefit',
        label: 'Queimadores de baixo NOx, reduzindo emissão de óxido de nitrogênio',
        provenance: PROVENANCE_ONDA2.TORRE_QUOTATION_1500_3000,
      },
      {
        kind: 'declared_benefit',
        label:
          'Controle Siemens S7 (S1200/S1500 no catálogo genérico; S7 1515F na ficha ampliada), TIA ' +
          'Portal, painel touch 12", comunicação Profinet, diagnóstico remoto por VPN',
        provenance: PROVENANCE_ONDA2.TORRE_CATALOGO_INFORMATIVO_FMT_C1000,
      },
    ],
    dataGaps: [
      {
        description:
          'Consumo de energia da torre fusora diverge entre fontes: "< 550 kWh/t" (fusão) / "< 40 ' +
          'kWh" (espera) em três fontes de autoria FMT em inglês/alemão (catálogo genérico PPTX, ' +
          'ficha primária "Shaft Furnace_FMT-HE.pdf", apresentação institucional FMT 2022) vs. "< ' +
          '600 kWh/t" / "< 50 kWh/t" em duas fontes com marca Jung-Hormesa em português (catálogo ' +
          'genérico PDF, ficha ampliada "FMT C 1000"). Não reconciliado — nenhum valor é tratado ' +
          'como mais correto.',
        provenance: PROVENANCE_ONDA2.TORRE_PPTX_GENERIC_CAPACITY,
      },
      {
        description:
          'As duas cotações comerciais reais (1.500/3.000 e 3.000/6.000, ambas tilting) medem ' +
          'consumo em unidade de VOLUME DE GÁS ("< 60 m³/t" na fusão, "< 4 m³/(h·t)" na manutenção) ' +
          '— uma terceira família de unidade, distinta de "kWh/t"/"kWh" usada nas demais fontes desta ' +
          'família. Não convertida nem equiparada a nenhum dos dois valores em kWh/t.',
        provenance: PROVENANCE_ONDA2.TORRE_QUOTATION_1500_3000,
      },
      {
        description:
          'Identidade exata de "FMT C 1000" não resolvida: a ficha ampliada em português rotula o ' +
          'FORNO inteiro (3.000 kg/h / 10.000 kg) como "FMT C 1000"; duas cotações comerciais reais ' +
          '(para fornos de tamanho diferente) usam o mesmo código para rotular especificamente a ' +
          'UNIDADE DE CARREGAMENTO (elevador, 1000 kg de capacidade de içamento), com especificação ' +
          'idêntica nas duas cotações. Não presumir que "FMT C 1000" identifica um forno específico ' +
          'até confirmação — por isso nenhum `Equipment` desta onda usa esse código como modelCode ' +
          'de forno.',
        provenance: PROVENANCE_ONDA2.TORRE_CATALOGO_INFORMATIVO_FMT_C1000,
      },
      {
        description:
          'A faixa completa do produto (fusão até 5 t/h, manutenção até 30t, citada em três fontes ' +
          'institucionais da FMT) não tem tabela de dimensão localizada nesta onda — os desenhos ' +
          'técnicos lidos (tilting e static) cobrem só até 4.000 kg/h de fusão / 6.000 kg de ' +
          'manutenção. Modelos de capacidade maior não são cadastrados como `Equipment` por falta ' +
          'de tabela de dimensão específica.',
        provenance: PROVENANCE_ONDA2.TORRE_SHAFT_FURNACE_FMT_HE,
      },
      {
        description:
          'Potência dos queimadores do forno rotulado "FMT C 1000" na ficha ampliada (2.590 kW ' +
          'total) não bate de forma clara linha-a-linha com os números individuais citados na mesma ' +
          'seção ("3×630 kW" e "3×350 kW") — desalinhamento de extração da tabela-fonte, não ' +
          'corrigido automaticamente.',
        provenance: PROVENANCE_ONDA2.TORRE_CATALOGO_INFORMATIVO_FMT_C1000,
      },
      {
        description:
          'O modelo "500/1000" (fixo, não basculante) existe na planilha comparativa de modelos ' +
          '(TORRE_EXCEL_MODEL_SPECS_2026), com ficha técnica própria completa. Decisão de produto ' +
          '(não lacuna de dado): este modelo permanece deliberadamente sem `Equipment` cadastrado — ' +
          'não deve ser apresentado nem recomendado comercialmente nesta etapa.',
        provenance: PROVENANCE_ONDA2.TORRE_EXCEL_MODEL_SPECS_2026,
      },
      {
        description:
          'Consumo de energia do modelo 1000/2000 diverge em UNIDADE entre fontes: proposta técnica ' +
          'Honda (TORRE_HONDA_1000_2000_PROPOSAL_2025) declara fusão <60 m³/t e espera <4 m³/(h·t) ' +
          '(volume de gás); a planilha comparativa (TORRE_EXCEL_MODEL_SPECS_2026), mesma coluna, ' +
          'declara <630 kWh/t (fusão) e <42 kWh/t (espera). Não reconciliado — nenhum valor de ' +
          'consumo específico deste modelo é exposto na interface principal até validação humana; ' +
          'ambos os valores ficam preservados apenas nesta nota, nunca em `capacityProfile`.',
        provenance: PROVENANCE_ONDA2.TORRE_HONDA_1000_2000_PROPOSAL_2025,
      },
      {
        description:
          'A seção comercial (preço) da proposta técnica Honda rotula o equipamento como "Forno ' +
          'tipo Torre FMT Hormesa 750/1500, basculante", enquanto capa, descrição tecnológica e ' +
          'ficha técnica inteira do mesmo documento são inequivocamente do modelo 1000/2000 (870 kW, ' +
          'elevador FMT C500). Tratado como erro documental (provável reaproveitamento de template ' +
          'de cotação anterior) — a seção comercial da proposta NÃO foi usada para redefinir o ' +
          'modelo técnico do Equipment `torre-fmt-1000-2000-tilting`.',
        provenance: PROVENANCE_ONDA2.TORRE_HONDA_1000_2000_PROPOSAL_2025,
      },
      {
        description:
          'Envelope máximo de holding/manutenção da família: a leitura documental anterior ' +
          '(TORRE_SHAFT_FURNACE_FMT_HE) registra faixa "5t–30t"; a validação humana direta desta ' +
          'etapa (TORRE_CAPABILITY_ENVELOPE_HUMAN_CONFIRMED_2026) define 20.000 kg como valor ' +
          'público a comunicar para configurações especiais. O valor de 30t permanece registrado ' +
          'apenas como referência interna pendente de validação — nunca exibido na interface (ver ' +
          '`FMT_CAPABILITY_ENVELOPE` em `data/graph/fmt-capability-envelope.ts`).',
        provenance: PROVENANCE_ONDA2.TORRE_CAPABILITY_ENVELOPE_HUMAN_CONFIRMED_2026,
      },
    ],
    options: [
      {
        id: 'torre-side-well',
        kind: 'accessory',
        label: 'Side Well (vórtex para fusão de cavacos e adição de elementos de liga)',
        description:
          'Módulo/acessório opcional que combina o forno de eixo com um sistema de vórtex ' +
          'posicionado num "side well" lateral, permitindo reciclagem/processamento direto no forno ' +
          'central de cavacos oriundos de usinagem e de retornos oriundos de operações de fundição. ' +
          'Não é Technology independente nem produto comercial autônomo — é um acessório da linha ' +
          'Forno Torre FMT. Taxa de fusão no side well: 500 kg a 2 t/h; taxa de fusão no eixo (com ' +
          'Combination Furnace): 500 kg a 5 t/h; capacidade de manutenção: 5t a 30t.',
        compatibleConstructionVariants: [],
        dataGaps: [],
        provenance: PROVENANCE_ONDA2.TORRE_SHAFT_FURNACE_FMT_HE,
      },
    ],
    /**
     * Matriz de 25 combinações homologadas (12 tilting + 13 static), documentadas nos desenhos
     * técnicos Kippofen/ZSB-Standofen — ver capacity-matrices/torre-fmt.ts. Não são 25 Equipment
     * independentes: são opções de capacidade da mesma linha, cada uma com dimensões físicas;
     * só as 2 que têm `equipmentId` preenchido (1.500/3.000 e 3.000/6.000, tilting) têm ficha
     * técnica comercial completa cadastrada como Equipment próprio.
     */
    capacityMatrix: torreFmtCapacityMatrix,
    systemExamples: [],
    ctaOrcamento: false,
    provenance: PROVENANCE_ONDA2.TORRE_SHAFT_FURNACE_FMT_HE,
  },
  {
    id: 'inducao-coreless',
    slug: 'inducao-coreless',
    kind: 'portfolio',
    label: 'Forno de Indução Coreless (sem núcleo)',
    summary:
      'Forno de indução sem núcleo (coreless): bobina ao redor de um cadinho refratário, carga ' +
      'toda dentro do campo indutor. Documentado como o mais adequado para fusão intermitente de ' +
      'ligas variadas, com esvaziamento completo sem problema (favorece troca de liga). Parte da ' +
      'linha "Fornos de Indução MF" (Média Frequência) da HORMESA — fabricante direto, circuito ' +
      'ressonante paralelo (diferencial de engenharia vs. concorrentes), estrutura de aço com ' +
      'núcleos magnéticos. "ICS" NÃO é fabricante nem modelo comercial desta linha — refere-se ao ' +
      'tipo de fonte/sistema (conversor) utilizado pela HORMESA (validação humana direta).',
    manufacturer: { name: 'HORMESA (Hornos y Metales S.A.)', role: 'fabricante' },
    partner: { name: 'Jung-Hormesa', role: 'parceiro_distribuidor', country: 'Brasil' },
    needIds: ['fusao-flexivel-troca-liga', 'controle-metalurgico-inducao'],
    processIds: [],
    benefits: [
      {
        kind: 'technical_data',
        label:
          'Metais/ligas documentados: ligas de cobre de alta temperatura (Cupro-Níquel, bronzes ' +
          'de alumínio) — fusão intermitente de variedades de ligas',
        provenance: PROVENANCE_ONDA2.INDUCAO_COMPARISON_SELECTION_TABLE,
      },
      {
        kind: 'declared_benefit',
        label: 'Esvaziamento completo sem problema — favorece troca de liga',
        provenance: PROVENANCE_ONDA2.INDUCAO_COMPARISON_SELECTION_TABLE,
      },
      {
        kind: 'declared_benefit',
        label: 'Revestimento refratário curto e barato, fácil de reforrar',
        provenance: PROVENANCE_ONDA2.INDUCAO_COMPARISON_SELECTION_TABLE,
      },
      {
        kind: 'declared_benefit',
        label:
          'Circuito ressonante paralelo (vs. série, usado por concorrentes): menor corrente nos ' +
          'componentes elétricos, maior vida útil, maior margem de proteção contra picos de rede',
        provenance: PROVENANCE_ONDA2.INDUCAO_INSTITUTIONAL_ENGINEERING,
      },
      {
        kind: 'declared_benefit',
        label:
          'Estrutura de aço com núcleos magnéticos (exigido por norma CE europeia), bobinas de ' +
          'cobre 99,99% puro — diferenciais construtivos declarados vs. concorrentes',
        provenance: PROVENANCE_ONDA2.INDUCAO_INSTITUTIONAL_ENGINEERING,
      },
      {
        kind: 'commercial_claim',
        label:
          '"80% Eficiência" / "Zero emissões de combustão" / "100% ambiente de trabalho limpo" — ' +
          'material comercial (Benefícios_Ambientais_dos_Fornos_de_Indução.pdf), números fixos que ' +
          'divergem da faixa mais técnica documentada (65–75%, ver dataGap) — não tratado como fato',
        provenance: PROVENANCE_ONDA2.INDUCAO_BENEFICIOS_AMBIENTAIS_COMMERCIAL,
      },
      {
        kind: 'commercial_claim',
        label:
          'Casos "Fundição em Quebec" (dobro de eficiência, 2,5 GJ/t economizados) e "-20% custos ' +
          'operacionais" — sem nome de empresa nem fonte externa verificável',
        provenance: PROVENANCE_ONDA2.INDUCAO_BENEFICIOS_AMBIENTAIS_COMMERCIAL,
      },
    ],
    dataGaps: [
      {
        description:
          'Nenhuma tabela de modelos/capacidades por potência documentada para Coreless como linha ' +
          'comercial — nenhum Equipment é cadastrado nesta onda. O único dado quantitativo real ' +
          'ligado a um forno coreless específico (sistema "450kW 2x1000kg") é registrado como ' +
          'exemplo de sistema documentado (`systemExamples`), não como modelo comercial.',
        provenance: PROVENANCE_ONDA2.INDUCAO_ICS_SYSTEM_LAYOUT,
      },
      {
        description:
          'Eficiência térmica documentada em duas faixas não reconciliadas: "~65%" (comparativo ' +
          'Coreless×Channel, cenário 250kW/latão) e "65–75%" (catálogo institucional de engenharia, ' +
          'genérico para a linha MF). "80% eficiência" (material comercial) não é tratado como fato ' +
          'técnico — ver benefit commercial_claim acima.',
        provenance: PROVENANCE_ONDA2.INDUCAO_COMPARISON_SELECTION_TABLE,
      },
      {
        description:
          'Frequência real de operação da bobina não confirmada: a tabela comparativa cita "50 Hz" ' +
          '(possivelmente frequência de rede), enquanto a linha é chamada de "Fornos de Indução MF" ' +
          '(Média Frequência) no catálogo institucional — tensão não reconciliada.',
        provenance: PROVENANCE_ONDA2.INDUCAO_COMPARISON_DIMENSIONING_TABLE,
      },
      {
        description:
          'Relação exata entre "ICS" (tipo de fonte/sistema) e possíveis fornecedores externos de ' +
          'conversores não está documentada em detalhe — não presumir fabricante específico.',
        provenance: PROVENANCE_ONDA2.INDUCAO_TAXONOMY_HUMAN_CONFIRMED,
      },
    ],
    options: [],
    capacityMatrix: [],
    systemExamples: [
      {
        id: 'inducao-coreless-sistema-450kw-2x1000kg',
        label: 'Sistema documentado: 450 kW com 2 fornos coreless de 1.000 kg (conversor compartilhado)',
        description:
          'Projeto de engenharia real (`450kW 2x1000kg Sample Layouts.pdf`): 2 fornos coreless de ' +
          '1.000 kg compartilhando 1 conversor de 450 kW (440V/660V), com chave de transferência ' +
          'pneumática entre os fornos. NÃO é produto comercial padrão nem tabela de modelo — é um ' +
          'arranjo técnico específico documentado, preservado aqui como evidência de configuração ' +
          'de sistema. "ICS1000" (identificador usado no desenho-fonte para os fornos) é mantido só ' +
          'como identificador técnico documental interno; "ICS" não é fabricante nem modelo ' +
          'comercial (ver dataGap acima).',
        values: [
          { value: 450, unit: 'kW', condition: 'potência do conversor compartilhado', provenance: PROVENANCE_ONDA2.INDUCAO_ICS_SYSTEM_LAYOUT },
          { value: 2, unit: 'unidades', condition: 'número de fornos no sistema', provenance: PROVENANCE_ONDA2.INDUCAO_ICS_SYSTEM_LAYOUT },
          { value: 1000, unit: 'kg', condition: 'capacidade nominal por forno (rótulo do projeto)', provenance: PROVENANCE_ONDA2.INDUCAO_ICS_SYSTEM_LAYOUT },
          { value: 1190, unit: 'kg', condition: 'capacidade ao nível da bobina, metal cobre (8,02 g/cm³)', provenance: PROVENANCE_ONDA2.INDUCAO_ICS_SYSTEM_LAYOUT },
          { value: 1412, unit: 'kg', condition: 'capacidade máxima de carga, metal cobre', provenance: PROVENANCE_ONDA2.INDUCAO_ICS_SYSTEM_LAYOUT },
        ],
        dataGaps: [],
        provenance: PROVENANCE_ONDA2.INDUCAO_ICS_SYSTEM_LAYOUT,
      },
    ],
    ctaOrcamento: false,
    provenance: PROVENANCE_ONDA2.INDUCAO_COMPARISON_SELECTION_TABLE,
  },
  {
    id: 'inducao-channel',
    slug: 'inducao-channel',
    kind: 'portfolio',
    label: 'Forno de Indução Channel (canal)',
    summary:
      'Forno de indução tipo canal (channel): bobina em torno de um canal cheio de metal líquido, ' +
      'conectado a uma câmara superior maior. Documentado como o mais adequado para fusão contínua ' +
      'de uma única liga (24h, incluindo manutenção em fins de semana), com menor consumo de ' +
      'energia entre os tipos de indução, mas troca de liga difícil (requer "wash heat"). Parte da ' +
      'mesma linha institucional "Fornos de Indução MF" da HORMESA que o Coreless — mas é uma ' +
      'arquitetura de equipamento fisicamente distinta, não uma variante da mesma Technology.',
    manufacturer: { name: 'HORMESA (Hornos y Metales S.A.)', role: 'fabricante' },
    partner: { name: 'Jung-Hormesa', role: 'parceiro_distribuidor', country: 'Brasil' },
    needIds: ['fusao-continua-liga-unica', 'controle-metalurgico-inducao'],
    processIds: [],
    benefits: [
      {
        kind: 'technical_data',
        label:
          'Metais/ligas documentados: latões com/sem chumbo, bronzes, cobre DHP/ETP/DLP — fusão ' +
          'contínua de liga única',
        provenance: PROVENANCE_ONDA2.INDUCAO_COMPARISON_SELECTION_TABLE,
      },
      {
        kind: 'declared_benefit',
        label:
          'Em fundições de latão, não gera perdas de zinco nem fumos (mecanismo: fusão elétrica ' +
          'sem combustão direta)',
        provenance: PROVENANCE_ONDA2.INDUCAO_VS_COMBUSTIVEL_DOCX,
      },
      {
        kind: 'declared_benefit',
        label: 'Excelente para manutenção/espera e para vazamento/fundição (flexibilidade de forma e tamanho)',
        provenance: PROVENANCE_ONDA2.INDUCAO_COMPARISON_SELECTION_TABLE,
      },
      {
        kind: 'declared_benefit',
        label: 'Refratário de longa vida útil; reforro do indutor fácil (reforro do shell relativamente complicado)',
        provenance: PROVENANCE_ONDA2.INDUCAO_COMPARISON_SELECTION_TABLE,
      },
      {
        kind: 'commercial_claim',
        label:
          '"80% Eficiência" / "Zero emissões de combustão" / "100% ambiente de trabalho limpo" — ' +
          'material comercial (Benefícios_Ambientais_dos_Fornos_de_Indução.pdf), números fixos que ' +
          'divergem da faixa mais técnica documentada (65–75%, ver dataGap) — não tratado como fato',
        provenance: PROVENANCE_ONDA2.INDUCAO_BENEFICIOS_AMBIENTAIS_COMMERCIAL,
      },
      {
        kind: 'commercial_claim',
        label:
          'Caso "Fundição na Austrália" (zinco, -20% custos operacionais, eliminação de ' +
          'contaminação localizada) — sem nome de empresa nem fonte externa verificável',
        provenance: PROVENANCE_ONDA2.INDUCAO_BENEFICIOS_AMBIENTAIS_COMMERCIAL,
      },
    ],
    dataGaps: [
      {
        description:
          'Nenhuma tabela de modelos/capacidades por potência documentada para Channel como linha ' +
          'comercial — nenhum Equipment é cadastrado nesta onda. O único dado quantitativo com ' +
          'ficha completa (comparativo 250kW/latão/1,5t/h) é um cenário contextual, não um modelo ' +
          '— ver `ComparisonScenario` em capacity-matrices/../comparison-scenarios (índice do ' +
          'grafo), nunca um Equipment próprio.',
        provenance: PROVENANCE_ONDA2.INDUCAO_COMPARISON_DIMENSIONING_TABLE,
      },
      {
        description:
          'Eficiência térmica documentada apenas no cenário comparativo específico ("~85%", ' +
          '250kW/latão) — não confirmada como valor genérico da tecnologia Channel fora desse ' +
          'cenário. "80% eficiência" (material comercial, não distingue Coreless de Channel) não é ' +
          'tratado como fato técnico — ver benefit commercial_claim acima.',
        provenance: PROVENANCE_ONDA2.INDUCAO_COMPARISON_SELECTION_TABLE,
      },
      {
        description:
          'Frequência real de operação da bobina não confirmada (mesma ambiguidade "50 Hz" vs. ' +
          '"MF" registrada para Coreless) — tensão não reconciliada.',
        provenance: PROVENANCE_ONDA2.INDUCAO_COMPARISON_DIMENSIONING_TABLE,
      },
    ],
    options: [],
    capacityMatrix: [],
    systemExamples: [],
    ctaOrcamento: false,
    provenance: PROVENANCE_ONDA2.INDUCAO_COMPARISON_SELECTION_TABLE,
  },
];

export const technologiesOnda2: Technology[] = rawTechnologies.map((technology) =>
  technologySchema.parse(technology)
);
