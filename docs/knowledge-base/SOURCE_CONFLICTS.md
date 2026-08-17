# Conflitos, ambiguidades e nomenclaturas não resolvidas — Fase 2 (Lote 1) + Fase 2B (Lote 2) + Fase 2C (Lote 3)

> Nenhum conflito abaixo foi reconciliado automaticamente, exceto onde uma fonte nova torna a
> resolução explícita e inequívoca (marcado como **RESOLVIDO**) — nesses casos o texto explica
> exatamente qual documento resolveu e como. Itens 1–10: Lote 1. Itens 11–14: Lote 2. Itens 15–17:
> novos do Lote 3 (Fase 2C).

---

## 1. Forno Torre FMT — consumo de energia diverge entre a versão PPTX e a versão PDF do mesmo catálogo **[Atualizado no Lote 2]**

**Fontes em conflito:**
- `material\CATÁLOGOS LINHAS JUNG-HORMESA EM PPTX\Fornos Torre FMT.pptx`, slide 3 (tabela de
  especificações): **"< 550 kWh/t na torre fusora"** e **"< 40 kWh na câmara de espera"**.
- `material\Fornos Torre FMT Jung-Hormesa.pdf`, página de especificações (mesmo layout/conteúdo
  do slide 3): **"< 600 kWh/t na torre fusora"** e **"< 50 kWh na câmara de espera"**.

**Natureza do conflito:** mesmo catálogo institucional, mesmo layout visual, dois formatos de
arquivo (fonte editável PPTX vs. exportação PDF), valores numéricos diferentes em ambos os
campos. Não é erro de leitura — os dois arquivos foram lidos integralmente e o texto ao redor dos
números é idêntico, só os números mudam.

**Dado relacionado (não decisivo):** `material\Catalogo Sucata Limpa + Reciclagem.pdf` (catálogo
Conticast-Hormesa, EUA) descreve genericamente uma "shaft melting furnace" com **"< 550 kWh/t"**
e **"> 98,5%"** de recuperação metálica — coincide com a versão PPTX no valor de consumo, mas é
um documento diferente, de outra unidade do grupo, sem citar a marca FMT nominalmente. Não deve
ser tratado como prova de que 550 é o valor correto — apenas registra que existe uma terceira
fonte alinhada com o PPTX.

**Necessário para resolver:** confirmar com a área técnica/comercial qual dos dois arquivos é a
versão vigente (data de edição, se disponível nos metadados do arquivo, pode ajudar mas não foi
verificada nesta etapa).

**Nova evidência (Lote 2):** `material\FORNO TORRE\CATALOGO INFORMATIVO FMT.pdf` — uma ficha
técnica bem mais detalhada, para o modelo específico "FMT C 1000" (Forno Tipo Torre FMT Hormesa
3.000/10.000, basculante) — declara **"Consumo de energia a 720°C: < 600 kWh/t" (fusão) e
"< 50 kWh/t" (forno de espera)**, coincidindo exatamente com a versão PDF do catálogo comercial
(não com a PPTX). Isso são agora **duas fontes independentes apontando para 600/50**, contra uma
fonte (PPTX) e uma fonte indireta/genérica de outra unidade do grupo (Sucata Limpa+Reciclagem,
que não cita a marca FMT) apontando para 550/40. **Isso pesa a favor de 600/50 ser o valor mais
consistente, mas não é tratado aqui como resolvido** — o PPTX pode ainda ser a versão mais
recente/corrigida; a decisão final cabe a validação humana com a área técnica.

---

## 2. Linha STO vs. linha STOTHERM — mesma capacidade nominal, valores técnicos diferentes **[Natureza da relação PRECISADA na Fundação de Dados, Onda 1 — divergência numérica específica ainda aberta]**

> **Correção registrada na Fundação de Dados (Onda 1), por validação humana direta:** STO e
> STOTHERM **não são sinônimos perfeitos**, mas também **não são famílias tecnológicas
> independentes sem relação**. **STOTHERM é o produto/base original da Hormesa Espanha; STO é a
> versão/modelo ajustado pela JUNG para fabricação no Brasil a partir do STOTHERM** — mesma
> linhagem tecnológica, com adaptação regional. Isso substitui a conclusão anterior deste item
> ("são o mesmo produto/linha", registrada abaixo como "RESOLVIDO no Lote 3") pela framing correta:
> a relação é de **derivação/adaptação**, não de identidade. As divergências numéricas entre as
> duas tabelas **não devem ser classificadas automaticamente como erro** — podem decorrer
> justamente da adaptação brasileira — mas a causa técnica exata de nenhuma divergência específica
> está comprovada; onde não está, ambas as leituras são preservadas sem inferência (ver
> `src/data/graph/equipments/sto.ts` e `Equipment.lineage` em `src/types/graph.ts`, campo genérico
> criado para representar esse tipo de relação).

**Fontes em conflito:** ambas dentro do mesmo arquivo
`material\CATÁLOGOS LINHAS JUNG-HORMESA EM PPTX\Fornos Espera STO.pptx` (duas tabelas embutidas
como imagem, `image5.png` e `image6.png`).

| Capacidade | STO — consumo (kW/h) | STOTHERM — consumo (kWh/h) | STO — dim. A/C/H (mm) | STOTHERM — dim. A/C/H (mm) |
|---|---|---|---|---|
| 800 kg | 6–10 | 6–10 | 490/473/1425 | 500/450/1425 |
| 1200 kg | 8–12 | 8–12 | 500/473/1425 | 500/450/1425 |
| 2000 kg | **16–24** | **10–14** | **772/628/1425** | **750/620/1365** |

**Natureza do conflito:** nas capacidades de 800 e 1200 kg, o consumo é idêntico entre as duas
tabelas (dimensões variam um pouco). Na capacidade de 2000 kg, o **consumo diverge
significativamente** (16–24 kW/h na tabela STO vs. 10–14 kWh/h na tabela STOTHERM — unidades
literais diferentes nas duas fontes, não normalizadas) e as **dimensões também divergem** (A, C e
H diferentes). A tabela STOTHERM está rotulada em espanhol ("Horno/Capac./Potencia/Consumo/
Dimensiones"), sugerindo origem na matriz espanhola do grupo; a tabela STO está em português.

**Ambiguidade original (histórico — mantido para rastreabilidade):** não ficava claro se STO e
STOTHERM eram (a) o mesmo produto com nomes comerciais diferentes por país/região, com uma tabela
desatualizada; (b) duas gerações do mesmo produto (redesign que mudou consumo/dimensões no modelo
de 2000 kg); ou (c) dois produtos distintos que coincidem em nome por acaso de numeração de
capacidade. **Nenhuma das três foi a resposta certa** — ver correção no topo deste item: é uma
quarta situação, de derivação/adaptação regional (STOTHERM → STO), confirmada por validação
humana direta na Fundação de Dados (Onda 1).

**Necessário para resolver (parcialmente resolvido):** a natureza da relação entre STOTHERM e STO
foi esclarecida por validação humana (ver topo do item). O que **continua** precisando de
confirmação com a área técnica é a causa exata de cada divergência numérica pontual entre as duas
tabelas (ex.: por que o modelo de 2000 kg diverge em consumo e dimensões, enquanto os modelos de
800 e 1200 kg têm consumo idêntico).

**Nova evidência (Lote 2):** `material\DO GONZALO\Opciones COMPLETO_BASCULAMIENTOS de los
STO_REFERENCIAS_comercial_stotherm.pdf` — documento com aviso explícito de confidencialidade
("Este Documento es propiedad HORMESA-CONTICAST... no puede hacerse sin autorización escrita"),
datado de 24/07/2015, autoria "IAP", propriedade de **HORNOS Y METALES S.A.** Confirma que
**STOTHERM é nomenclatura própria da Hormesa Espanha**, de uso interno/confidencial, com pelo
menos 4 variantes de **basculamento** documentadas: K3 (basculante tipo robô manual), K2
(basculante tipo robô hidráulico), K1 (com bancada basculante), K1+trilhos (com deslocamento e
bancada basculante). **Hipótese nova, não confirmada**: a divergência de consumo/dimensões no
modelo de 2000 kg entre as tabelas STO e STOTHERM (lidas no Lote 1) pode ser explicada por
STOTHERM incluir variantes de basculamento que a tabela STO (lida no Lote 1) não menciona — mas
nenhum documento lido confirma essa ligação diretamente; é uma hipótese plausível, não um fato
estabelecido.

**Nota adicional:** o caráter confidencial deste documento-fonte (aviso de propriedade/uso
restrito) é, em si, um achado a registrar — nem todo o acervo em `material\` é material de
marketing de livre distribuição; parte é engenharia interna do grupo Hormesa. Isso deve ser
considerado antes de qualquer uso desse conteúdo específico em material público do configurador.

**Nomenclatura esclarecida no Lote 3, natureza da relação precisada na Fundação de Dados (Onda 1):**
`DO GONZALO\STO800-1200-2000 OUTPUT STUDY.pdf` — desenho técnico oficial HORMESA (datado
4-10-18) que usa os nomes "STO 800", "STO 1200", "STO 2000" nos desenhos, mas cujo título de
corpo diz explicitamente, em inglês e espanhol: **"STOTHERM HOLDING FURNACE OUTPUT STUDY"** /
**"HORNO DE MANTENIMIENTO STOTHERM - ESTUDIO DE NIVELES"**. Isso confirma que **STO e STOTHERM
pertencem à mesma linhagem/família tecnológica** — não são produtos independentes sem relação, nem
linhas concorrentes.
Esse documento, por si só, não distinguia se a relação era de identidade (mesmo produto, dois
nomes) ou de derivação — a leitura registrada no Lote 3 ("são o mesmo produto/linha") foi **a
conclusão mais forte que os documentos sozinhos sustentavam na época**, mas foi imprecisa. A
correção veio por validação humana direta na Fundação de Dados (Onda 1, ver bloco no topo deste
item): **STOTHERM é o produto/base original (Hormesa Espanha) e STO é a versão adaptada/fabricada
no Brasil pela JUNG a partir dele** — uma relação de derivação regional, não de sinonímia perfeita.

**Hipótese reforçada (ainda não confirmada) para a divergência numérica remanescente no modelo
de 2000 kg:** `DO GONZALO\Comparativa CUADROS STO2000.pdf` mostra que o STOTHERM tem pelo menos
dois quadros elétricos opcionais — "Standard" (controle todo-ou-nada) e "Tiristores" (controle
proporcional 0–100%, com medição de potência/consumo instantâneos e comunicação Modbus/Profibus).
É fisicamente plausível que o quadro de tiristores, por permitir controle proporcional de
potência, resulte em consumo médio medido mais baixo do que o quadro Standard — o que poderia
explicar a diferença entre 16–24 kWh/h (tabela "STO", Lote 1) e 10–14 kWh/h (tabela "STOTHERM",
Lote 1) no mesmo modelo de 2000 kg. **Nenhum documento lido até agora liga explicitamente uma
tabela de consumo a um tipo específico de quadro elétrico — a hipótese não está confirmada.**

**Dado comercial sensível identificado, não reproduzido em detalhe:** o comparativo de quadros
elétricos inclui valores aproximados de custo (quadro elétrico apenas, sem o forno) — tratado
como informação comercial interna, não destinada a uso em material público do configurador.

---

## 3. Forno Revérbero — nome do modelo diverge entre pptx e pdf do mesmo catálogo **[Natureza da relação PRECISADA na Fundação de Dados, Onda 2 — pré-modelagem, por validação humana direta]**

> **Correção registrada por validação humana direta (Cristian), antes da modelagem da Onda 2:**
> HORSC e SH/HOR-SSSH **não são sinônimos nem nomenclaturas concorrentes/desatualizadas da mesma
> coisa** — são **duas variantes tecnológicas distintas** dentro da família comercial "Fornos
> Revérberos":
> - **HORSC = revérbero de soleira seca**, forno de fusão com câmara de manutenção. **Não é forno
>   a cadinho** — fotos de forno a cadinho em pastas do acervo (ex. `horcbg.png`, `forno tipo
>   cadinho.png`) não são evidência de identidade entre essas famílias.
> - **SH (= HOR-SSSH) = revérbero de soleira úmida**. Os modelos **SH1.0, SH2.0, SH3.0, SH6.0**
>   pertencem a esta família. **SHO.6** mantém grafia literal, não reconciliado com a família SH
>   até verificação específica.
> - **HOR-SH**: nomenclatura documental ainda não localizada em detalhe no corpus lido. Não
>   inferir relação com HORSC ou SH/HOR-SSSH; não virar `Equipment` separado sem dados
>   suficientes.
>
> Isso substitui a hipótese anterior deste item ("HORSC pode ser nome de família e SHO/SH nome de
> modelo dentro dela, ou nomenclaturas concorrentes") por uma terceira leitura: **duas famílias
> técnicas (construção de soleira diferente) sob o mesmo guarda-chuva comercial**, não uma
> hierarquia família/modelo nem sinonímia. Ver `TECHNICAL_KNOWLEDGE_BASE.md`, seção 5, para o
> detalhe completo, incluindo a nota sobre cobre (revérberos também se aplicam/são ofertados para
> cobre — pirorrefino de cobre não deve ser tratado como dado meramente histórico) e a proibição
> de compor `Configuration` HORSC+outro forno por plausibilidade.

**Fontes em conflito:**
- `material\CATÁLOGOS LINHAS JUNG-HORMESA EM PPTX\Fornos Revérberos.pptx`, slide 2: título
  **"Fornos Revérberos modelo SHO"**.
- `material\Fornos Revérberos Jung-Hormesa.pdf`, página equivalente: título **"Fornos Revérberos
  modelo HORSC"**.
- A tabela técnica (idêntica em ambos os arquivos) usa códigos de modelo **SHO.6, SH1.0, SH2.0,
  SH3.0, SH6.0** — mistura os prefixos "SHO" e "SH".
- `material\HORMESA_2024.pdf` também usa "HORSC" como nome de família (double chamber furnace),
  em contexto institucional mais amplo, não necessariamente a mesma tabela de modelos.

**Natureza do conflito:** o mesmo catálogo se autodenomina "SHO" em uma versão e "HORSC" na
outra — pode ser que "HORSC" seja o nome de família/linha (nível Hormesa) e "SHO/SH" seja a
nomenclatura de modelo dentro dessa família (nível Jung-Hormesa Brasil), o que não seria
propriamente um conflito, mas sim uma hierarquia de nomes não explicada no material. **Isso não
está confirmado no texto lido** — os documentos não explicam a relação entre os dois nomes.

**Necessário para resolver:** confirmar se HORSC = nome de família e SHO/SH = nome de modelo
dentro da família, ou se são nomenclaturas concorrentes/desatualizadas.

---

## 4. Forno Revérbero — capacidade de fusão "5 a 500 ton/h" incompatível com a tabela de modelos da mesma linha

**Fonte:** `material\CATÁLOGOS LINHAS JUNG-HORMESA EM PPTX\Fornos Revérberos.pptx`, slide 5.

**Natureza do conflito:** o mesmo slide que apresenta a tabela de modelos SHO/SH (capacidade
máxima de produção: 2000 kg/h no maior modelo, SH6.0) também contém o texto **"Capacidades de
fusão de 5 a 500 ton/h"** e **"capacidades de armazenamento em espera de até 50 tons"** para
"FORNOS DE FUSÃO E ESPERA" em geral. 500 ton/h é 250× maior que o maior modelo da tabela (2
ton/h). Não é plausível que se refira ao mesmo equipamento unitário.

**Hipóteses não confirmadas (nenhuma assumida como verdadeira):** o texto de "5 a 500 ton/h" pode
descrever a capacidade agregada de uma linha de produção completa com múltiplos fornos, ou pode
ser um texto institucional genérico reaproveitado de outro documento sem ajuste ao contexto
específico deste catálogo. **Nenhuma das duas hipóteses é confirmada pelo texto.**

**Necessário para resolver:** confirmar a que exatamente esse intervalo se refere antes de
associá-lo a qualquer família do configurador. **Por validação humana direta (Onda 2,
pré-modelagem): esta faixa não deve ser usada como especificação válida** de nenhuma variante de
Forno Revérbero (nem HORSC/soleira seca, nem SH-HOR-SSSH/soleira úmida) — ver
`TECHNICAL_KNOWLEDGE_BASE.md`, seção 5.

---

## 5. Combimelter — capacidade descrita em texto diverge da tabela técnica, no mesmo documento

**Fontes em conflito (presente igualmente no pptx e no pdf — não é diferença de formato):**
- Texto descritivo (`Fornos Combimelter Hormesa.pptx`/`.pdf`, slide/página 2): **"capacidade para
  800kg, 1.200kg e 1.500kg"**.
- Tabela técnica (mesmo arquivo, slide/página 3, "COMBIMELTER: informações técnicas"): modelos
  **COMBI 800-350, COMBI 1500-500, COMBI 2000-700** → capacidades **800 kg, 1500 kg, 2000 kg**.

**Natureza do conflito:** o valor "1.200 kg" citado no texto não aparece em nenhum lugar da
tabela; o valor "2000 kg" da tabela não aparece no texto. Apenas 800 kg é comum aos dois.

**Necessário para resolver:** confirmar qual conjunto de capacidades (800/1200/1500 ou
800/1500/2000) representa o portfólio real de modelos do Combimelter.

---

## 6. "+55 países" (JUNG-HORMESA web.pdf) vs. "~55 países" (HORMESA_2024.pdf) — aproximadamente consistente, não idêntico

**Fontes:**
- `material\JUNG-HORMESA web.pdf`: "+55 países" atendidos.
- `material\HORMESA_2024.pdf`: cerca de 55 países (valor lido como aproximado no slide
  institucional, não uma tabela numérica exata).

**Natureza do problema:** não é uma contradição forte (ambos giram em torno de 55), mas os
documentos não usam a mesma fonte primária de dado nem a mesma data de referência — não deve ser
tratado como um único fato consolidado sem confirmar se é o mesmo levantamento.

**Necessário para resolver:** baixa prioridade — só relevante se o configurador algum dia exibir
esse tipo de estatística institucional (hoje não exibe, e não deveria sem confirmação).

**Nova evidência (Lote 2):** `material\FORNO TORRE\CATALOGO INFORMATIVO FMT.pdf` adiciona um
**terceiro conjunto de estatísticas institucionais**, mais específico e não reconciliado com os
dois anteriores: **"Brasileira JUNG (desde 1980)... + 15 mil equipamentos entregues"** e **"Grupo
espanhol HORMESA-CONSTICAST (desde 1987)... + 1.900 clientes"**. Nenhum dos documentos do Lote 1
menciona "desde 1980", "15 mil equipamentos" ou "1.900 clientes" — são dados novos, não
contraditórios com os anteriores (não se sobrepõem diretamente), mas também não confirmados por
uma segunda fonte. Mantido como baixa prioridade pelo mesmo motivo acima.

---

## 7. Nomenclatura "fabricante" vs. "parceiro representado" — bombas de transferência/circulação **[RESOLVIDO no Lote 3]**

**Fonte original:** `material\Bombas de Transferência de Metal Líquido.pdf` — nunca nomeia o
fabricante, refere-se apenas a "nosso aliado internacional" / "parceiro estratégico".

**RESOLVIDO:** as 3 fotos em `material\BOMBA TRANSFER METAL\T.Master & Sons UK\` foram inspecionadas
visualmente nesta etapa. Uma delas mostra o nome **"T. MASTERS & SONS LTD"** pintado/gravado
diretamente na estrutura metálica do equipamento fotografado. **Fabricante confirmado: T. Masters
& Sons Ltd (Reino Unido).** As fotos não trazem dado técnico quantitativo (vazão, potência,
temperatura) — apenas confirmam identidade do fabricante e tipo de equipamento (bomba
vertical submersível de eixo longo para transferência/circulação de metal fundido).

---

## 8. "Billets" vs. "Tarugos" — ambiguidade herdada da Fase 1, não avançada neste lote

Nenhum dos 14 documentos lidos nesta etapa trouxe uma definição explícita que ligue ou separe
"billets" (citado em `HORMESA_2024.pdf`, seção "Aluminium billets casting") de "tarugos" (usado
no restante do acervo em português, não lido neste lote). **A equivalência continua não
confirmada** — mantendo a mesma cautela já registrada em `INGESTION_PLAN.md`.

---

## 9. Vocabulário de fusão de cavacos aparece em três catálogos diferentes, sem confirmação se é o mesmo componente físico

"Bomba/bolsa de fusão de cavacos" (Torre FMT), "Side Well com bomba vortex para fusão de cavacos"
(Revérbero/HORSC) e "vortex pump to melt chips" (linha de reciclagem Conticast-Hormesa) descrevem
uma função tecnicamente semelhante (vórtice para submergir cavacos no banho fundido) em três
catálogos de família diferentes. **Não há confirmação textual de que seja literalmente o mesmo
componente reaproveitado entre as três famílias**, ou soluções desenvolvidas separadamente por
cada uma. Tratado como função equivalente, não como identidade de produto, em
`TECHNICAL_KNOWLEDGE_BASE.md`.

---

## 11. Tensão de abordagem de processo: FLEXTREME ("evita homogeneização") vs. catálogo de billets ("Homogenizing" como módulo padrão)

**Fontes em conflito:**
- `material\HORMESA_2024.pdf` (Lote 1): descreve **FLEXTREME** como processo de fundição contínua
  para barras de forjamento que **"elimina extrusão, homogeneização e desbaste"** — apresentado
  como vantagem (menos etapas, menos custo/tempo/energia/CO₂).
- `material\TARUGOS DE AL\Catalogo_Hormesa_Fabricação_Tarugos_Al.pdf` (Lote 2): estrutura sua
  linha de produção de billets em 7 módulos, o **sétimo sendo exatamente "Homogenizing"** —
  descrito com detalhe técnico (aço inoxidável interno, queimadores de alta velocidade, isolamento
  cerâmico, regulação por zonas) como etapa padrão do processo.

**Natureza do problema:** não é um conflito numérico — é uma **tensão de posicionamento entre
duas linhas de produto do mesmo grupo**. Uma solução (FLEXTREME) vende a ausência da etapa de
homogeneização como vantagem competitiva; outra solução (linha de billets padrão) trata essa
mesma etapa como parte integrante e valorizada do processo. Ambas podem estar corretas
simultaneamente — para públicos/processos diferentes (FLEXTREME parece ser um processo
alternativo mais novo/diferenciado; a linha padrão é o processo convencional) — mas **nenhum
documento lido explica essa relação diretamente**, e não deve ser presumida.

**Necessário para resolver:** confirmar se FLEXTREME é uma opção dentro do portfólio de tarugos
(alternativa ao módulo Homogenizing) ou uma linha de produto totalmente separada, e em que
situação cada uma é recomendada.

---

## 12. Documento "Série VC" — tabela-resumo final cita modelos que não aparecem em nenhuma outra parte do mesmo documento

**Fonte:** `material\INDUTHERM - METAL CASTING\METAL CASTING - Série VC.pdf`, última página
("RESUMO VC").

**Natureza do conflito:** o documento apresenta, ao longo do texto, os modelos **VC450/450V,
VC460V, VC480V, VC650V, VC680V** (com tabelas de especificação completas para cada um) e, em
página separada, **VC1000V, VC3000V, VC12000V, VC25000** (linha "para peças grandes"). A tabela
final "RESUMO VC", no entanto, lista como se fossem modelos: **"VC 400", "VC 500", "VC 450-500",
"VC 480", "VC 650", "VC 680"** — nomes como "VC 400" e "VC 500" **não aparecem em nenhum outro
lugar do documento**, e "VC 450-500" não é um nome de modelo único, é um intervalo. Isso é uma
inconsistência **interna ao próprio arquivo**, não uma divergência entre dois arquivos diferentes.

**Relevância:** este achado, junto com o estilo de redação incomum para uma ficha de fabricante
(ver item 13, abaixo), reforça a cautela sobre tratar o conteúdo desta família de documentos
("Série X.pdf") como equivalente em confiabilidade aos catálogos primários do fabricante lidos
até agora.

**Necessário para resolver:** não usar a tabela "RESUMO VC" como referência de nomenclatura de
modelo; usar apenas as tabelas de especificação detalhadas (que são internamente consistentes
entre si).

---

## 13. Proveniência incerta dos documentos "METAL CASTING – Série X.pdf" (pasta Indutherm) **[Parcialmente esclarecido no Lote 3]**

**Fontes:** `material\INDUTHERM - METAL CASTING\METAL CASTING - Série MC.pdf`, `...Série VC.pdf`,
`...Série AUG.pdf` (e provavelmente as demais "Série X" não lidas nesta etapa — VTC, CC-VCC).

**Natureza do problema:** estes documentos trazem os logos Jung-Hormesa + Indutherm + Hormesa e
título "METAL CASTING – INDUTHERM / HORMESA — RESUMO TÉCNICO + COMPARATIVO POR SÉRIE", mas o
**conteúdo não tem a forma de um catálogo de fabricante** — usa linguagem de análise/consultoria
comercial em português ("Leitura comercial", "Clientes ideais", "Ganho técnico", "Trade-off",
"Problemas que resolve", listas de "RESUMO" com nomes que não batem com o resto do texto — ver
item 12). O catálogo primário da própria Indutherm, em inglês (`Indutherm_Catalogue.pdf`, lido
nesta etapa), tem um estilo completamente diferente — linguagem de manual técnico/institucional
tradicional, sem esse formato de "análise comercial".

**Hipótese não confirmada:** este conjunto de documentos parece ser um material de apoio
comercial produzido internamente pela Jung-Hormesa (ou por terceiro a pedido dela) a partir do
catálogo original da Indutherm — possivelmente com uso de ferramenta de síntese/IA, dado o
padrão de linguagem (estrutura "O que acontece / Tecnicamente / Impacto", categorização
"Leitura comercial" separada de "dado técnico"). **Isso não está confirmado por nenhuma
informação no próprio arquivo** (não há metadado de autoria visível no texto extraído) — é uma
observação sobre o padrão de conteúdo, não uma afirmação sobre quem o produziu.

**Necessário para resolver:** confirmar internamente na Jung-Hormesa a origem exata desses
documentos antes de tratá-los como equivalentes a catálogo oficial do fabricante. Os dados
numéricos em formato de tabela (temperatura, potência, capacidade por modelo) são mais prováveis
de terem sido transcritos corretamente do catálogo original do que o texto narrativo/interpretativo
ao redor — mas isso também não foi verificado cruzando com o catálogo primário linha a linha
nesta etapa (o `Indutherm_Catalogue.pdf` tem 1264 linhas e não foi lido por completo).

**Validação parcial no Lote 3:** lendo `Metal casting_HE-Indutherm_EN26.pdf` (catálogo primário
HORMESA-Indutherm, em inglês) e cruzando com os documentos classe J das Séries MC e VTC (ver
`TECHNICAL_KNOWLEDGE_BASE.md`, seção 20), **a maioria dos números técnicos por modelo confere
exatamente** — 7 de 8 conferências deram resultado idêntico. Duas exceções encontradas: (a) o
documento classe J da Série MC **omitiu** parte da capacidade do modelo MC100V (só citou
platina, quando o catálogo primário lista também ouro/cobre/aço); (b) o documento classe J da
Série VTC tem um **erro de dígito confirmado** no volume do cadinho cerâmico do VTC100 (30cm³
no lugar de 300cm³ — ver item 15, novo). **A proveniência exata (quem escreveu, com que
ferramenta) continua não confirmada**, mas a confiabilidade dos números tabelados, especificamente,
subiu de "incerta" para "majoritariamente validada, com exceções pontuais conhecidas".

---

## 15. VTC100 — volume do cadinho cerâmico diverge entre documento classe J e catálogo primário

**Fontes em conflito:**
- `material\INDUTHERM - METAL CASTING\METAL CASTING - SÉRIE VTC.pdf` (classe J, Lote 3): "Cadinho
  cerâmica: **30 cm³** → 600g platina / 250g aço" (modelo VTC100V/Ti).
- `material\INDUTHERM - METAL CASTING\Metal casting_HE-Indutherm_EN26.pdf` (catálogo primário,
  Lote 3): "Ceramic graphite crucible: **300 ccm** = 600g Pt / 250g steel" (mesmo modelo).

**Natureza do conflito:** diferença de exatamente uma ordem de grandeza (10×) no mesmo dado, para
o mesmo modelo, com o mesmo resultado de capacidade (600g Pt/250g aço) — **muito provavelmente um
erro de digitação (dígito faltando) no documento classe J**, mas isso não deve ser "corrigido"
automaticamente aqui. Todos os demais volumes de cadinho comparados entre os dois documentos
(VTC200, VTC400, VTC800, e os cadinhos de grafite de todos os modelos VTC) conferem exatamente.

**Necessário para resolver:** ao usar este dado para qualquer finalidade, usar o valor do catálogo
primário (300 ccm), citando a fonte, e sinalizar a divergência encontrada no documento derivado.

---

## 16. GreenSort/Strugal — correção de uma hipótese da Fase 1 (não é um conflito entre documentos, é uma leitura equivocada anterior)

`SOURCE_INVENTORY.md` (Fase 1) especulou, com base apenas no nome do arquivo, que **"Strugal"**
poderia ser o nome do fabricante da linha de trituração/triagem de sucata de alumínio. A leitura
do documento nesta etapa (`GREENSORT - AL\10TPH Aluminum profile shredder and sorting line
(Strugal)2026.5.20.pdf`) mostra que o cabeçalho do documento diz **"Quote To: Strugal"** — ou
seja, **Strugal é o cliente/destinatário do orçamento, não o fabricante**. O fabricante/vendedor
real, identificado pelo contato e domínio de e-mail no mesmo documento, é **GreenSort Group**
(Xangai, China). Registrado aqui para deixar claro que a hipótese da Fase 1 estava errada, não
apenas incompleta — qualquer uso futuro do nome "Strugal" como fabricante deve ser corrigido.

---

## 17. Informações que precisam de validação humana antes de qualquer uso no produto

Resumo consolidado, para referência rápida — atualizado após o Lote 3:

1. Consumo de energia real da linha Torre FMT (550/40 ou 600/50 kWh) — item 1. **Ainda não
   resolvido** (não investigado no Lote 3; duas fontes apontam 600/50, uma para 550/40).
2. ~~Se STOTHERM é o mesmo produto que STO~~ — **PRECISADO na Fundação de Dados (Onda 1), por
   validação humana: não são sinônimos — STOTHERM é o produto/base original (Hormesa Espanha), STO
   é a versão adaptada/fabricada no Brasil pela JUNG a partir dele; mesma linhagem, não identidade**
   (item 2). A causa exata de cada divergência numérica pontual (ex.: modelo de 2000 kg) **continua
   aberta** — pode decorrer da adaptação regional e/ou do tipo de quadro elétrico (hipótese do Lote
   3), nenhuma confirmada; ambas as leituras seguem preservadas sem inferência.
3. ~~Relação entre os nomes "HORSC" e "SHO/SH" para a linha de fornos revérberos~~ — **PRECISADO
   na Fundação de Dados (Onda 2, pré-modelagem), por validação humana direta: não são
   sinônimos/nomenclaturas concorrentes — HORSC é a variante soleira seca (fusão + câmara de
   manutenção, não é forno a cadinho); SH (= HOR-SSSH) é a variante soleira úmida (modelos
   SH1.0/SH2.0/SH3.0/SH6.0); SHO.6 permanece não reconciliado com a família SH; HOR-SH permanece
   nomenclatura aberta, sem relação inferida** (item 3). Detalhe completo em
   `TECHNICAL_KNOWLEDGE_BASE.md`, seção 5.
4. A que se refere a capacidade "5 a 500 ton/h" citada para fornos de fusão e espera — item 4.
   **Não investigado quanto à origem exata, mas confirmado por validação humana que não deve ser
   usado como especificação válida de nenhuma variante de Revérbero.**
5. Capacidades reais de modelo do Combimelter (800/1200/1500 ou 800/1500/2000 kg) — item 5. **Não
   investigado no Lote 3.**
6. ~~Nome do fabricante das bombas de transferência/circulação~~ — **RESOLVIDO no Lote 3:
   T. Masters & Sons Ltd (Reino Unido)** — item 7.
7. Equivalência (ou não) entre "billets" e "tarugos" — item 8, herdado da Fase 1. **Ainda não
   avançado.**
8. Relação entre FLEXTREME (sem homogeneização) e a linha padrão de billets (com homogeneização)
   — item 11, do Lote 2. **Não investigado no Lote 3.**
9. Proveniência exata (autoria) dos documentos "Série X.pdf" da pasta Indutherm — item 13.
   **Parcialmente esclarecido no Lote 3**: os números técnicos foram majoritariamente validados
   contra o catálogo primário (com 2 exceções conhecidas), mas quem escreveu o texto
   interpretativo/comercial ao redor continua não confirmado.
10. Volume do cadinho cerâmico do VTC100 (30cm³ ou 300cm³) — item 15, novo no Lote 3.
11. ~~Se "ICS" é fabricante/modelo comercial da linha de indução~~ — **PRECISADO na Fundação de
    Dados (investigação de Fornos por Indução, pré-modelagem), por validação humana direta: ICS
    NÃO é fabricante nem modelo comercial — refere-se ao tipo de fonte/sistema (conversor)
    utilizado pela Hormesa; "ICS1000" é preservado só como identificador técnico documental
    interno do desenho-fonte, nunca como `modelCode` comercial** — item 18.
12. Frequência real de operação da bobina de indução ("50 Hz" na tabela Coreless×Channel vs.
    "Fornos de Indução MF" — média frequência — no catálogo institucional) — item 19. **Não
    investigado, permanece aberto.**

Nenhuma dessas pendências foi usada para preencher lacunas em `TECHNICAL_KNOWLEDGE_BASE.md` ou
`FAMILY_EVIDENCE_MATRIX.md` — onde a informação é incerta, os documentos registram a incerteza
explicitamente em vez de escolher um valor.

---

## 18. Fornos por Indução — "ICS" inicialmente lido como fabricante/modelo comercial; corrigido por validação humana

**Fonte:** `material\FORNO INDUÇÃO\450kW 2x1000kg Sample Layouts.pdf` — desenho de engenharia
com rodapé de direitos autorais "ICS Induksiyon Kontrol Sistemleri San. and Tic.A.Ş." (Turquia) e
título de projeto "2xICS1000 kg INDUCTION SYSTEM PLATFORM PROJECT".

**Natureza do conflito:** a leitura inicial deste documento (investigação da família Fornos por
Indução) tratou "ICS" como possível fabricante terceiro do forno e "ICS1000" como modelo
comercial da linha — por analogia ao padrão já confirmado em Torre FMT (fabricante FMT) e
Thermdos (fabricante Foundry4), onde o rodapé de um desenho técnico efetivamente identificava o
fabricante real do equipamento.

**RESOLVIDO por validação humana direta (Cristian):** essa analogia não se aplica aqui. **ICS não
é fabricante da linha de fornos de indução da Hormesa e não é modelo comercial — "ICS" refere-se
ao tipo de fonte/sistema (conversor/fonte de potência) utilizado pela HORMESA.** O documento deve
ser lido como ficha técnica de sistema/configuração (dimensionamento de um conversor de 450 kW +
2 fornos de 1.000 kg), não como catálogo de produto comercial independente. Onde "ICS1000"
aparece no desenho-fonte, é preservado apenas como identificador técnico documental interno —
nunca promovido a `modelCode` comercial no grafo. Ver `TECHNICAL_KNOWLEDGE_BASE.md`, seção 27,
para o detalhe completo.

---

## 19. Fornos por Indução — frequência de operação ("50 Hz" vs. "Fornos de Indução MF")

**Fontes:**
- `material\FORNO INDUÇÃO\Comparison Coreless Furnace MF vs Channel Furnace.pdf`: tabela lista
  "Operating frequency: 50 Hz" para Coreless e para Channel.
- `material\FORNO INDUÇÃO\FORNOS.docx` / `FORNO INDUÇÃO HORMESA.pdf`: toda a linha é chamada de
  "Fornos de Indução **MF**" (Média Frequência) e descreve explicitamente um "conversor" que
  processa a energia antes de alimentar a bobina.

**Natureza do problema:** "50 Hz" é tipicamente frequência de rede elétrica (Brasil/Índia-style),
não a frequência real de operação de um forno "MF" (média frequência) após conversão. Nenhum
documento lido liga explicitamente essas duas informações — não está confirmado se "50 Hz" na
tabela comparativa se refere à entrada de rede ou à saída do conversor para a bobina.

**Necessário para resolver:** confirmar, com documentação adicional ou validação técnica, qual é
a frequência real de operação da bobina nos fornos Coreless/Channel documentados. **Não presumir
nenhuma das duas leituras.**
