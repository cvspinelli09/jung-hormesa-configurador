# Base de conhecimento técnica — Fase 2 (Lote 1) + Fase 2B (Lote 2) + Fase 2C (Lote 3, validação)

> Conhecimento extraído por leitura direta dos documentos priorizados em `INGESTION_PLAN.md`
> (Fase 1, Lote 1 — seções 1 a 9) e do corpus `material\` mapeado em `MATERIAL_CORPUS_MAP.md`
> (Fase 2B, Lote 2 — seções 10 em diante). Organizado por tecnologia/família/equipamento, não por
> arquivo-fonte. Apenas informação explicitamente presente nos documentos foi registrada — nada
> foi inferido, estimado ou completado com conhecimento externo. Onde um dado não existe no
> texto, a seção correspondente diz "não informado neste lote", em vez de ser omitida
> silenciosamente.
>
> Conflitos entre documentos **não foram reconciliados** — estão listados em
> `SOURCE_CONFLICTS.md` e referenciados aqui onde relevante.

## Lote 1 (Fase 2)

**Documentos efetivamente lidos nesta etapa (14):**

1. `material\HORMESA_2024.pdf` (38 págs./slides)
2. `material\JUNG-HORMESA web.pdf` (4 págs.)
3. `material\CATÁLOGOS LINHAS JUNG-HORMESA EM PPTX\Fornos Torre FMT.pptx` (8 slides)
4. `material\CATÁLOGOS LINHAS JUNG-HORMESA EM PPTX\Fornos Espera STO.pptx` (5 slides)
5. `material\CATÁLOGOS LINHAS JUNG-HORMESA EM PPTX\Fornos Revérberos.pptx` (6 slides)
6. `material\CATÁLOGOS LINHAS JUNG-HORMESA EM PPTX\Fornos Combimelter Hormesa.pptx` (4 slides)
7. `material\CATÁLOGOS LINHAS JUNG-HORMESA EM PPTX\Fornos Dosadores Thermdos Foundry4.pptx` (7 slides)
8. `material\Fornos Torre FMT Jung-Hormesa.pdf`
9. `material\Fornos Espera STO Jung-Homrmesa.pdf`
10. `material\Fornos Revérberos Jung-Hormesa.pdf`
11. `material\Fornos COmbimelter Hormesa.pdf`
12. `material\Fornos Dosadores Thermdos Foundry4.pdf` (7 págs.)
13. `material\Bombas de Transferência de Metal Líquido.pdf` (6 págs.)
14. `material\Catalogo Sucata Limpa + Reciclagem.pdf` (7 seções numeradas, catálogo Conticast-Hormesa LLC)

---

## 1. Grupo HORMESA — perfil institucional (contexto corporativo, não é uma família de produto)

**PROVENIÊNCIA:** `material\HORMESA_2024.pdf`, catálogo institucional completo (inglês).

### IDENTIDADE
- Fabricante: **HORMESA (Hornos y Metales, S.A.)**, sediada na Espanha, fundada em dezembro de
  1987 por Prof. Angel Aguirre.
- Grupo com subsidiárias/joint ventures citadas no documento: Conticast-Hormesa LLC (EUA),
  HORMESA México, HORMESA Thailand, HORMESA Furntek (Índia), Hokuriku Techno Co (Japão), e um
  centro técnico Conticast na Escócia.
- Equipe declarada: cerca de 35 colaboradores em Madri, mais ~25 nas subsidiárias e ~15
  engenheiros especializados.
- Atuação declarada em cerca de 55 países.
- Maior projeto individual citado: 11.000.000 de euros (valor sem especificação do escopo).

### APLICAÇÃO
Documento de portfólio institucional — cobre múltiplas famílias de produto e "soluções" de
processo, cada uma descrita em maior detalhe nas seções 3–9 abaixo ou não detalhada neste lote
(ver subseção "Tecnologias mencionadas mas não detalhadas" ao final desta seção).

### CAPACIDADE / ESPECIFICAÇÕES
- Investimento em P&D declarado: 5–8% do faturamento.
- Não há tabela de capacidade agregada para o grupo (capacidades são por família de equipamento,
  ver seções específicas).

### BENEFÍCIOS (alegações comerciais/institucionais — marcadas como tal)
- Alegação de solidez/experiência internacional (~55 países, décadas de atuação).
- Alegação de que a empresa "especializa-se no projeto e implementação de plantas completas para
  fundição de alumínio, tratamento e vazamento de lingotes de alumínio reciclado" (paráfrase
  próxima do texto original, seção de reciclagem).

### LIMITAÇÕES / RESTRIÇÕES
Não informado neste lote (documento não descreve restrições técnicas gerais do grupo).

### RELAÇÕES
- **JUNG-HORMESA (Brasil) é a representação/subsidiária comercial brasileira deste grupo** —
  relação confirmada de forma cruzada pelo documento `JUNG-HORMESA web.pdf` (seção 2 abaixo), não
  literalmente afirmada dentro do `HORMESA_2024.pdf` em si.

### Tecnologias/soluções mencionadas no catálogo institucional, mas sem ficha própria lida neste lote
Registradas aqui apenas como **menção existente**, sem detalhamento técnico (nenhum dado de
capacidade foi extraído para elas nesta etapa — não inventar):
- Forno cadinho (crucible furnace): estacionário ou basculante, a gás ou elétrico.
- Fornos de indução: canal (channel), grafite, "coreless".
- Fornos de fundição contínua (continuous casting furnaces).
- Equipamentos auxiliares: panelas de transporte, canais de transferência, transportadores de
  lingoteiras, endireitadeiras.
- Forno de tratamento térmico (thermal treatment furnace).
- **FLEXTREME**: processo de fundição contínua para barras de forjamento, descrito como
  eliminando etapas de extrusão/homogeneização/desbaste, com alegação de redução de custo, tempo,
  energia e CO₂ (alegação comercial, sem número quantificado no texto lido).
- **ECCO-SALT**: recuperação de escória negra (black slag) de fornos rotativos, produção de
  alumínio e sais, alegação de "sem resíduo" (no waste) — alegação comercial, sem dado
  quantitativo de capacidade no texto lido.
- Refino piro-metalúrgico de cobre (copper pyro refining plant).
- Vazamento de fio-máquina de cobre (copper wire rod casting), incluindo menção a um processo
  "CCR" (continuous casting and rolling) para produção de cobre "FR HC" a partir de sucata de 2ª/3ª
  qualidade.
- Plantas de reciclagem de baterias (battery recycling plants).
- Soluções para indústria do zinco: refino, fundição de peças, fundição contínua.
- Soluções para metais ferrosos: barras por fundição contínua horizontal, fundição por gravidade
  do ferro, fundição contínua.
- Metais citados como trabalhados pelo grupo, em uma lâmina de "metais": Al, Cu, Pb, Zn, Fe, Ag,
  Au — **sem** menção explícita a bronze, latão, magnésio ou platina neste documento.

---

## 2. JUNG-HORMESA (Brasil) — identidade comercial

**PROVENIÊNCIA:** `material\JUNG-HORMESA web.pdf` (4 páginas).

### IDENTIDADE
- **JUNG** é a marca/empresa brasileira, sediada em Rua Bahia, 3465 – Salto, Blumenau – SC,
  89031-002 (endereço confirmado, repetido em todos os catálogos de linha lidos neste lote).
- Documento afirma explicitamente uma **parceria entre JUNG (Brasil) e o grupo
  HORMESA-CONTICAST (Espanha)**, formando a marca comercial "JUNG-HORMESA".
- **SIB** é citada explicitamente como **parceira italiana (Torino)** da JUNG-HORMESA — confirma,
  por leitura direta, que SIB não é produto Hormesa, e sim empresa parceira distinta.
- **CDS** é definido no documento como sigla de **"Sistema de Secagem de Cavacos"** (Chips Drying
  System) — confirma a hipótese levantada na Fase 1 sobre o significado da sigla.

### APLICAÇÃO
- Foco declarado em soluções para fundição de alumínio (e não ferrosos, por extensão do restante
  do material).

### CAPACIDADE / ESPECIFICAÇÕES
- **Linha de reciclagem de alumínio: produção contínua a partir de 500 kg/h, em regime de 24h de
  trabalho diário** (dado quantitativo explícito, sem indicar a qual equipamento específico da
  linha esse número se refere — se ao forno de fusão, à linha completa, ou a outro componente).
- "+43 anos de história" (desenvolvimento de tecnologia) e "+55 países atendidos" — mesma ordem de
  grandeza do "~55 países" citado em `HORMESA_2024.pdf`, mas não é o mesmo número exato
  (aproximadamente consistente, não idêntico — não reconciliado, ver `SOURCE_CONFLICTS.md`).

### BENEFÍCIOS
Não detalhado por equipamento neste documento (é material de abertura/identidade, não ficha
técnica).

### LIMITAÇÕES / RESTRIÇÕES
Não informado.

### RELAÇÕES
- JUNG-HORMESA → HORMESA-CONTICAST (Espanha): parceria/representação.
- JUNG-HORMESA → SIB (Itália, Torino): parceria explícita.
- JUNG-HORMESA → Foundry4 Thermdos GmbH (Alemanha) e FMT (Alemanha): confirmadas como parcerias
  nos catálogos de linha específicos (seções 4 e 7 abaixo), não neste documento.

---

## 3. Forno Torre — linha FMT

**PROVENIÊNCIA:** `material\CATÁLOGOS LINHAS JUNG-HORMESA EM PPTX\Fornos Torre FMT.pptx`
(slides 2–8) e `material\Fornos Torre FMT Jung-Hormesa.pdf` (mesmo catálogo, versão PDF — ver
conflito de valores em `SOURCE_CONFLICTS.md`, item 1).

### IDENTIDADE
- **Fabricante: FMT — Future Metals Technology GmbH**, empresa alemã, fundada em **2015**,
  especializada em soluções para a indústria de alumínio secundário e fundições de alumínio.
  Fabricação declarada na UE.
- Comercializado no Brasil sob a marca **"FORNOS TIPO TORRE FMT HORMESA"** — nome composto que
  identifica FMT como fabricante e Hormesa como o canal/parceiro comercial (mesmo padrão de
  branding "X + Hormesa" visto em Combimelter e Thermdos).
- Nome comercial do equipamento: **Forno Torre** ("Vista Explodida do Forno" / "FORNO TIPO TORRE").
- Não há um código de modelo/série numérico citado neste catálogo (diferente de STO, Combimelter
  e Thermdos, que têm tabelas de modelo).

### APLICAÇÃO
- Processo: fusão e manutenção (espera) de alumínio, com alimentação contínua.
- Etapa do processo: fusão primária (via eixo/shaft) + fusão de cavacos + manutenção/espera do
  metal líquido em câmara própria + transferência.
- Metal compatível: alumínio (documento fala exclusivamente de alumínio; não menciona outros
  metais).
- Matéria-prima compatível: carga sólida via eixo (shaft) e cavacos (via bomba/bolsa de fusão de
  cavacos dedicada).
- Nenhum setor de cliente específico é citado neste catálogo.

### CAPACIDADE / ESPECIFICAÇÕES
(fonte: slide 3 do PPTX / página de especificações do PDF — tabela de "diferenciais")
- Taxa de fusão (eixo): até 5.000 kg/h.
- Taxa de fusão (cavacos): até 2.000 kg/h.
- Capacidade de manutenção (câmara de espera): até 20.000 kg.
- Consumo de energia na torre fusora: **< 550 kWh/t (versão PPTX) ou < 600 kWh/t (versão PDF)** —
  conflito não reconciliado, ver `SOURCE_CONFLICTS.md` item 1.
- Consumo na câmara de espera: **< 40 kWh (PPTX) ou < 50 kWh (PDF)** — mesmo conflito.
- Eficiência metálica: > 98,5%.
- Controle: CLP Siemens S1200/S1500, programado em portal TIA; diagnóstico remoto por VPN.

### BENEFÍCIOS (alegações comerciais explicitamente listadas no documento)
- Baixo consumo de energia; perda mínima de metal; maior espaço do eixo; reforço do eixo;
  carrinho de carregamento extra grande; porta de limpeza operada hidraulicamente; módulo de
  pesagem com relatórios de produção; sistema defletor para baixo consumo de energia;
  monitoramento a laser do enchimento do eixo e do nível de metal; gabinete de controle de última
  geração.
- Tecnologia híbrida (gás natural + energia elétrica) apresentada como redução de emissões "sem
  comprometer o desempenho" — **alegação comercial**, sem número de redução de emissão
  quantificado no texto.
- "Modernização dos sistemas existentes" citada como parte do compromisso de sustentabilidade —
  **alegação genérica de retrofit**, sem detalhe de escopo/preço/condição.

### LIMITAÇÕES / RESTRIÇÕES
Não informado explicitamente (documento não lista incompatibilidades de metal, matéria-prima ou
condição operacional).

### RELAÇÕES
- Sistema de bomba dupla: (1) Bomba de Fusão de Cavacos — vórtice para submersão contínua de
  sucata/cavacos no banho, permite carregamento automatizado contínuo; (2) Bomba de Transferência
  de Metal — transfere alumínio fundido para panela de transporte **ou diretamente para células
  de fundição**, com tubulação revestida de refratário para minimizar oxidação.
- Equipamento complementar citado: sistemas de transferência mecânica, modelagem 3D no projeto.
- Contato/marca comercial: jung-hormesa.com.br (mesmo canal dos demais catálogos de linha).

---

## 4. Forno de Espera / Manutenção — linha STO (e menção à linha STOTHERM)

**PROVENIÊNCIA:** `material\CATÁLOGOS LINHAS JUNG-HORMESA EM PPTX\Fornos Espera STO.pptx`
(slides 2–5, incl. imagens embutidas `image5.png` e `image6.png` com tabelas de capacidade) e
`material\Fornos Espera STO Jung-Homrmesa.pdf` (mesmo conteúdo textual; tabela de capacidade
também embutida como imagem, mesma tabela `image5.png`).

### IDENTIDADE
- Fabricante/marca: **Jung-Hormesa** (sem menção a fabricante terceiro parceiro neste catálogo,
  diferente de Torre FMT/Combimelter/Thermdos/Bombas).
- Nome comercial: **Fornos de Espera e Manutenção, modelo STO**.
- Uma segunda tabela técnica, embutida como imagem dentro do mesmo arquivo pptx, identifica um
  modelo relacionado chamado **"STOTHERM"** — rotulada em espanhol ("Horno/Capac./Potencia/
  Consumo/Dimensiones"), com valores parcialmente diferentes da tabela STO principal (ver
  `SOURCE_CONFLICTS.md`, item 2).
  > Registro original do Lote 1 — questão em aberto na época: "não fica confirmado se STO e
  > STOTHERM são o mesmo produto ou dois produtos distintos". **Precisado na Fundação de Dados
  > (Onda 1), por validação humana direta:** nem uma coisa nem outra — STOTHERM é o produto/base
  > original da Hormesa Espanha, e STO é a versão adaptada/fabricada no Brasil pela JUNG a partir
  > do STOTHERM. Mesma linhagem tecnológica, não sinônimos perfeitos. Ver seção 26 abaixo e
  > `SOURCE_CONFLICTS.md`, item 2, para o detalhe completo.

### APLICAÇÃO
- Etapa do processo: manutenção/espera de alumínio já fundido (recebe metal líquido, não funde
  carga sólida).
- Metal: alumínio (único metal mencionado no documento).
- Aplicação declarada: "abastecimento do forno com metal líquido sem parar a produção".

### CAPACIDADE / ESPECIFICAÇÕES
Tabela "Fornos de manutenção/espera de alumínio fundido – LINHA STO" (fonte: imagem embutida no
slide 4 do pptx / página de capacidades do PDF):

| Modelo | Capacidade (kg Al) | Potência instalada | Consumo (kW/h) | A | B | C | E | F | G | H (mm) |
|---|---|---|---|---|---|---|---|---|---|---|
| STO500 | 500 | 19,5 kW | 5–9 | 400 | 300 | 454 | 1500 | 2060 | 980 | 1425 |
| STO800 | 800 | 19,5 kW | 6–10 | 490 | 395 | 473 | 1580 | 2557 | 980 | 1425 |
| STO1200 | 1200 | 19,5 kW | 8–12 | 500 | 495 | 473 | 1580 | 3057 | 980 | 1425 |
| STO2000 | 2000 | 39 kW | 16–24 | 772 | 695 | 628 | 1580 | 3175 | 920 | 1425 |
| STO3000 | 3000 | 56 kW | 25–34 | 980 | 695 | 628 | 2100 | 3850 | 920 | 1700 |

- Temperatura máxima na câmara: 850°C.
- Temperatura máxima no banho: 720°C.

Tabela relacionada "STOTHERM" (imagem separada, mesma pasta — ver conflito):

| Modelo | Capac. (kg Al) | Potência | Consumo (kWh/h) | A | B | C | E | F | G | H (mm) |
|---|---|---|---|---|---|---|---|---|---|---|
| STOTHERM 800 | 800 | 19,5 kW | 6–10 | 500 | 400 | 450 | 1580 | 2557 | 980 | 1425 |
| STOTHERM 1200 | 1200 | 19,5 kW | 8–12 | 500 | 500 | 450 | 1580 | 3057 | 980 | 1425 |
| STOTHERM 2000 | 2000 | 39 kW | 10–14 | 750 | 690 | 620 | 1580 | 3175 | 920 | 1365 |

### BENEFÍCIOS (alegações explícitas do documento)
- Controlador de temperatura automático PID com mostrador digital; resistências acionadas por
  Relé de Estado Sólido; alto rendimento das resistências espiraladas; baixíssimo consumo de
  energia; revestimento isolante de alta performance; refratário importado não molhável
  (evita aderência do alumínio); "melhor qualidade de alumínio e produto final" (alegação
  qualitativa, sem métrica); estrutura em aço-carbono com pintura esmalte sintético de alta
  resistência; elementos de aquecimento modulares de fácil substituição; fácil limpeza e
  manutenção; "Forno 100% testado com Selo de Qualidade JUNG-HORMESA"; suporte técnico
  permanente; garantia de 1 ano.

### LIMITAÇÕES / RESTRIÇÕES
- Documento declara explicitamente que o equipamento atende às normas **NR10, NR12, NR14, NBR
  5410, ABNT NBR 14153, NBR 13759, ISO 12100**.
- Restrição operacional explícita e relevante: *"Por desconhecermos detalhes do processo
  relacionados à carga e descarga não há cercas, barreiras de luz ou chaves de segurança na
  entrada ou saída do forno... A adequação para esses detalhes desconhecidos poderá ser ofertada
  como opcional, em proposta a parte, mediante a análise de processo do cliente."* — ou seja, a
  proteção de carga/descarga **não vem de série** e depende de análise específica por cliente.

### RELAÇÕES
- Recebe metal líquido de uma etapa de fusão anterior (não teve etapa de fusão própria descrita
  neste catálogo).
- Possível equipamento irmão/variante: STOTHERM (ver identidade, acima).

---

## 5. Forno Revérbero — família com duas variantes tecnológicas: HORSC (soleira seca) e SH / HOR-SSSH (soleira úmida)

**PROVENIÊNCIA:** `material\CATÁLOGOS LINHAS JUNG-HORMESA EM PPTX\Fornos Revérberos.pptx`
(slides 2–5) e `material\Fornos Revérberos Jung-Hormesa.pdf` (mesmo conteúdo).

> **VALIDAÇÃO HUMANA (Fundação de Dados, Onda 2 — pré-modelagem, registrada por Cristian):**
> corrige e substitui a leitura anterior deste item (que tratava SHO/HORSC/SH como uma única
> identidade de família ambígua — ver histórico preservado abaixo e `SOURCE_CONFLICTS.md`, item
> 3). Os documentos-fonte, por si só, não permitiam decidir entre nomenclatura de família vs.
> nomenclatura de modelo; a validação humana resolve isso como **duas variantes tecnológicas
> distintas dentro da mesma família comercial "Fornos Revérberos"**, não sinônimos:
>
> 1. **HORSC = forno revérbero de SOLEIRA SECA.** É forno de **fusão com câmara de manutenção**
>    (fusão e manutenção integradas na mesma unidade, câmaras separadas por função). **Não é
>    forno a cadinho.** Fotos de forno a cadinho presentes em pastas de site/acervo
>    relacionadas (ex.: `HORMESA - JUNG\horcbg.png`, `forno tipo cadinho.png`, na raiz do
>    acervo — ver `SOURCE_INVENTORY.md`, seção 6) **não devem ser usadas como evidência de
>    identidade entre a família HORSC e a família de fornos a cadinho (FC)** — são famílias de
>    equipamento tecnicamente distintas, mesmo que compartilhem pasta ou nomenclatura de arquivo
>    parecida (ex. "HORCB" em `OFERTAS RAIZ\FC HORCB a gás basculante.odt` é uma sigla de forno a
>    cadinho, não de HORSC — não confundir as duas siglas).
> 2. **SH, também referido como HOR-SSSH, = forno revérbero de SOLEIRA ÚMIDA.** Os modelos
>    **SH1.0, SH2.0, SH3.0, SH6.0** pertencem a esta família. **SHO.6 mantém a grafia literal da
>    fonte** (tabela de modelos abaixo) até confirmação de que é apenas uma variação de grafia/
>    modelo dentro da própria família SH, ou um alias documental de outra natureza — **não
>    reconciliar automaticamente**.
> 3. **Não presumir que HORSC e SH são sinônimos.** São duas variantes construtivas dentro da
>    mesma família comercial de Fornos Revérberos — soleira seca vs. soleira úmida — não o mesmo
>    equipamento com dois nomes.
> 4. **HOR-SH**: nomenclatura documental mencionada, ainda não localizada em detalhe nos
>    documentos já lidos deste corpus. **Não inferir relação adicional com HORSC ou com SH/
>    HOR-SSSH ainda.** Manter HOR-SH como nomenclatura não totalmente resolvida até confirmação
>    específica — **não transformar HOR-SH em `Equipment` separado sem dados suficientes** quando
>    a modelagem da Onda 2 começar.
> 5. **Cobre**: revérberos **são, sim, aplicáveis/oferecidos também para cobre** — a referência
>    documental a pirorrefino de cobre (`HORMESA_PIROREFINACION.pdf`, ver seção 9 e
>    `TAXONOMY_CANDIDATES.md`) **não deve ser tratada como dado meramente histórico/descartado**.
>    Ainda assim, qualquer dado quantitativo específico de cobre (do pirorrefino ou de outra
>    fonte) **deve manter provenance e contexto próprios**, sem misturar com as tabelas de
>    capacidade em alumínio acima.
> 6. **Taxonomia corrigida para a Onda 2**: não modelar SHO/HORSC/SH como uma única `Technology`
>    genérica sem distinção de construção. A estrutura deve representar pelo menos **duas
>    variantes tecnológicas** dentro da família de Fornos Revérberos: **(A) soleira seca —
>    referência HORSC, fusão + câmara de manutenção**; **(B) soleira úmida — referência SH /
>    HOR-SSSH, modelos SH1.0/SH2.0/SH3.0/SH6.0 e demais suportados pela fonte**. Preservar nomes
>    literais das fontes e provenance por modelo; não reconciliar SHO.6 automaticamente.
> 7. **Não usar a faixa "5 a 500 ton/h"** (ver Capacidade/Especificações abaixo e
>    `SOURCE_CONFLICTS.md` item 4) **como especificação válida** de nenhuma das duas variantes.
> 8. **Não criar `Configuration` composta com STO, FC, Thermdos, Torre ou Indução por
>    plausibilidade.** HORSC pode representar internamente fusão + manutenção dentro do próprio
>    equipamento — isso **não** significa uma `Configuration` composta com outro forno.

### IDENTIDADE (leitura original dos documentos-fonte, preservada — ver correção acima)
- Fabricante/marca: **Jung-Hormesa**.
- **Inconsistência de nome do modelo dentro do mesmo material**: o slide 2 do pptx chama a linha
  de *"Fornos Revérberos modelo SHO"*; a mesma página no PDF chama de *"Fornos Revérberos modelo
  HORSC"*. A tabela de modelos usa os códigos **SHO.6, SH1.0, SH2.0, SH3.0, SH6.0**. HORSC também
  aparece como identidade de família no catálogo institucional (`HORMESA_2024.pdf`, onde é descrito
  como "double chamber furnace" — não detalhado a fundo neste lote). Ver `SOURCE_CONFLICTS.md`
  item 3. **Precisado por validação humana (bloco acima): HORSC = variante soleira seca; SH/
  HOR-SSSH = variante soleira úmida; não são sinônimos.**
- Este é o forno descrito como "câmara sem cadinho a gás" (sem cadinho), com uma, duas ou até três
  câmaras combinadas. **Confirmado por validação humana: HORSC não é forno a cadinho.**

### APLICAÇÃO
- Fusão e manutenção de alumínio na mesma unidade (câmaras separadas para cada função).
- Matéria-prima: fusão de **lingotes, sucatas e retornos** (explicitamente citado).
- Opcional "Side Well" (bomba vortex) para fusão de **cavacos e sobras de produção (canais,
  bolachas, bolsas)** — amplia a matéria-prima aceita quando esse opcional é incluído.
- Soleira seca, úmida ou mista, "de acordo com o processo do cliente" — adaptação por processo.
  **Precisado por validação humana: a variante de soleira seca é referenciada como HORSC; a
  variante de soleira úmida é referenciada como SH/HOR-SSSH** (a menção a "mista" no documento
  original não foi, até agora, ligada a uma sigla própria — não presumir).
- Cobre: aplicável/ofertado também para cobre, por validação humana (ver bloco de correção acima)
  — dado quantitativo de cobre, quando existir, mantém provenance própria (ver seção 9,
  `HORMESA_PIROREFINACION.pdf`).

### CAPACIDADE / ESPECIFICAÇÕES
Tabela de modelos (fonte: slide 3 do pptx / página 2 do PDF) — **modelos SH1.0/SH2.0/SH3.0/SH6.0
pertencem à variante soleira úmida (SH/HOR-SSSH); SHO.6 mantido com grafia literal, não
reconciliado com a família SH** (ver bloco de validação acima):

| Modelo | Capacidade (kg Al) | Produção (kg Al/h) | Potência (kW) |
|---|---|---|---|
| SHO.6 | 600 | 200 | 1×300 |
| SH1.0 | 1000 | 350 | 1×400 |
| SH2.0 | 2000 | 750 | 2×400 |
| SH3.0 | 3000 | 1000 | 2×400 |
| SH6.0 | 6000 | 2000 | 2×800 |

Além da tabela de modelo, o mesmo material declara, em texto separado (slide 5), para "FORNOS DE
FUSÃO E ESPERA" de forma mais genérica: **capacidades de fusão de 5 a 500 ton/h** e **capacidade
de armazenamento em espera de até 50 toneladas**. Este intervalo é muito maior do que qualquer
linha da tabela SHO/SH (máximo 2 ton/h = 2000 kg/h no SH6.0) — **inconsistência interna não
reconciliada**, ver `SOURCE_CONFLICTS.md` item 4. Pode se referir a uma capacidade agregada de
linha de produção completa, não a uma unidade isolada — não confirmado no texto. **Por validação
humana: esta faixa não deve ser usada como especificação válida de HORSC nem de SH/HOR-SSSH.**

### BENEFÍCIOS
- Revestimento refratário e isolante especial de alta eficiência, material importado não
  molhável; baixo consumo de combustível; sistema basculante hidráulico ou estático "de acordo
  com a aplicação"; controlador automático PID de tempo e temperatura; sistema de combustão
  **Kromschröder** (marca alemã, fornecedor de componente — não é o fabricante do forno);
  pintura eletrostática epóxi; portas hidráulicas de fácil acesso para manutenção; chassi próprio
  de alta resistência "sem necessidade de obras civis"; garantia de 1 ano.

### LIMITAÇÕES / RESTRIÇÕES
Não informado além do exposto (documento não detalha incompatibilidade de metal/matéria-prima
além da lista de compatíveis acima).

### RELAÇÕES
- Modelos fixos ou basculantes disponíveis.
- Opcional Side Well conecta esta família à necessidade de processamento de cavacos/sobras.
- **Por validação humana: HORSC (fusão + manutenção internas) não deve virar `Configuration`
  composta com outro forno (STO, FC, Thermdos, Torre, Indução) por plausibilidade — a integração
  fusão+manutenção é interna ao próprio equipamento.**

---

## 6. Forno Mini-Torre — Combimelter

**PROVENIÊNCIA:** `material\CATÁLOGOS LINHAS JUNG-HORMESA EM PPTX\Fornos Combimelter Hormesa.pptx`
(slides 2–4) e `material\Fornos COmbimelter Hormesa.pdf` (mesmo conteúdo — inconsistência interna
presente em ambas as versões, não é uma diferença entre formatos, ver abaixo).

### IDENTIDADE
- Fabricante/marca: **Jung-Hormesa**.
- Nome comercial: **Combimelter** ("Fornos Mini Torre Combimelter").
- Descrito como "forno de tecnologia avançada sem cadinho... funcionamento tipo uma mini-torre".

### APLICAÇÃO
- **Título do próprio catálogo:** "Expertise e inovação em tecnologia de fornos para **fundição
  sobre pressão**" — associação explícita com HPDC.
- Característica listada: **"adequado para uso em conjunto com a injetora"** — ou seja, projetado
  para alimentar diretamente uma máquina de fundição sob pressão (die casting).
- Também citado como "perfeito para ligas especiais ou não standard".
- Fusão e manutenção na mesma unidade, com sistema de combustão independente por zona.
- Metal: alumínio (contexto do catálogo; não outro metal é citado).

### CAPACIDADE / ESPECIFICAÇÕES
**Inconsistência interna do próprio documento (presente tanto no pptx quanto no PDF):** o texto
descritivo (slide 2) afirma capacidade para **"800kg, 1.200kg e 1.500kg"**, mas a tabela técnica
(slide 3) lista modelos com capacidades **800kg, 1.500kg e 2.000kg**. Os dois trechos não
coincidem em nenhuma versão do documento. Ver `SOURCE_CONFLICTS.md` item 5.

Tabela técnica (fonte: slide 3 do pptx / página 3 do PDF, título "COMBIMELTER: informações
técnicas"):

| Modelo | Capacidade | Produção | Queimadores | Pressão gás | Sistema |
|---|---|---|---|---|---|
| COMBI 800-350 | 800 kg | 300–350 kg/h | Kromschröder | 100–120 mbar | Hidráulico |
| COMBI 1500-500 | 1500 kg | 400–500 kg/h | Kromschröder | 100–120 mbar | Hidráulico |
| COMBI 2000-700 | 2000 kg | 650–750 kg/h | Kromschröder | 100–120 mbar | Hidráulico |

- Controle de temperatura com **dois termopares** independentes (banho e câmara).

### BENEFÍCIOS
- Forno para fusão e manutenção na mesma unidade; sistema de combustão independente por zona;
  controle de temperatura do banho e câmara com termopares separados ("garante temperatura
  estável"); revestimento com materiais altamente isolantes; opcional torre elevatória para
  carregamento.

### LIMITAÇÕES / RESTRIÇÕES
Não informado além do exposto.

### RELAÇÕES
- Alimenta diretamente máquina injetora (HPDC) — relação de equipamento posterior no processo
  explicitamente citada.
- Queimadores de terceiro (Kromschröder) — mesmo fornecedor de componente citado na linha
  Revérbero/HORSC.

---

## 7. Forno Dosador — Thermdos (Foundry4 Thermdos GmbH)

**PROVENIÊNCIA:** `material\CATÁLOGOS LINHAS JUNG-HORMESA EM PPTX\Fornos Dosadores Thermdos
Foundry4.pptx` (slides 2–7) e `material\Fornos Dosadores Thermdos Foundry4.pdf` (7 páginas, mesmo
conteúdo, com tabela de capacidade legível em texto — mais completa que a versão pptx).

### IDENTIDADE
- **Fabricante: Foundry4 Thermdos GmbH**, empresa alemã ("Os fornos de dosagem Foundry 4 são
  desenvolvidos na Alemanha"), especializada em fornos de retenção e dosagem de metais não
  ferrosos, "especialmente alumínio".
- Comercializado no Brasil via parceria com Jung-Hormesa ("Forno Dosador Thermdos Foundry4 /
  Hormesa").
- Nome de modelo: **Thermdos**, com variantes numeradas pela capacidade (ver tabela).

### APLICAÇÃO
- Área de influência declarada: "influenciada principalmente pela indústria automotiva".
- Uso explícito: **"alta flexibilidade para uso em fundição sob pressão e por gravidade"** —
  evidência direta de aplicação tanto em HPDC quanto em fundição por gravidade.
- O metal líquido é dosado e transportado por tubo ascendente de cerâmica até a câmara de
  enchimento da máquina de fundição **ou até uma matriz de gravidade**.
- Serviço (página 6): Jung-Hormesa, via parceria com a Foundry4 Thermdos GmbH, "conserta e revisa
  com sucesso fornos de dosagem **e de baixa pressão**" — menção textual direta à existência de
  fornos de baixa pressão no portfólio de serviço, ainda que sem ficha técnica própria neste lote.

### CAPACIDADE / ESPECIFICAÇÕES
Tabela "Capacidades" (fonte: página 4 do PDF — tabela em texto, mais completa que a imagem
equivalente do pptx):

| Tipo Thermdos | 550 | 850 | 1100 | 1400 | 1800 | 2450 | 3150 |
|---|---|---|---|---|---|---|---|
| Capacidade (kg Al) | 550 | 850 | 1100 | 1400 | 1800 | 2450 | 3150 |
| Peso operacional (kg Al) | 450 | 750 | 950 | 1250 | 1550 | 2050 | 2650 |
| Força de fechamento DCM (kN) | >2600 | >5300 | >10500 | >14000 | >18000 | >18000 | >27000 |
| Capacidade de alimentação (kg/s) | 0,2 | 1,0 | 1,5 | 2,0 | 3,5 | 3,5 | 4,5 |
| Potência conectada (kW) | 15 | 18 | 18 | 22 | 36 | 36 | 36 |
| Consumo de energia (kW/h) | 5,0 | 6,0 | 7,5 | 8,0 | 10,0 | 10,0 | 13,0 |

- Texto complementar afirma "10 variantes diferentes variando de 550 a 3150 kg de capacidade" —
  a tabela lida mostra 7 variantes nomeadas (550/850/1100/1400/1800/2450/3150); as outras 3
  variantes citadas no texto não aparecem na tabela deste documento — **não presumir quais são**.
- Aquecimento por elementos SIC.
- Controle: CLP Siemens S7-1500, atuadores pneumáticos, tela touch-screen de 12".
- Interfaces padronizadas Profibus/Profinet.

### BENEFÍCIOS (alegações explícitas)
- "Em comparação com sistemas de fornos tipo panela, ganhos de até 60% ou mais, são alcançados"
  — alegação comparativa quantificada (mas sem detalhar exatamente qual métrica: energia, tempo
  de ciclo ou custo — o texto não especifica).
- Enchimento realizado exclusivamente com metal líquido, "praticamente sem contaminação do
  metal" devido ao desenho do dispositivo de enchimento.
- "Tecnologia anti-porosidade: melhorando o índice de densidade do fundido" — recurso/opcional
  citado, relevante para tratamento/qualidade do metal (ver `FAMILY_EVIDENCE_MATRIX.md`).
- Alta precisão de dosagem; tempos de ciclo mais curtos; conectividade Indústria 4.0 (rede de
  controle de fornos de dosagem exibindo nível/capacidade em tela; registros de dados por
  processo de dosagem).
- Peças de desgaste/reposição "compatíveis com muitas peças de outros fabricantes de fornos
  dosadores" — alegação de intercambiabilidade.

### LIMITAÇÕES / RESTRIÇÕES
Não há incompatibilidade de metal/matéria-prima declarada além do foco em "metais não ferrosos,
especialmente alumínio".

### RELAÇÕES
- Alimenta diretamente câmara de enchimento de máquina de fundição sob pressão OU matriz de
  fundição por gravidade — equipamento posterior no processo explicitamente citado para ambos os
  casos.
- Serviço de retrofit/modernização de fornos de dosagem antigos, explicitamente oferecido
  (página 6): "Oferecemos uma atualização que coloca seus sistemas de fornos de dosagem no estado
  da arte mais recente", com vantagens listadas (precisão de dosagem, otimização de tempo de
  ciclo, disponibilidade de peças).

---

## 8. Bombas de Transferência e de Circulação de Metal Líquido

**PROVENIÊNCIA:** `material\Bombas de Transferência de Metal Líquido.pdf` (6 páginas).

### IDENTIDADE
- Fabricante/marca: **não nomeado explicitamente neste documento**. O texto refere-se apenas a
  "nosso aliado internacional" / "parceiro estratégico da Jung-Hormesa", **sem citar o nome da
  empresa parceira no corpo do catálogo**. (O inventário da Fase 1 apontou a pasta
  `material\BOMBA TRANSFER METAL\T.Master & Sons UK\` como possível fabricante — **essa
  associação não está confirmada por este documento** e não deve ser tratada como fato até
  leitura do material daquela subpasta.)
- Duas linhas de produto distintas no mesmo catálogo: **bombas de transferência** e **bombas de
  circulação**.

### APLICAÇÃO
- Bombas de transferência: movimentação de metal fundido de fornos de fusão para fornos de
  espera e panelas de transporte; aplicações de liga e manutenção que requerem "pump-out" de
  fornos.
- Bombas de circulação: usadas predominantemente em **fornos de fusão reverberante de alumínio**,
  para homogeneizar o banho.
- Metal: alumínio fundido (único metal citado no documento).

### CAPACIDADE / ESPECIFICAÇÕES
- Não há tabela de vazão, potência ou dimensão numérica no documento lido — as especificações são
  descritivas (tipos construtivos), não quantitativas.
- Dado quantitativo presente: **temperatura mínima do banho de liga homogênea ≈ 700°C**; gráfico
  mostra que, ao iniciar a circulação forçada, a temperatura do banho torna-se "quase uniforme"
  em aproximadamente **300 segundos** (circulação iniciada aos 30s).
  do gráfico da temperatura).
- Gráfico "Dross Generation Rate": ponto de inflexão da geração de impurezas em **~730°C**, acima
  do qual a geração de dross aumenta significativamente (eixo do gráfico varia de 1200°F/649°C a
  1500°F/816°C).

### BENEFÍCIOS (alegações explícitas)
- Bombas concebidas para "minimizar a oxidação e a geração de impurezas durante a transferência";
  permitem controle remoto de início/parada/velocidade da transferência, reduzindo mão de obra e
  tempo.
- Benefícios da circulação listados explicitamente: melhoria da qualidade do metal (homogeneidade);
  menos produção de impurezas; redução de custos de energia; redução da perda de fusão (menor
  oxidação); melhoria da vida do refratário do forno; aumento do rendimento de produção (redução
  de tempo de ciclo).

### LIMITAÇÕES / RESTRIÇÕES
- Bomba de estilo fechado: acesso para inspeção/limpeza é mais difícil (trade-off explícito do
  documento); requer fonte externa de nitrogênio/argônio se equipada com gás inerte ("Contras:
  Requer uma fonte de azoto/argônio" — texto literal do documento).
- Bomba de posição dupla: documento indica que "dimensionamento e cálculos" são necessários caso
  a caso para atender objetivos de circulação e transferência — não é plug-and-play.

### RELAÇÕES
- Três variantes de bomba de transferência: (1) estilo aberto (veio acessível, fácil manutenção),
  (2) estilo fechado (veio protegido, opção de gás inerte), (3) posição dupla (transferência +
  circulação combinadas).
- Opções de bomba de circulação: filtração em linha; impulsor "pentelller" simples/duplo;
  acoplamento de eixo de desconexão rápida; desenho sem cimento; injeção de fluxo/gás; controle
  de velocidade via VFD.
- Equipamento anterior no processo: forno de fusão. Equipamento posterior: forno de espera,
  panela de transporte, ou o próprio forno reverberante (no caso da circulação).

---

## 9. Linha de Reciclagem de Alumínio / Sistema de Secagem-Delacquering (marca Conticast-Hormesa)

**PROVENIÊNCIA:** `material\Catalogo Sucata Limpa + Reciclagem.pdf` — catálogo com marca
**Conticast-Hormesa LLC** (endereço: 304 Indian Trace #299, Weston, FL 33326, EUA), 7 seções
numeradas.

### IDENTIDADE
- Marca do documento: **Conticast-Hormesa LLC** (subsidiária americana do grupo, já identificada
  em `HORMESA_2024.pdf`) e **HORMESA** (www.hormesa.com, www.hormesa-group.com).
- Nome do produto/linha: **"Aluminum Recycling Plant"** (planta compacta de reciclagem de
  alumínio), estruturada em 7 módulos: (1) Aluminum Recycling Plant [visão geral], (2) Scrap
  Preparation, (3) Charging Systems, (4) Melting, (5) Filter & Degassing System, (6) Casting
  Lines, (7) Automatic Stacking.

### APLICAÇÃO
- Processo: reciclagem completa de sucata de alumínio, da preparação da sucata ao empilhamento
  automático dos lingotes.
- Matérias-primas citadas explicitamente: **scrap, chips (cavacos), UBC (latinhas), profiles
  (perfis)** — tratados pelo "Delacquering System" antes da fusão.
- Sistema de fusão oferece três opções: **forno de indução (média frequência), forno rotativo
  basculante (Tilting Rotary Furnace) e forno reverberante** — cada um com aplicação declarada:
  - Indução: vantagens = agitação (stirring), homogeneidade, fusão rápida, ligação (alloying),
    baixa geração de óxidos; tipo de sucata = materiais finos (cavacos, folha, sucata
    triturada/seca) e sucata limpa (perfil sem tinta).
  - Forno rotativo basculante: vantagens = "perfeito para remover inserto de ferro", fusão
    rápida, "poucas necessidades de sal"; tipo de sucata = aceita todo tipo, "ideal para fundir
    sucata com inserto de ferro e para recuperação de escória (dross recovery)".
  - Forno reverberante multicâmara: "bem adequado para fusão eficiente e econômica de sucata
    classe 3, incluindo perfis pintados com ruptura térmica, folhas de lítio-empilhadas, latinhas
    (UBC) etc., com compostos orgânicos até 10%, em altas taxas de fusão".
- Linha de fundição (Casting Lines): máquina automática de lingotamento, "possível fundir
  **alumínio, cobre e ligas de cobre, chumbo, zinco, entre outros**" — evidência multi-metal
  explícita para a etapa de vazamento/lingotamento.
- Também descrito processo de fundição contínua e corte automático (HCC) como opção de linha de
  fundição, com ampla gama de ligas.

### CAPACIDADE / ESPECIFICAÇÕES
- **Faixa de capacidade da planta: de 100 até 5.000 toneladas/mês** (declarado na capa/abertura
  do catálogo).
- Forno de fusão tipo "shaft melting furnace" (relacionado à tecnologia de forno torre): "baixo
  consumo de energia < 550 kWh/t" e "alta recuperação de metal > 98,5%" — **estes números
  coincidem com a versão PPTX** do catálogo Torre FMT (não com a versão PDF, que apresenta 600
  kWh/t) — ver `SOURCE_CONFLICTS.md` item 1, esta fonte funciona como possível corroboração do
  valor 550/98,5%, mas não resolve o conflito de forma definitiva porque é um documento diferente,
  de outra unidade do grupo (EUA), descrevendo o conceito genérico "shaft melting furnace" e não
  citando a marca FMT nominalmente.

### BENEFÍCIOS
- Sistema de filtro/degasagem: descrito como "equipamento autoaquecido... forno moderno de baixo
  consumo"; sistema basculante manual para esvaziamento; cilindro pneumático ou hidráulico para
  transferência completa do alumínio para a panela de transporte antes de reinstalar o filtro;
  opção de degasagem contínua ou separada.
- Sistema de empilhamento automático: "acelera todo o processo, reduzindo a necessidade de mão de
  obra" (alegação qualitativa, sem número).

### LIMITAÇÕES / RESTRIÇÕES
Não informado além das compatibilidades de sucata listadas por tipo de forno de fusão (acima).

### RELAÇÕES
- Sequência de processo completa e explícita: **Preparação de sucata → Sistemas de carregamento
  → Fusão → Filtro/Degasagem → Linhas de fundição → Empilhamento automático**.
- Delacquering System conecta-se tanto ao forno reverberante (com bomba) quanto à etapa de fusão
  em geral, tratando cavacos/UBC/perfis antes da carga.
- Bomba vortex para fusão de cavacos é citada como acessório desta linha — mesma função descrita
  de forma independente no catálogo Torre FMT (seção 3) e no opcional "Side Well" do catálogo
  Revérbero/HORSC (seção 5). **Não fica confirmado se é o mesmo componente físico reaproveitado
  entre famílias ou uma solução própria de cada linha** — tratar como funções semelhantes, não
  como o mesmo produto, até confirmação.

---

## Lote 2 (Fase 2B)

**Documentos lidos profundamente nesta etapa (13, dentro de `material\`):**

1. `TARUGOS DE AL\Catalogo_Hormesa_Fabricação_Tarugos_Al.pdf`
2. `INDUTHERM - METAL CASTING\Indutherm_Catalogue.pdf` (parcial — seção institucional e guia de
   seleção; catálogo tem 1264 linhas de texto extraível, não lido por completo)
3. `INDUTHERM - METAL CASTING\METAL CASTING - Série MC.pdf`
4. `INDUTHERM - METAL CASTING\METAL CASTING - Série VC.pdf`
5. `INDUTHERM - METAL CASTING\METAL CASTING - Série AUG.pdf`
6. `REFINO COBRE\COBRE\...\HORMESA_PIROREFINACION.pdf`
7. `CDS\CHIPS-DRYING-SYSTEM - Flyer_a4_DEFINITIVA.pdf`
8. `FORNO INDUÇÃO\Benefícios_Ambientais_dos_Fornos_de_Indução.pdf`
9. `FORNO INDUÇÃO\Comparison Coreless Furnace MF vs Channel Furnace.pdf`
10. `DO GONZALO\Opciones COMPLETO_BASCULAMIENTOS de los STO_REFERENCIAS_comercial_stotherm.pdf`
    (parcial — lista de modelos/basculamentos, não o documento inteiro)
11. `FORNO TORRE\CATALOGO INFORMATIVO FMT.pdf`

O mapeamento completo dos 303 arquivos de `material\` (classificados, mesmo os não lidos) está em
`MATERIAL_CORPUS_MAP.md`.

---

## 10. Produção de tarugos/billets de alumínio (extrusion billets)

**PROVENIÊNCIA:** `material\TARUGOS DE AL\Catalogo_Hormesa_Fabricação_Tarugos_Al.pdf` — catálogo
Conticast-Hormesa LLC (EUA), inglês, mesmo padrão visual e estrutural do catálogo de reciclagem
já lido no Lote 1 (`Catalogo Sucata Limpa + Reciclagem.pdf`).

### IDENTIDADE
- Marca do documento: **HORMESA** / **Conticast-Hormesa LLC**.
- Nome do produto: **"Aluminium Billet Casting Plant"** ("Extrusion Billets Casting Plant"),
  estruturado em 7 módulos: (1) Extrusion Billets Casting Plants [visão geral], (2) Scrap
  Preparation, (3) Charging Systems, (4) Melting, (5) Filter & degassing System, (6) Continuous
  and Semi-Continuous Casting Systems, (7) **Homogenizing**.
- **O documento usa exclusivamente o termo "billet" (inglês), nunca "tarugo".** Não há, neste
  documento, nenhuma frase que equipare explicitamente "billet" a "tarugo" — a nomenclatura do
  arquivo em si (pasta `TARUGOS DE AL`, nome do arquivo com "Tarugos") é uma decisão de quem
  organizou o acervo, não do fabricante. **Mantida a cautela da Fase 1: não presumir
  equivalência.**
- Citação nominal do CEO: **"Gonzalo Aguirre, Hormesa CEO"**, ao final do documento.

### APLICAÇÃO
- Matéria-prima: sucata (scrap) reprocessada para produzir billets — mesmo tipo de linha de
  reciclagem descrita no Lote 1, mas com saída em billet em vez de lingote genérico.
- Processo de fusão: mesmas três opções já descritas no Lote 1 (indução, rotativo, reverberante
  com side-well/vortex para cavacos e "shredded profiles").
- Etapa final exclusiva desta linha (ausente na linha de reciclagem genérica do Lote 1):
  **"Continuous and Semi-Continuous Casting Systems"** — HCC (horizontal continuous casting) para
  diâmetros pequenos, "for forging applications", e processo **VDC** para diâmetros grandes — e
  **"Homogenizing"** — forno de homogeneização com interior em aço inoxidável, queimadores de
  alta velocidade, isolamento com nódulos cerâmicos, regulação modulante por zonas, ventiladores
  de recirculação, painel elétrico completo com dispositivos de segurança.

### CAPACIDADE / ESPECIFICAÇÕES
- **Faixa de capacidade da planta: de 100 até 2.000 toneladas/mês** — capa do documento diz "From
  100 tons per month"; página 2 especifica "from 100 to 2.000 Ton/month". **Diferente da faixa da
  linha de reciclagem genérica do Lote 1 (100–5.000 ton/mês)** — são catálogos de linhas
  distintas, não a mesma capacidade reaplicada.

### BENEFÍCIOS
- Mesma lista de vantagens do melting (stirring, homogeneidade, fusão rápida, ligação, baixa
  geração de óxidos) já registrada no Lote 1 para a linha de reciclagem genérica.
- Módulo "Continuous and Semi-Continuous Casting": ampla gama de ligas, processo de corte
  automático, baixo custo operacional, menor armazenamento de sucata, processo HCC totalmente
  automatizado.
- Citação do CEO como fechamento institucional: "Sustainability is not melting less, it is
  melting more and cleaner..." — **alegação institucional/de posicionamento, não dado técnico**.

### LIMITAÇÕES / RESTRIÇÕES
Não informado além das compatibilidades de matéria-prima citadas.

### RELAÇÕES
- Sequência de processo: **Preparação de sucata → Carregamento → Fusão → Filtro/Degasagem →
  Fundição contínua/semicontínua (HCC/VDC) → Homogeneização**.
- **Tensão não resolvida com outro documento do próprio grupo:** `HORMESA_2024.pdf` (Lote 1)
  descreve **FLEXTREME** como um processo que explicitamente "elimina extrusão, homogeneização e
  desbaste" para produção de barras de forjamento — ou seja, um processo concorrente que **evita**
  a etapa de homogeneização que este catálogo trata como módulo padrão da linha de billets. Não é
  um conflito numérico, é uma tensão de abordagem de processo entre duas linhas de produto do
  mesmo grupo — registrada em `SOURCE_CONFLICTS.md`, item 9.

---

## 11. Indutherm — visão institucional e guia de seleção por aplicação

**PROVENIÊNCIA:** `material\INDUTHERM - METAL CASTING\Indutherm_Catalogue.pdf`, inglês, leitura
parcial (páginas institucionais iniciais e tabela de seleção "YOUR PROJECT... OUR SOLUTION...").

### IDENTIDADE
- Fabricante: **Indutherm**, empresa familiar sediada em Walzbachtal, Alemanha, próxima a
  Karlsruhe e Pforzheim — citada no próprio documento como **"a 'Golden City', centro da indústria
  alemã de joalheria e relojoaria"**.
- **"A HOFMANN GROUP COMPANY"** — Indutherm pertence ao grupo Hofmann.
- Duas marcas comerciais dentro do mesmo fabricante: **INDUTHERM** (setores de relojoaria,
  joalheria e metais preciosos) e **BLUE POWER CASTING SYSTEMS** (subsidiária — demais
  aplicações: automotivo e fornecedores, tecnologia médica, engenharia mecânica; na América do
  Norte, todos os setores são atendidos sob o rótulo Blue Power).
- Texto institucional explícito: **"We originally developed our induction technology specifically
  for the investment casting of precious metals"** — confirma, por fonte primária do próprio
  fabricante (não pela Jung-Hormesa), que a origem histórica da empresa é fundição de metais
  preciosos.

### APLICAÇÃO — guia de seleção por caso de uso (tabela "YOUR PROJECT... OUR SOLUTION...")

Esta tabela é a evidência mais direta encontrada até agora para os critérios de "quando escolher
esta tecnologia":

| Projeto do cliente | Aplicações citadas | Solução indicada |
|---|---|---|
| Ouro, prata, cobre, latão, zinco, alumínio | Joalheria, indústria eletrônica, do filigrana a peças grandes, prototipagem rápida, artes/artesanato/modelos | Vacuum Pressure Casting Machines — Séries **MC, MTC, VC** |
| Aço, titânio, platina, paládio | Joalheria, tecnologia odontológica/médica, **P&D metalúrgico**, moldes | Vacuum Pressure Casting Machines — Séries **MC, MTC, VTC** |
| Fusão e vazamento de metais diversos | Metais que geram muita fumaça/óxidos na fusão; grandes quantidades (reciclagem ou ligas próprias); peças grandes e pesadas | **MU/MUV/MUVV Series** (vazamento manual) e **TF Series** (vazamento basculante, até 28.000 cm³ de cadinho) |
| Produção de semiacabados | Anéis multicoloridos; fios e tubos; tiras, chapas e barras | **CC/VCC Series** (fundição contínua; VCC = versão a vácuo para desgasagem), **GU Series** (granulação), **SU Series** (sinterização) |

**Nota importante:** a linha "Aço, titânio, platina, paládio... P&D metalúrgico" é a evidência
primária mais direta encontrada até agora de que equipamento desta linha é comercializado
**diretamente para clientes de laboratório/pesquisa metalúrgica**, e não apenas para produção
industrial — diferente do que foi observado no Lote 1 sobre a seção de P&D da `HORMESA_2024.pdf`,
que descrevia **pesquisa interna do próprio fabricante**, não uma oferta a clientes. Esta
distinção é registrada porque é fácil confundir as duas coisas — ver `FAMILY_EVIDENCE_MATRIX.md`.

### CAPACIDADE / ESPECIFICAÇÕES
Não lidas nesta seção institucional — capacidades por modelo estão nas seções 12 e 13 abaixo
(Séries MC, VC, AUG), extraídas de fichas próprias por série.

### BENEFÍCIOS
- Indução indireta (aquecimento via susceptor, ex. cadinho de grafite): usada para metais que não
  reagem com carbono (ou toleram reação); campo eletromagnético de baixa/média frequência cria
  efeito de mistura homogeneizante forte.
- Indução direta: exclui completamente o carbono da fusão (corrente induzida diretamente no
  metal); exige certa solidez da carga; permite fundir materiais de ponto de fusão mais alto ou
  com afinidade ao carbono.
- Gestão digital de processo: controle remoto, atualização de software, consumíveis originais
  (cadinhos, moldes, hastes de vedação) — alegação de "durabilidade" e "menos contaminação" ao
  usar consumíveis originais.

### LIMITAÇÕES / RESTRIÇÕES
Não informado nesta seção (institucional/comercial, não ficha técnica de modelo).

### RELAÇÕES
- Modelo MC → nível de entrada (protótipo/pequena produção); VTC → ligas difíceis/alta
  temperatura; VC → produção industrial; CC/VCC → semiacabados contínuos; **AUG/AUW/AUS/AC → uma
  linha de produto totalmente separada, para atomização de pó metálico** (ver seção 13) — **não
  se encaixa em nenhuma das 17 famílias atuais do configurador**, candidata a nova
  família/subfamília (ver `FAMILY_EVIDENCE_MATRIX.md`).

---

## 12. Indutherm — Séries MC e VC (fundição a vácuo/sobrepressão)

**PROVENIÊNCIA:** `material\INDUTHERM - METAL CASTING\METAL CASTING - Série MC.pdf` e
`...\METAL CASTING - Série VC.pdf`. **Ressalva de proveniência, aplicável às duas fichas:** estes
documentos são identificados com três logos (Jung-Hormesa, Indutherm, Hormesa) e um rodapé com
contato da Jung-Hormesa Brasil, mas o **conteúdo e estilo de redação não correspondem a uma ficha
de fabricante tradicional** — usam linguagem de análise comercial em português ("Leitura
comercial", "Clientes ideais", "Ganho técnico", "RESUMO" com tabelas que **não reproduzem
exatamente** as tabelas de modelo do próprio documento (ver `SOURCE_CONFLICTS.md`, item 11).
Tratados aqui como classe **J** (documento derivado/sintetizado, proveniência não declarada) — a
informação é registrada porque existe no acervo e é plausível, mas com confiança menor que os
documentos classe A lidos até agora.

### IDENTIDADE
- Série MC: máquinas de fundição compactas por indução, vácuo/gás inerte, basculamento a 90°,
  vibração opcional (sufixo "V"). Modelos citados: **MC16, MC20V, MC60V, MC100V**.
- Série VC ("Vacuum Casting"): linha para produção industrial, sem basculamento — enchimento por
  pressão/vácuo controlado. Modelos citados: **VC450/450V, VC460V, VC480V** (linha automatizada),
  **VC650V, VC680V** (linha "premium"), e **VC1000V, VC3000V, VC12000V, VC25000** (linha "para
  peças grandes").

### FUNÇÃO / APLICAÇÃO
- MC: "fundição de pequenas peças com alta qualidade (ouro, prata, cobre, aço etc.)" — protótipos,
  pequenas séries, peças complexas. Aplicações citadas: joalherias, laboratórios odontológicos,
  P&D industrial, startups de manufatura.
- VC: "produção industrial de peças fundidas com alta repetibilidade" — aplicações citadas:
  joalheria industrial, componentes metálicos em produção seriada; conectores e componentes
  mecânicos (peças técnicas); linhas industriais/fabricação em escala (produção contínua).
- Problemas que a VC resolveria, segundo o documento: variação entre peças, dependência de
  operador, inconsistência de processo, retrabalho, perda de material.

### DIMENSIONAMENTO (dados por modelo, conforme lido — sujeitos à ressalva de proveniência acima)

**Série MC:**

| Modelo | Temperatura máx. | Potência | Capacidade |
|---|---|---|---|
| MC16 | até 2000°C | 3,5 kW | ~100g ouro / ~60g cobre / ~110g aço / ~200g platina |
| MC20V | até 2000°C | 3,5 kW (+ vibração, sobrepressão até 3 bar) | igual ao MC16 |
| MC60V | até 1300°C | não informado | até 450g ouro 18kt / 250g cobre / 300g prata Ag935 |
| MC100V | até 2000°C | 8 kW | ~500g platina |

**Série VC (amostra dos modelos com tabela de especificações no documento):**

| Modelo | Temperatura máx. | Potência | Cadinho | Capacidade citada |
|---|---|---|---|---|
| VC450/460V | até 1400°C | 4,5 kW | 170 cm³ | 2,5 kg ouro / 1,5 kg cobre |
| VC480V | até 1600°C | 8 kW | 170 cm³ | 2,5 kg ouro / 1,5 kg cobre |
| VC650V/680V | 1700°C (indução indireta) / 1850–2000°C (direta) | 12 kW | 245 cm³ | 3,6 kg ouro / 3,3 kg cobre / 8 kg platina / 2 kg aço |
| VC1000V (HTC) | 1500°C (indireta) / 1850–2000°C (direta) | 20 kW máx. | 1,5 L | 4 kg Al / 12 kg Cu / 12 kg aço |
| VC3000V (HTC) | 1500°C / 1850–2000°C | 30 kW máx. | 3,4 L | 8,5 kg Al / 25 kg Cu / 25 kg aço |
| VC12000V (HTC) | 1300°C / 1850°C | 40/60 kW máx. | 12 L | 30 kg Al / 90 kg Cu / 90 kg aço |
| VC25000 | 1600°C (só indireta) | 60 kW máx. | 25 L | 65 kg Al / 200 kg Cu |

**Inconsistência interna encontrada:** a tabela final "RESUMO VC" do próprio documento lista
nomes de modelo ("VC 400", "VC 500", "VC 450-500") que **não aparecem em nenhuma outra parte do
mesmo documento** — registrada em `SOURCE_CONFLICTS.md`, item 11.

### SELEÇÃO — evidência de critérios
- MC é apresentado no documento como "produto de entrada", indicado para baixo volume/alta
  variedade (protótipo, peça técnica pequena, laboratório).
- VC é apresentado como o nível para "industrializar a fundição com padrão e repetibilidade" —
  variável de decisão explícita: volume de produção e necessidade de repetibilidade entre peças.
- Diferenciação entre modelos dentro da própria série VC é explicitamente por **capacidade do
  cadinho, temperatura máxima e potência instalada** — variáveis de dimensionamento confirmadas.
- Página 8 da Série VC (VC680V vs VC650V): a diferença entre os dois é um dispositivo de
  enchimento que evita abrir a câmara de fusão para reabastecer — variável de seleção: frequência
  de reabastecimento/perda de energia térmica por abertura de câmara.

### ARQUITETURA
- Sistema MC completo (mencionado como "ocupando apenas alguns metros quadrados"): (1) máquina de
  revestimento a vácuo Indumix (mistura do composto de revestimento do molde), (2) forno externo
  AK 20/50/135 (até 1.000°C, para queima de cera perdida), (3) máquina de moldagem MC, (4) cabine
  de jateamento para remoção de gesso (requisito de ar comprimido: 270 l/min a 10 bar ou
  150 l/min a 5 bar).

### BENEFÍCIOS — separados por tipo
- **Dado técnico** (tabelas de modelo): temperatura máxima, potência, capacidade por metal,
  volume de cadinho, pressão máxima, número de programas do display.
- **Benefício declarado** (mecanismo explicado): vibração reduz porosidade e melhora
  preenchimento; sobrepressão pós-vazamento força o metal a ocupar microdetalhes do molde.
- **Alegação comercial** (sem mecanismo técnico detalhado): "produto de entrada, baixo ticket,
  alta penetração"; "transformar sua produção em um processo previsível, escalável e lucrativo".

---

## 13. Indutherm/Blue Power — Séries AUG/AUW/AUS/AC (atomização de pó metálico) — possível nova família

**PROVENIÊNCIA:** `material\INDUTHERM - METAL CASTING\METAL CASTING - Série AUG.pdf` (mesma
ressalva de proveniência classe J da seção 12).

### IDENTIDADE
- Marca: **Indutherm / Blue Power** (logo "BLUE POWER" visível na imagem do equipamento AUG no
  documento).
- Três tecnologias de atomização: **Atomização Ultrassônica (AUS 500)**, **Atomização por Gás
  (AUG 1000–25000)**, **Atomização por Água (AUW 500–1000)**. Complemento: **Classificadores de
  Ar Série AC** (separação granulométrica do pó já produzido).

### FUNÇÃO
Produção de **pó metálico** a partir de metal líquido fragmentado por gás, água ou ultrassom —
**esta não é uma tecnologia de fundição de peça**, é produção de matéria-prima em pó para outros
processos (manufatura aditiva, metalurgia do pó). **Não se encaixa bem em nenhuma das 17
famílias atuais do configurador** — não é fusão para vazamento, não é tratamento de metal líquido
para peça final.

### APLICAÇÃO
- Manufatura aditiva (impressão 3D) — pó esférico via atomização a gás.
- Metalurgia do pó (prensagem e sinterização).
- Indústria eletrônica (materiais condutores).
- "Joalheria (aplicações específicas) — pós finos, processos especiais" — citação explícita, mas
  descrita como aplicação secundária/específica, não o uso principal da linha AUG.
- Pesquisa e desenvolvimento (desenvolvimento de ligas).

### DIMENSIONAMENTO

| Tipo | Temperatura máx. | Cadinho (L) | Capacidade por ciclo | Ciclo |
|---|---|---|---|---|
| AUG/AUW 500 | 2100°C | 0,25–0,7 | 1 kg bronze (opc. 1,5/4) / 2,5 kg aço | 1–1,5 h |
| AUG/AUW 1000 | 2100°C | 1,25–1,7 | 9 kg bronze / 8 kg aço | 1,5–2 h |
| AUG/AUW 3000 | 2100°C | 3,4–3,9 | 22 kg bronze / 22 kg aço | 3–4 h |
| AUG/AUW 12000 | 2100°C | 12–14 | 80 kg bronze / 90 kg aço | 4–5 h |
| AUS 500 (ultrassom) | 1700°C | 0,245–0,7 | 10 kg Au 18kt / 5,6 kg bronze | 1 h |

Classificadores de ar: **AC 1000** (75 kg/h, faixa 4–120 μm, ar), **AC 1000 G** (75 kg/h, gás
inerte), **AC 3000 G** (200 kg/h, 1 ou 2 estágios, gás inerte).

### SELEÇÃO — critérios explícitos por tipo de atomização
- **Água (AUW):** custo menor, partículas irregulares → metalurgia do pó tradicional, produção em
  volume.
- **Gás (AUG):** partículas esféricas, maior controle → impressão 3D, aplicações de alta precisão.
- **Vácuo/ultrassom (AUS):** atmosfera controlada, alta pureza → ligas sensíveis, materiais
  especiais.
- Variável de decisão explícita entre os 4 tamanhos AUG/AUW: volume de lote necessário por ciclo
  (de ~1kg a ~90kg) e tempo de ciclo disponível (1h a 5h).

### BENEFÍCIOS
- **Dado técnico**: faixas de temperatura, volume de cadinho, capacidade por ciclo, tempo de
  ciclo, faixa granulométrica dos classificadores (4–120 μm).
- **Benefício declarado com mecanismo**: processamento em câmara fechada com desgaseificação/
  vácuo/gás protetor reduz oxidação → maior pureza do pó.
- **Alegação comercial**: "da criação da liga ao pó em 1 hora" (só para AUS 500, conforme o
  próprio texto).

### RELAÇÕES
- Etapa anterior: fusão do metal (interna ao próprio equipamento de atomização, não um forno
  separado, pelo texto lido).
- Etapa posterior/complementar: Classificadores de Ar Série AC, para separar o pó produzido em
  faixas granulométricas (grosso/fino).

---

## 14. Fusão de cobre — pirorrefino (HORMESA, fonte primária em espanhol)

**PROVENIÊNCIA:** `material\REFINO COBRE\COBRE\...\HORMESA_PIROREFINACION.pdf` — documento
HORMESA (Hornos y Metales S.A., Ajalvir-Madrid, Espanha), espanhol, sem menção a Jung-Hormesa ou
outro parceiro — fonte primária direta do fabricante espanhol.

### IDENTIDADE
- Fabricante: **HORMESA**.
- Processo: **"Proceso de Pirorrefinación de Chatarra de Cobre"**, usando **forno rotativo**
  (cilíndrico-cônico, baixa velocidade de rotação, queimador a gás natural/GLP/diesel).

### FUNÇÃO
Reduzir o nível de impurezas da sucata de cobre por oxidação a alta temperatura, para produzir
**cobre CDA 102 (oxygen free)** ou **CDA 110 (Electrolytic Tough Pitch, 99,8–99,9% de pureza)**,
destinado a vazamento contínuo vertical de fio-máquina de cobre.

### APLICAÇÃO
- Matéria-prima: sucata de cobre (fio de cobre em diferentes calibres), livre de revestimentos
  metálicos e conectores de ferro/alumínio/bronze/níquel — classificada em sucata de primeira,
  segunda e terceira (primeira é a recomendada para cobre oxygen free; segunda também é utilizável
  sem grandes problemas).
- Impurezas classificadas por dificuldade de remoção: **fáceis** (Fe, Zn, Pb, Cd, Si, Al);
  **difíceis** (Sn, As, Sb); **refratárias/muito resistentes** (Bi, Te, Ni).
- **Nenhuma menção a bronze ou latão como produto final neste documento** — o processo descrito é
  especificamente para cobre.

### DIMENSIONAMENTO
- Tamanho dos fornos rotativos: **4 a 10 TM/carga ou mais**, permitindo 2 cargas (batches) por
  dia.
- Ciclo completo para um forno de 10 TM: carga+fusão total ≈ 3,0h; oxidação total ≈ 1,0h; redução
  1ª etapa ≈ 1,0h; redução 2ª etapa ≈ 2,0h; moldeio (quando aplicável) ≈ 2,0h.
- Nível de oxigênio durante oxidação: pode variar entre 2.000, 5.000 e até 8.000 ppm.
- Redução 1ª etapa: de ~5.000 ppm O₂ até 250 ppm O₂ (via introdução de eucalipto verde ou injeção
  de metanol — método menos econômico, segundo o texto).
- Redução 2ª etapa: de 250 ppm O₂ até menos de 10 ppm O₂ (via carvão vegetal/grafite granulado +
  briquetes desgaseificantes), cuidando para não hidrogenar o cobre abaixo de 200 ppm O₂.
- Espectrofotômetro de emissão para análise química: menos de 3 minutos por análise, marcas
  citadas como exemplo: **ARL e Leco** (fornecedores terceiros de instrumentação, não parte do
  escopo Hormesa).

### ARQUITETURA / PROCESSO (5 etapas explícitas)
1. Aquecimento do forno (1–2h antes da primeira carga).
2. Carga e fusão (rotação contínua do forno).
3. Oxidação do cobre (chama oxidante).
4. Escoreamento (remoção da escória com rastelo).
5. Redução do cobre (2 etapas, conforme dimensionamento acima).

### LIMITAÇÕES / RESTRIÇÕES
- Abaixo de 200 ppm de oxigênio, o cobre "rapidamente solubiliza hidrogênio" — restrição
  operacional explícita da 2ª etapa de redução.
- Sistema de controle: painel de liga/desliga do forno e controle de rotação em ambos os
  sentidos — não há automação avançada descrita neste documento (diferente do padrão visto nos
  catálogos de forno de alumínio da Jung-Hormesa/FMT).

---

## 15. Comparativo Forno de Indução Coreless × Channel (cobre/latão/bronze) — fonte primária Hormesa

**PROVENIÊNCIA:** `material\FORNO INDUÇÃO\Comparison Coreless Furnace MF vs Channel Furnace.pdf`
— documento "Hornos y Metales S.A.", inglês, comparativo técnico direto.

### IDENTIDADE
- Fabricante: **Hornos y Metales S.A. (HORMESA)**.
- Duas tecnologias de forno de indução comparadas: **Coreless** (sem núcleo) e **Channel**
  (canal).

### APLICAÇÃO
- Caso de comparação explícito no documento: **fusão de latão (Brass)**, taxa 1,5 t/h.
- Texto de conclusão cita explicitamente **compatibilidade de metal por tecnologia**:
  - Coreless: "best suitable for melting varieties of alloys intermittently... melting high
    temperature copper alloy like **Cupro-Nickel, Al. bronzes**".
  - Channel: "excellent choice for various types of **leaded and lead free brasses and bronzes**...
    best suitable for melting **DHP, ETP, DLP Copper**".
- Esta é a evidência mais direta encontrada até agora, em qualquer lote, mencionando
  explicitamente **bronze e latão** como metais/ligas de aplicação real (não apenas "cobre"
  genérico) — reforça `fusao-cobre-bronze-latao`.

### DIMENSIONAMENTO (tabela comparativa, mesma potência de 250 kW, latão)

| | Coreless | Channel |
|---|---|---|
| Peso útil de vazamento | 1000 kg | 1200 kg |
| Potência nominal | 250 kW | 250 kW |
| Frequência | 50 Hz | 50 Hz |
| Taxa nominal de fusão | 750–825 kg/h | 1250–1500 kg/h |
| Lote de fusão | 750 kg | 1100 kg |
| Tempo de fusão do lote | 60 min | 55 min |
| Tempo de liga/preparo | 10 min | 10 min |
| Tempo de vazamento | 20 min | 25 min |
| Ciclo total | 90 min | 80 min |
| Produção diária (24h) | 11,25–12 t | 17,6–19,8 t |
| Consumo de energia (fusão) | 330 kWh/t a 1000°C | 230 kWh/t a 1000°C |
| Eficiência térmica | ~65% | ~85% |

- Economia estimada de energia do Channel sobre o Coreless, mesma potência: **~30.000 kWh/mês**
  em fusão, menos ~3.000 kWh/mês de energia de manutenção do Channel em fins de semana (forno
  precisa ficar "vivo") = **~27.000 kWh/mês de economia líquida** a favor do Channel, neste
  cenário específico de latão a 1,5 t/h.

### SELEÇÃO — critérios explícitos de quando usar cada um

| Critério | Coreless | Channel |
|---|---|---|
| Flexibilidade para esvaziar completamente | Boa | Ruim (esvaziamento completo não recomendado) |
| Consumo de energia | ~25% maior que Channel | Menor consumo entre os tipos |
| Acomodação de carga | Cadinho limitado, mas aceita cavacos/sólidos | Seção superior flexível, aceita "cátodos não cortados" e retornos de processo (bobinas/tiras) — mas difícil para retornos de tira de planta HCC ou cátodo não cortado |
| Fusão sob atmosfera redutora | Não recomendado (dificuldade de vedação) | Excelente (flexibilidade construtiva) |
| Fusão oxidante | Bem adequado | Menos adequado |
| Vida do revestimento refratário | Curta, porém barata e fácil de reforrar | Longa; reforro do indutor é fácil, do shell é relativamente complicado |
| Uso para manutenção/espera | Menos adequado (menor eficiência) | Excelente |
| Uso para vazamento/fundição | Vida do revestimento menor para esse uso | Excelente (flexibilidade de forma/tamanho) |
| Troca de liga | Sem problemas | Difícil (requer "wash heat"), mas adotado por vários usuários |
| Esvaziamento completo | Excelente | Difícil |
| **Indicação final do documento** | Fusão intermitente de ligas variadas; ligas de cobre de alta temperatura (Cupro-Níquel, bronzes de alumínio) | Fusão contínua de uma única liga; latões com/sem chumbo e bronzes; cobre DHP/ETP/DLP; **menor custo operacional** |

### BENEFÍCIOS
- Todos os itens acima são **dado técnico/comparativo direto**, não alegação comercial — este é
  um documento de engenharia comparativa, não material de marketing.

### RELAÇÕES
Nenhuma menção a equipamento anterior/posterior no processo neste documento — é uma comparação
isolada entre duas tecnologias de fusão.

### VALIDAÇÃO HUMANA — status desta comparação para a modelagem do grafo
Confirmado por validação humana direta: esta tabela deve permanecer estruturada como
**comparação contextual entre Technologies** (Coreless × Channel), nunca como propriedade
universal de nenhuma das duas. Todo número desta seção (peso útil, potência, taxa de fusão,
temperatura, consumo, eficiência) só é válido **para este cenário específico** — metal latão,
250 kW, 1,5 t/h — e deve manter metal/potência/regime/temperatura/unidade/provenance juntos
sempre que reutilizado. **Coreless e Channel continuam sendo duas `Technology` distintas, nunca
variantes de uma única Technology.**

**Ambiguidade não resolvida, registrada aqui para rastreabilidade:** o documento lista
"Operating frequency: 50 Hz" para ambas as tecnologias — possivelmente a frequência da rede de
entrada, não necessariamente a frequência real de operação da bobina após o conversor (o
catálogo institucional, seção 22, chama a linha inteira de "Fornos de Indução **MF**" — média
frequência — o que sugere frequência pós-conversão diferente de 50Hz). Nenhum documento lido
reconcilia essa aparente tensão — não presumir qual é a frequência real de operação da bobina.

**Ambiguidade adicional não resolvida:** a tabela lista "Nominal melt rate" **duas vezes** (linha
3: 750/1250 kg/hr; linha 4: 825/1500 kg/hr), sem texto explicando a diferença entre as duas
linhas. Tratado, por leitura razoável mas não confirmada pela fonte, como uma faixa
(750–825 kg/hr Coreless; 1250–1500 kg/hr Channel) — não é uma afirmação literal do documento.

---

## 16. Processamento de cavacos — CDS (fabricante confirmado: SIB SRL)

**PROVENIÊNCIA:** `material\CDS\CHIPS-DRYING-SYSTEM - Flyer_a4_DEFINITIVA.pdf`, inglês.

### IDENTIDADE
- **Fabricante confirmado por este documento: SIB SRL, Pianezza (Torino), Itália** — endereço e
  telefone completos no rodapé. Confirma e detalha o que `JUNG-HORMESA web.pdf` (Lote 1) já
  indicava (SIB como parceira italiana) — aqui fica explícito que **CDS é produto SIB**, não
  desenvolvimento Jung-Hormesa.
- Modelo citado: **"COMPACT CDSC-250-RC"**.
- Nome completo do sistema: **Chips Dryer System** (mesma sigla CDS confirmada no Lote 1 via
  `JUNG-HORMESA web.pdf`, aqui com a origem do fabricante).

### FUNÇÃO
Secagem de cavacos de alumínio antes da fusão, usando cogeração de energia: gases derivados de um
pós-combustor/recuperador de energia (After-Burner/Recuperator), com opção de aproveitar também
os gases de combustão do próprio forno de fusão para reduzir custo energético.

### APLICAÇÃO
- Matéria-prima: **"ALUMINIUM CHIPS – CRUSHED ALUMINIUM"** (cavaco de alumínio triturado).
- Dimensão do material: máx. 30mm × 1mm × 5mm, mín. 5mm × 0,5mm × 2mm.
- Peso/volume: não inferior a 250 kg/m³, não superior a 700 kg/m³.
- Teor de umidade na entrada: não superior a 15% total (dos quais máx. 4% óleos de corte,
  solventes, matéria orgânica).
- **Teor de umidade após secagem: não superior a 0,05%** — dado quantitativo direto de
  performance do equipamento.

### BENEFÍCIOS (alegações listadas no flyer — natureza comercial, mas específicas)
- Baixo investimento de capital; alta capacidade de recuperação de material; "environment
  friendly"; operação de fusão facilitada; instalação fácil (sistema pré-montado, expedição em
  apenas 2 contêineres); baixa manutenção; baixo custo operacional; teleserviço remoto via
  internet; controle industrial completo via PLC-HMI.

### LIMITAÇÕES / RESTRIÇÕES
- Limites explícitos de dimensão, densidade e umidade do material de entrada listados acima — o
  sistema é dimensionado para uma faixa específica de material, não "qualquer cavaco".

### RELAÇÕES
- Etapa anterior no processo: trituração/preparação do cavaco (fora do escopo deste documento).
- Etapa posterior: fusão (usa o próprio calor residual do forno de fusão como fonte de energia
  opcional) — mesma relação já registrada no Lote 1 entre Delacquering System e forno de fusão.

---

## 17. Forno Torre FMT — ficha técnica detalhada de modelo (fonte primária ampliada)

**PROVENIÊNCIA:** `material\FORNO TORRE\CATALOGO INFORMATIVO FMT.pdf`, português, marca "JUNG
Tecnologia para Processos Térmicos".

### IDENTIDADE
- Confirma a parceria: **"A JUNG-HORMESA é a parceria entre: Brasileira JUNG (desde 1980) em
  Blumenau-SC + 15 mil equipamentos entregues" e "Grupo espanhol HORMESA-CONSTICAST (desde 1987)
  em Ajalvir, próximo a Madrid + 1.900 clientes"** — dados institucionais quantificados que não
  haviam aparecido nos documentos do Lote 1 (que citavam "+43 anos" e "~55 países", não "desde
  1980" nem "15 mil equipamentos" nem "1.900 clientes").
- Modelo específico documentado: **"FMT C 1000"** — Forno Tipo Torre FMT Hormesa
  **3.000/10.000, basculante** (3.000 kg/h de produção, 10.000 kg de manutenção).

### FUNÇÃO
Mesma descrição funcional do Lote 1 (fusão sem cadinho, duas câmaras — fusão e retenção — lado a
lado, alimentação automatizada, coleta de gases residuais).

### DIMENSIONAMENTO — ficha técnica do modelo FMT C 1000 (tabela extensa, conforme lida)
- Capacidade de manutenção: 10.000 kg.
- Capacidade de produção: 3.000 kg/h.
- Eficiência metálica: > 98,5%.
- Temperatura do banho: 760 a 800°C.
- Ligas de alumínio: tipo e densidade a serem informados pelo cliente ("Ligas Standard" como
  padrão).
- Queimadores: potência total citada na tabela como 2.590 kW (fusão + espera combinados,
  conforme estrutura da tabela lida — a extração em colunas ficou parcialmente desalinhada no
  documento-fonte; os números individuais de "3×630 kW" e "3×350 kW" aparecem na mesma seção,
  mas a correspondência exata linha-a-linha não pôde ser confirmada com certeza total nesta
  leitura).
- Tipo de gás: gás natural tipo E; pressão necessária 70–100 mbar; queimador de velocidade média,
  componentes **KromSchröder** (mesmo fornecedor de componente já visto nas linhas Revérbero e
  Combimelter no Lote 1).
- **Consumo de energia a 720°C: < 600 kWh/t (fusão) e < 50 kWh/t (forno de espera)** — **coincide
  exatamente com a versão PDF do catálogo comercial já lido no Lote 1
  (`Fornos Torre FMT Jung-Hormesa.pdf`), reforçando esse valor como o mais consistente entre as
  fontes já lidas** (a versão PPTX do mesmo catálogo, no Lote 1, dizia 550/40 — ver
  `SOURCE_CONFLICTS.md` item 1, atualizado).
- Alimentação elétrica: 3×230V/400V/60Hz; 40 kVA.
- Controle: **Siemens S7 1515F PLC**, TIA Portal — mais específico que a menção genérica
  "S1200/S1500" do catálogo comercial do Lote 1; painel TP Comfort de 12"; comunicação Profinet;
  interface Ethernet/VPN para SCADA nível 2/3.
- Sistema de vazamento: basculante, altura de vazamento 1000mm, ângulo de basculamento 145°,
  força de frenagem 180.000 N.
- Peso do forno (com refratário): aprox. 75 toneladas.
- Nível de ruído: < 85 dB(A).
- Unidade de carregamento (elevador): capacidade máxima de carregamento 500 kg, velocidade de
  elevação 7 m/min, consumo de energia 8 kVA.

### BENEFÍCIOS — separados por tipo
- **Dado técnico**: todos os valores da ficha acima.
- **Benefício declarado com mecanismo explicado**: eixo cônico pré-aquece a carga com gases de
  exaustão da câmara de retenção antes de cair na "ponte de fusão", reduzindo uso do queimador
  principal; sistema de porta com vedação "macho/fêmea" reduz perda de calor e entrada de
  oxigênio (evita formação de coríndon no revestimento refratário); **queimadores de baixo NOx**
  citados explicitamente como redução de emissão de óxido de nitrogênio — nova evidência direta
  para `controle-fumos-emissoes`, desta vez como característica de equipamento (não só escolha de
  tecnologia de fusão, como no caso da indução).
- **Alegação comercial**: nenhuma identificada nesta ficha — é essencialmente uma tabela de
  especificações e descrição funcional, sem linguagem de marketing.

### LIMITAÇÕES / RESTRIÇÕES
- Liga de alumínio e valor calorífico exato do gás **"a ser informado pelo cliente"** — o
  documento deixa explícito que esses dois dados são pré-requisitos de dimensionamento, não
  presumidos pelo fabricante.

### RELAÇÕES
- Sistema de portas, coifa de gases e defletor descritos em detalhe mecânico — mesmos componentes
  já citados de forma mais resumida no Lote 1, agora com mecanismo de funcionamento explicado.
- Unidade de carregamento (elevador) com sistema de segurança contra queda e travamento de acesso
  — informação nova sobre requisitos de instalação/segurança do equipamento.

---

## 18. Perguntas que o acervo sugere que poderiam ser feitas ao cliente (Etapa 5)

> Registro de evidência de que certas variáveis influenciam seleção/dimensionamento — **não é uma
> proposta de alteração de `questions.ts`**, nem uma afirmação de que todas devem entrar no
> configurador público. Cada item cita o documento que sugere a variável.

| Variável | Evidência no acervo | Onde apareceu |
|---|---|---|
| **Liga específica** (não só o metal genérico) | Ligas Standard vs. informado pelo cliente; ligas "difíceis"/não-standard citadas como caso de uso do Combimelter; ligas de cobre específicas (Cupro-Níquel, Al-bronze) mudam a tecnologia de indução recomendada | `CATALOGO INFORMATIVO FMT.pdf` ("Ligas de alumínio... a ser informada pelo cliente"); `Fornos Combimelter Hormesa.pptx` ("perfeito para ligas especiais ou não standard"); `Comparison Coreless × Channel.pdf` |
| **Estado/forma da carga** (lingote, sucata, retorno, cavaco, sólido vs. líquido) | Modelos de forno aceitam combinações diferentes de carga (ex.: HORSC funde "lingotes, sucatas e retornos"; Coreless "acomoda cavacos e sólidos" mas tem dificuldade com "cátodos não cortados" e retornos de tira) | `Fornos Revérberos Jung-Hormesa.pdf`; `Comparison Coreless × Channel.pdf` |
| **Contaminação da matéria-prima** (pintura, óleo, umidade) | CDS tem limite explícito de teor de umidade (≤15% entrada, ≤0,05% saída) e de contaminantes orgânicos (≤4%); Delacquering System existe especificamente para tratar material "pintado com ruptura térmica" | `CHIPS-DRYING-SYSTEM Flyer` (Lote 2); `Catalogo Sucata Limpa + Reciclagem.pdf` (Lote 1) |
| **Origem do material** (retorno interno/cavaco/escória/lingote/sucata pós-consumo) | Linha de billets diferencia "post-consume scrap" de retorno interno; classificação de sucata de cobre em "primeira/segunda/terceira" muda o processo de refino recomendado | `Catalogo_Hormesa_Fabricação_Tarugos_Al.pdf`; `HORMESA_PIROREFINACION.pdf` |
| **Capacidade requerida (produção horária)** | Todas as tabelas de modelo lidas até agora (STO, SHO/SH, Combimelter, Thermdos, Torre FMT, VC, AUG, Coreless×Channel) diferenciam modelo por kg/h ou t/h | Transversal — ver `TECHNICAL_KNOWLEDGE_BASE.md` seções 3–17 |
| **Produção mensal/volume de planta** (não só do equipamento isolado) | Catálogos de linha completa dimensionam por ton/mês (reciclagem: 100–5.000 ton/mês; billets: 100–2.000 ton/mês) — variável diferente de "capacidade do forno" | `Catalogo Sucata Limpa + Reciclagem.pdf`; `Catalogo_Hormesa_Fabricação_Tarugos_Al.pdf` |
| **Temperatura de processo necessária** | Modelos Indutherm diferenciados explicitamente por temperatura máxima (1300°C a 2100°C conforme modelo/metal); STO/STOTHERM têm temperatura máxima de câmara e de banho declaradas | `METAL CASTING - Série MC/VC/AUG.pdf`; `Fornos Espera STO Jung-Homrmesa.pdf` |
| **Processo de fundição de destino** (HPDC, gravidade, LPDC, "matriz" investment casting) | Thermdos muda de matriz de gravidade para câmara de HPDC conforme aplicação; VTC/VC da Indutherm mudam conforme vazamento em molde de investimento vs. lingoteira | `Fornos Dosadores Thermdos Foundry4.pdf`; `Indutherm_Catalogue.pdf` |
| **Distância/arquitetura de transferência de metal líquido** | Bombas de transferência dimensionadas por aplicação (fusão→espera, fusão→panela, pump-out); FMT permite transferência "para panela de transporte ou diretamente para células de fundição" | `Bombas de Transferência de Metal Líquido.pdf`; `Fornos Torre FMT Jung-Hormesa.pdf` |
| **Qualidade metalúrgica exigida** (porosidade, densidade, inclusões) | Tecnologia anti-porosidade do Thermdos, sobrepressão dos MC/VC, degasagem do Filter System — todos são "respostas" a uma exigência de qualidade que hoje não é perguntada ao cliente no diagnóstico | Thermdos (Lote 1); `METAL CASTING - Série MC/VC.pdf` (Lote 2) |
| **Necessidade de tratamento adicional** (degasagem, filtragem) | Existe como módulo dedicado em pelo menos dois catálogos de linha (Filter & Degassing System) | `Catalogo Sucata Limpa + Reciclagem.pdf`; `Catalogo_Hormesa_Fabricação_Tarugos_Al.pdf` |
| **Grau de automação desejado** | Diferenciação explícita entre modelos manuais/assistidos (MC16) e totalmente automatizados (MC100V, VC680V, Torre FMT com CLP Siemens); "Indústria 4.0" como categoria própria no catálogo Thermdos | `METAL CASTING - Série MC/VC.pdf`; `Fornos Dosadores Thermdos Foundry4.pdf` |
| **Combustível/energia disponível** | Comparativo direto entre indução (elétrica) e combustão (gás/óleo) muda drasticamente consumo, emissão e custo operacional; queimadores dimensionados por tipo/pressão de gás natural | `Comparison Coreless × Channel.pdf`; `Benefícios_Ambientais_dos_Fornos_de_Indução.pdf`; `CATALOGO INFORMATIVO FMT.pdf` |
| **Instalação nova ou retrofit de equipamento existente** | Seção de Serviços do Thermdos é inteiramente sobre modernização de equipamento existente, com pergunta implícita "seus fornos de dosagem estão mostrando sinais de idade?" | `Fornos Dosadores Thermdos Foundry4.pdf` |
| **Integração com linha/injetora já existente** | Combimelter e Thermdos são descritos como equipamento que se conecta a uma injetora (HPDC) já existente do cliente, não uma linha nova — implica perguntar se já existe máquina de destino | `Fornos Combimelter Hormesa.pptx`; `Fornos Dosadores Thermdos Foundry4.pdf` |

**Observação sobre o diagnóstico atual (`questions.ts`):** nenhuma das 6 perguntas hoje
cadastradas (`necessidade`, `metal`, `materiaPrima`, `processo`, `capacidade`, `objetivo`)
pergunta especificamente sobre liga, contaminação/estado da carga, temperatura de processo,
automação desejada, energia disponível, ou se é instalação nova/retrofit — todas essas variáveis
têm evidência de influenciar a escolha de modelo dentro do acervo lido até agora.

---

## 19. Matriz de relacionamento — necessidade → tecnologia → equipamento (Etapa 6, ponto de partida)

> Rascunho de relação, não uma estrutura de dados nem uma proposta de código. Baseado só no que
> foi lido nos Lotes 1 e 2.

| Necessidade do cliente | Tecnologia/processo | Família/equipamento (nome do acervo) | Equipamentos complementares citados | Informação necessária para dimensionar |
|---|---|---|---|---|
| Fundir alumínio para alimentar injetora HPDC | Fusão + manutenção integradas, sem cadinho | Combimelter; Thermdos (dosagem) | Bomba de transferência; sistema de combustão independente por zona | Capacidade da injetora, liga, ciclo de produção |
| Fundir alumínio para molde de gravidade | Dosagem com transporte para matriz de gravidade | Thermdos | — | Volume por ciclo, liga |
| Fusão centralizada de grande volume, alimentando várias máquinas | Forno torre sem cadinho, eixo + câmara de retenção | Torre FMT | Bomba de transferência dupla estágio; sistema de carregamento automatizado | Taxa de fusão necessária (kg/h), capacidade de manutenção (kg), distância até as máquinas |
| Manter alumínio líquido já fundido, sem parar produção | Câmara de manutenção isolada, resistência elétrica | STO / STOTHERM | — | Capacidade em kg, temperatura de trabalho |
| Reciclar sucata de alumínio (várias origens) | Preparação de sucata → fusão (indução/rotativo/reverberante) → filtro/degasagem → lingotamento | Linha de reciclagem (Conticast-Hormesa) | Delacquering System/CDS (SIB); bomba vortex de cavacos; forno rotativo (recuperação de escória) | Volume mensal de sucata (ton/mês), tipo de sucata (limpa/contaminada/cavaco/UBC) |
| Secar/preparar cavacos contaminados antes da fusão | Secagem com cogeração de calor residual | CDS (SIB SRL) | Forno de fusão a jusante (usa o calor residual dele) | Dimensão do cavaco, teor de umidade e de óleo/solvente de entrada |
| Recuperar metal de escória | Forno rotativo basculante, processo sem sal (ou com pouco sal) | Forno rotativo (ROTARY TRF); ECCO-SALT (institucional, não detalhado) | — | Volume diário de escória, presença de inserto de ferro |
| Produzir billets/tarugos de alumínio a partir de sucata | Fusão → fundição contínua/semicontínua (HCC/VDC) → homogeneização | Linha de billets (Conticast-Hormesa) | Homogeneizador; sistema de corte automático | Volume mensal (100–2.000 ton/mês), diâmetro do billet, aplicação (forjamento vs. extrusão) |
| Fundir/refinar cobre para fio-máquina | Pirorrefino em forno rotativo, redução em 2 etapas | Forno rotativo de pirorrefino (HORMESA) | Espectrofotômetro de emissão (terceiro: ARL/Leco) | Tonelagem por carga (4–10 TM), classificação da sucata de cobre, grau de pureza exigido (CDA 102 vs. CDA 110) |
| Fundir latão/bronze em alto volume, liga única | Indução tipo canal (channel) | Forno de indução Channel (HORMESA) | — | Taxa de fusão (t/h), se opera 24h ou com paradas de fim de semana |
| Fundir ligas de cobre variadas, intermitente | Indução sem núcleo (coreless) | Forno de indução Coreless (HORMESA) | — | Frequência de troca de liga, necessidade de esvaziamento completo |
| Transferir metal líquido entre fusão e espera/vazamento | Bomba de transferência (3 variantes) | Bombas de transferência (parceiro não identificado) | — | Distância de transferência, necessidade de atmosfera inerte |
| Homogeneizar/circular banho para reduzir dross e melhorar qualidade | Bomba de circulação | Bombas de circulação (mesmo parceiro) | Filtração em linha; injeção de fluxo/gás | Temperatura mínima de banho exigida (~700°C), regime de operação |
| Fundir peça pequena de ouro/prata/platina para joalheria/odontologia/protótipo | Fundição a vácuo/sobrepressão por indução, pequena escala | Indutherm — Série MC | Forno externo AK (queima de cera); máquina de revestimento Indumix; cabine de jateamento | Metal/liga, peso da peça, volume de produção (protótipo vs. pequena série) |
| Industrializar fundição de joalheria/peças técnicas com repetibilidade | Fundição a vácuo/pressão automatizada, sem basculamento | Indutherm — Série VC | — | Volume de produção, tamanho do molde, liga |
| Fundir ligas difíceis/alta temperatura (platina, titânio, aço) para peça ou P&D metalúrgico | Fundição basculante a vácuo | Indutherm — Série VTC (não lida a fundo) | — | Temperatura de fusão exigida, metal |
| Produzir pó metálico para manufatura aditiva/metalurgia do pó | Atomização por gás/água/ultrassom | Indutherm/Blue Power — Séries AUG/AUW/AUS + Classificador AC | — | Metal, granulometria alvo, volume por ciclo |
| Modernizar forno de dosagem antigo | Retrofit de sistema de controle/dosagem | Serviço de retrofit (Foundry4 Thermdos + Jung-Hormesa) | — | Idade/modelo do equipamento atual, problema específico (precisão, disponibilidade de peças) |

**Limitação explícita deste rascunho:** não cobre todas as 17 famílias (`solucoes-lpdc`,
`tratamento-qualidade-metal`, `controle-fumos-emissoes`, `producao-lingotes` isolado de
reciclagem não têm linha própria aqui ainda, por falta de ficha técnica dedicada suficientemente
lida) — a serem completadas em lotes futuros.

---

## Lote 3 (Fase 2C — validação de fontes e lacunas)

**Documentos lidos nesta etapa (9):**

1. `INDUTHERM - METAL CASTING\METAL CASTING - SÉRIE VTC.pdf` (classe J, mesma família de
   documentos do Lote 2)
2. `INDUTHERM - METAL CASTING\Metal casting_HE-Indutherm_EN26.pdf` (1522 linhas, leitura parcial
   dirigida — seções MC, VTC, VC gerais, MU/melting units)
3. `FORNO INDUÇÃO\FORNO INDUÇÃO HORMESA.pdf`
4. `FORNO INDUÇÃO\Forno de Indução vs Fornos a combustíveis (gás, oleo, eletrico).docx`
5–7. As 3 imagens de `BOMBA TRANSFER METAL\T.Master & Sons UK\` (inspeção visual, sem texto
   extraível)
8–9. `GREENSORT - AL\10TPH Aluminum profile shredder and sorting line(Strugal)2026.5.20.pdf` e
   `GREENSORT - AL\Aluminum profile shredder and sorting line2026.5.16.pdf`
10–11. `DO GONZALO\Comparativa CUADROS STO2000.pdf` e `DO GONZALO\STO800-1200-2000 OUTPUT
   STUDY.pdf` (esta última é um desenho técnico, lida visualmente — sem texto extraível)

### 20. Validação cruzada — Indutherm/Hormesa, séries MC/VTC/VC (fonte primária confirmada)

**PROVENIÊNCIA:** `Metal casting_HE-Indutherm_EN26.pdf` — catálogo em inglês, endereço de
publicação **"C/Las Marineras 13-17, Ajalvir, Madrid – Spain"** — o mesmo endereço da HORMESA
Espanha usado em `HORMESA_PIROREFINACION.pdf` (Lote 2). **Achado de identidade relevante:** o
texto do próprio catálogo usa a expressão **"All HORMESA-Indutherm VC machines"** — ou seja, este
documento não é a publicação alemã original da Indutherm GmbH (Walzbachtal), e sim uma **edição
publicada pela HORMESA Espanha, co-branded "HORMESA-Indutherm"**. Isso deve ser considerado fonte
primária de alta confiança (é o fabricante/distribuidor oficial descrevendo seu próprio produto
com nível de detalhe de engenharia), mas não é literalmente "o catálogo da Indutherm GmbH".

**Resultado da validação cruzada com os documentos classe J do Lote 2** (`METAL CASTING - Série
MC.pdf`, `...Série VC.pdf`, `...Série AUG.pdf`):

| Modelo | Dado no documento classe J (Lote 2) | Dado no catálogo primário (Lote 3) | Resultado |
|---|---|---|---|
| MC16 | 3,5 kW, 2000°C, 100g Au/60g Cu/110g aço/200g Pt | 3.5kW, 2000°C, 100g Au 18ct/60g Cu/110g steel/200g Pt | **Idêntico** |
| MC20V | igual ao MC16 | igual ao MC16 (confirmado) | **Idêntico** |
| MC60V | 3,5 kW (implícito), 1300°C, 450g Au18ct/250g Cu/300g Ag935 | 3.5kW, 1300°C, 450g Au 18ct/250g Cu/300g Ag935 | **Idêntico** |
| MC100V | 8 kW, 2000°C, **só citava ~500g platina** | 8kW, 2000°C, **450g Au 18ct/250g Cu/250g Steel/500g Pt** | **Documento classe J estava incompleto** — omitiu ouro/cobre/aço, mencionou só platina |
| VTC200V/Ti | 15kW, 2100°C, cadinho grafite 145cm³=2kg Au/1,2kg Cu; cerâmica 180cm³=2,5kg Pt/1kg aço | idêntico | **Idêntico** |
| VTC400V/Ti | 20kW, 2100°C, grafite 300cm³=2,5kg Cu; cerâmica 300cm³=2,0kg aço | idêntico | **Idêntico** |
| VTC800V/Ti | 20kW, 2100°C, grafite 600cm³=4,0kg Cu; cerâmica 600cm³=4,0kg aço | idêntico | **Idêntico** |
| **VTC100V/Ti** | 12kW, 2100°C, grafite 25cm³=450g Au/250g Cu; **cerâmica 30cm³=600g Pt/250g aço** | 12kW, 2100°C, grafite 25ccm=450g Au18ct/250g Cu; **cerâmica 300ccm=600g Pt/250g aço** | **Discrepância numérica: 30cm³ vs. 300cm³** — provável erro de dígito no documento classe J (ver `SOURCE_CONFLICTS.md`, item 15 novo) |
| Nomes "VC 400"/"VC 500" (citados na tabela "RESUMO VC" do documento classe J, sem tabela própria no mesmo arquivo) | — | **Confirmados como modelos reais** — o catálogo primário tem seção dedicada "VC 400" e menciona "VC 400 and VC 500" | **Correção da conclusão do Lote 2**: não é uma invenção/alucinação do documento classe J — é uma omissão (o documento classe J citou o nome corretamente no resumo, mas não incluiu a ficha completa desses dois modelos no corpo do texto) |

**Conclusão da validação:** os documentos classe J da pasta Indutherm (Lote 2) são, na prática,
**transcrições majoritariamente fiéis e precisas** do catálogo primário HORMESA-Indutherm, com
duas ressalvas confirmadas: (a) podem **omitir** parte da capacidade de um modelo (caso MC100V);
(b) **um erro de dígito localizado** foi encontrado (VTC100, cadinho cerâmico). O estilo de
"análise comercial" (Leitura comercial, Clientes ideais etc.) continua sendo conteúdo adicional
não confirmável no catálogo primário — mas os **números técnicos** têm agora validação cruzada
majoritariamente positiva. Isso deve ser refletido em `SOURCE_CONFLICTS.md`, item 13 (atualizado).

### 21. VTC — Vacuum Tilt Casting (ficha validada, Série VTC)

**PROVENIÊNCIA:** `METAL CASTING - SÉRIE VTC.pdf` (classe J, validado cruzando com o catálogo
primário, seção 20 acima).

### IDENTIDADE
Linha **VTC (Vacuum Tilt Casting)**, nível 2 na "lógica geral das máquinas" Indutherm — "ligas
difíceis / alta temperatura". Modelos: **VTC100V/Ti, VTC200V/Ti, VTC400V/Ti, VTC800V/Ti**.

### FUNÇÃO / APLICAÇÃO
- Fundição em ambiente totalmente controlado (vácuo profundo ou gás inerte) com **dupla câmara
  real e independente** (câmara de fusão separada da câmara do molde) e vazamento por
  basculamento (tilt), sem cadinho perfurado.
- Aplicações citadas: **ligas reativas** (titânio, zircônio), **ligas de alta temperatura**
  (platina, aços especiais), **ligas sensíveis** (cobre-berílio/CuBe) — confirmado no catálogo
  primário: "casting highly reactive metals such as titanium, copper beryllium, amorphous steel".
- Setores citados: componentes críticos, médico (implantes), aeroespacial, engenharia de
  precisão — **confirmado no catálogo primário**, que também cita "dental" e liga isso aos
  projetos de P&D da Indutherm sobre titânio para "jewelry, medical technology" (já registrado no
  Lote 2, agora reforçado).

### DIMENSIONAMENTO
Ver tabela de validação cruzada na seção 20 (valores confirmados, exceto o cadinho cerâmico do
VTC100 — ver conflito).

### SELEÇÃO
- Problema que a VTC resolve, segundo o próprio conceito do documento: **"qualquer contaminação
  ou variação compromete a peça"** — ou seja, a variável de decisão é o grau de sensibilidade do
  metal/liga à oxidação e contaminação cruzada, não só a temperatura.
- Diferencial "vazamento por basculamento sem cadinho perfurado" é citado como vantagem
  específica para ligas que danificam cadinhos com furo/haste de vedação (ex.: cobre-berílio) —
  confirmado no catálogo primário com o mesmo exemplo (CuBe).

### RELAÇÕES
Sistema requer forno externo de queima de cera e demais acessórios do "sistema completo" já
descrito para a Série MC (seção 12) — não repetido aqui.

### 22. Fornos de indução Hormesa — diferenciais de engenharia (não é ficha de modelo/metal)

**PROVENIÊNCIA:** `FORNO INDUÇÃO\FORNO INDUÇÃO HORMESA.pdf` — 15MB, catálogo institucional
comparativo, em português.

**Natureza do documento:** diferente dos catálogos de modelo (STO, Thermdos, VC etc.), este
documento **não traz tabela de capacidade/modelo por metal** — é inteiramente estruturado como
comparação competitiva ("HORMESA" vs. "outros fabricantes") sobre qualidade de engenharia:
circuito ressonante paralelo (vs. série, usado por concorrentes); eficiência de indução de
65–75%; fator de potência garantido em 0,98; estrutura de aço com núcleos magnéticos
(obrigatório por norma CE europeia — concorrentes ainda usam corpo de alumínio + plataforma de
concreto sem núcleo); bobinas de cobre 99,99% puro, seção ≥5mm; **cobertura hidráulica com
exaustor de fumaça** — dado quantificado: para um forno de 1 ton/h de aço, a potência dissipada
sem cobertura é ≈128 kW, **com cobertura é apenas ≈75 kW**; PLC Siemens S7-300 (vs. S7-200 mais
antigo de concorrentes); sistema de resfriamento interno dedicado com água deionizada.

### RELEVÂNCIA PARA `controle-fumos-emissoes`
A "cobertura hidráulica com exaustor de fumaça" é o primeiro **componente físico dedicado**
(não apenas escolha de tecnologia) encontrado no acervo para captação de fumaça/calor — mas
continua sendo um **acessório do forno de fusão**, não um produto autônomo de tratamento de
emissões (não há filtro, lavador de gases ou precipitador eletrostático Hormesa documentado em
nenhum lote até agora).

### RELEVÂNCIA PARA A PERGUNTA "subfamílias dentro de fusão de indução"
Este documento **não diferencia por metal/liga** — a diferenciação por metal (cobre, latão,
bronze, aço) vem de outros documentos já lidos (`Comparison Coreless × Channel.pdf`, Lote 2, e a
seção 23 abaixo). Conclusão: **o catálogo institucional de indução é organizado por qualidade de
engenharia do conversor/estrutura, não por família de metal** — a segmentação por metal/liga
parece ser tratada como um segundo eixo, não uma família própria dentro da indução.

### 23. Indução vs. combustão — aplicação em latão e casos de conversão (validação/reforço)

**PROVENIÊNCIA:** `FORNO INDUÇÃO\Forno de Indução vs Fornos a combustíveis (gás, oleo,
eletrico).docx`, português.

**Novo dado confirmado, não presente no Lote 2:** **"em fundições de latão, os fornos de indução
não geram perdas de zinco nem fumos"** — menção explícita e direta de **latão** associada a
redução de emissão, reforçando tanto `fusao-cobre-bronze-latao` quanto `controle-fumos-emissoes`
na mesma frase.

**Reforço dos casos já registrados no Lote 2** (`Benefícios_Ambientais_dos_Fornos_de_
Indução.pdf`): Quebec (troca de forno cadinho por 2 fornos de indução — **50% de utilização,
dobrou a eficiência energética geral, 2,5 GJ/t economizados**) e Austrália (fundição de zinco,
troca de 2 fornos a gás por 1 de indução — **-20% custos, aumento de capacidade por menor troca
de revestimento, redução de escória por menor oxidação, eliminação de contaminação localizada,
consolidação de 2 fornos em 1**) — aqui com mais detalhe numérico do que na versão em PDF/imagem
do Lote 2.

**Limitação técnica nova, específica do forno cadinho (não da indução):** o documento afirma que
o forno cadinho **não consegue produzir ferro com nível de carbono inferior a 2,8%** — dado
técnico específico sobre uma limitação de liga do processo concorrente, não da tecnologia
Hormesa.

**Nota sobre proveniência dos "casos de sucesso":** nem este documento nem o do Lote 2 citam o
nome da fundição de Quebec ou da Austrália, nem uma fonte externa verificável — seguem
registrados como **alegação comercial não verificável de forma independente**, não como estudo
de caso auditado.

### 24. Bombas de transferência/circulação — fabricante confirmado: T. Masters & Sons Ltd

**PROVENIÊNCIA:** 3 fotos em `BOMBA TRANSFER METAL\T.Master & Sons UK\` (inspeção visual — sem
texto extraível nos arquivos).

### IDENTIDADE
**Fabricante confirmado: T. Masters & Sons Ltd**, Reino Unido — o nome aparece pintado/gravado
diretamente na estrutura do equipamento em uma das fotos ("T. MASTERS & SONS LTD", visível na
coluna vertical do quadro de sustentação da bomba). Isso permite atribuir, retroativamente, o
catálogo genérico `Bombas de Transferência de Metal Líquido.pdf` (lido no Lote 1, que se referia
apenas a um "aliado internacional" sem nome) a este fabricante — resolvendo
`SOURCE_CONFLICTS.md`, item 7.

### O QUE AS IMAGENS MOSTRAM (sem dado numérico — são fotos/render, não ficha técnica)
- Foto 1: 4 unidades de bomba — 1 unidade vertical alta montada em estrutura própria + 3 unidades
  menores enfileiradas — todas com motor elétrico azul no topo, tubo de transferência longo em
  cor cobre/bronze, base com flange circular. Ambiente de fábrica/oficina.
- Foto 2: mesma unidade vertical alta sendo manuseada por empilhadeira em pátio externo (prédio
  de tijolo, estilo construtivo britânico) — sugere teste/carregamento para expedição.
- Foto 3: desenho de engenharia (CAD) mostrando a bomba submersa em um cadinho/vaso de fusão,
  com seta indicando o padrão de circulação/vórtice gerado — confirma visualmente a função de
  **agitação/circulação dentro do próprio forno de fusão**, consistente com a "bomba de
  circulação" já descrita no catálogo do Lote 1.

**Limitação desta validação:** nenhuma das 3 imagens traz dado quantitativo (vazão, temperatura,
potência) — a inspeção visual confirma **identidade do fabricante e tipo de equipamento**, não
acrescenta dado de dimensionamento novo além do que já estava no catálogo do Lote 1.

### 25. GreenSort — fabricante confirmado: GreenSort Group (China); "Strugal" é o cliente, não o fabricante

**PROVENIÊNCIA:** `GREENSORT - AL\10TPH Aluminum profile shredder and sorting line(Strugal)
2026.5.20.pdf` e `...\Aluminum profile shredder and sorting line2026.5.16.pdf`.

### IDENTIDADE — correção de hipótese da Fase 1
O primeiro documento é um **orçamento** com cabeçalho **"Quote To: Strugal"** — ou seja,
**Strugal é o destinatário/cliente da cotação, não o fabricante**, contrariando a hipótese
levantada em `SOURCE_INVENTORY.md` (Fase 1). O vendedor/fabricante é identificado pelo contato
"Steven", e-mail **steven@greensortgroup.com**, endereço em Lingang New Area, Shanghai Pilot Free
Trade Zone, China, descrito como **"National Hi-Tech enterprise"**. **Fabricante confirmado:
GreenSort Group (China, Xangai)** — nome consistente com o domínio de e-mail e com o nome da
pasta do acervo (`GREENSORT - AL`).

### FUNÇÃO
Linha de **trituração + triagem** de perfis de alumínio (sucata pós-consumo), separando os metais
antes de qualquer etapa de fusão — é uma etapa de **preparação de sucata**, não uma tecnologia de
fusão/vazamento.

### APLICAÇÃO — 6 estágios do processo, conforme o documento
1. **Trituração/shredding** — perfis de alumínio alimentados por esteira de placas até um
   triturador de martelo (hammer crusher).
2. **Separação por ar** — material triturado dividido em leve (para tambor magnético + ECS) e
   pesado (para trommel).
3. **Peneiramento trommel** — material pesado classificado em 4 faixas de tamanho: 0–10mm,
   10–30mm, 30–100mm, >100mm.
4. **Separação magnética** — remove o ferro de cada faixa de tamanho, restante segue para
   separação de não ferrosos.
5. **Separação de não ferrosos (corrente de Foucault/ECS)** — produz "Zorba" (mistura de Cu, Al,
   Zn) como produto intermediário; a fração 0–10mm já sai como produto final vendável, a fração
   10–100mm segue para separação por raio-X.
6. **Separação por raio-X (Zorba pesado)** — separa cobre e zinco do alumínio, obtendo alumínio
   puro; a fração de plástico residual passa por um sensor de metal para recuperar aço inoxidável
   (SUS).

### DIMENSIONAMENTO
- Capacidade citada: **10 t/h** (toneladas por hora).
- Lista de equipamentos com modelo/potência (documento 2, tabela BOM): Pré-triturador (GPR-220,
  220 kW), esteira de placas (MB1200×22M), triturador de martelo (GHM-450), alimentador
  vibratório (ZDJ-1045), esteira inclinada (IB1000×15m), separador de ar (GZA-35150), esteira
  transportadora (B650×6m), além de tambor magnético, 3 separadores de corrente de Foucault (ECS),
  separador de raio-X e classificador sensor de metal — lista de equipamento bem mais detalhada
  do que qualquer outro documento do acervo até agora.
- Produtos finais listados: Fe; fluff (fiapo/resíduo leve); rejeito 0–3mm; Al 0–3mm; material
  >100mm; metal ferroso; borracha/plástico; Al 0–10mm; Al 0–10mm reselecionado; Al 10–100mm;
  outros metais não ferrosos; SUS (aço inoxidável).

### RELAÇÕES
- Etapa **anterior** a qualquer forno de fusão — a saída "Al" (várias faixas granulométricas) é
  matéria-prima de entrada para a etapa de fusão de `reciclagem-aluminio` (Lote 1/2).
- Não descreve nenhuma etapa de fusão própria — é puramente mecânico/físico (trituração,
  peneiramento, separação por densidade/magnetismo/corrente de Foucault/raio-X).

### 26. STO / STOTHERM — mesma linhagem tecnológica (STOTHERM = base; STO = adaptação brasileira); divergência numérica ainda não fechada

**PROVENIÊNCIA:** `DO GONZALO\STO800-1200-2000 OUTPUT STUDY.pdf` (desenho técnico HORMESA,
datado 4-10-18, autoria "M.A.P.") e `DO GONZALO\Comparativa CUADROS STO2000.pdf` (comparativo de
quadro elétrico, espanhol). A natureza exata da relação (abaixo) foi precisada por validação
humana direta na Fundação de Dados do configurador (Onda 1), não extraída de nenhum documento do
acervo — ver `SOURCE_CONFLICTS.md`, item 2, e `src/data/graph/provenances/onda1.ts`
(`STO_STOTHERM_LINEAGE_HUMAN_CONFIRMED`).

### RESOLUÇÃO DE NOMENCLATURA E DE LINHAGEM
O desenho técnico `STO800-1200-2000 OUTPUT STUDY.pdf` — que usa os nomes de modelo **"STO 800",
"STO 1200", "STO 2000"** nos desenhos — tem como título de corpo, em inglês e espanhol:
**"STOTHERM HOLDING FURNACE OUTPUT STUDY"** / **"HORNO DE MANTENIMIENTO STOTHERM - ESTUDIO DE
NIVELES"**. Isso confirma que **"STO" e "STOTHERM" pertencem à mesma linhagem/família
tecnológica** — não são linhas independentes sem relação, nem produtos concorrentes. Esse
documento, por si só, não provava se a relação era de identidade (mesmo produto, dois nomes) ou
de derivação entre dois produtos distintos da mesma família.

**Correção registrada nesta etapa (validação humana direta, não documental):** a relação correta
é de **derivação/adaptação regional, não de sinonímia**. **STOTHERM é o produto/base original da
Hormesa Espanha; STO é a versão/modelo ajustado pela JUNG para fabricação no Brasil a partir do
STOTHERM.** Especificações técnicas continuam separadas por modelo/documento/provenance — não
foram unificadas. Divergências entre as duas tabelas não devem ser classificadas automaticamente
como erro (podem decorrer da própria adaptação brasileira), mas nenhuma causa específica foi
comprovada — onde não está, ambas as leituras permanecem preservadas sem inferência (ver seção
seguinte e `src/data/graph/equipments/sto.ts`, campo `lineage`).

### NOVO DADO TÉCNICO — distribuição de capacidade por zona (não presente no Lote 1)

| Modelo | Nível máximo (total) | Nível médio (ideal para reabastecer) | Nível crítico (reabastecimento urgente) |
|---|---|---|---|
| STO 800 | 849 kg | 661 kg | 487 kg |
| STO 1200 | 1200 kg | 915 kg | 628 kg |
| STO 2000 | 1980 kg | 1344 kg | 750 kg |

Cada nível é decomposto por zona interna do forno (zona de saída/output, zona aquecida/heated,
zona de carregamento/charging) — dado de engenharia detalhado não presente nos catálogos
comerciais já lidos.

### HIPÓTESES (nenhuma confirmada) sobre a divergência numérica do modelo de 2000 kg

Duas explicações candidatas coexistem para por que o consumo/dimensões do modelo de 2000 kg
divergem entre as tabelas STO e STOTHERM — nenhuma delas é tratada como causa comprovada; ambas
as leituras numéricas continuam preservadas sem reconciliação.

**Hipótese 1 — quadro elétrico:** `Comparativa CUADROS STO2000.pdf` compara dois **quadros
elétricos opcionais para o STOTHERM**: **"Standard"** (controle todo-ou-nada, sem medição de
potência/consumo instantâneos, custo aproximado listado no documento) e **"Tiristores"** (controle
proporcional 0–100%, medição de potência e consumo elétrico, comunicação Modbus TCP/IP e
Profibus/Profinet, custo mais elevado — valores de referência aproximados listados no documento,
tratados aqui como informação comercial sensível e não reproduzidos em detalhe). Como o quadro de
tiristores permite controle proporcional de potência (em vez de liga/desliga), é **fisicamente
plausível** que ele resulte em consumo médio medido mais baixo do que a versão Standard — o que
poderia explicar por que a tabela "STOTHERM" lida no Lote 1 (10–14 kWh/h no modelo de 2000kg)
diverge da tabela "STO" (16–24 kW/h no mesmo modelo). Nenhum documento lido liga explicitamente
uma tabela de consumo a um tipo específico de quadro elétrico.

**Hipótese 2 — adaptação regional (registrada na Fundação de Dados, Onda 1):** dado que STO é a
versão fabricada no Brasil pela JUNG a partir do STOTHERM (ver correção acima), a divergência pode
simplesmente refletir ajustes de fabricação/engenharia feitos na adaptação — sem relação com o
tipo de quadro elétrico. Também não confirmada.

As duas hipóteses não se excluem mutuamente e nenhuma foi comprovada — o dado é apresentado como
está, nas duas fontes, sem inferência de causa.

---

### 27. Fornos por Indução — sistema "ICS" (450kW 2x1000kg): corrigido por validação humana direta

**PROVENIÊNCIA:** `material\FORNO INDUÇÃO\450kW 2x1000kg Sample Layouts.pdf` — desenho de
engenharia de 12 páginas, título "450 kW - 440V/660V 2xICS1000 kg INDUCTION SYSTEM PLATFORM
PROJECT", rodapé de direitos autorais "ICS Induksiyon Kontrol Sistemleri San. and Tic.A.Ş."
(Turquia).

> **CORREÇÃO REGISTRADA POR VALIDAÇÃO HUMANA DIRETA (Cristian), antes da modelagem da Onda 2 —
> substitui a leitura provisória inicial deste documento:** a leitura inicial deste documento
> tratou "ICS" como possível fabricante terceiro do forno e "ICS1000" como um modelo comercial da
> linha de indução (por analogia ao padrão já confirmado em Torre FMT/fabricante FMT e
> Thermdos/fabricante Foundry4). **Isso está incorreto.** Cristian confirma: **ICS não é
> fabricante da linha de fornos de indução da Hormesa, e não é modelo comercial — ICS refere-se
> ao tipo de fonte/sistema (conversor/fonte de potência) utilizado pela HORMESA.** Portanto:
> - **Não usar "ICS" como `manufacturer` de nenhuma Technology/Equipment de indução.**
> - **Não criar Technology nem Equipment com identidade comercial "ICS".**
> - **Não tratar "ICS1000" como modelo comercial da linha de indução.** Onde a sigla "ICS1000"
>   aparece no desenho-fonte (rótulos de peça, legendas de página), ela é preservada **apenas
>   como identificador técnico documental interno do desenho** — nunca promovida a `modelCode`
>   comercial no grafo.
> - Este documento deve ser lido como **documento técnico de sistema/fonte/configuração**
>   (dimensionamento de um conversor de 450 kW alimentando dois fornos de 1.000 kg cada, com
>   infraestrutura de resfriamento, aterramento e distribuição elétrica), **não como catálogo de
>   produto comercial independente**.

**O que o documento efetivamente mostra (mantido como evidência técnica de configuração de
sistema, não como ficha de produto comercial padrão):**
- Sistema de 2 fornos coreless (cadinho cilíndrico) de 1.000 kg cada, compartilhando 1 conversor
  de 450 kW (entrada 440V, saída 660V ao forno via transformador refrigerado a ar), com chave de
  transferência pneumática entre os dois fornos.
- Ficha de dimensionamento do cadinho para metal **cobre** (8,02 g/cm³): capacidade ao nível da
  bobina 1.190 kg; capacidade máxima de carga 1.412 kg. Cadinho: Ø540mm (topo)/Ø445mm
  (base), altura útil 840mm. Refratário: sílica (ácida, 2,24 g/cm³) 342 kg ou neutro (2,56 g/cm³)
  434 kg; espessura lateral 77,5mm, espessura de base 165mm.
- Infraestrutura auxiliar dimensionada: bomba d'água 4 kW, unidade de controle hidráulico 3 kW,
  torre de resfriamento (ventilador 4kW + bomba 1,5kW + resistência 2kW), tanque de água pura
  1.000L, poço de aterramento dedicado (placa de cobre 80×80×0,3cm, 1,5m de profundidade, camadas
  de sal/carvão).
- Dimensões físicas: forno individual 1700mm de largura, 1315–1560mm de altura (fixo/basculado);
  footprint da plataforma do sistema completo (2 fornos): 7000×5600mm.

**Gap explícito:** nenhuma tabela de modelos/capacidades por potência foi localizada para a linha
de indução Hormesa — este documento é **um único projeto/arranjo dimensionado**, não um catálogo
com múltiplos tamanhos. Não presumir outras combinações de potência/capacidade a partir deste
único exemplo.

---

### 28. Fornos por Indução — proposta de cliente "CB-42": referência interna, não exemplo público

**PROVENIÊNCIA:** `material\FORNO INDUÇÃO\Propuesta_Cliente_CB42_Induccion_y_Holder_Resistencia.docx`
(e versão "vr portugues", espanhol apesar do nome do arquivo) — proposta técnica de engenharia
para um cliente específico, não datada de forma explícita no corpo do texto lido.

> **Classificação confirmada por validação humana direta:** **"CB-42" é um código de liga/aplicação
> do cliente (bronze de cobre-alumínio, ~10% Al), não um modelo de equipamento Hormesa.** Mantido
> **somente como referência interna/documental** — não deve virar estudo de caso público, não vira
> `Equipment`, não vira `Technology`, e não deve ser exibido ao usuário final como exemplo
> comercial.

**Conteúdo do documento (contexto de engenharia sob encomenda, não catálogo):** proposta de
migração de forno a diesel para indução coreless + mantenedor resistivo, para produção-alvo de
3,8 t/16h (≈238 kg/h) da liga CB-42. Números presentes (todos condicionados a este cenário
específico do cliente, nunca generalizáveis): janela térmica de fusão 1040–1080°C, vazamento
1120–1180°C (evitar >1200°C); energia teórica mínima ~190 kWh/t; meta de consumo com indução a
60% de rendimento hipotético (a validar) ~317 kWh/t; faixa industrial de referência genérica
citada (não Hormesa) de 400–700 kWh/t "em montagens otimizadas", eficiência térmica típica
60–75%. Estratégia proposta: coreless por lotes de 300–500 kg + holder resistivo de 1–2t.

---

### 29. Fornos por Indução — "Benefícios_Ambientais_dos_Fornos_de_Indução.pdf": material comercial, não dado técnico

**PROVENIÊNCIA:** `material\FORNO INDUÇÃO\Benefícios_Ambientais_dos_Fornos_de_Indução.pdf`
(+ `- vr2.pdf`, `.pptx`), português, marca Jung-Hormesa.

> **Confirmado por validação humana direta: este documento NÃO deve alimentar `technical_data`
> quantitativo do grafo.** Claims como "80% eficiência", "Zero emissões", "100% ambiente de
> trabalho limpo", os casos "Fundição em Quebec" e "Fundição na Austrália", e os gráficos de
> barra comparativos ("Comparativo de Eficiência Térmica", "Comparativo de Custos Operacionais
> Relativos") **devem, no máximo, ser classificados como `benefit.kind: 'commercial_claim'` com
> provenance** — nunca usados em `capacityProfile`, em `ComparisonCriterionValue` quantitativo,
> nem em regra de recomendação.

**Por que não é tratado como dado técnico:**
- "80% eficiência" (número fixo, absoluto) diverge da faixa mais tecnicamente detalhada
  documentada no catálogo institucional de engenharia (`FORNO INDUÇÃO HORMESA.pdf`/`FORNOS.docx`,
  ver seção 22): "eficiência de indução de 65–75%".
- Os gráficos de barra comparativos citam fonte genérica não verificável ("Fonte: Dados
  Comparativos de Eficiência Industrial") — não é um estudo nomeado, auditável ou rastreável.
- Os casos "Quebec" e "Austrália" não citam nome de empresa nem fonte externa verificável — já
  registrados como alegação comercial não auditável (ver seção 23, nota sobre proveniência dos
  "casos de sucesso").
- Claims absolutos ("Zero emissões", "100%") são inconsistentes com a natureza física do processo
  (nenhum processo real tem exatamente 0% ou 100% de qualquer métrica) — típico de linguagem de
  marketing, não de engenharia.
