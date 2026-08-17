# Matriz de evidência por família — Fase 2 (Lote 1) + Fase 2B (Lote 2) + Fase 2C (Lote 3)

> Classificação das 17 famílias cadastradas em `src/data/solutions.ts` quanto à evidência
> encontrada nos documentos lidos até agora (Lote 1: 14 documentos da Fase 1; Lote 2: 13
> documentos da Fase 2B; Lote 3: 11 documentos/imagens da Fase 2C — validação, ver
> `TECHNICAL_KNOWLEDGE_BASE.md` seção "Lote 3"). Isto **substitui, para essas 17 famílias, a
> comparação especulativa de alto nível feita na Fase 1** (`INGESTION_PLAN.md`, seção 1) — mas
> não invalida aquele documento nem `MATERIAL_CORPUS_MAP.md`: famílias marcadas aqui como
> "nenhuma evidência" podem ainda ter material no acervo, em documentos ainda não lidos (ver
> coluna "Próxima fonte candidata").
>
> Nenhuma família teve seu texto ou atributos em `solutions.ts` alterado. Esta matriz é só
> diagnóstico.

## Legenda

- **Forte** — pelo menos um documento descreve a família (ou um equipamento claramente
  pertencente a ela) com identidade, aplicação e ao menos um dado quantitativo.
- **Parcial** — há menção textual explícita e relevante, mas incompleta (só aplicação sem
  capacidade, só um aspecto tangencial, ou evidência dispersa em mais de uma fonte sem ficha
  própria).
- **Nenhuma evidência** — os documentos lidos até agora não mencionam nada atribuível a essa
  família de forma direta.
- **[Lote 2]** marca uma mudança de classificação ocorrida nesta etapa.

---

| Família (`solutions.ts`) | Classificação | Fontes que sustentam |
|---|---|---|
| `central-fusao-hpdc` | **Forte** | Combimelter: título do catálogo é "fundição sobre pressão", "adequado para uso em conjunto com a injetora"; Thermdos: dosadores "para uso em fundição sob pressão", alimentam câmara de enchimento da máquina de fundição |
| `manutencao-dosagem` | **Forte** | Thermdos (tabela completa de 7 modelos, Lote 2 com dados ainda mais detalhados em `Fornos Dosadores Thermdos Foundry4.pdf`); STO (5 modelos); Combimelter (fusão + manutenção na mesma unidade) |
| `solucoes-lpdc` | **Parcial** | Thermdos: fundição sob pressão/gravidade explícitas, mas baixa pressão só citada na seção de Serviços ("conserta... fornos de dosagem e de baixa pressão"); `HORMESA_2024.pdf` lista "low pressure" institucionalmente. **Nenhum documento lido até agora (Lote 1 ou 2) tem ficha técnica dedicada a LPDC** — segue sendo a família com menos avanço entre as duas etapas |
| `solucoes-gdc` | **Forte** | Thermdos: "para uso em fundição sob pressão **e por gravidade**"; `HORMESA_2024.pdf` lista gravity casting institucionalmente |
| `reciclagem-aluminio` | **Forte** | `Catalogo Sucata Limpa + Reciclagem.pdf` (100–5.000 ton/mês); `JUNG-HORMESA web.pdf` (500 kg/h contínuo); **[Lote 2]** `CHIPS-DRYING-SYSTEM Flyer` confirma SIB SRL (Torino) como fabricante do CDS, reforçando a etapa de preparação de sucata desta família com dados de processo (umidade de entrada/saída, dimensão de material) |
| `recuperacao-escoria` | **Forte** | `Catalogo Sucata Limpa + Reciclagem.pdf`: forno rotativo basculante "ideal... for dross recovery"; `HORMESA_2024.pdf` menciona ECCO-SALT |
| `processamento-cavacos` | **Forte** | Torre FMT, Revérbero/HORSC, `Catalogo Sucata Limpa + Reciclagem.pdf` (Lote 1); **[Lote 2]** `CHIPS-DRYING-SYSTEM Flyer` — ficha própria e dedicada do CDS, com fabricante (SIB SRL) e dados quantitativos de processo (dimensão do cavaco, teor de umidade antes/depois: ≤15% → ≤0,05%) |
| `producao-tarugos` | **Parcial [Lote 2]** | Antes: nenhuma evidência. Agora: `TARUGOS DE AL\Catalogo_Hormesa_Fabricação_Tarugos_Al.pdf` — catálogo dedicado e completo (7 módulos, 100–2.000 ton/mês), mas **inteiramente em inglês e usando apenas o termo "billet"**, nunca "tarugo" — segue sem confirmação de equivalência terminológica (`SOURCE_CONFLICTS.md`, item 8). Por isso "Parcial", não "Forte": a evidência técnica é forte, mas a ligação com o nome da família em `solutions.ts` ("Produção de tarugos") não está confirmada por nenhum documento |
| `producao-lingotes` | **Forte** | `HORMESA_2024.pdf` ("Ingots casting – Refining"); `Catalogo Sucata Limpa + Reciclagem.pdf` (máquina de lingotamento multi-metal) |
| `fusao-cobre-bronze-latao` | **Forte** | `Comparison Coreless Furnace MF vs Channel Furnace.pdf` (Lote 2): "leaded and lead free brasses and bronzes", "Cupro-Nickel, Al. bronzes", tabela comparativa completa para latão a 1,5 t/h; `HORMESA_PIROREFINACION.pdf` (Lote 2): pirorrefino de cobre (só cobre). **[Lote 3]** reforçado por `Metal casting_HE-Indutherm_EN26.pdf`: linha MU explicitamente "designed to melt gold and silver alloys and as well as **Aluminium, bronze, brass**"; e `Forno de Indução vs Fornos a combustíveis.docx`: "em fundições de **latão**, os fornos de indução não geram perdas de zinco nem fumos" — quarta fonte independente mencionando bronze/latão nominalmente |
| `tratamento-qualidade-metal` | **Parcial** | Sem mudança de classificação. Thermdos: tecnologia anti-porosidade (recurso opcional); `Catalogo Sucata Limpa + Reciclagem.pdf`: Filter & Degassing System. Continua sem ficha técnica dedicada e isolada |
| `transferencia-metal-liquido` | **Forte** | `Bombas de Transferência de Metal Líquido.pdf` — catálogo dedicado, dados de benefício quantificados |
| `controle-fumos-emissoes` | **Parcial** | `Benefícios_Ambientais_dos_Fornos_de_Indução.pdf` e `CATALOGO INFORMATIVO FMT.pdf` (Lote 2). **[Lote 3]** reforçado por `FORNO INDUÇÃO HORMESA.pdf` (Hormesa inclui de série "cobertura hidráulica com exaustor de fumaça" — dado quantificado: perda de 128kW sem cobertura vs. 75kW com cobertura, forno de aço 1 t/h) e `Forno de Indução vs Fornos a combustíveis.docx` (lista explícita de equipamentos de controle ambiental que a indução evita comprar: "lavadores de gases, filtros de mangas e precipitadores eletrostáticos"). **Continua "Parcial", não "Forte", mesmo após 4 fontes**: em nenhum documento de nenhum lote existe um produto Hormesa **dedicado e autônomo** de tratamento de fumos/emissões — é sempre um acessório (cobertura/exaustor) ou uma consequência da escolha de tecnologia de fusão (indução vs. combustão), nunca um item de catálogo próprio. Ver `TAXONOMY_CANDIDATES.md` para a discussão de se esta família deveria ser um atributo transversal em vez de família própria |
| `reforma-retrofit-modernizacao` | **Forte** | Thermdos, seção "Serviços" — sem mudança de classificação, sem nova fonte no Lote 2 |
| `linhas-completas-turnkey` | **Forte** | `HORMESA_2024.pdf`; `Catalogo Sucata Limpa + Reciclagem.pdf`; **[Lote 2]** reforçado por `Catalogo_Hormesa_Fabricação_Tarugos_Al.pdf`, outra linha completa de 7 módulos |
| `metais-preciosos-joalheria` | **Forte** | `Indutherm_Catalogue.pdf` (Lote 2) — fabricante fundado para "investment casting of precious metals", sediado no centro da joalheria alemã; tabela de seleção lista "Gold, silver, copper, brass, zinc, aluminium... Jewellery"; `METAL CASTING - Série MC/VC.pdf` (Lote 2, classe J). **[Lote 3]** `METAL CASTING - Série VTC.pdf` acrescenta "platina, aços especiais, cobre-berílio... médico (implantes), aeroespacial, engenharia de precisão"; e `Metal casting_HE-Indutherm_EN26.pdf` **valida cruzado 7 de 8 números** dos documentos classe J das Séries MC e VTC (ver `SOURCE_CONFLICTS.md` item 13/15) — a família com evidência mais robusta e mais validada de todo o levantamento |
| `laboratorios-pesquisa` | **Parcial** | `Indutherm_Catalogue.pdf` (Lote 2): **"Metallurgic R & D"** como aplicação-alvo da série VTC; `METAL CASTING - Série MC.pdf` (Lote 2): "Laboratórios odontológicos", "P&D industrial". **[Lote 3]** `METAL CASTING - Série VTC.pdf` reforça com "médico (implantes)" e "engenharia de precisão" como setor de aplicação, e o catálogo primário `Metal casting_HE-Indutherm_EN26.pdf` confirma esse texto (não é invenção do documento classe J). **Ainda "Parcial", não "Forte"**: mesmo com validação de proveniência maior agora, a evidência continua listada como uma aplicação entre várias de uma máquina multiuso (MC/VTC), não uma ficha de produto dedicado a cliente de laboratório |

---

## Resumo por classificação (após Lote 3)

**Forte (12 de 17):** `central-fusao-hpdc`, `manutencao-dosagem`, `solucoes-gdc`,
`reciclagem-aluminio`, `recuperacao-escoria`, `processamento-cavacos`, `producao-lingotes`,
`fusao-cobre-bronze-latao`, `transferencia-metal-liquido`, `reforma-retrofit-modernizacao`,
`linhas-completas-turnkey`, `metais-preciosos-joalheria`.

**Parcial (5 de 17):** `solucoes-lpdc`, `producao-tarugos`, `tratamento-qualidade-metal`,
`controle-fumos-emissoes`, `laboratorios-pesquisa`.

**Nenhuma evidência (0 de 17):** nenhuma família ficou sem qualquer evidência. A mais fraca
remanescente continua sendo `solucoes-lpdc` (parcial, sem ficha técnica dedicada em nenhum dos
~34 documentos lidos até agora, em nenhum dos 3 lotes) — o Lote 3 não investigou esta família
diretamente. `controle-fumos-emissoes` segue "Parcial" mesmo depois de 4 fontes distintas em 2
lotes, porque nunca aparece como produto dedicado, sempre como acessório ou consequência de
escolha de tecnologia — ver `TAXONOMY_CANDIDATES.md` para a discussão sobre se essa família
deveria mudar de natureza (de "família" para "atributo transversal").

---

## Tecnologias/famílias candidatas identificadas no acervo, sem equivalente nas 17 famílias atuais

Registradas aqui sem forçar encaixe em nenhuma família existente, conforme instruído. Nenhuma
proposta de implementação — apenas o registro de que a tecnologia existe no acervo e parece
distinta o suficiente para merecer avaliação própria no futuro.

1. **Atomização de pó metálico** (Indutherm/Blue Power — séries AUG, AUW, AUS, AC) — produção de
   pó metálico a partir de metal líquido, para manufatura aditiva, metalurgia do pó, indústria
   eletrônica. Não é fundição de peça — o produto final é matéria-prima em pó, não um componente
   fundido. Não se encaixa bem em nenhuma das 17 famílias atuais. Ver
   `TECHNICAL_KNOWLEDGE_BASE.md`, seção 13.

2. **Homogeneização de tarugos/billets** (Hormesa, módulo "Homogenizing" do catálogo de billets) —
   tratamento térmico pós-fundição contínua, antes da extrusão. Poderia ser um subitem de
   `producao-tarugos` (se essa família for mantida/renomeada) ou de `tratamento-qualidade-metal`
   — mas trata de uma etapa de processo específica de tarugo/billet, distinta de degasagem/
   filtragem de metal líquido já registrada nessa família. Ver `TECHNICAL_KNOWLEDGE_BASE.md`,
   seção 10, e a tensão registrada com FLEXTREME em `SOURCE_CONFLICTS.md`, item 11.

3. **Trituração e triagem de sucata de alumínio** — **[Lote 3] fabricante confirmado: GreenSort
   Group (Xangai, China)** — "Strugal" era o cliente do orçamento lido, não o fabricante (correção
   de hipótese da Fase 1, ver `SOURCE_CONFLICTS.md` item 16). Processo de 6 estágios detalhado
   (trituração → separação por ar → trommel → separação magnética → corrente de Foucault → raio-X),
   capacidade 10 t/h, lista completa de equipamentos com modelo/potência. Continua sendo avaliada
   como possível subitem/etapa de `reciclagem-aluminio` em vez de família própria — ver
   `TAXONOMY_CANDIDATES.md`.

4. **Fundição contínua de semiacabados** (Indutherm, séries CC/VCC — "para produção de semi-
   finished products: anéis multicoloridos, fios e tubos, tiras/chapas/barras") — sobreposição
   parcial com `producao-tarugos`/`producao-lingotes`, mas com produto final diferente (fio, tubo,
   tira — não tarugo nem lingote) e escala de joalheria/pequenas peças, não industrial pesada.
   Documentos específicos desta série ainda não lidos (`Série CCVCC para semiacabados de produção
   contínua.pdf` — identificado no mapeamento, não lido a fundo).

5. **Pirorrefino de cobre por forno rotativo** (`HORMESA_PIROREFINACION.pdf`) — hoje absorvido
   dentro de `fusao-cobre-bronze-latao`, mas é um processo tecnicamente bem mais específico
   (produção de cobre CDA 102/CDA 110 para fio-máquina) do que "fusão" genérica — poderia
   justificar uma subfamília própria se o produto decidir diferenciar "fusão simples de cobre" de
   "refino de sucata de cobre para grau eletrolítico".

## Próxima fonte candidata por família ainda "Parcial"

| Família | Onde buscar a seguir (identificado em `MATERIAL_CORPUS_MAP.md`, não lido ainda) |
|---|---|
| `solucoes-lpdc` | Nenhuma pasta dedicada identificada em `material\` até agora — pode não existir ficha própria no acervo local; próxima tentativa seria fora de `material\` (ex. `LAYOUT DOS PROCESSOS`, já mapeado na Fase 1 mas fora do escopo desta etapa) |
| `producao-tarugos` | `TARUGOS DE AL\Catalogo Sucata + Tarugos.pdf` (duplicata confirmada, não traria dado novo); buscar em `OFERTAS\TARUGOS\Koprum` (Fase 1, não lido) por eventual uso do termo "tarugo" ligado a "billet" |
| `tratamento-qualidade-metal` | Nenhuma ficha dedicada identificada até agora em `material\` |
| `controle-fumos-emissoes` | Nenhuma ficha dedicada identificada até agora em `material\` — segue sendo a família mais fraca em termos de produto próprio |
| `laboratorios-pesquisa` | `INDUTHERM - METAL CASTING\METAL CASTING - Série VTC.pdf` (ligas difíceis/alta temperatura, citada como nível 2 na "lógica geral das máquinas") e `Metal casting_HE-Indutherm_EN26.pdf` (fonte primária em inglês, não lida) |
