import type { ProvenanceRef } from '@/types/graph';

/**
 * Registro central de proveniência da Onda 2 — ESCOPO DESTA ONDA: apenas Fornos Revérberos
 * (HORSC / SH-HOR-SSSH). Forno Torre e Fornos por indução (também previstos para a Onda 2 em
 * docs/12_configurador_adaptativo.md) NÃO são cobertos por este arquivo — aguardam autorização
 * própria.
 *
 * Cada entrada corresponde a uma leitura verificada em
 * docs/knowledge-base/TECHNICAL_KNOWLEDGE_BASE.md (seção 5) e
 * docs/knowledge-base/SOURCE_CONFLICTS.md (item 3), incluindo a validação humana direta que
 * precisou a taxonomia HORSC × SH/HOR-SSSH antes desta modelagem.
 *
 * `sourceDocument` é relativo à raiz do acervo somente-leitura
 * `C:\Users\Spinelli\Documents\HORMESA - JUNG\`.
 */
export const PROVENANCE_ONDA2 = {
  REVERBERO_TAXONOMY_HUMAN_CONFIRMED: {
    sourceDocument: 'validação humana direta — Cristian, sessão de 2026-08-16 (Fundação de Dados, Onda 2, pré-modelagem)',
    section: 'Validação humana dos Fornos Revérberos, registrada antes do início da modelagem de código da Onda 2',
    confidence: 'human_confirmed',
    note:
      'HORSC = revérbero de soleira seca, forno de fusão com câmara de manutenção, NÃO é forno a ' +
      'cadinho (fotos de forno a cadinho em pastas do acervo relacionadas não são evidência de ' +
      'identidade). SH, também referido como HOR-SSSH, = revérbero de soleira úmida; modelos ' +
      'SH1.0/SH2.0/SH3.0/SH6.0 pertencem a esta família. HORSC e SH/HOR-SSSH NÃO são sinônimos — ' +
      'são duas variantes tecnológicas distintas (construção de soleira) dentro da mesma família ' +
      'comercial "Fornos Revérberos". SHO.6 mantém grafia literal da fonte, não reconciliado com a ' +
      'família SH até confirmação específica. HOR-SH é nomenclatura documental em aberto — não vira ' +
      'Technology nem Equipment separado sem dados suficientes. Revérberos são aplicáveis/ofertados ' +
      'também para cobre (dado quantitativo de cobre, quando existir, mantém provenance própria — ' +
      'ver HORMESA_PIROREFINACION_COBRE_CONTEXT abaixo). A faixa "5 a 500 ton/h" não deve ser usada ' +
      'como especificação válida de nenhuma variante.',
  },
  REVERBERO_PPTX_TITLE_SHO: {
    sourceDocument: 'material/CATÁLOGOS LINHAS JUNG-HORMESA EM PPTX/Fornos Revérberos.pptx',
    section: 'slide 2 — título "Fornos Revérberos modelo SHO"',
    knowledgeBaseRef: 'TECHNICAL_KNOWLEDGE_BASE.md#5-forno-revérbero',
    confidence: 'primary',
    note: 'Uma das duas grafias de título do mesmo catálogo-fonte — ver SOURCE_CONFLICTS.md item 3.',
  },
  REVERBERO_PDF_TITLE_HORSC: {
    sourceDocument: 'material/Fornos Revérberos Jung-Hormesa.pdf',
    section: 'página equivalente ao slide 2 do pptx — título "Fornos Revérberos modelo HORSC"',
    knowledgeBaseRef: 'TECHNICAL_KNOWLEDGE_BASE.md#5-forno-revérbero',
    confidence: 'primary',
    note: 'Segunda grafia de título do mesmo catálogo-fonte — precisada pela validação humana como variante de soleira seca (HORSC), não sinônimo de SH.',
  },
  REVERBERO_PPTX_MODEL_TABLE: {
    sourceDocument: 'material/CATÁLOGOS LINHAS JUNG-HORMESA EM PPTX/Fornos Revérberos.pptx',
    section: 'slide 3 — tabela de modelos (Modelo / Capacidade kg Al / Produção kg Al/h / Potência kW)',
    knowledgeBaseRef: 'TECHNICAL_KNOWLEDGE_BASE.md#5-forno-revérbero',
    confidence: 'primary',
    note:
      'Tabela lista SHO.6, SH1.0, SH2.0, SH3.0, SH6.0 — mistura os prefixos "SHO" e "SH". Por ' +
      'validação humana, os modelos SH1.0-SH6.0 pertencem à família soleira úmida (SH/HOR-SSSH); ' +
      'SHO.6 mantido com grafia literal, não reconciliado automaticamente.',
  },
  REVERBERO_PPTX_APPLICATION: {
    sourceDocument: 'material/CATÁLOGOS LINHAS JUNG-HORMESA EM PPTX/Fornos Revérberos.pptx',
    section: 'slides 2-4 — aplicação, matéria-prima e tipo de soleira',
    knowledgeBaseRef: 'TECHNICAL_KNOWLEDGE_BASE.md#5-forno-revérbero',
    confidence: 'primary',
    note: 'Fusão e manutenção de alumínio na mesma unidade; matéria-prima: lingotes, sucatas e retornos; soleira seca, úmida ou mista "de acordo com o processo do cliente".',
  },
  REVERBERO_PPTX_BENEFITS: {
    sourceDocument: 'material/CATÁLOGOS LINHAS JUNG-HORMESA EM PPTX/Fornos Revérberos.pptx',
    section: 'slide 4-5 — benefícios declarados',
    knowledgeBaseRef: 'TECHNICAL_KNOWLEDGE_BASE.md#5-forno-revérbero',
    confidence: 'primary',
  },
  REVERBERO_PPTX_CAPACITY_RANGE_UNRELIABLE: {
    sourceDocument: 'material/CATÁLOGOS LINHAS JUNG-HORMESA EM PPTX/Fornos Revérberos.pptx',
    section: 'slide 5 — texto "capacidades de fusão de 5 a 500 ton/h" e "armazenamento em espera de até 50 toneladas"',
    knowledgeBaseRef: 'TECHNICAL_KNOWLEDGE_BASE.md#5-forno-revérbero',
    confidence: 'unconfirmed',
    note:
      'Inconsistência interna não reconciliada com a tabela de modelos do mesmo slide (máximo real ' +
      '2000 kg Al/h no SH6.0) — ver SOURCE_CONFLICTS.md item 4. NÃO usado como especificação válida ' +
      'em nenhum dado cadastrado nesta onda; registrado aqui apenas para rastreabilidade do conflito.',
  },
  HORMESA_2024_HORSC_MENTION: {
    sourceDocument: 'material/HORMESA_2024.pdf',
    section: 'catálogo institucional — menção a HORSC como "double chamber furnace"',
    knowledgeBaseRef: 'TECHNICAL_KNOWLEDGE_BASE.md#5-forno-revérbero',
    confidence: 'unconfirmed',
    note: 'Menção institucional breve, não detalhada tecnicamente neste documento — usada apenas como corroboração indireta da identidade HORSC, não como fonte de dado quantitativo.',
  },
  HORMESA_PIROREFINACION_COBRE_CONTEXT: {
    sourceDocument: 'material/REFINO COBRE/COBRE/.../HORMESA_PIROREFINACION.pdf',
    section: 'documento completo — "Proceso de Pirorrefinación de Chatarra de Cobre"',
    knowledgeBaseRef: 'TECHNICAL_KNOWLEDGE_BASE.md#14-fusão-de-cobre--pirorrefino-hormesa-fonte-primária-em-espanhol',
    confidence: 'primary',
    note:
      'IMPORTANTE — este documento descreve pirorrefino de cobre em FORNO ROTATIVO (cilíndrico-' +
      'cônico), não em forno revérbero — não é fonte técnica direta da aplicação de revérbero em ' +
      'cobre. Citado aqui apenas como contexto de que o grupo HORMESA atende cobre como metal, e ' +
      'como registro de que esse dado não deve ser tratado como meramente histórico/descartado ' +
      '(instrução de validação humana, ver REVERBERO_TAXONOMY_HUMAN_CONFIRMED). A aplicação de ' +
      'revérbero (HORSC ou SH/HOR-SSSH) especificamente em cobre é afirmada pela validação humana, ' +
      'não por este documento — nenhum dado quantitativo de cobre é atribuído a nenhum Equipment de ' +
      'revérbero nesta onda.',
  },

  // -----------------------------------------------------------------------------------------
  // Forno Torre — FMT (linha "FMT Stack Melter" / Shaft Melting Furnace). Investigação em duas
  // rodadas: a primeira leu o catálogo comercial genérico e a ficha ampliada do "FMT C 1000"; a
  // segunda leu documentação primária do fabricante (FMT), desenhos técnicos de dimensão e duas
  // cotações comerciais reais, que reformularam a leitura de "FMT C 1000".
  // -----------------------------------------------------------------------------------------

  TORRE_PPTX_GENERIC_CAPACITY: {
    sourceDocument: 'material/CATÁLOGOS LINHAS JUNG-HORMESA EM PPTX/Fornos Torre FMT.pptx',
    section: 'slide 3 — tabela de especificações genéricas da linha (não nomeia um modelo)',
    knowledgeBaseRef: 'TECHNICAL_KNOWLEDGE_BASE.md#3-forno-torre--linha-fmt',
    confidence: 'primary',
    note:
      'Consumo de energia: "< 550 kWh/t" (torre fusora) e "< 40 kWh" (câmara de espera) — diverge ' +
      'da versão PDF do mesmo catálogo (TORRE_PDF_GENERIC_CAPACITY). Ver conflito de consumo, não ' +
      'reconciliado.',
  },
  TORRE_PDF_GENERIC_CAPACITY: {
    sourceDocument: 'material/Fornos Torre FMT Jung-Hormesa.pdf',
    section: 'página de especificações (mesmo layout do slide 3 do pptx)',
    knowledgeBaseRef: 'TECHNICAL_KNOWLEDGE_BASE.md#3-forno-torre--linha-fmt',
    confidence: 'primary',
    note:
      'Consumo de energia: "< 600 kWh/t" (torre fusora) e "< 50 kWh" (câmara de espera) — diverge ' +
      'da versão PPTX do mesmo catálogo (TORRE_PPTX_GENERIC_CAPACITY). Ver conflito de consumo, não ' +
      'reconciliado.',
  },
  TORRE_CATALOGO_INFORMATIVO_FMT_C1000: {
    sourceDocument: 'material/FORNO TORRE/CATALOGO INFORMATIVO FMT.pdf',
    section: 'ficha técnica ampliada, modelo rotulado "FMT C 1000" (3.000 kg/h produção, 10.000 kg manutenção, basculante)',
    knowledgeBaseRef: 'TECHNICAL_KNOWLEDGE_BASE.md#17-forno-torre-fmt--ficha-técnica-detalhada-de-modelo-fonte-primária-ampliada',
    confidence: 'primary',
    note:
      'Fonte que rotula "FMT C 1000" como nome do FORNO inteiro (3.000/10.000 kg). ATENÇÃO: duas ' +
      'cotações comerciais lidas depois (TORRE_QUOTATION_1500_3000, TORRE_QUOTATION_3000_6000) ' +
      'usam "FMT C 1000" para nomear especificamente a UNIDADE DE CARREGAMENTO (elevador), com a ' +
      'mesma especificação nas duas cotações, para fornos de tamanho diferente. A identidade exata ' +
      'do que "FMT C 1000" designa não está resolvida — não presumir que é sempre o forno inteiro. ' +
      'Consumo de energia citado aqui: "< 600 kWh/t" (fusão) e "< 50 kWh/t" (espera), a 720°C — ' +
      'coincide com TORRE_PDF_GENERIC_CAPACITY, diverge de TORRE_PPTX_GENERIC_CAPACITY. Peso do ' +
      'forno com refratário: aprox. 75 toneladas — dado ESTRUTURAL/de transporte, nunca capacidade ' +
      'de processo.',
  },
  TORRE_SHAFT_FURNACE_FMT_HE: {
    sourceDocument: 'material/FORNO TORRE/Shaft Furnace_FMT-HE.pdf',
    section: 'documento primário do fabricante (FMT), inglês — slide "Design – Shaft Furnace" (consumo/recuperação) e slide "Shaft Melting Furnace – Product Range"',
    confidence: 'primary',
    note:
      'Fonte primária direta da FMT (não a versão comercializada pela Jung-Hormesa). Confirma "Low ' +
      'energy consumption <550 kWh/t" e "High metal recovery >98,5%" — mesmo valor da versão PPTX ' +
      'do catálogo Jung-Hormesa (TORRE_PPTX_GENERIC_CAPACITY), não da versão PDF/ficha FMT C 1000. ' +
      'Product Range (faixa de todo o portfólio, não um modelo): fusão 500 kg/h a 5 t/h; manutenção ' +
      '1 t a 30 t; retirada de metal: "Manual/automatic tapping system" ou "Tilting Furnace" — as ' +
      'duas opções de retirada citadas lado a lado, no mesmo bullet "Metal take out". "Combination ' +
      'Furnace": forno de eixo combinado com sistema vortex posicionado em um "side well" para ' +
      'fusão de cavacos/adição de elementos de liga — melting rate no side well 500 kg–2 t/h; ' +
      'melting rate no eixo 500 kg–5 t/h; capacidade de manutenção 5t–30t.',
  },
  TORRE_KIPPOFEN_TILTING_DIMENSIONS: {
    sourceDocument: 'material/FORNO TORRE/Kippofen Abmaße-0000_TILTING MODELS.PDF',
    section: 'desenho técnico "ZSB-Kippofen Abmaße" (assembly drawing), autoria "Kübert"/FMT, datado 18.11.2022 — tabela "Schmelzen Kg/h (melting) × Warmhalten Kg (holding)" com dimensões A–F por combinação',
    confidence: 'validated',
    note:
      '12 combinações válidas de fusão×manutenção documentadas para a variante BASCULANTE (tilting), ' +
      'cada uma com dimensões físicas próprias (A–F, em mm). Confirmado por leitura direta do ' +
      'desenho técnico com tabela em alemão/inglês. Duas combinações desta tabela (1500/3000 e ' +
      '3000/6000) foram confirmadas por cotação comercial real — ver TORRE_QUOTATION_1500_3000 e ' +
      'TORRE_QUOTATION_3000_6000, cujas dimensões batem exatamente com as desta tabela.',
  },
  TORRE_ZSB_STATIC_DIMENSIONS: {
    sourceDocument: 'material/FORNO TORRE/ZSB-Standofen-0000_STATIC FURNACES.pdf',
    section: 'desenho técnico "ZSB-Standofen-Abmaße" (assembly drawing), autoria "Kübert"/FMT, datado 11.02.2026 — mesma estrutura de tabela do desenho tilting, sem dimensão de altura de basculamento',
    confidence: 'validated',
    note:
      '13 combinações válidas de fusão×manutenção documentadas para a variante ESTÁTICA (static) — ' +
      'mesmas combinações da tabela tilting, mais uma (2000 kg/h + 6000 kg), com dimensões físicas ' +
      'diferentes (corpo mais compacto, sem altura de basculamento). Nenhuma das combinações desta ' +
      'tabela foi confirmada por cotação comercial real nesta rodada — dimensões apenas.',
  },
  TORRE_QUOTATION_1500_3000: {
    sourceDocument: 'HORMESA - JUNG/OFERTAS/FABRICANTES/AG2511043 FMT 1500-3000 tilting.pdf',
    section: 'Cotação comercial real nº 2511043, FMT Future Metals Technologies GmbH → Jung-Hormesa (Cristian Spinelli Villaverde), datada 06.08.2025, assinada por Volkmar Krabb — "FMT Stack Melter 1.500/3.000, tilting", ficha técnica completa + preços',
    confidence: 'primary',
    note:
      'Fonte comercial primária direta, não um catálogo genérico. Confirma nomenclatura comercial ' +
      '"FMT Stack Melter [fusão]/[manutenção], tilting". Especificação: capacidade 3.000 kg, taxa de ' +
      'fusão 1.500 kg/h, rendimento ≥98,5% (50% lingotes/50% retornos), temperatura do banho 750°C, ' +
      'queimadores fusão 2×320 kW + manutenção 1×230 kW (total 870 kW), consumo em 720°C: fusão ' +
      '<60 m³/t, manutenção <4 m³/(h·t) — UNIDADE DE GÁS (m³), diferente de kWh/t usado nas demais ' +
      'fontes desta família — não converter/equiparar. Peso de embarque do corpo do forno (com ' +
      'refratário) ≈30t — dado estrutural. Seção "Charging unit FMT C 1000": capacidade de içamento ' +
      '1000 kg, velocidade 7 m/min, ângulo 145°, ruptura de corrente 180.000 N, consumo 8 kVA — ' +
      'especificação IDÊNTICA à mesma seção na cotação 3000/6000 (TORRE_QUOTATION_3000_6000), apesar ' +
      'de fornos de tamanho diferente — reforça a leitura de que "FMT C 1000" é o código do ' +
      'elevador/unidade de carregamento, não do forno. Preços: elevador, coifa de gases e defletor ' +
      'são itens de linha separados na cotação (dado comercial sensível — não usado no grafo, só ' +
      'como evidência de modularidade).',
  },
  TORRE_QUOTATION_3000_6000: {
    sourceDocument: 'HORMESA - JUNG/OFERTAS/FABRICANTES/AG2511044 FMT 3000-6000 tilting.pdf',
    section: 'Cotação comercial real nº 2511044, FMT Future Metals Technologies GmbH → Jung-Hormesa (Cristian Spinelli Villaverde), datada 06.08.2025, assinada por Volkmar Krabb — "FMT Stack Melter 3.000/6.000, tilting", ficha técnica completa + preços',
    confidence: 'primary',
    note:
      'Mesmo padrão da cotação 1500/3000 (ver TORRE_QUOTATION_1500_3000). Especificação: capacidade ' +
      '6.000 kg, taxa de fusão 3.000 kg/h, rendimento ≥98,5%, temperatura do banho 750°C, ' +
      'queimadores fusão 3×630 kW + manutenção 2×320 kW (total 2.210 kW), consumo em 720°C: fusão ' +
      '<60 m³/t, manutenção <4 m³/(h·t). Peso de embarque ≈30t (mesmo valor da cotação menor — ' +
      'possível arredondamento de template, não confirmado). Seção "Charging unit FMT C 1000" ' +
      'idêntica à da cotação 1500/3000.',
  },
  TORRE_FMT_INSTITUTIONAL_2022: {
    sourceDocument: 'HORMESA - JUNG/SOCIOS ESTRATÉGICOS/2022-06 Presentation FMT - EN.pdf',
    section: 'apresentação institucional da FMT (fabricante), inglês, junho de 2022 — slides "FMT Shaft Melting Furnace – Product Range" e "Design – Shaft Furnace"',
    confidence: 'primary',
    note:
      'Terceira fonte independente (após TORRE_PPTX_GENERIC_CAPACITY e TORRE_SHAFT_FURNACE_FMT_HE) ' +
      'a citar "<550 kWh/t" e ">98,5%" — todas de autoria FMT em inglês/alemão. Confirma faixa de ' +
      'produto idêntica: fusão 500 kg/h–5 t/h, manutenção 1t–30t. Automotive Foundry Industry e ' +
      'Recycling Industry citadas como principais indústrias atendidas — não cita HPDC nem GDC ' +
      'nominalmente.',
  },
  TORRE_EXCEL_MODEL_SPECS_2026: {
    sourceDocument: 'HORMESA - JUNG/OFERTAS/FORNOS TORRE FMT HORMESA/tabela especificações de variados modelos FMT.xlsx',
    section:
      'Planilha comparativa dos 5 modelos da linha (500/1000, 750/1500, 1000/2000, 1500/3000, ' +
      '3000/6000) — capacidade, queimadores, potência, consumo, elevador, carrinho, pintura padrão',
    confidence: 'primary',
    note:
      'Fonte tabular com células mescladas — valores "iguais à célula de origem" foram lidos ' +
      'explicitamente célula a célula, nunca presumidos como ausentes por causa do merge. O modelo ' +
      '"500/1000" (fixo, não basculante) existe nesta planilha, mas NÃO é apresentado como modelo ' +
      'comercial ativo nesta etapa (decisão de produto, não lacuna de dado) — ver dataGap da ' +
      'Technology torre-fmt. Dimensões/volume/peso do carrinho para os modelos 1500/3000 e 3000/6000 ' +
      'estão genuinamente vazios nesta planilha (não é artefato de merge) — gap real de dado.',
  },
  TORRE_HONDA_1000_2000_PROPOSAL_2025: {
    sourceDocument:
      'HORMESA - JUNG/OFERTAS/FORNOS TORRE FMT HORMESA/HONDA AUTOMOVEIS- Forno Torre 1000-2000 - 000863.v0 - 2025.docx',
    section:
      'Proposta técnica nº 000863.v0 (2025), "Forno Tipo Torre 1000kg/h + 2000 kg espera ' +
      'basculante" — descrição tecnológica completa, subsistemas, ficha técnica, automação e opcionais',
    confidence: 'primary',
    note:
      'Fonte primária da descrição de funcionamento (torre cônica, pré-aquecimento, coifa/abafador, ' +
      'portas hidráulicas, sistema basculante, queimadores, elevador, automação Siemens S7-1500/TIA ' +
      'Portal). Dados comerciais (preço, condições de pagamento, validade, dados do cliente) ' +
      'deliberadamente NÃO importados para o grafo. ATENÇÃO — inconsistência documental: a seção de ' +
      'preço do mesmo documento rotula o equipamento como "Forno tipo Torre FMT Hormesa 750/1500, ' +
      'basculante", enquanto capa, descrição e ficha técnica inteira (870 kW, elevador FMT C500, ' +
      'FMT C500 = 500 kg) são inequivocamente do 1000/2000 — tratado como erro de template/cotação ' +
      'anterior não atualizada, NÃO usado para redefinir o modelo técnico. Consumo declarado (fusão ' +
      '<60 m³/t, espera <4 m³/(h·t)) diverge em unidade do valor em kWh/t da mesma coluna na planilha ' +
      'comparativa (TORRE_EXCEL_MODEL_SPECS_2026) — não reconciliado, não publicado na interface ' +
      'principal (ver dataGap).',
  },
  TORRE_CAPABILITY_ENVELOPE_HUMAN_CONFIRMED_2026: {
    sourceDocument: 'validação humana direta — Cristian, sessão de 2026-08-17 (evolução da família FMT no Beta v1)',
    section: 'Envelope tecnológico máximo da família FMT, para comunicação institucional (não modelo comercial)',
    confidence: 'human_confirmed',
    note:
      'Confirma que a FMT desenvolve configurações especiais além dos 4 modelos padronizados ativos ' +
      '(750/1500, 1000/2000, 1500/3000, 3000/6000): fusão até 5.000 kg/h, holding/manutenção até ' +
      '20.000 kg, side well para cavacos até 2.000 kg/h. Estes números NÃO geram modelo comercial, ' +
      'ficha técnica, combinação intermediária ou tabela comparativa — servem só para comunicar o ' +
      'envelope máximo da família. Superam explicitamente a leitura anterior de holding "5t–30t" ' +
      '(ver TORRE_SHAFT_FURNACE_FMT_HE) como valor público a apresentar; a leitura de 30t permanece ' +
      'registrada só como dataGap interno pendente de validação, nunca exibida na interface.',
  },
  TORRE_STATIC_SIDEWELL_PUMP_HUMAN_CONFIRMED: {
    sourceDocument: 'validação humana direta — Cristian, sessão de 2026-08-16 (Fundação de Dados, Onda 2, investigação Forno Torre)',
    section: 'Complemento de domínio sobre Side Well, tapping system e compatibilidade static+Side Well+bomba, registrado nesta sessão',
    confidence: 'human_confirmed',
    note:
      'Confirma que: (1) Side Well é módulo/acessório opcional da linha Forno Torre FMT, permitindo ' +
      'reciclagem/processamento no forno central de cavacos de usinagem e retornos de fundição — não ' +
      'é Technology nem produto comercial autônomo; (2) na variante static, a solução mais comum de ' +
      'retirada de metal é o tapping system (não é Technology independente); (3) um forno Torre ' +
      'STATIC equipado com Side Well pode trabalhar com bombas de transferência — relação de ' +
      'compatibilidade tecnicamente válida, mas que NÃO deve virar Configuration composta ' +
      'obrigatória nem Equipment de bomba sem dados/fonte suficientes para o equipamento específico.',
  },

  // -----------------------------------------------------------------------------------------
  // Fornos por Indução — Coreless (sem núcleo) e Channel (canal). Duas Technologies distintas.
  // "ICS" NÃO é fabricante nem modelo comercial (validação humana direta) — ver
  // INDUCAO_TAXONOMY_HUMAN_CONFIRMED. Nenhum Equipment é cadastrado nesta onda (sem catálogo
  // comercial completo documentado).
  // -----------------------------------------------------------------------------------------

  INDUCAO_TAXONOMY_HUMAN_CONFIRMED: {
    sourceDocument: 'validação humana direta — Cristian, sessão de 2026-08-16 (Fundação de Dados, Onda 2, investigação Fornos por Indução)',
    section: 'Validação humana da documentação de Fornos por Indução, registrada antes do início da modelagem de código',
    confidence: 'human_confirmed',
    note:
      'Confirma: (1) Coreless e Channel são duas Technologies distintas, não variantes de uma só; ' +
      '(2) "ICS" NÃO é fabricante da linha nem modelo comercial — refere-se ao tipo de fonte/' +
      'sistema (conversor) utilizado pela HORMESA; "ICS1000" é preservado só como identificador ' +
      'técnico documental interno do desenho-fonte, nunca como modelCode comercial de Equipment; ' +
      '(3) "CB-42" é código de liga/aplicação de um cliente específico, não modelo — mantido só ' +
      'como referência documental interna, nunca exibível ao usuário nem virando Equipment/' +
      'Technology/estudo de caso público; (4) o comparativo Coreless×Channel (250kW/latão/1,5t/h) ' +
      'permanece como comparação contextual entre Technologies, nunca propriedade universal; (5) ' +
      'todo conteúdo de Benefícios_Ambientais_dos_Fornos_de_Indução.pdf permanece commercial_claim, ' +
      'nunca technical_data quantitativo.',
  },
  INDUCAO_COMPARISON_DIMENSIONING_TABLE: {
    sourceDocument: 'material/FORNO INDUÇÃO/Comparison Coreless Furnace MF vs Channel Furnace.pdf',
    section: 'página 1 — tabela "Comparison of operating cost on channel furnace vis-à-vis coreless furnace" (metal: latão, taxa: 1,5 t/hr)',
    knowledgeBaseRef: 'TECHNICAL_KNOWLEDGE_BASE.md#15-comparativo-forno-de-indução-coreless--channel-cobrelatãobronze--fonte-primária-hormesa',
    confidence: 'primary',
    note:
      'Fabricante do documento: Hornos y Metales S.A. (HORMESA). Cenário único e específico: latão, ' +
      '250 kW, 1,5 t/h — todos os números desta tabela (peso útil, taxa de fusão, ciclo, produção ' +
      'diária, consumo de energia a 1000°C, eficiência térmica) são válidos SOMENTE dentro deste ' +
      'cenário, nunca como propriedade universal de Coreless ou Channel. "Nominal melt rate" ' +
      'aparece duas vezes na tabela-fonte (750/1250 kg/hr e 825/1500 kg/hr) sem explicação da ' +
      'diferença entre as duas linhas — preservado sem reconciliar. "Operating frequency: 50 Hz" ' +
      'citado para ambas — possivelmente frequência de rede, não necessariamente frequência real ' +
      'de operação da bobina (ver INDUCAO_INSTITUTIONAL_ENGINEERING sobre "Fornos de Indução MF") — ' +
      'não reconciliado.',
  },
  INDUCAO_COMPARISON_SELECTION_TABLE: {
    sourceDocument: 'material/FORNO INDUÇÃO/Comparison Coreless Furnace MF vs Channel Furnace.pdf',
    section: 'páginas 2-3 — tabela de características construtivas e critérios de seleção, incluindo texto de "Conclusion" sobre metais/ligas por tecnologia',
    knowledgeBaseRef: 'TECHNICAL_KNOWLEDGE_BASE.md#15-comparativo-forno-de-indução-coreless--channel-cobrelatãobronze--fonte-primária-hormesa',
    confidence: 'primary',
    note:
      'Fonte da aplicabilidade de metal por tecnologia: Coreless — "best suitable for melting ' +
      'varieties of alloys intermittently... melting high temperature copper alloy like Cupro-' +
      'Nickel, Al. bronzes"; Channel — "excellent choice for various types of leaded and lead free ' +
      'brasses and bronzes... best suitable for melting DHP, ETP, DLP Copper". Também fonte dos ' +
      'critérios construtivos/operacionais (flexibilidade, eficiência térmica ~65%/~85%, ' +
      'acomodação de carga, troca de liga, manutenção/holding) — cada um válido apenas como ' +
      'característica comparativa deste par de tecnologias, não como dado quantitativo universal.',
  },
  INDUCAO_INSTITUTIONAL_ENGINEERING: {
    sourceDocument: 'material/FORNO INDUÇÃO/FORNOS.docx (mesmo conteúdo de FORNO INDUÇÃO HORMESA.pdf)',
    section: 'catálogo institucional comparativo de engenharia (HORMESA vs. concorrentes), português',
    knowledgeBaseRef: 'TECHNICAL_KNOWLEDGE_BASE.md#22-fornos-de-indução-hormesa--diferenciais-de-engenharia-não-é-ficha-de-modelo-metal',
    confidence: 'primary',
    note:
      'Fonte da identidade "Fornos de Indução MF" (Média Frequência) e do fabricante direto ' +
      'HORMESA (circuito ressonante paralelo, eficiência de indução 65–75%, fator de potência ' +
      '0,98, estrutura de aço com núcleos magnéticos obrigatórios por norma CE, bobinas de cobre ' +
      '99,99% puro). Dado quantificado da cobertura/exaustor: forno de aço 1 t/h, potência ' +
      'dissipada sem cobertura ≈128 kW, com cobertura ≈75 kW. Não traz tabela de capacidade/modelo ' +
      'por metal — documento de diferenciais construtivos, não catálogo de produto.',
  },
  INDUCAO_ICS_SYSTEM_LAYOUT: {
    sourceDocument: 'material/FORNO INDUÇÃO/450kW 2x1000kg Sample Layouts.pdf',
    section: 'desenho de engenharia de 12 páginas, "450 kW - 440V/660V 2xICS1000 kg INDUCTION SYSTEM PLATFORM PROJECT"',
    knowledgeBaseRef: 'TECHNICAL_KNOWLEDGE_BASE.md#27-fornos-por-indução--sistema-ics-450kw-2x1000kg-corrigido-por-validação-humana-direta',
    confidence: 'primary',
    note:
      'ATENÇÃO: por validação humana direta (ver INDUCAO_TAXONOMY_HUMAN_CONFIRMED), este documento ' +
      'é lido como evidência técnica de SISTEMA/CONFIGURAÇÃO (um projeto real: 2 fornos coreless de ' +
      '1.000 kg compartilhando 1 conversor de 450 kW), NÃO como catálogo de produto comercial. ' +
      '"ICS" é o tipo de fonte/sistema (conversor) usado pela HORMESA, não fabricante nem modelo — ' +
      'a sigla "ICS1000" no desenho-fonte é preservada apenas como identificador técnico documental ' +
      'interno. Ficha de dimensionamento do cadinho documentada apenas para metal COBRE: ' +
      'capacidade ao nível da bobina 1.190 kg, capacidade máxima de carga 1.412 kg, cadinho ' +
      'Ø540mm(topo)/Ø445mm(base), altura útil 840mm; refratário sílica 342 kg ou neutro 434 kg.',
  },
  INDUCAO_VS_COMBUSTIVEL_DOCX: {
    sourceDocument: 'material/FORNO INDUÇÃO/Forno de Indução vs Fornos a combustíveis (gás, oleo, eletrico).docx',
    section: 'documento comparativo indução vs. combustão, português',
    knowledgeBaseRef: 'TECHNICAL_KNOWLEDGE_BASE.md#23-indução-vs-combustão--aplicação-em-latão-e-casos-de-conversão-validaçãoreforço',
    confidence: 'primary',
    note:
      'Fonte da afirmação "em fundições de latão, os fornos de indução não geram perdas de zinco ' +
      'nem fumos" — menção direta a latão associada a redução de emissão, sem dado quantitativo ' +
      'associado (tratado como declared_benefit, não technical_data). Os casos "Quebec" e ' +
      '"Austrália" citados neste mesmo documento não nomeiam empresa nem fonte externa verificável ' +
      '— tratados como commercial_claim, nunca dado técnico auditável.',
  },
  INDUCAO_BENEFICIOS_AMBIENTAIS_COMMERCIAL: {
    sourceDocument: 'material/FORNO INDUÇÃO/Benefícios_Ambientais_dos_Fornos_de_Indução.pdf',
    section: 'material comercial/institucional completo (9 slides), português, marca Jung-Hormesa',
    knowledgeBaseRef: 'TECHNICAL_KNOWLEDGE_BASE.md#29-fornos-por-indução--benefícios_ambientais_dos_fornos_de_induçãopdf-material-comercial-não-dado-técnico',
    confidence: 'primary',
    note:
      'CONFIRMADO POR VALIDAÇÃO HUMANA: todo o conteúdo deste documento é tratado como ' +
      'commercial_claim, nunca technical_data. Claims: "80% Eficiência" (número fixo, diverge da ' +
      'faixa 65-75% do catálogo institucional de engenharia — INDUCAO_INSTITUTIONAL_ENGINEERING); ' +
      '"Zero emissões"; "100% ambiente de trabalho limpo"; gráficos comparativos com fonte genérica ' +
      'não verificável ("Fonte: Dados Comparativos de Eficiência Industrial"); casos "Quebec" e ' +
      '"Austrália" sem nome de empresa nem fonte externa auditável; "-20%" e "2,5 GJ/t" sem estudo ' +
      'nomeado. Nunca usado em capacityProfile, ComparisonCriterionValue quantitativo ou regra de ' +
      'recomendação.',
  },
} as const satisfies Record<string, ProvenanceRef>;
