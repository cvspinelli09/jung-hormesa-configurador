# Mapa do corpus — `material\` (Fase 2B, atualizado na Fase 2C)

> Classificação de todos os 303 arquivos de `C:\Users\Spinelli\Documents\HORMESA - JUNG\material`
> (pasta somente leitura). Sequências de imagens numeradas dentro da mesma subpasta (ex.:
> `primeira apresentação\1.png` a `39.png`) são agrupadas em uma única linha com faixa, para
> manter o documento navegável — cada grupo já traz classificação, não é "pulado". Nenhum arquivo
> foi movido, renomeado ou copiado.
>
> **Atualização Fase 2C (Lote 3):** 9 arquivos (+ 3 imagens inspecionadas visualmente) tiveram
> status de leitura, classificação de fabricante/parceiro ou relevância corrigidos após validação
> — ver linhas marcadas "lido (Fase 2C, Lote 3)" abaixo. Duas correções de fabricante
> confirmadas: bombas de transferência (T. Masters & Sons Ltd) e linha GreenSort (GreenSort
> Group, China — "Strugal" era o cliente, não o fabricante).

## Legenda de classes

- **A** — fonte técnica primária (documento do próprio fabricante, com dados de engenharia)
- **B** — catálogo comercial/técnico reutilizável (não ligado a um cliente específico)
- **C** — apresentação técnica/comercial (institucional, comparativo, estudo)
- **D** — proposta contendo conhecimento técnico reutilizável (tem nome de cliente, mas o
  conteúdo técnico genérico pode ser extraído com cuidado)
- **E** — documento específico de cliente (proposta nominal, sem valor de generalização)
- **F** — imagem/mídia sem informação técnica textual suficiente (renders, fotos de produto,
  fundo transparente, ícones)
- **G** — duplicata ou versão alternativa de outro arquivo já classificado
- **H** — administrativo/financeiro/irrelevante ao configurador
- **I** — conteúdo ainda indeterminado (não aberto nesta etapa, natureza incerta pelo nome)
- **J** *(classe adicional, fora da lista original, necessária pelo que foi encontrado)* —
  documento derivado/sintetizado por terceiro (não é literatura do fabricante nem tradução
  direta) — ver nota abaixo

**Nota sobre a classe J:** durante a leitura profunda desta etapa, identifiquei uma família de
documentos (`INDUTHERM - METAL CASTING\METAL CASTING - Série X.pdf`) que se apresenta com
aparência de ficha técnica, mas cujo conteúdo é estruturado como um **resumo/análise comercial em
português** ("Leitura comercial", "RESUMO", tabelas-síntese que não coincidem exatamente com as
próprias tabelas de modelo do mesmo documento — ver `SOURCE_CONFLICTS.md`, item 11). Não é uma
tradução literal do catálogo alemão da Indutherm (que também está no acervo, em inglês,
`Indutherm_Catalogue.pdf`, classe A). Criei a classe J para não classificar esse material como A
por engano — ele é comercialmente útil, mas sua proveniência exata (quem escreveu, quando, a
partir de que fonte) não está declarada no próprio arquivo.

## Status de leitura

- **lido (Fase 2, Lote 1)** — já processado e registrado em `TECHNICAL_KNOWLEDGE_BASE.md` na
  etapa anterior
- **lido (Fase 2B, Lote 2)** — processado nesta etapa
- **parcialmente lido** — aberto, mas não extraído por completo (documento extenso; só a parte
  mais relevante foi lida)
- **não lido** — ainda não aberto

---

## Raiz de `material\`

| Arquivo | Classe | Fabricante/Marca | Parceiro | Família provável | Idioma | Status | Relevância |
|---|---|---|---|---|---|---|---|
| `2022-06 Presentation FMT - EN.pdf` | I | FMT (provável) | Jung-Hormesa | Forno Torre | EN | não lido | Alta (provável fonte primária FMT) |
| `ALU LINGOTE.png` | F | — | — | Produção de lingotes | — | não lido | Baixa |
| `APRESENTAÇÃO SRM - SCRAP READY TO MELT.pdf` | I | Hormesa (provável) | — | Reciclagem/sucata | PT | não lido | Média-alta |
| `Bombas de Transferência de Metal Líquido.pdf` | A | não nomeado no doc, mas **atribuível a T. Masters & Sons Ltd** desde o Lote 3 (via confirmação visual na subpasta `BOMBA TRANSFER METAL\T.Master & Sons UK\`) | Jung-Hormesa (distribuidor) | Transferência de metal líquido | PT | **lido (Lote 1)** | Alta |
| `CATALOGO_ENG_D_IT.pdf` | I | Hormesa (provável, pelo padrão trilíngue EN/DE/IT) | — | Indeterminado | EN/DE/IT | não lido | Média |
| `Catalogo Sucata Limpa + Reciclagem.pdf` | A | HORMESA / Conticast-Hormesa LLC (EUA) | — | Reciclagem de alumínio | EN | **lido (Lote 1)** | Alta |
| `combimelter.png` | F | — | — | Combimelter | — | não lido | Baixa |
| `forno cadinho basculante vazamento.png` / `forno cadinho basculante.png` | F | — | — | Forno cadinho (não catalogado em ficha própria) | — | não lido | Baixa |
| `Forno para manutenção de alumínio - espera - JUNG HORMESA.pdf` | I | Jung-Hormesa | — | Espera/manutenção (possível variante de `Fornos Espera STO...pdf`, não confirmado) | PT | não lido | Média (checar se é duplicata do STO) |
| `HORMESA_2024.pdf` | A | HORMESA | — | Institucional/múltiplas famílias | EN | **lido (Lote 1)** | Alta |
| `JUNG-HORMESA web.pdf` | A | Jung-Hormesa | HORMESA-CONTICAST, SIB | Institucional | PT | **lido (Lote 1)** | Alta |
| `Lâmina_Jung_Hormesa_Final__.pdf` | I | Jung-Hormesa | — | Institucional | PT (provável) | não lido | Média-alta |
| `logo FMT.webp` | F | FMT | — | — | — | não lido | Baixa |
| `MANIPULAÇÃO DE METAL NA FUNDIÇÃO A PRESSÃO (INJEÇÃO) DE ALUMÍNIO_ MANUAL DE BOAS PRÁTICAS.pdf` | C | terceiro (associação setorial, provável) | — | HPDC / segurança de processo | PT | não lido | Média (conteúdo de processo, não de produto Hormesa) |
| `mastering die casting.pdf` | C | terceiro (livro/manual técnico) | — | HPDC/LPDC/GDC (genérico de indústria) | EN | não lido | Média (conhecimento de processo genérico, não específico Hormesa — cuidado com direitos autorais se algum dia for citado) |
| `Presentation Reduction of Maintenenace Costs update October 2022.pdf` | C | FMT/Jung-Hormesa (provável) | — | Retrofit/modernização | EN | não lido | Média-alta |
| `Referenzliste 2014 -2024 Stand 12.06.2024.pdf` | H/C | Foundry4/Thermdos ou FMT (provável, alemão) | — | Lista de referências de clientes | DE | não lido | Baixa para conteúdo técnico; pode confirmar nomes de clientes/projetos |
| `Scrap Ready To Melt Solution.pdf` | C | Hormesa (provável) | — | Reciclagem/sucata | EN (provável) | não lido | Média-alta |
| `Soluções_em_Reciclagem_de_Alumínio_-_Jung-Hormesa.docx` | B | Jung-Hormesa | — | Reciclagem de alumínio | PT | não lido | Média |
| `trituradora e separadora Hormesa.png` | F | — | — | Reciclagem/sucata | — | não lido | Baixa |

## `BOMBA TRANSFER METAL\`

| Arquivo | Classe | Fabricante/Marca | Parceiro | Família provável | Idioma | Status | Relevância |
|---|---|---|---|---|---|---|---|
| 8 imagens de produto na raiz da pasta (`B4001AK...png`, `B6001...png`, `BT20...png` ×2, `CERAMICA - ZINCO.png`, `Chip_Melting_Sys_1.png`, `CP4_Render_Transparent.png`, `METALICA - Pb Sn.png`, `Metal-Temp-Uniformity.png`, `Screenshot...jpg`) | F | **T. Masters & Sons Ltd** (confirmado, ver subpasta) | — | Transferência de metal líquido | — | não lido | Baixa individualmente; nomes de modelo (B4001AK, B6001, BT20, CP4) podem ser úteis para cruzar com o catálogo já lido |
| `T.Master & Sons UK\Metal-pumps-and-stirrers-*.jpg` (3 imagens) | F | **T. Masters & Sons Ltd (Reino Unido) — confirmado por inspeção visual** (nome pintado no equipamento, foto 1) | — | Transferência de metal líquido | — | **lido/inspecionado (Fase 2C, Lote 3)** | Resolveu `SOURCE_CONFLICTS.md` item 7 — fotos confirmam identidade do fabricante e tipo de bomba (submersível de eixo longo), sem dado quantitativo novo |

## `CATÁLOGO DE RECAMBIOS\`

| Arquivo | Classe | Fabricante/Marca | Parceiro | Família provável | Idioma | Status | Relevância |
|---|---|---|---|---|---|---|---|
| `CATALOGO RECAMBIOS 2024_HORMESA_Reducido.pdf` | A | HORMESA | — | Peças de reposição (transversal a várias famílias) | ES (provável) | não lido | Alta — pode listar nomenclatura de peças por família de forno |

## `Catálogos linhas Jung-Hormesa em PPTX\` (5 arquivos)

Todos **lidos no Lote 1** — ver `TECHNICAL_KNOWLEDGE_BASE.md` seções 3, 4, 5, 6, 7. Classe A/B
(catálogo comercial oficial da linha, Jung-Hormesa/parceiro).

## `CDS\`

| Arquivo | Classe | Fabricante/Marca | Parceiro | Família provável | Idioma | Status | Relevância |
|---|---|---|---|---|---|---|---|
| `CHIPS-DRYING-SYSTEM - Flyer_a4_DEFINITIVA.pdf` | A | **SIB SRL (Pianezza, Torino, Itália)** — confirmado no texto | Jung-Hormesa (distribuidor Brasil) | Processamento de cavacos (CDS) | EN | **lido (Lote 2)** | Alta |
| `RECICLAGEM DE ALUMINIO - brochure_a4_VER_2_definitiva_opt.pdf` | B | SIB (provável, mesmo padrão) | Jung-Hormesa | Reciclagem/cavacos | PT (provável) | não lido | Alta |
| `Reciclagem de Alumínio e Cobre.pdf` | B | indeterminado | — | Reciclagem, cobre | PT (provável) | não lido | Média-alta |
| `Schema.pdf` / `schema.png` | F/I | — | — | Processamento de cavacos (fluxograma) | — | não lido | Média (pode ser diagrama de processo útil) |
| 10 imagens de produto/planta (`CDS - *.png`, `container *.png`, `planta cds.png`, `PLANTA Secagem + fusão.png`, `tabela CDS1RC.png`) | F | SIB/Jung-Hormesa | — | Processamento de cavacos | — | não lido | `tabela CDS1RC.png` pode conter dado de capacidade — candidata a leitura visual futura |

## `DO GONZALO\`

> Nome da pasta provavelmente associado a Gonzalo Aguirre, CEO da Hormesa (citado nominalmente em
> `TARUGOS DE AL\Catalogo_Hormesa_Fabricação_Tarugos_Al.pdf`, lido no Lote 2) — reforça que estes
> são documentos técnicos internos de alto nível, não material de marketing.

| Arquivo | Classe | Fabricante/Marca | Parceiro | Família provável | Idioma | Status | Relevância |
|---|---|---|---|---|---|---|---|
| `Opciones COMPLETO_BASCULAMIENTOS de los STO_REFERENCIAS_comercial_stotherm.pdf` | A | **HORNOS Y METALES S.A. / HORMESA-CONTICAST** — documento com aviso de confidencialidade explícito ("propriedade... não pode ser feita sem autorização escrita") | — | Espera/manutenção — linha STOTHERM | ES | **lido (Lote 2, parcial)** | Alta — ver `SOURCE_CONFLICTS.md` item 2 (atualizado) |
| `Comparativa CUADROS STO2000.pdf` | A | HORMESA | — | Espera/manutenção STO/STOTHERM | ES | **lido (Fase 2C, Lote 3)** | Alta — compara quadro elétrico Standard vs. Tiristores; contém preço aproximado (informação comercial sensível, não reproduzida em detalhe) |
| `STO800-1200-2000 OUTPUT STUDY.pdf` | A | HORMESA | — | Espera/manutenção STO/STOTHERM | EN/ES | **lido (Fase 2C, Lote 3)** | Alta — desenho técnico datado 4-10-18; confirma que "STO" e "STOTHERM" nomeiam o mesmo produto (título do desenho diz "STOTHERM Holding Furnace"); traz distribuição de capacidade por zona (nível máx./médio/crítico) para os 3 modelos |
| `OPCIONES CUADROS ELECTRICOS.pdf` | I | Hormesa | — | Transversal (opcionais elétricos) | ES | não lido | Média |
| `Tapa automatizada.pdf` | I | Hormesa | — | Espera/manutenção (acessório: tampa automatizada) | ES | não lido | Média |
| `HOR WAM cemento de bajo silice (2).pdf` | I | Hormesa + WAM (parceiro provável, refratário/cimento) | WAM | Transversal (material refratário) | ES | não lido | Baixa-média |
| `LASER_Manual FUNDICION 2022-2023-comprimido.pdf` | C | terceiro/institucional (provável "LASER" = evento ou publicação do setor) | — | Processo geral de fundição | ES | não lido | Média (pode ter conteúdo de processo genérico reutilizável) |
| `economia com sistema de queimadores regenerativos.xlsx` | A/I | Hormesa | — | Transversal (eficiência energética, queimadores) | PT | não lido | Média-alta (dado quantitativo de economia) |

## `DOSADOR FOUNDRY4\`

| Arquivo | Classe | Fabricante/Marca | Parceiro | Família provável | Idioma | Status | Relevância |
|---|---|---|---|---|---|---|---|
| `Fornos Dosadores Thermdos Foundry4 Hormesa.pdf` | G | Foundry4 Thermdos GmbH | Jung-Hormesa | Manutenção/dosagem | PT | não lido | Provável duplicata/variante de `Fornos Dosadores Thermdos Foundry4.pdf` (raiz, já lido no Lote 1) — confirmar antes de tratar como conteúdo novo |
| `RS_F4_Datenblatt_2015_05_26.pdf` / `VS_F4_Datenblatt_2015_05_26.pdf` | A | Foundry4 (Thermdos) | — | Manutenção/dosagem | DE | não lido | Alta — datasheets originais em alemão, possível fonte primária mais autoritativa que a versão comercial pt-BR já lida |
| `Thermdos-Dosieroefen.pdf` | A | Foundry4 (Thermdos) | — | Manutenção/dosagem | DE | não lido | Alta |
| `Wirtschaftsbeilage Mitteldeutsche Zeitung.pdf` | H | — | — | — | DE | não lido | Baixa (recorte de jornal, institucional/imprensa) |
| `technische_daten_thermdos.jpg` | F/I | Foundry4 | — | Manutenção/dosagem | DE | não lido | Média (pode ser tabela técnica em imagem) |
| `DOSADOR IMAGEM.png` | F | — | — | Manutenção/dosagem | — | não lido | Baixa |
| `Fornos Dosadores Thermdos Foundry4.zip` + subpasta `\Fornos Dosadores Thermdos Foundry4\1.png`...`7.png` | G/F | Foundry4 | — | Manutenção/dosagem | — | não lido | Baixa — aparentam ser as páginas do PDF já lido (Lote 1), extraídas como imagem |

## `FORNO INDUÇÃO\`

| Arquivo | Classe | Fabricante/Marca | Parceiro | Família provável | Idioma | Status | Relevância |
|---|---|---|---|---|---|---|---|
| `Benefícios_Ambientais_dos_Fornos_de_Indução.pdf` (+ `- vr2.pdf`, `.pptx`, 9 imagens `Beneficios Ambientais\1-9.jpg`) | C | Jung-Hormesa | — | Indução; **controle de emissões (transversal)** | PT | **lido (Lote 2)** | Alta — nova evidência para `controle-fumos-emissoes` |
| `Comparison Coreless Furnace MF vs Channel Furnace.pdf` (+ `vr português.docx`) | A | **Hornos y Metales S.A.** | — | Indução; **fusão de cobre/bronze/latão (transversal)** | EN | **lido (Lote 2)** | Alta — reforça `fusao-cobre-bronze-latao` |
| `450kW 2x1000kg Sample Layouts.pdf` | A/I | Hormesa | — | Indução | EN (provável) | não lido | Alta (layout com capacidade explícita no nome) |
| `FORNO INDUÇÃO HORMESA.pdf` (15MB) + `.zip` + pasta de 13 imagens | C | HORMESA | — | Indução (comparativo de engenharia, não ficha de modelo/metal) | PT | **lido (Fase 2C, Lote 3)** | Alta — sem tabela de capacidade por metal; foco em diferenciais construtivos vs. concorrentes (núcleo magnético, PLC, bobina, cobertura com exaustor de fumaça) |
| `Forno de Indução vs Fornos a combustíveis (gás, oleo, eletrico).docx` | C | Jung-Hormesa | — | Indução (comparativo); reforça `fusao-cobre-bronze-latao` e `controle-fumos-emissoes` | PT | **lido (Fase 2C, Lote 3)** | Alta — menção explícita a latão sem perda de zinco/fumos; casos Quebec/Austrália detalhados |
| `estudo payback - Maurizio - Forno Indução x Cadinho.xlsx` / `Modelo_ROI_Payback_Forno_Inducao_HORMESA.xlsx` | D | Maurizio (parceiro) / Hormesa | Maurizio | Indução (ROI) | PT | não lido | Média (dado comercial/financeiro, não técnico puro) |
| `FORNOS.docx` | I | — | — | Indução (provável) | PT | não lido | Média |
| `Propuesta_Cliente_CB42_Induccion_y_Holder_Resistencia.docx` (+ vr português) | E | Hormesa | — | Indução | ES/PT | não lido | Baixa (proposta nominal de cliente) |
| `imagens\Induction-Medium-Frequency-Furnace-*.jpg` (5) | F | — | — | Indução | — | não lido | Baixa |
| `imagens\primeira apresentação\1.png`...`39.png` (+ `1.1`-`1.4`) — 43 imagens | F | — | — | Indução | — | não lido | Baixa — provável apresentação antiga, possivelmente superada pelo `FORNO INDUÇÃO HORMESA.pdf` |
| `capa Forno Indução Hormesa.png`, `sem fundo.png` | F | — | — | Indução | — | não lido | Baixa |

## `FORNO TORRE\`

| Arquivo | Classe | Fabricante/Marca | Parceiro | Família provável | Idioma | Status | Relevância |
|---|---|---|---|---|---|---|---|
| `CATALOGO INFORMATIVO FMT.pdf` (+ `.docx`) | A | FMT / Jung-Hormesa | Jung + Hormesa-Conticast | Forno Torre | PT | **lido (Lote 2)** | Alta — ficha técnica mais detalhada encontrada até agora (modelo "FMT C 1000", dezenas de specs) |
| `Apresentação-Forno-Torre-FMT.pdf` | C | FMT | Jung-Hormesa | Forno Torre | PT (provável) | não lido | Média-alta |
| `Combimelter_FMT-HE.pdf` | A/I | **FMT** (nome do arquivo sugere que a FMT também tem sua própria versão do Combimelter) | — | Combimelter | EN (HE = provável "Hormesa Edition" ou similar, não confirmado) | não lido | Alta — pode esclarecer se o Combimelter é produto FMT rebatizado pela Jung-Hormesa, ou linha paralela |
| `Shaft Furnace_FMT-HE.pdf` | A | FMT | — | Forno Torre (shaft = eixo) | EN | não lido | Alta |
| `Kippofen Abmaße-0000_TILTING MODELS.PDF` | A | FMT (provável, nome em alemão) | — | Forno Torre — variantes basculantes | DE | não lido | Alta (dimensões de modelos basculantes) |
| `ZSB-Standofen-0000_STATIC FURNACES.pdf` | A | FMT (provável, nome em alemão) | — | Forno Torre — variantes estáticas | DE | não lido | Alta |
| `750-1500 FMT\*.jpg` (7 imagens, via WhatsApp) | F | FMT | — | Forno Torre | — | não lido | Baixa (fotos informais, possivelmente de instalação real) |
| 16 imagens técnicas na raiz (`ELEVADOR.png`, `inside furnace*.png`, `pump 1-4.png`, `shaft*.png`, `stack_cross*.png`, `tilted_front...png`, `transparent_pocket_1.png`, `waste gas hood*.png` ×6) | F | FMT | — | Forno Torre | — | não lido | Baixa individualmente; conjunto "waste gas hood" pode ilustrar o sistema de coleta de gases já descrito em texto |
| `500_466_combimelter.png` | F | — | — | Combimelter | — | não lido | Baixa |
| `logo FMT.webp` | F | FMT | — | — | — | não lido | Baixa |

## `GREENSORT - AL\`

| Arquivo | Classe | Fabricante/Marca | Parceiro | Família provável | Idioma | Status | Relevância |
|---|---|---|---|---|---|---|---|
| `10TPH Aluminum profile shredder and sorting line(Strugal)2026.5.20.pdf` | D | **GreenSort Group (Xangai, China)** — confirmado ("Quote To: Strugal", vendedor identificado por e-mail @greensortgroup.com); **Strugal é o cliente, não o fabricante** | — | Reciclagem de alumínio (pré-tratamento/triagem) — possível nova subfamília | EN | **lido (Fase 2C, Lote 3)** | Alta — processo de 6 estágios, 10 t/h, lista de equipamento com modelo/potência |
| `26052301 Commercial offer for 10 tph shredder and sorting line.pdf` | E | GreenSort Group | — | Reciclagem de alumínio | EN | não lido | Baixa-média (provável duplicata comercial do conteúdo já lido nos outros 2 arquivos da pasta) |
| `Aluminum profile shredder and sorting line2026.5.16.pdf` | D | GreenSort Group | — | Reciclagem de alumínio | EN | **lido (Fase 2C, Lote 3)** | Alta — tabela BOM (modelo/potência/quantidade) de cada equipamento da linha |
| `equipamentos\*.png` (13 imagens: air separator, chain plate conveyor, conveyor belt, drum magnet, eddy-current, hammer-crusher, inclined conveyor belt, metal sensor sorter, pre-crusher, trommel screen, vibration feeder, X-ray sorter, ECS/eddy current/electric control/magnetic drum/trommel platforms) | F | Strugal (provável) | — | Reciclagem de alumínio (pré-tratamento) | — | não lido | Baixa individualmente — nomes de equipamento úteis para nomenclatura de etapa de processo |
| `equipamentos\VERMELHO HORMESA\*.png` (17 imagens) | F | rebranding Hormesa dos mesmos equipamentos (pasta nomeada "VERMELHO HORMESA" = cor da marca) | Strugal (provável fabricante original) | Reciclagem de alumínio | — | não lido | Baixa — mas o nome da subpasta é evidência extra de que Strugal é fabricante representado, não marca própria |
| `sucata 1-3.jpg` | F | — | — | Reciclagem de alumínio | — | não lido | Baixa |

## `INDUTHERM - METAL CASTING\`

| Arquivo | Classe | Fabricante/Marca | Parceiro | Família provável | Idioma | Status | Relevância |
|---|---|---|---|---|---|---|---|
| `Indutherm_Catalogue.pdf` | A | **Indutherm** (A Hofmann Group Company), Walzbachtal, Alemanha | Jung-Hormesa (Brasil) | Metais preciosos/joalheria; laboratório/pesquisa; **nova família candidata: atomização de pó metálico** | EN | **lido (Lote 2, parcial — ~220 de 1264 linhas)** | Muito alta |
| `METAL CASTING - Série MC.pdf` | J (ver nota de classe) | "Metal Casting – Indutherm/Hormesa" (documento sintetizado, não catálogo original) | — | Metais preciosos/joalheria; laboratório | PT | **lido (Lote 2)** | Alta, mas com ressalva de proveniência |
| `METAL CASTING - Série VC.pdf` | J | idem | — | Metais preciosos/joalheria (produção industrial) | PT | **lido (Lote 2)** | Alta, mesma ressalva — tabela-resumo final internamente inconsistente com a tabela de modelos do próprio documento (ver `SOURCE_CONFLICTS.md` item 11) |
| `METAL CASTING - Série AUG.pdf` | J | idem | — | **Nova família candidata: atomização de pó metálico (AUG/AUW/AUS/AC)** | PT | **lido (Lote 2)** | Alta |
| `METAL CASTING - SÉRIE MC.pdf` (raiz) vs `SÉRIE MC\METAL CASTING - Série MC.docx` | G | idem | — | idem | PT | não lido (o `.pdf` já foi lido; o `.docx` é provável fonte do mesmo conteúdo) | Baixa incremental |
| `METAL CASTING - Série CC-VCC.pdf` / `SÉRIE CC-VCC\METAL CASTING - Série CC.docx` / `Série CCVCC para semiacabados de produção contínua.pdf` | I/J | idem | — | Semiacabados contínuos (nova aplicação, não mapeada nas 17 famílias) | PT | não lido | Alta |
| `METAL CASTING - SÉRIE VTC.pdf` | J | idem | — | Metais preciosos/joalheria; laboratório/pesquisa (ligas difíceis/alta temperatura) | PT | **lido (Fase 2C, Lote 3)** — validado cruzando com fonte primária, 7/8 números conferem, 1 divergência de dígito encontrada (ver `SOURCE_CONFLICTS.md` item 15) | Alta |
| `SÉRIE VTC\METAL CASTING - Série VTC.docx` | G | idem | — | idem | PT | não lido | Baixa incremental (provável mesma fonte do PDF já lido) |
| `SÉRIE VC\METAL CASTING - Série VC.docx` | G | idem | — | idem à Série VC | PT | não lido | Baixa incremental (provável mesma fonte do PDF já lido) |
| `SÉRIE MC\Fundição de precisão Série MC.pdf` (+ `.zip` + 6 imagens + `IMAGEM.png`) | G/F | idem | — | idem à Série MC | PT | não lido | Baixa incremental |
| `Folheto Hormesa TF12000.pdf` | A/B | Indutherm | Hormesa | Fusão/vazamento em grande volume (TF Series, "melting and casting large quantities" — visto no catálogo principal) | PT (provável) | não lido | Alta |
| `Indutherm - Hormesa - Metal Casting.pdf` | B | Indutherm | Hormesa | Metais preciosos/joalheria | PT (provável) | não lido | Alta |
| `Metal casting_HE-Indutherm_EN26.pdf` | A | **HORMESA (edição "HORMESA-Indutherm", publicada com endereço de Madrid)** — não é a publicação alemã original da Indutherm GmbH | Indutherm (fabricante original da tecnologia) | Metais preciosos/joalheria; laboratório/pesquisa | EN | **lido (Fase 2C, Lote 3, parcial — ~350 de 1522 linhas, seções MC/VTC/VC/MU)** | Muito alta — usado para validar os documentos classe J das séries MC, VTC e AUG |
| `Série SU 450 para Alianças.pdf` (+ `v01.pdf`) | A/G | Indutherm (Sintering Unit) | — | Metais preciosos/joalheria (alianças = wedding rings) | PT | não lido | Alta — aplicação muito específica de joalheria |
| `SERIES TF_ESP.pdf` | A | Indutherm | — | Fusão em grande volume | ES | não lido | Alta |
| `METAL CASTING.docx` | I | Indutherm/Hormesa | — | Indeterminado (provável visão geral) | PT | não lido | Média |

## `REFINO COBRE\`

| Arquivo | Classe | Fabricante/Marca | Parceiro | Família provável | Idioma | Status | Relevância |
|---|---|---|---|---|---|---|---|
| `COBRE\...\HORMESA_PIROREFINACION.pdf` | A | **HORMESA (Hornos y Metales S.A., Ajalvir-Madrid)** | — | Fusão de cobre/bronze/latão | ES | **lido (Lote 2)** | Alta |
| `Presentacion HORMESA-COPPER.pdf` | A/B | HORMESA | — | Fusão de cobre/bronze/latão | ES/EN (provável) | não lido | Alta |
| `COBRE\...\Copper refining.pdf` | I | indeterminado (provável terceiro/didático) | — | Fusão de cobre | EN | não lido | Média |
| `COBRE\...\COPPER SCRAPS DIAGRAM.pdf` | I | indeterminado | — | Fusão de cobre (matéria-prima) | EN | não lido | Média-alta (diagrama de tipos de sucata de cobre) |
| `COBRE\...\FIRE REFINING PROCESS.pdf` | I | indeterminado | — | Fusão de cobre | EN | não lido | Média-alta |
| `COBRE\...\Introduction to the pure copper scrap recycling.pdf` | I | indeterminado (terceiro, provável) | — | Fusão de cobre / reciclagem | EN | não lido | Média |
| `COBRE\...\ISRI Scrap Specifications Circular 1.pdf` | H | **ISRI** (Institute of Scrap Recycling Industries, EUA) — norma/padrão de terceiros, não documento Hormesa | — | Referência de classificação de sucata (transversal) | EN | não lido | Baixa como fonte de produto; média como referência de nomenclatura de matéria-prima |
| `COBRE\...\RECICLAJE DE ALUMINIO Y COBRE.pdf` (+ `.pptx`) | B | Hormesa (provável) | — | Reciclagem de alumínio; fusão de cobre | ES | não lido | Alta |
| `COBRE\CLASSIFICAÇÃO DE SUCATA METÁLICA.docx` | B/I | Jung-Hormesa (provável) | — | Transversal (matéria-prima, todas as famílias de reciclagem/fusão) | PT | não lido | Alta — nomenclatura de sucata pode alimentar diretamente a pergunta `materiaPrima` |
| `Catalogo pg 1.png` / `Catalogo pg 2.png` | F | — | — | Fusão de cobre | — | não lido | Baixa (páginas de catálogo capturadas como imagem — podem ter texto útil, checar depois) |

## `SIB - PAYBACK\`

| Arquivo | Classe | Fabricante/Marca | Parceiro | Família provável | Idioma | Status | Relevância |
|---|---|---|---|---|---|---|---|
| `PRIMEIRAS INFORMAÇÕES SOBRE MONTAGEM DE UMA LINHA DE RECICLAGEM DE LATINHAS DE ALUMÍNIO.docx` | D | SIB | Jung-Hormesa | Reciclagem de alumínio (latinhas/UBC) | PT | não lido | Alta |

## `TARUGOS DE AL\`

| Arquivo | Classe | Fabricante/Marca | Parceiro | Família provável | Idioma | Status | Relevância |
|---|---|---|---|---|---|---|---|
| `Catalogo_Hormesa_Fabricação_Tarugos_Al.pdf` | A | HORMESA / Conticast-Hormesa LLC (EUA) | — | **Produção de tarugos/billets** — evidência nova, família antes sem cobertura | EN | **lido (Lote 2)** | Alta |
| `Catalogo Sucata + Tarugos.pdf` | G | idem | — | idem | EN | **duplicata confirmada por hash (Fase 1)** — não relida | Alta (mesmo conteúdo do arquivo acima) |
| `vortex.png` / `vortex_1.png` | F | — | — | Produção de tarugos (bomba vortex) | — | não lido | Baixa |
| `1.png` | F | — | — | Produção de tarugos | — | não lido | Baixa |

---

## Resumo quantitativo

**Total de arquivos classificados: 303** (mesmo total do inventário estrutural da Fase 1;
nenhum arquivo novo apareceu, nenhum foi removido).

| Classe | Contagem aproximada | Observação |
|---|---|---|
| A (fonte técnica primária) | ~28 | Concentradas em: HORMESA_2024, JUNG-HORMESA web, os 5 catálogos de linha (pptx+pdf), Bombas de Transferência, Sucata Limpa+Reciclagem, Tarugos, Indutherm_Catalogue, HORMESA_PIROREFINACION, CHIPS-DRYING-SYSTEM Flyer, Comparison Coreless×Channel, CATALOGO INFORMATIVO FMT, DO GONZALO\Opciones STOTHERM, + ~10 ainda não lidas mas identificáveis pelo nome (datasheets FMT/Foundry4 em alemão, Indutherm por série) |
| B (catálogo comercial reutilizável) | ~12 | RECAMBIOS, Soluções em Reciclagem, RECICLAJE ALUMINIO Y COBRE, Presentacion HORMESA-COPPER, folhetos Indutherm, etc. |
| C (apresentação técnica/comercial) | ~10 | Benefícios Ambientais Indução, Forno Indução vs combustíveis, Apresentação Forno Torre, manual de boas práticas HPDC, mastering die casting, LASER Manual Fundición |
| D (proposta com conhecimento reutilizável) | ~6 | GreenSort/Strugal (ofertas), SIB-Payback, propostas de payback/ROI de indução |
| E (documento específico de cliente) | ~2 | Propuesta_Cliente_CB42 (+ variante em português) |
| F (imagem/mídia sem info técnica textual) | **~210** | Maioria absoluta do corpus — fotos de produto, renders 3D, ícones, imagens extraídas de zip/pptx |
| G (duplicata/versão alternativa) | ~10 | Confirmadas ou fortemente prováveis (Tarugos hash-idêntico; pares docx/pdf da mesma série Indutherm; pasta de imagens espelhando PDF já lido) |
| H (administrativo/irrelevante) | ~3 | Recorte de jornal alemão, circular ISRI (norma de terceiro, não produto Hormesa) |
| I (indeterminado) | ~20 | Não aberto nesta etapa — natureza estimada só pelo nome do arquivo |
| J (derivado/sintetizado, proveniência não declarada) | ~8 (parcial) | Toda a família `METAL CASTING - Série X.pdf` da pasta Indutherm — ver nota acima e `SOURCE_CONFLICTS.md` item 11 |

A soma das contagens por classe é aproximada (alguns arquivos foram marcados com classe dupla,
ex. "A/B" ou "D/E", quando a classificação exata depende de leitura ainda não feita) — o número
que não é aproximado é o total de arquivos (303) e a proporção esmagadora de classe F (imagens),
que é o achado estrutural mais importante desta etapa: **a maior parte do acervo de `material\`
é material visual de marketing/site, não texto técnico extraível.**
