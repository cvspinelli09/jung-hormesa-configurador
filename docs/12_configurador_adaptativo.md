# 12 — Configurador Adaptativo V1 (arquitetura oficial da Fase 2)

> Este documento registra a arquitetura aprovada para a Fase 2 do configurador — evolução do
> quiz linear atual (Fase 1, `02_escopo_mvp.md`) para uma plataforma de descoberta, comparação,
> pré-seleção e configuração. **Aprovado conceitualmente; a implementação de código segue etapa por
> etapa, cada uma com autorização própria — a Etapa 1 (Fundação de Dados) está em andamento, por
> ondas (ver seção 0.1).** Nenhum arquivo de produto foi alterado para registrar este documento —
> apenas documentação.

## 0. Status da Fase 2

| Etapa | Escopo | Status |
|---|---|---|
| 0 — Governança | Autorizações, ADRs | **Concluída** (ADR 0004 registrada) |
| 1 — Fundação de dados | `src/types/graph.ts` + `src/data/graph/`, por ondas | **Em andamento** — Onda 1 aprovada e implementada; ver seção 0.1 |
| 2 — Motor generalizado | `graph-recommender.ts` | Não iniciada |
| 3 — Rotas novas aditivas | `/explorar`, `/tecnologias/[slug]` | Não iniciada |
| 4 — Persistência + eventos internos | `exploration-context.tsx`, `analytics.ts` estendido | Não iniciada |
| 5 — Conversão real | Envio/armazenamento de lead, GA4/GTM | Autorizada conceitualmente; não iniciar antes da validação da Etapa 4 |
| 6 — Decisão de descomissionamento do quiz linear | `/diagnostico` vira atalho ou é aposentado | Decisão de produto futura |

### 0.1 Ondas da Fundação de Dados (Etapa 1) — ordem oficial

Cada onda popula `src/data/graph/` com um subconjunto de tecnologias, priorizado pela robustez de
evidência já registrada em `docs/knowledge-base/FAMILY_EVIDENCE_MATRIX.md` e
`TECHNICAL_KNOWLEDGE_BASE.md`. Nenhuma onda começa sem autorização explícita separada.

| Onda | Tecnologias | Status |
|---|---|---|
| **Onda 1** | 1. STO / STOTHERM · 2. FC (fornos a cadinho) · 3. Dosadores Thermdos | **Aprovada e implementada** — `src/data/graph/{needs,processes,technologies,equipments,configurations,questions}/onda1.ts` |
| **Onda 2** | 4. Fornos Revérberos · 5. Fornos Torre · 6. Fornos por indução | Itens 4 (Fornos Revérberos) e 5 (Fornos Torre) **aprovados e implementados** — ver `src/data/graph/{needs,technologies,equipments,configurations,questions}/onda2.ts`, `src/data/graph/capacity-matrices/torre-fmt.ts`. Item 6 (Fornos por Indução): investigação documental concluída e taxonomia validada por humano (Cristian) — código ainda não iniciado, aguardando autorização própria. Ver notas abaixo, `docs/knowledge-base/SOURCE_CONFLICTS.md` itens 3 e 18–19, e `TECHNICAL_KNOWLEDGE_BASE.md` seções 5, 15, 27–29 |
| **Onda 3** | 7. Sistemas de reciclagem · 8. Indutherm | Não iniciada |

**Nota sobre Fornos Revérberos (Onda 2, item 4) — validação humana registrada antes da
modelagem:** a família comercial "Fornos Revérberos" **não deve ser modelada como uma única
`Technology` genérica** (correção da leitura provisória anterior, que tratava SHO/HORSC/SH como
uma identidade ambígua única). A estrutura deve representar **pelo menos duas variantes
tecnológicas**, com construção de soleira diferente:

- **(A) Soleira seca** — referência **HORSC**, forno de fusão com câmara de manutenção. **Não é
  forno a cadinho** — fotos de forno a cadinho em pastas do acervo não são evidência de
  identidade com esta família.
- **(B) Soleira úmida** — referência **SH / HOR-SSSH**, com os modelos documentados **SH1.0,
  SH2.0, SH3.0, SH6.0** e demais modelos suportados pela fonte.

**Não presumir que HORSC e SH são sinônimos.** Regras adicionais confirmadas por validação
humana, a observar quando a Onda 2 começar:
- Preservar nomes literais das fontes e provenance por modelo.
- **Não reconciliar automaticamente SHO.6** com a família SH — manter grafia literal até
  confirmação.
- **Não usar a faixa "5 a 500 ton/h"** como especificação válida de nenhuma variante.
- **Não criar `Configuration` composta com STO, FC, Thermdos, Torre ou Indução por
  plausibilidade** — HORSC pode representar fusão + manutenção internamente, sem que isso
  implique uma `Configuration` composta com outro forno.
- **HOR-SH**: nomenclatura documental ainda não resolvida — não inferir relação adicional com
  HORSC ou SH/HOR-SSSH, e não transformar em `Equipment` separado sem dados suficientes.
- **Cobre**: revérberos são aplicáveis/ofertados também para cobre — a referência documental a
  pirorrefino de cobre não deve ser tratada como dado meramente histórico/descartado, mas
  qualquer dado quantitativo de cobre mantém provenance e contexto próprios, sem se misturar às
  tabelas de capacidade em alumínio.

Ver `SOURCE_CONFLICTS.md`, item 3, e `TECHNICAL_KNOWLEDGE_BASE.md`, seção 5, para o detalhe
completo.

**Nota sobre Fornos Torre (Onda 2, item 5) — implementado:** Technology `torre-fmt` com
`Equipment.constructionVariant` ("tilting"/"static") e `Technology.capacityMatrix` (matriz de 25
combinações homologadas fusão×manutenção, sem virar 25 Equipment independentes). Side Well é
`EquipmentOption` (`kind: 'accessory'`), tapping system é `EquipmentOption`
(`kind: 'discharge_method'`) — nenhum dos dois é Technology/Equipment próprio. "FMT C 1000" não é
usado como `modelCode` de forno (identidade ambígua entre forno e unidade de carregamento — ver
`TECHNICAL_KNOWLEDGE_BASE.md` seção 17). Ver `SOURCE_CONFLICTS.md`, item 1, para o detalhe
completo.

**Nota sobre Fornos por Indução (Onda 2, item 6) — investigação concluída, código ainda não
autorizado:** taxonomia validada por humano (Cristian) antes da modelagem —

- **Duas `Technology` distintas** (não variantes de uma só): `inducao-coreless` e
  `inducao-channel`.
- **"ICS" NÃO é `manufacturer` nem modelo comercial** — refere-se ao tipo de fonte/sistema
  (conversor) usado pela Hormesa. "ICS1000" não vira `modelCode` de Equipment comercial; o
  documento-fonte (`450kW 2x1000kg Sample Layouts.pdf`) é lido como evidência técnica de
  sistema/configuração, não como catálogo de produto. Nenhum `Equipment` "ICS1000" deve ser
  criado.
- **"CB-42" é código de liga/aplicação de um cliente específico**, não modelo — mantido só como
  referência interna/documental; nunca vira `Equipment`, `Technology`, nem exemplo exibível ao
  usuário.
- **O comparativo Coreless×Channel (250 kW, latão, 1,5 t/h) permanece como comparação contextual
  entre Technologies** — cada número preserva metal/potência/regime/temperatura/unidade/
  provenance; nenhum vira propriedade universal de Coreless ou Channel; não gera `Equipment` de
  referência.
- **`Benefícios_Ambientais_dos_Fornos_de_Indução.pdf` não alimenta `technical_data` quantitativo**
  — claims como "80% eficiência", "Zero emissões", "100% ambiente limpo" e os casos
  Quebec/Austrália entram, no máximo, como `benefit.kind: 'commercial_claim'` com provenance;
  nunca em `capacityProfile`, `ComparisonCriterionValue` quantitativo ou regra de recomendação.
- **Nenhum `Equipment` para Channel** (sem modelo documentado) e **nenhum `Equipment` "ICS1000"**
  — gap de catálogo/modelos registrado explicitamente, não preenchido por inferência.
- **Nenhuma `Configuration` composta** com STO, FC, Thermdos, Torre ou Revérberos por
  plausibilidade; o arranjo "450kW 2 fornos + conversor compartilhado" só pode ser registrado como
  arranjo técnico/projeto documentado, não como configuração comercial padrão da linha.
- **Nenhum `Process` HPDC/GDC/LPDC** vinculado sem evidência.

Ver `SOURCE_CONFLICTS.md`, itens 3, 18 e 19, e `TECHNICAL_KNOWLEDGE_BASE.md`, seções 15 e 27–29,
para o detalhe completo.

## 1. Por que mudar

O configurador da Fase 1 é um quiz linear e fechado: 6 perguntas fixas
(`src/data/questions.ts`), estado apenas em memória (ADR 0003), motor de score sobre 17 famílias
fixas (`src/lib/recommender.ts` + `src/data/solutions.ts`), sempre 1 resultado principal + até 3
complementares. A mineração da base técnica em `docs/knowledge-base/` (Fases 2/2B/2C) mostrou que
essas 17 famílias misturam critérios de agrupamento diferentes — processo, metal, tecnologia e
linha completa — sob o mesmo nível de taxonomia (`docs/knowledge-base/TAXONOMY_CANDIDATES.md`,
seções 2–3). O objetivo de produto (ampliar cobertura comercial, qualificar leads, apresentar
tecnologias de forma rica) exige uma experiência de exploração adaptativa, não um formulário
sequencial.

## 2. Princípio da experiência

```
Explorar → Entender → Refinar → Configurar → Comparar → Converter
```

Cinco portas de entrada (`/explorar`): tenho um problema · conheço meu processo · quero explorar
tecnologias · quero uma solução completa · quero comparar com o que uso hoje. Perguntas aparecem
progressivamente, só quando relevantes ao contexto já escolhido — não há sequência universal fixa.

## 3. Modelo de dados

Cinco entidades (`src/types/graph.ts`, ainda não criado — ver status acima):

```
Need → Process → Technology → Equipment → Configuration
```

- **`Need`** — necessidade/dor (reduzir consumo, recuperar metal, automatizar dosagem...).
- **`Process`** — contexto de processo (HPDC, GDC, reciclagem, cobre e ligas...). **Lingotamento
  nunca é `Process` autônomo** — só existe como `stage` dentro de uma `Configuration`.
- **`Technology`** — tecnologia/família de equipamento. Campo `kind: 'portfolio' | 'reference'`
  separa solução Jung-Hormesa de tecnologia de referência/legado/concorrente informada pelo
  usuário. `kind === 'reference'` nunca é recomendada, nunca tem CTA comercial, e nunca é
  nomeada por marca real — sempre "concorrente"/"fabricante concorrente"/"tecnologia
  concorrente".
- **`Equipment`** — modelo/série dentro de uma tecnologia, com perfil de capacidade **contextual**
  (formato livre por tipo de equipamento — kg/h, capacidade de banho, massa por lote etc. —
  nunca uma faixa genérica universal).
- **`Configuration`** — solução completa, composta por `stages[]` ordenados apontando para
  `Equipment`/`Technology` (ex.: Forno Torre → Forno de Espera → Dosagem → Máquina).

Toda afirmação técnica quantitativa (`ComparisonCriterion`, `benefit.kind === 'technical_data'`)
exige `ProvenanceRef` — o schema Zod não valida sem isso. `benefit.kind` é sempre um de
`'technical_data' | 'declared_benefit' | 'commercial_claim'`; a UI nunca apresenta
`commercial_claim` como fato.

**Retrofit/reforma de forno existente não é serviço Jung-Hormesa.** Onde o acervo técnico
descreve modernização, o produto enquadra isso como substituição por equipamento novo ou
integração de equipamento novo à operação existente — nunca como reforma do equipamento atual.
Isso vale também para a pergunta de "situação do projeto do cliente" (Nova instalação / Ampliação
/ Substituição / Modernização / Estudo inicial): a opção "Modernização" nunca deve levar a uma
recomendação de reforma do forno existente.

### Sobre a taxonomia inicial

**As 17 famílias/12 evidências "Forte" atuais não são migradas automaticamente** para o novo
grafo — cristalizar a taxonomia antiga repetiria a mistura de critérios que motivou esta
mudança. A Fundação de Dados (Etapa 1) começa com um número pequeno de casos-piloto,
representativos e tecnicamente bem validados em `docs/knowledge-base/TECHNICAL_KNOWLEDGE_BASE.md`
e `FAMILY_EVIDENCE_MATRIX.md` — suficientes para provar a arquitetura ponta a ponta, não para
cobrir o catálogo inteiro. A lista definitiva de casos-piloto é decidida no início da Etapa 1,
quando autorizada. A taxonomia definitiva é construída progressivamente a partir daí.

## 4. Motor de recomendação

`src/lib/recommender.ts` (determinístico, sem IA, pesos por dimensão — ADR 0002) evolui para
`src/lib/graph-recommender.ts`, com pesos dinâmicos por variável perguntada (em vez da constante
fixa atual `DIMENSION_WEIGHTS` para as 6 perguntas fixas), pontuando `Equipment`/`Configuration`.

**Não há exigência de paridade** entre o motor novo e `recommender.ts` atual — o motor novo pode
divergir da lógica/resultado do quiz antigo, pois é uma evolução de produto, não uma
reimplementação. `recommender.ts` continua funcionando sem alteração para `/diagnostico` e
`/resultado`, com seus próprios testes intactos, enquanto os dois sistemas coexistirem.

Rótulos de confiança da nova UX (sem score numérico visível, mecanismo herdado de
`getMatchLevelLabel`, texto novo):

- **Compatibilidade alta**
- **Compatibilidade provável**
- **Precisa de mais informações**

Estrutura de cada recomendação: **Por que faz sentido** (variáveis compatíveis) · **O que pode
melhorar** (só com base em `technical_data`/`declared_benefit` documentados) · **O que ainda
precisamos saber** (variáveis não respondidas relevantes). Alternativas: 1 recomendada + no
máximo 1 alternativa técnica (trade-off documentado, não só score próximo) + 1 alternativa
condicional apenas se houver regra estruturada documentada — nunca inventada.

## 5. Persistência e navegação

Ver ADR 0004. `exploration-context.tsx` sincroniza contexto técnico (não pessoal) com
`sessionStorage`. Perguntas deixam de ser array fixo e viram por branch/contexto, reaproveitando
o shape atual de `questionSchema`/`QuestionOption` (`src/types/diagnostic.ts`). Porta de entrada
e tecnologia/processo escolhidos refletem na URL (path) para indexação SEO; variáveis finas ficam
em query params ou só no contexto.

## 6. Páginas novas (aditivas)

| Rota | Papel |
|---|---|
| `/explorar` | 5 portas de entrada |
| `/tecnologias`, `/tecnologias/[slug]` | Página rica semi-interativa por tecnologia, com seletor rápido que reage sem navegar |
| `/comparar` | Comparação com equipamento atual do usuário |
| `/configuracoes/[slug]` | Solução completa com etapas (`stages`) clicáveis |

`/diagnostico`, `/resultado`, `/solucoes`, `/solucoes/[slug]` continuam funcionando sem alteração
durante toda a migração. `05_mapa_de_telas.md` é atualizado incrementalmente, a cada rota nova
que entrar em implementação — não de uma vez.

## 7. Fora de escopo desta arquitetura (propositalmente)

- Resolução final da taxonomia (perguntas estruturais abertas em `TAXONOMY_CANDIDATES.md`, seção
  7) — o modelo de dados não depende dessa resolução para começar.
- Redesenho visual dos diagramas — trabalho de conteúdo/design; `Configuration.stages[]` já dá a
  estrutura que qualquer diagrama vai consumir.
- Backend/infra para envio real de lead, GA4/GTM, integração com WordPress e com o projeto
  Indústria BR — autorizados conceitualmente como evolução futura (Etapa 5), não implementados
  nesta arquitetura.
- Comparações quantitativas com tecnologias de referência específicas sem fonte no
  `knowledge-base` (ex.: "forno barril concorrente") — nascem qualitativas/direcionais, apoiadas
  só nos comparativos técnicos já validados (`Comparison Coreless × Channel.pdf`, `Forno de
  Indução vs Combustíveis.docx`), até que material adicional seja levantado.

## 8. Referências

`docs/knowledge-base/TECHNICAL_KNOWLEDGE_BASE.md`, `SOURCE_CONFLICTS.md`,
`FAMILY_EVIDENCE_MATRIX.md`, `MATERIAL_CORPUS_MAP.md`, `TAXONOMY_CANDIDATES.md` ·
`docs/adr/0002-recomendador-deterministico-sem-ia.md` · `docs/adr/0003-sem-persistencia-fase1.md`
· `docs/adr/0004-persistencia-contexto-tecnico.md`.
