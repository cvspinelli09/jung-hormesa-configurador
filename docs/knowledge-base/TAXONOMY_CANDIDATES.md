# Candidatos de taxonomia — análise (Fase 2C)

> Documento **puramente analítico**. Não altera `solutions.ts`, `questions.ts`, `recommender.ts`
> nem qualquer outro arquivo do produto. Não é uma proposta de redesign do configurador — é um
> retrato de como o acervo lido até agora (Lotes 1, 2 e 3 — ~34 documentos, ver
> `TECHNICAL_KNOWLEDGE_BASE.md`) se encaixa (ou não) na taxonomia atual das 17 famílias de
> `src/data/solutions.ts`. Toda afirmação aqui tem lastro em `TECHNICAL_KNOWLEDGE_BASE.md`,
> `SOURCE_CONFLICTS.md` ou `FAMILY_EVIDENCE_MATRIX.md` — nada foi inventado para preencher esta
> análise.

---

## 1. Famílias atuais que parecem corretas (identidade coerente, tecnologia única, bom encaixe com o acervo)

Estas famílias correspondem a **um único arquétipo de equipamento**, com ficha técnica dedicada
encontrada no acervo, sem mistura de tecnologias diferentes por baixo do mesmo nome:

- **`manutencao-dosagem`** — STO/STOTHERM (manutenção pura) e Thermdos (dosagem) são tecnologias
  irmãs (retenção de metal já fundido), com fichas técnicas completas e fabricantes identificados
  (Jung-Hormesa/Hormesa e Foundry4 Thermdos GmbH, respectivamente). Bom encaixe.
- **`transferencia-metal-liquido`** — bombas T. Masters & Sons Ltd (fabricante confirmado no
  Lote 3), tecnologia única (bombeamento), catálogo dedicado.
- **`recuperacao-escoria`** — forno rotativo basculante para recuperação de escória, tecnologia
  única, evidência consistente em 2 lotes.
- **`processamento-cavacos`** — CDS/SIB SRL, tecnologia única (secagem por cogeração de calor),
  fabricante confirmado, ficha dedicada com dados de processo precisos.
- **`reforma-retrofit-modernizacao`** — conceito de serviço (não de equipamento novo), com seção
  dedicada e explícita no catálogo Thermdos. Bom encaixe, ainda que seja a única família cujo
  "produto" é um serviço, não um equipamento — ver seção 3.
- **`linhas-completas-turnkey`** — conceito de projeto integrado, coerente com os catálogos de
  planta completa (reciclagem, billets) e com a declaração institucional da HORMESA sobre projetos
  turnkey.
- **`metais-preciosos-joalheria`** — depois da validação do Lote 3 (catálogo primário
  HORMESA-Indutherm cruzado com os documentos derivados), esta é a família com a base de evidência
  mais sólida e mais verificada de todo o levantamento.

---

## 2. Famílias atuais que parecem amplas demais

- **`reciclagem-aluminio`** — no acervo, esta "família" na verdade descreve uma **planta inteira
  de 6–7 estágios**: preparação/trituração de sucata (GreenSort) → secagem de cavacos (CDS) →
  fusão (indução, rotativo ou reverberante — 3 tecnologias diferentes) → filtro/degasagem →
  linha de fundição/lingotamento → empilhamento automático. Cada um desses estágios tem
  fabricante, ficha técnica e (em vários casos) já é ou poderia ser sua própria família
  (`processamento-cavacos` e `recuperacao-escoria` já são famílias separadas hoje, mas descrevem
  etapas da mesma linha). `reciclagem-aluminio`, tal como está, mistura o nível "linha completa"
  com o nível "equipamento único" das outras 16 famílias.
- **`central-fusao-hpdc`** — no acervo, "alimentar uma injetora HPDC" é uma necessidade atendida
  por **pelo menos 3 arquétipos de equipamento tecnicamente distintos**: Torre FMT (forno de eixo
  de grande porte, com câmara de retenção separada), Combimelter (mini-torre, fusão+manutenção
  numa única câmara compacta) e Thermdos (forno dosador que recebe metal já fundido de outro
  equipamento e dosa para a máquina). Esses três não são variantes de uma mesma tecnologia — são
  soluções de arquitetura diferente para o mesmo propósito. Ver seção 3.
- **`fusao-cobre-bronze-latao`** — reúne, sob o critério "metal", pelo menos 4 tecnologias
  diferentes: indução coreless, indução channel, pirorrefino em forno rotativo (processo químico
  de redução, não é "fusão simples"), e fusão/vazamento manual em cadinho aberto (linha MU da
  Indutherm). Amplitude pelo eixo "metal", não pelo eixo "tecnologia" — diferente do padrão das
  famílias da seção 1.
- **`producao-lingotes`** — o acervo mostra tanto uma máquina automática de lingotamento
  multi-metal (parte da linha de reciclagem, `Catalogo Sucata Limpa + Reciclagem.pdf`) quanto uma
  seção institucional separada "Ingots casting – Refining" em `HORMESA_2024.pdf`, sem ficha
  técnica própria e dedicada — não fica claro se é um equipamento autônomo ou sempre parte de
  outra linha.

---

## 3. Famílias que parecem misturar tecnologias diferentes por baixo do mesmo nome

Aprofundando a seção 2 — aqui o problema não é só "amplitude", é **inconsistência de critério de
agrupamento** dentro da mesma família:

- **`central-fusao-hpdc`, `solucoes-gdc`, `solucoes-lpdc`** — estas três famílias são organizadas
  pelo **processo de destino** (o tipo de máquina de fundição que vai receber o metal: injetora
  HPDC, matriz de gravidade, molde de baixa pressão), não pela tecnologia do equipamento Hormesa
  em si. Isso é estruturalmente diferente das outras 14 famílias, que são organizadas por
  **arquétipo de equipamento** (forno torre, forno de espera, bomba, etc.). No acervo, o mesmo
  forno dosador Thermdos serve tanto HPDC quanto GDC — ou seja, hoje ele "pertenceria" a duas
  famílias diferentes ao mesmo tempo, dependendo só de para onde o metal vai depois. Isso sugere
  que "processo de destino" talvez devesse ser um **atributo/pergunta**, não uma família em si —
  ver seção 6.
- **`tratamento-qualidade-metal`** — mistura um **recurso embutido** de outro equipamento
  (tecnologia anti-porosidade do Thermdos, que não existe fora do forno dosador) com um
  **acessório autônomo** (Filter & Degassing System, que é uma unidade separada na linha de
  reciclagem). São duas naturezas de produto diferentes sob o mesmo nome de família.
- **`controle-fumos-emissoes`** — como já registrado em `FAMILY_EVIDENCE_MATRIX.md`, esta família
  nunca aparece como produto autônomo em nenhum dos 3 lotes. O que existe é: (a) uma **escolha de
  tecnologia de fusão** (indução em vez de combustão) que reduz emissão como efeito colateral; (b)
  um **acessório de cobertura/exaustão** de um forno de indução; (c) uma **especificação de
  queimador** (baixo NOx) de um forno de combustão. Nenhuma dessas três coisas é um produto
  Hormesa vendável isoladamente — é sempre uma característica de outra coisa.

---

## 4. Novas famílias candidatas (tecnologias no acervo sem equivalente nas 17 atuais)

Já registradas em `FAMILY_EVIDENCE_MATRIX.md`, consolidadas aqui com o que mudou no Lote 3:

1. **Atomização de pó metálico** (Indutherm/Blue Power — AUG/AUW/AUS + classificador AC) — produto
   final é pó metálico, não peça fundida. Nenhuma sobreposição de propósito com as 17 famílias
   atuais.
2. **Trituração e triagem de sucata de alumínio** — **fabricante agora confirmado (GreenSort
   Group, China)**, processo de 6 estágios bem documentado, 10 t/h. Antecede a fusão em
   `reciclagem-aluminio` — forte candidata a **subfamília/etapa** dentro dela (ver seção 5) em vez
   de família própria no nível superior.
3. **Homogeneização de tarugos/billets** — módulo dedicado no catálogo de billets, com tensão de
   posicionamento registrada frente ao FLEXTREME (`SOURCE_CONFLICTS.md`, item 11) — precisa de
   validação humana antes de virar família ou subfamília.
4. **Fundição contínua de semiacabados** (Indutherm CC/VCC — fios, tubos, tiras, anéis
   multicoloridos) — escala de joalheria/pequenas peças, não a mesma escala industrial de
   `producao-tarugos`/`producao-lingotes`. Documentos específicos ainda não lidos a fundo.
5. **Pirorrefino de cobre** (processo de redução química em forno rotativo, `HORMESA_
   PIROREFINACION.pdf`) — hoje dentro de `fusao-cobre-bronze-latao`, mas é tecnicamente muito mais
   específico (5 etapas, classificação de impurezas por dificuldade de remoção, produção de graus
   CDA 102/CDA 110) do que "fusão" genérica.

---

## 5. Possíveis subfamílias (dentro de famílias já existentes ou candidatas)

- **Dentro de `metais-preciosos-joalheria`** (ou de uma futura família "fundição de precisão"): a
  própria Indutherm organiza sua linha em 5 níveis — **MC** (protótipo/pequena produção) → **VTC**
  (ligas difíceis/alta temperatura) → **VC** (produção industrial) → **CC/VCC** (semiacabados
  contínuos) → **AUG** (atomização de pó). Essa hierarquia already existe no material do
  fabricante — é uma candidata natural a subfamília, em vez de qualquer subdivisão inventada.
- **Dentro de `reciclagem-aluminio`**: preparação de sucata (trituração/triagem) → secagem de
  cavacos → fusão (indução/rotativo/reverberante) → filtro/degasagem → fundição/lingotamento →
  empilhamento — 6 subfamílias já claramente delimitadas por equipamento e, em vários casos, por
  fabricante diferente.
- **Dentro de `fusao-cobre-bronze-latao`**: indução coreless / indução channel / pirorrefino
  rotativo / fusão manual em cadinho aberto (MU) — 4 subtecnologias com critério de seleção já
  documentado (ver `Comparison Coreless × Channel.pdf`).
- **Dentro de `central-fusao-hpdc`**: forno torre de grande porte / mini-torre / forno dosador —
  3 arquiteturas por escala e grau de integração fusão+dosagem.

---

## 6. Relações necessidade → processo → tecnologia → equipamento → configuração

Cadeia de 5 níveis, ilustrada com casos já validados no acervo (não é exaustiva — cobre só onde
há evidência forte/validada):

| Necessidade | Processo (destino) | Tecnologia | Equipamento (acervo) | Configuração/variável que muda o modelo |
|---|---|---|---|---|
| Alimentar máquina injetora com metal líquido | HPDC | Fusão+retenção integrada, sem cadinho | Combimelter | Capacidade (800/1500/2000 kg — não reconciliado, ver conflito 5) |
| Alimentar máquina injetora com dosagem precisa | HPDC | Dosagem pneumática, tubo cerâmico ascendente | Thermdos | Capacidade (550–3150 kg), força de fechamento da máquina (DCM) |
| Fundir grande volume, alimentar várias máquinas | HPDC/genérico | Forno de eixo com pré-aquecimento por gases de exaustão | Torre FMT | Taxa de fusão (kg/h), capacidade de manutenção (kg) |
| Vazar em molde de gravidade | GDC | Dosagem pneumática, transporte até matriz | Thermdos | Mesma unidade da linha HPDC — variável real é o tipo de molde de destino, não o forno |
| Fundir latão em alto volume, liga única, 24h | — | Indução tipo canal | Forno Channel (HORMESA) | Taxa de fusão (t/h), regime de operação (contínuo vs. paradas de fim de semana) |
| Fundir ligas de cobre variadas, troca frequente | — | Indução sem núcleo | Forno Coreless (HORMESA) | Frequência de troca de liga, necessidade de esvaziamento completo |
| Refinar sucata de cobre para grau eletrolítico | — | Pirorrefino por oxidação/redução | Forno rotativo (HORMESA) | Tonelagem por carga, classificação da sucata de entrada, grau de pureza exigido (CDA 102 vs. 110) |
| Preparar sucata de perfil de alumínio antes da fusão | Reciclagem | Trituração + separação (ar/magnética/corrente de Foucault/raio-X) | Linha GreenSort | Capacidade (t/h), pureza de saída exigida |
| Secar cavacos contaminados antes da fusão | Reciclagem | Secagem por cogeração de calor residual | CDS (SIB) | Teor de umidade/óleo de entrada, dimensão do cavaco |
| Fundir peça pequena de metal precioso, protótipo | Investment casting | Indução + vácuo/sobrepressão, basculamento | Indutherm MC | Metal/liga, peso da peça |
| Fundir liga reativa/sensível (titânio, CuBe) | Investment casting | Indução + dupla câmara isolada + vácuo profundo | Indutherm VTC | Grau de reatividade da liga, volume do cadinho |
| Industrializar fundição de joalheria com repetibilidade | Investment casting | Indução + vácuo/pressão automatizado, sem basculamento | Indutherm VC | Volume de produção, tamanho de molde |
| Produzir pó metálico para manufatura aditiva | — | Atomização por gás/água/ultrassom | Indutherm/Blue Power AUG/AUW/AUS | Granulometria alvo, volume por ciclo |

**Leitura desta tabela para a discussão de taxonomia:** a coluna "Processo (destino)" só é
preenchível de forma consistente para uma fração das linhas — para muitas necessidades (fusão de
cobre, preparação de sucata, atomização de pó), o "processo de destino" simplesmente não se aplica
ou não muda o equipamento. Isso reforça a suspeita da seção 3: usar "processo de destino"
(HPDC/GDC/LPDC) como critério de família só faz sentido para o recorte específico de fornos que
alimentam máquinas de fundição — não é um eixo que se aplica a todas as 17 famílias.

---

## 7. Pontos que ainda exigem validação humana antes de qualquer redesenho

Resumo consolidado dos itens abertos em `SOURCE_CONFLICTS.md`, mais as questões estruturais desta
análise:

**Dados/nomenclatura ainda não fechados** (não impedem análise de taxonomia, mas impedem
publicar números):
1. Consumo de energia real da Torre FMT (550/40 ou 600/50 kWh).
2. Divergência numérica STO×STOTHERM no modelo de 2000kg (nomenclatura já resolvida — são o mesmo
   produto).
3. Relação exata entre os nomes "HORSC" e "SHO/SH".
4. Capacidades reais de modelo do Combimelter.
5. Equivalência (ou não) entre "billet" e "tarugo" — nenhum documento em 3 lotes confirma isso.
6. Relação entre FLEXTREME e o módulo "Homogenizing" da linha padrão de billets.
7. Autoria/proveniência exata dos documentos classe J da Indutherm (números validados, texto
   interpretativo não).

**Perguntas estruturais de taxonomia, específicas desta análise, que só um humano com contexto de
negócio pode decidir:**
8. **`reciclagem-aluminio` deveria continuar sendo uma família única, ou virar um "fluxo" com
   várias famílias/subfamílias visitáveis separadamente** (preparação de sucata, secagem,
   fusão, tratamento, fundição, empilhamento)? O acervo sustenta ambos os desenhos.
9. **`central-fusao-hpdc`, `solucoes-gdc`, `solucoes-lpdc` deveriam continuar como famílias por
   processo de destino, ou o "processo de destino" deveria virar uma pergunta/atributo aplicado a
   uma família de equipamento (ex.: "forno dosador", que serve os três)?** O fato de o Thermdos
   servir tanto HPDC quanto GDC no mesmo catálogo é evidência concreta da tensão.
10. **`controle-fumos-emissoes` deveria deixar de ser uma família e virar um atributo/benefício
    transversal exibido em outras famílias** (já que nunca aparece como produto autônomo em
    nenhum dos 3 lotes)?
11. **`fusao-cobre-bronze-latao` deveria ser dividida por tecnologia** (indução coreless/channel,
    pirorrefino, fusão manual) **em vez de agrupada só por metal?**
12. As **novas tecnologias candidatas** (atomização de pó, trituração/triagem de sucata,
    homogeneização de billets, fundição contínua de semiacabados) fazem sentido como parte do
    catálogo público do configurador, ou estão fora do escopo comercial atual da Jung-Hormesa
    Brasil (alguns desses documentos são de unidades do grupo fora do Brasil — Hormesa Espanha,
    Conticast-Hormesa EUA, Indutherm Alemanha)?
13. Existem documentos confidenciais no acervo (ex.: `DO GONZALO\Opciones COMPLETO_
    BASCULAMIENTOS...stotherm.pdf`, com aviso de propriedade da HORMESA-CONTICAST) — qualquer
    dado deles usado para alimentar o configurador **público** precisa de autorização explícita,
    não só de leitura técnica.
