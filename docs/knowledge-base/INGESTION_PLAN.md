# Plano de extração — base de conhecimento técnica/comercial

> Planejamento de leitura e extração a partir do acervo inventariado em `SOURCE_INVENTORY.md`.
> Nenhuma extração foi executada nesta etapa. Nenhum arquivo do produto (`recommender.ts`,
> `questions.ts`, `solutions.ts`, componentes, páginas) foi alterado.

## 1. Comparação de alto nível: acervo × 17 famílias cadastradas em `solutions.ts`

Esta comparação é **apenas indiciária**, baseada em nomes de pasta/arquivo do inventário — não
em leitura de conteúdo. Serve só para orientar prioridade de leitura, não para confirmar que a
informação existe ou está correta.

| Família em `solutions.ts` | Evidência no acervo (indício por nome) | Cobertura aparente |
|---|---|---|
| `central-fusao-hpdc` | `LAYOUT DOS PROCESSOS\ALUMÍNIO\FUNDIÇÃO SOBRE PRESSÃO.png`; cliente HPDC em `OFERTAS\TEKSID - STELLANTIS` (torre fusora); `FORNO INDUÇÃO`, `CDS` (alimentação de máquinas) | Fragmentada — sem catálogo único "central de fusão para HPDC" |
| `manutencao-dosagem` | `material\DOSADOR FOUNDRY4`, `OFERTAS\DOSADORES FOUNDRY4`, `material\FORNO TORRE` (fusão + manutenção) | Boa — família com catálogo dedicado (Thermdos) |
| `solucoes-lpdc` | `LAYOUT DOS PROCESSOS\ALUMÍNIO\FUNDIÇÃO POR BAIXA PRESSÃO.png`; `SITE CONTICAST HORMESA\...\BAIXA PRESSÃO` | Fraca — só diagramas de layout, sem ficha técnica dedicada identificada |
| `solucoes-gdc` | `LAYOUT DOS PROCESSOS\ALUMÍNIO\FUNDIÇÃO POR GRAVIDADE.png`; `SITE...\GRAVIDADE` | Fraca — mesmo padrão do LPDC |
| `reciclagem-aluminio` | `CONTICAST - HORMESA\` (fluxo completo em imagens), `material\GREENSORT - AL`, `material\Catalogo Sucata Limpa + Reciclagem.pdf`, `material\SIB - PAYBACK`, arquivo solto `Soluções_em_Reciclagem_de_Alumínio_-_Jung-Hormesa.docx` | Forte — maior volume de material dedicado do acervo |
| `recuperacao-escoria` | `OFERTAS\FORNO ROTATIVO RECUPERAÇÃO ESCÓRIA` (66 arquivos, maior subpasta comercial), `ROTARY TRF\` | Forte — mas majoritariamente propostas por cliente, poucos catálogos genéricos confirmados |
| `processamento-cavacos` | `material\CDS\` (Chips Drying System) | Boa — CDS parece ser exatamente esta família |
| `producao-tarugos` | `OFERTAS\TARUGOS` (37), `material\TARUGOS DE AL`, `SITE...\TARUGOS DE ALUMÍNIO` | Forte |
| `producao-lingotes` | `LINGOTERIA\` (3 imagens), `SITE...\LINGOTES DE ALUMÍNIO` | Fraca — pouco material, possível sobreposição/ambiguidade com "Billets Aluminio" (ver seção 4) |
| `fusao-cobre-bronze-latao` | `material\REFINO COBRE`, `LAYOUT DOS PROCESSOS\COBRE E SUAS LIGAS` (14 arq.), propostas de latão em `OFERTAS` raiz | Média |
| `tratamento-qualidade-metal` | Não identificada pasta dedicada; possíveis menções dispersas em catálogos de forno (degasagem/filtragem não confirmadas) | **Não encontrada** — lacuna aparente |
| `transferencia-metal-liquido` | `material\BOMBA TRANSFER METAL`, `OFERTAS\BOMBA TRANSFERENCIA`, `material\Bombas de Transferência de Metal Líquido.pdf` | Forte |
| `controle-fumos-emissoes` | Não identificada pasta dedicada; possível menção tangencial em catálogos de forno rotativo/torre | **Não encontrada** — lacuna aparente |
| `reforma-retrofit-modernizacao` | `material\FORNO INDUÇÃO\Presentation Reduction of Maintenenace Costs...pdf` (tangencial) | Fraca |
| `linhas-completas-turnkey` | `material\HORMESA_2024.pdf`, `JUNG-HORMESA web.pdf` (catálogos institucionais gerais, não um material "turnkey" dedicado) | Fraca/indireta |
| `metais-preciosos-joalheria` | `material\INDUTHERM - METAL CASTING\` (séries AUG, CC-VCC, MC, VC, VTC; catálogo dedicado) | Forte |
| `laboratorios-pesquisa` | Sobreposição com Indutherm (equipamentos de pequena escala); nenhuma pasta específica "laboratório" | Fraca/sobreposta com a família acima |

**Leitura da comparação:** o acervo tem cobertura desigual. `reciclagem-aluminio`,
`recuperacao-escoria`, `producao-tarugos`, `transferencia-metal-liquido`,
`metais-preciosos-joalheria` e `manutencao-dosagem` têm material técnico/comercial identificável
em volume. `tratamento-qualidade-metal` e `controle-fumos-emissoes` não têm pasta ou documento
dedicado localizado nesta etapa — pode existir conteúdo disperso dentro de catálogos maiores
(não verificado), ou pode ser uma lacuna real do acervo.

## 2. Ordem recomendada de leitura

A ordem prioriza (a) material genérico sobre material ligado a cliente específico, (b) técnico
sobre financeiro/administrativo, (c) famílias com maior volume/força de evidência primeiro (para
validar o método antes de investir nas mais fracas).

**Fase A — Catálogos institucionais e de linha (baixo volume, alto retorno)**
1. `material\HORMESA_2024.pdf`, `material\JUNG-HORMESA web.pdf`, `Lâmina_Jung_Hormesa_Final__.pdf`
2. Os 5 PPTX de `material\CATÁLOGOS LINHAS JUNG-HORMESA EM PPTX\`
3. Os PDFs de família na raiz de `material\` (Torre FMT, Espera STO, Revérberos, Combimelter,
   Dosadores Thermdos, Bombas de Transferência, Sucata Limpa + Reciclagem)

**Fase B — Famílias com forte evidência (validar mapeamento por família)**
4. `material\CDS\` → `processamento-cavacos`
5. `material\TARUGOS DE AL\`, cruzar com `SITE...\TARUGOS DE ALUMÍNIO` → `producao-tarugos`
6. `material\BOMBA TRANSFER METAL\` → `transferencia-metal-liquido`
7. `material\INDUTHERM - METAL CASTING\` (todas as séries) → `metais-preciosos-joalheria`
   (e avaliar se parte cabe em `laboratorios-pesquisa`)
8. `material\GREENSORT - AL\`, `CONTICAST - HORMESA\`, `Catalogo Sucata Limpa + Reciclagem.pdf`
   → `reciclagem-aluminio`
9. `ROTARY TRF\`, subpasta técnica de `OFERTAS\FORNO ROTATIVO RECUPERAÇÃO ESCÓRIA` (evitar as
   propostas nominais de cliente) → `recuperacao-escoria`

**Fase C — Diagramas de processo (apoio transversal, não uma família isolada)**
10. `LAYOUT DOS PROCESSOS\` (todas as subpastas por metal) — útil para enriquecer descrições de
    processo em várias famílias (`solucoes-lpdc`, `solucoes-gdc`, `fusao-cobre-bronze-latao`,
    etc.), não para uma família específica

**Fase D — Famílias com evidência fraca (podem exigir busca adicional fora do escopo já
inventariado, ou confirmação de que a lacuna é real)**
11. `material\REFINO COBRE\` → `fusao-cobre-bronze-latao`
12. `material\FORNO INDUÇÃO\` (avaliar se cabe em `central-fusao-hpdc`, `manutencao-dosagem` ou
    é transversal)
13. Buscar indícios de `tratamento-qualidade-metal` e `controle-fumos-emissoes` dentro dos
    catálogos já lidos nas fases A–C antes de concluir que são lacunas
14. `producao-lingotes` — cruzar `LINGOTERIA\` com `Billets Aluminio\` para resolver a ambiguidade
    de nomenclatura (ver seção 4)

**Fase E — Templates genéricos de proposta (tratar com cautela — ver seção 4)**
15. `OFERTAS\OFERTAS RAIZ\` (modelos sem nome de cliente)
16. `OFERTAS\FABRICANTES\` (fichas FMT sem nome de cliente)

**Fora do plano de leitura nesta iniciativa** (confirmado sem relevância técnica/comercial para
o configurador): `RELATORIOS DESPESAS`, `DESPESAS NOTINHAS`, `FINANCEIRO`, `NFS`,
`DOC VILLAVERDE ASSESSORIA COMERCIAL CNPJ`, `CAPEX - OPEX EXEMPLOS`,
`METALURGIA 2025 OUT\INVOICES`, `\passagens e reservas`, `PLANEJ ESTRATÉGICO JUNG-HORMESA`,
`Pre-Engineering - Hormesa - GREEN_files`, propostas nominais de cliente dentro de `OFERTAS`
(exceto para extrair nomenclatura de modelo/código, nunca preço ou dado do cliente).

## 3. Tipos de informação extraível, por classe de documento

| Classe de documento | O que pode ser extraído (quando confirmado no texto) |
|---|---|
| Catálogo institucional (`HORMESA_2024.pdf` etc.) | Lista de famílias/linhas reconhecidas pela própria empresa, texto de posicionamento geral |
| Catálogo de linha (PPTX/PDF por família) | Nome oficial da família, descrição do processo, módulos/etapas, benefícios declarados, metais aplicáveis, público-alvo |
| Ficha técnica / datasheet | Faixas de capacidade, dimensões, potência, consumo — **apenas se explicitamente declarado no documento**, nunca estimado |
| Diagrama de layout/processo | Sequência de etapas do processo, nomenclatura de processo por metal |
| Manual de boas práticas | Contexto de aplicação/processo, riscos e cuidados operacionais |
| Proposta comercial (por cliente) | Nomenclatura de modelo/código (ex.: `FC15010`, `STO1200`, `FCB`) — **não** preço, prazo, nem dado do cliente |
| Planilha de ROI/payback | Não recomendado para o configurador público (dado comparativo/comercial sensível, contexto de negociação específica) |

## 4. Rastreabilidade entre informação extraída e documento-fonte

Proposta para a próxima etapa (ainda não implementada):

- Cada afirmação extraída deve referenciar o **caminho completo do arquivo-fonte** (relativo à
  raiz `HORMESA - JUNG\`) e, quando aplicável, página/slide específico.
- Formato sugerido de citação inline em qualquer markdown de extração futura:
  `[fonte: material/CDS/CHIPS-DRYING-SYSTEM - Flyer_a4_DEFINITIVA.pdf]`.
- Nenhuma informação deve ser resumida sem manter essa referência — se um dado não tiver fonte
  rastreável, não deve ser incluído.
- Documentos que existem em par `.odt`/`.pdf` (mesmo conteúdo, formatos diferentes) devem citar
  o arquivo efetivamente lido, não ambos por padrão.
- Quando duas fontes descreverem o mesmo item de forma diferente (ex.: uma capacidade declarada
  de forma diferente em dois catálogos), a extração deve registrar **ambas as fontes e o
  conflito**, não escolher uma automaticamente — conforme regra do usuário.

## 5. Dificuldades e ambiguidades encontradas nesta etapa

1. **Fabricante vs. parceiro representado vs. cliente não está identificado de forma explícita
   em nenhum documento-índice.** O acervo mistura os três papéis nas mesmas pastas de nível
   superior (`OFERTAS`, `material`). Antes de extrair qualquer atributo de "família", será
   necessário confirmar, por leitura de conteúdo, se FMT, Foundry4/Thermdos, Indutherm,
   GreenSort/Strugal, SIB e Maurizio são produtos vendidos como Jung-Hormesa ou representações de
   terceiros — isso muda como (e se) a informação pode aparecer no configurador público.

2. **Ambiguidade "Tarugos" vs. "Billets".** `producao-tarugos` tem evidência robusta
   (`OFERTAS\TARUGOS`, `material\TARUGOS DE AL`), mas existe também `Billets Aluminio\` isolada
   na raiz — "billet" e "tarugo" podem ser sinônimos (inglês/português) referindo-se ao mesmo
   produto, ou podem ser processos/formatos diferentes. Não resolvido nesta etapa; não deve ser
   presumido.

3. **Possível confusão entre nomenclatura interna de modelo e nome de família do configurador.**
   Os nomes de arquivo em `OFERTAS` usam códigos internos (`FC15010`, `FC-EB`, `FC-HCBG-600`,
   `STO1200`, `FCB`) que não têm correspondência direta e explícita com os nomes das 17 famílias
   em `solutions.ts`. Decodificar esse código (o que cada prefixo/sufixo significa) exigirá
   leitura de conteúdo, não apenas nome de arquivo.

4. **`tratamento-qualidade-metal` e `controle-fumos-emissoes` sem evidência de pasta dedicada.**
   Pode ser lacuna real do acervo (produto/tema não tem material próprio) ou informação diluída
   dentro de catálogos maiores (ex.: um catálogo de forno pode mencionar filtragem/degasagem como
   acessório, sem ter pasta própria). Só será possível confirmar lendo o conteúdo completo dos
   catálogos de família já identificados.

5. **Idioma misto dentro do mesmo tema.** Documentos técnicos sobre a mesma família aparecem em
   português, inglês, espanhol e alemão (ex.: linha Foundry4/Thermdos tem datasheet em alemão).
   Extração precisará decidir se traduz, resume ou cita o idioma original — e marcar a fonte
   original mesmo quando traduzida.

6. **Duplicidade confirmada e cadeias de versão** (detalhado em `SOURCE_INVENTORY.md`, seção 7).
   Ao extrair, usar a versão mais recente identificável e registrar que uma versão anterior foi
   descartada, sem apagar o arquivo original.

7. **Arquivos compactados (`.zip`/`.rar`, 14 arquivos) não foram abertos.** Podem conter
   documentos técnicos relevantes não capturados neste inventário (ex.: `FORNO INDUÇÃO
   HORMESA.zip`, `Fornos Dosadores Thermdos Foundry4.zip`). Avaliar abertura pontual na próxima
   etapa.

8. **Grande volume de imagens (`.jpg`/`.jpeg`/`.png`/`.webp` ≈ 1.089 arquivos, mais da metade do
   acervo) não tem extração de texto planejada nesta fase** — são majoritariamente fotos de
   produto e assets de site, não fonte primária de dado técnico/comercial estruturado. Ficam
   fora do escopo de leitura textual, exceto onde a legenda/nome do arquivo já é a própria
   informação (ex.: diagramas de processo nomeados por etapa em `CONTICAST - HORMESA`).

## 6. Não incluído nesta etapa (por regra explícita)

- Nenhuma leitura de conteúdo completo de PDF/DOCX/XLSX/PPTX foi feita — apenas nomes, tamanhos e
  estrutura de pastas.
- Nenhuma proposta de alteração em `recommender.ts`, `questions.ts` ou `solutions.ts`.
- Nenhuma cópia de arquivo do acervo para dentro do projeto.
- Nenhuma tentativa de preencher as lacunas identificadas (item 5.4) com conhecimento externo.
