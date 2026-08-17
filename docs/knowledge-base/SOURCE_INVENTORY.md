# Inventário da fonte — acervo local HORMESA - JUNG

> Levantamento estrutural (não analítico) do acervo local, para planejar uma futura extração de
> conteúdo técnico/comercial para o configurador. Nenhum arquivo da fonte foi alterado, movido,
> renomeado ou copiado para o projeto. Este documento é o único artefato gerado nesta etapa, além
> de `INGESTION_PLAN.md`.

**Data do levantamento:** 2026-08-16
**Caminho raiz da fonte:** `C:\Users\Spinelli\Documents\HORMESA - JUNG`

> Nota: o nome exato da pasta no disco é `HORMESA - JUNG` (com espaços e hífen), diferente de
> `HORMESA-JUNG` mencionado na solicitação. Usei o caminho real confirmado no sistema de arquivos.

## 1. Visão geral

| Métrica | Valor |
|---|---|
| Total de arquivos | **1.890** |
| Total de subpastas | **169** |
| Tamanho total | **≈ 2,14 GB** |

## 2. Arquivos por extensão

| Extensão | Qtde | Natureza provável |
|---|---|---|
| `.jpg` / `.jpeg` | 440 + 155 = 595 | Fotos/imagens de produto, site, viagens |
| `.png` | 398 | Imagens de produto, diagramas, prints de tela |
| `.pdf` | 391 | Catálogos, propostas, fichas técnicas, manuais, notas fiscais |
| `.docx` | 150 | Propostas (fonte editável), relatórios, textos |
| `.webp` | 96 | Imagens do site (Conticast/Wordpress) |
| `.odt` | 74 | Propostas comerciais (formato LibreOffice, predominante em `OFERTAS`) |
| `.xlsx` | 78 | Planilhas financeiras, ROI/payback, comissões, listas |
| `.download` | 27 | Assets brutos de página salva (`Pre-Engineering...GREEN_files`) — não são documentos de conteúdo |
| `.css` | 24 | Assets de página salva (mesmo motivo acima) |
| `.pptx` | 14 | Apresentações comerciais/institucionais e catálogos de linha |
| `.zip` / `.rar` | 14 | Compactados (conteúdo não inventariado nesta etapa) |
| `.json` | 8 | Provavelmente configs de página salva |
| `.ods` / `.xls` / `.xlsm` | 6+4+1 | Planilhas (formatos variados) |
| `.svg` | 2 | Logos vetoriais |
| `.html`, `.txt`, `.csv`, `.docm`, `.dwg`, `.lnk` | 1 cada | Casos isolados |

**Observação:** `.zip`/`.rar` não foram abertos nesta etapa (regra de não analisar profundamente
ainda). Alguns parecem ser cópias comprimidas de pastas já existentes descompactadas (ex.:
`Billets Aluminio.zip` na raiz coexiste com a pasta `Billets Aluminio\`) — possível duplicidade,
não confirmada.

## 3. Estrutura de pastas (nível superior, por volume)

| Pasta (nível 1) | Arquivos (recursivo) | Tamanho | Natureza |
|---|---|---|---|
| `OFERTAS` | 635 | 1.381,5 MB | Propostas comerciais por cliente (fabricante Jung-Hormesa + marcas representadas) |
| `SITE CONTICAST HORMESA` | 498 | 73,6 MB | Assets do site institucional/Wordpress (imagens de produto por categoria) |
| `material` | 303 | 487,9 MB | Catálogos, apresentações e material técnico/comercial genérico (não vinculado a um cliente) |
| `RELATORIOS DESPESAS` | 121 | 19,5 MB | Despesas de viagem — **administrativo, sem relevância técnica** |
| `Pre-Engineering - Hormesa - GREEN_files` | 64 | 1,6 MB | Assets de uma página web salva localmente — **sem relevância de conteúdo** |
| `CONTICAST - HORMESA` | 33 | 9,6 MB | Diagramas de processo de reciclagem de alumínio (imagens de etapas) |
| `LAYOUT DOS PROCESSOS` | 30 | 2,3 MB | Diagramas de layout de processo, organizados por metal |
| `PLANEJ ESTRATÉGICO JUNG-HORMESA` | 23 | 80,2 MB | Planejamento estratégico interno — **baixa relevância técnica, contexto de negócio** |
| `METALURGIA 2025 OUT` | 20 | 17,9 MB | Feira/evento — majoritariamente logístico/financeiro |
| `SOCIOS ESTRATÉGICOS` | 15 | 6,7 MB | Material institucional de parceiros (FMT, Foundry4) |
| `DESPESAS NOTINHAS` | 9 | 4,2 MB | Administrativo — **sem relevância** |
| `Billets Aluminio` | 7 | 5,8 MB | Imagens de produto (billets/tarugos) |
| `ALUMELTER BASCULANTE` | 6 | 0,4 MB | Imagens de produto |
| `COMBIMELTER` | 6 | 0,2 MB | Imagens de produto |
| `CAPEX - OPEX EXEMPLOS` | 6 | 0,9 MB | Estudos de ROI/OPEX por cliente — **comercial, não catálogo genérico** |
| `FINANCEIRO` | 5 | 0,6 MB | Vendas/resultados — **sem relevância técnica** |
| `linkedin` | 4 | 0,5 MB | Material de marketing/redes sociais |
| `LINGOTERIA` | 3 | 0,2 MB | Imagens de produto (lingoteira) |
| `DOC VILLAVERDE ASSESSORIA COMERCIAL CNPJ` | 3 | 0,6 MB | Documentos societários — **sem relevância** |
| `NFS` | 3 | 0,4 MB | Notas fiscais — **sem relevância** |
| `ROTARY TRF` | 3 | 7,6 MB | Sistema de processamento de escória (documento técnico/comercial) |
| `VISITA JUNG` | 2 | 0,1 MB | Registro de viagem — **sem relevância** |
| `CALCULOS R$ TORRE` | 1 | ~0 | Cálculo financeiro pontual |
| `OFERTAS PARA CLIENTES` | 1 | 1,8 MB | Isolado |
| `ALUMELTER` | 0 | — | Pasta vazia (sem arquivos diretos; ver `ALUMELTER BASCULANTE`) |
| *(arquivos soltos na raiz)* | ~90 | — | Mistura de logos, imagens de produto, planilhas comerciais e documentos avulsos (ver seção 6) |

### Estrutura completa de subpastas (árvore, apenas pastas, com contagem de arquivos próprios)

```
ALUMELTER (0)
ALUMELTER BASCULANTE (6)
Billets Aluminio (7)
CALCULOS R$ TORRE (1)
CAPEX - OPEX EXEMPLOS (6)
COMBIMELTER (6)
CONTICAST - HORMESA (33)
DESPESAS NOTINHAS (0)
  VIAGEM À BLUMENAU (9)
DOC VILLAVERDE ASSESSORIA COMERCIAL CNPJ (3)
FINANCEIRO (5)
LAYOUT DOS PROCESSOS (0)
  ALUMÍNIO (9)
  CHUMBO (0)
  COBRE E SUAS LIGAS (14)
  METAIS FERROSOS (1)
  METAIS PRECIOSOS (0)
  ZINCO (6)
LINGOTERIA (3)
linkedin (4)
material (26)
  BOMBA TRANSFER METAL (10)
    T.Master & Sons UK (3)
  CATÁLOGO DE RECAMBIOS (1)
  CATÁLOGOS LINHAS JUNG-HORMESA EM PPTX (5)
  CDS (20)
  DO GONZALO (8)
  DOSADOR FOUNDRY4 (8)
    Fornos Dosadores Thermdos Foundry4 (7)
  FORNO INDUÇÃO (16)
    Beneficios Ambientais (9)
    FORNO INDUÇÃO HORMESA (13)
    imagens (5)
      primeira apresentação (43)
  FORNO TORRE (30)
    750-1500 FMT (8)
  GREENSORT - AL (6)
    equipamentos (18)
      VERMELHO HORMESA (20)
  INDUTHERM - METAL CASTING (15)
    SÉRIE AUG (1)
    SÉRIE CC-VCC (1)
    SÉRIE MC (4)
      Fundição de precisão Série MC (6)
    SÉRIE VC (1)
    SÉRIE VTC (1)
  REFINO COBRE (3)
    COBRE (1)
      RE ELVINBRAS - HORMESA - PLANTA DE RECICLAGEM DE ALUMÍNIO (8)
  SIB - PAYBACK (1)
  TARUGOS DE AL (5)
METALURGIA 2025 OUT (7)
  INVOICES (7)
  passagens e reservas (6)
NFS (3)
OFERTAS (165)
  BARRAS DE AÇO (3)
  BOMBA TRANSFERENCIA (17)
    Tupy (1)
  CBA (22)
    HORCB v1 (4)
    PDFs (0)
      COMERCIAL (9)
      TÉCNICA (6)
    RE SR5019895929 - Fornos e panela de transporte CBA ITP - Round 2 (10)
    Todas ofertas v1 (6)
      v1 - PDFs (0)
        PDF Comercial (6)
        PDF Técnica (6)
        ZIPs (2)
  DA HORMESA (7)
  DELUMA (1)
  DOSADORES FOUNDRY4 (5)
  FABRICANTES (2)
  FORNO INDUÇÃO (5)
    Maurizio (10)
  FORNO ROTATIVO RECUPERAÇÃO ESCÓRIA (26)
    imagens escória Prolind (40)
  FORNOS TORRE FMT HORMESA (9)
  INDUTHERM (9)
  LATINHAS (13)
    material (6)
      Julio - material - logos e imagens (14)
        A Instabilidade do seu Forno não é um problema de Fusão - É um problema de Preparação da Sucata (12)
  OFERTAS RAIZ (11)
  PANELAS ROTATIVA (10)
  RECICLAGEM ALUMINIO (1)
  SIB - CDS (64)
  TABELAS IMPORTAÇÃO (1)
  TARUGOS (0)
    Koprum (27)
      FATURA PROFORMA (2)
      Layout engª linha hcc 2 modulos (8)
  TEKSID - STELLANTIS (28)
    entrega ofertas com documentos (0)
      DOCS origem (5)
      Entrega Comercial (1)
      Entrega Técnica (5)
    FORNO TIPO TORRE 4+15T (9)
      Forno Dividido 15T 1st step (7)
        entrega PDF (4)
    Fwd [EXTERNAL]Re STELLANTIS TEKSID... (0)
    PANELA E TAMPA 2025 (5)
  VETORE 750-1500 FMT (4)
  WEG (10)
    FORNO DOSADOR (2)
  WHB 3T+10T FMT (4)
OFERTAS PARA CLIENTES (1)
PLANEJ ESTRATÉGICO JUNG-HORMESA (15)
  2026 (5)
  DADOS DE IMPORTAÇÕES (2)
  regiões brasil (1)
Pre-Engineering - Hormesa - GREEN_files (64)
RELATORIOS DESPESAS (2)
  03.02 A 08.02 - Blumenau Joinville Interior SC (17)
  06.05 A 09.05 - Minas Gerais (20)
  06.10 a 11.10 - feira Metalurgia 25 (12)
  09.12 A 13.12.24 - Curitiba (15)
  13.05 a 15.05 - Curitba (12)
  14.04 .25 A 17.04.25 - Curitiba (15)
  18.03 A 20.03 - MARILIA - SJRIOPRETO (16)
  26.01 a 28.01 - Joinville (12)
ROTARY TRF (3)
SITE CONTICAST HORMESA (71)
  Modelos Elementor (8)
  PRODUTOS (1)
    IMAGENS (2)
      ACESSORIOS (7)
        PÁGINA ACESSORIOS (117)
      CASTING LINE (6)
        ALUMINIO (0)
          CHAPAS DE ALUMINIO (4)
          LINGOTES DE ALUMÍNIO (7)
          TARUGOS DE ALUMÍNIO (5)
        COBRE (36)
        METAIS PRECIOSOS (12)
          MAQUINA DE PRODUÇÃO CONTÍNUA (3)
        METAL FERROSO (19)
        Nova pasta (0)
        ZINCO (12)
      CHARGING SYSTEM (0)
      CHUMBO (15)
      DECOATING SYSTEM (0)
      FURNACES (14)
        ALTA PRESSÃO (0)
          A CADINHO (7)
          ALUMELTER (7)
          ALUMELTER-K (7)
          CADINHO A GAS (6)
          COMBIMELTER (7)
          DOSADOR (0)
          HOR-SC FUSÃO E MANUT (12)
          REVÉRBEROS (2)
          STOTHERM (7)
          TORRE (2)
        BAIXA PRESSÃO (8)
        GRAVIDADE (8)
        HOMOGENIZAÇÃO (5)
        HORSC (8)
        MEDIA FRQUENCIA (12)
        TESTE SUCATA (4)
        TORRE (36)
        TRF (8)
      SOB PRESSÃO (0)
      SOLUÇÕES (7)
  PROXIMOS EVENTOS (2)
  RECICLAGEM BATERIAS ÁCIDAS (4)
SOCIOS ESTRATÉGICOS (15)
VISITA JUNG (2)
```

A árvore de `SITE CONTICAST HORMESA\PRODUTOS` é, por si só, um indício valioso: reproduz uma
taxonomia de produto por **tipo de forno** (A CADINHO, ALUMELTER, ALUMELTER-K, CADINHO A GAS,
COMBIMELTER, DOSADOR, HOR-SC, REVÉRBEROS, STOTHERM, TORRE) e por **processo/metal**
(BAIXA PRESSÃO, GRAVIDADE, TORRE, TRF, e "CASTING LINE" segmentada por Alumínio/Cobre/Metais
Preciosos/Metal Ferroso/Zinco). É majoritariamente composta de imagens (para o site), não de
texto técnico — mas os nomes das pastas confirmam nomenclatura de produto usada pela empresa.

## 4. Grupos / fabricantes / marcas identificados

Com base em nomes de pasta e de arquivo (não confirmado por leitura de conteúdo completo):

| Marca/Fabricante | Evidência | Papel aparente |
|---|---|---|
| **Jung-Hormesa** | Nome do acervo inteiro, logos, catálogo `HORMESA_2024.pdf`, `JUNG-HORMESA web.pdf` | Fabricante principal (fornos de fusão/espera/dosagem, linha "STO", "TORRE", "COMBIMELTER", "REVÉRBEROS") |
| **FMT** | `material\FORNO TORRE`, `OFERTAS\FORNOS TORRE FMT HORMESA`, `OFERTAS\VETORE 750-1500 FMT`, `OFERTAS\WHB 3T+10T FMT`, `SOCIOS ESTRATÉGICOS` | Marca/parceiro associada a "Fornos Torre" (possivelmente fabricante representado, não confirmado) |
| **Foundry4 / Thermdos** | `material\DOSADOR FOUNDRY4`, `OFERTAS\DOSADORES FOUNDRY4`, datasheets em alemão (`RS_F4_Datenblatt`, recorte de jornal alemão) | Fabricante de fornos dosadores (linha Thermdos), aparenta ser parceiro europeu (Alemanha) |
| **Indutherm** | `material\INDUTHERM - METAL CASTING`, `OFERTAS\INDUTHERM` | Fabricante de fornos de indução para metal casting/joalheria (linhas AUG, CC-VCC, MC, VC, VTC, TF12000) |
| **GreenSort / Strugal** | `material\GREENSORT - AL`, arquivo `10TPH Aluminum profile shredder and sorting line(Strugal)2026.5.20.pdf` | Linha de trituração/separação de sucata de alumínio; "Strugal" citado no nome do arquivo como possível fabricante distinto |
| **SIB** | `OFERTAS\SIB - CDS`, `material\SIB - PAYBACK`, logo "sib-torino" | Parceiro/fabricante (Torino, Itália) ligado ao CDS (Chips Drying System) |
| **Maurizio** | `OFERTAS\FORNO INDUÇÃO\Maurizio`, arquivos "MAURIZIO_ Induction Bronze..." | Fornecedor de fornos de indução para bronze |
| **WEG** | `OFERTAS\WEG` | Fabricante brasileiro de motores/componentes elétricos (fornecedor de peças, não de fornos completos) |
| **Koprum** | `OFERTAS\TARUGOS\Koprum` | Parceiro/fabricante ligado a linha de tarugos |
| **Tupy** | Referências soltas (`OFERTAS\BOMBA TRANSFERENCIA\Tupy`, arquivo solto "tupy 1.png") | Aparenta ser cliente, não fabricante |
| **T.Master & Sons UK** | `material\BOMBA TRANSFER METAL\T.Master & Sons UK` | Fabricante/parceiro de bombas de transferência de metal |
| **CBA, Teksid-Stellantis, SIB-CDS (cliente)** | Subpastas grandes em `OFERTAS` | **Clientes**, não fabricantes — propostas comerciais específicas |

**Ambiguidade a registrar:** o acervo mistura, sem separação clara, (a) produtos fabricados pela
própria Jung-Hormesa, (b) produtos de terceiros que a Jung-Hormesa representa/revende
(Foundry4, Indutherm, GreenSort/Strugal, SIB, Maurizio, T.Master & Sons), e (c) nomes de
clientes atendidos. Isso precisa ser esclarecido antes de qualquer extração de conteúdo — ver
`INGESTION_PLAN.md`, seção de dificuldades.

## 5. Documentos aparentemente mais relevantes (catálogos/técnicos genéricos, não ligados a cliente)

Estes são os candidatos mais fortes por não serem propostas nominais a um cliente específico:

**Catálogos institucionais / linha completa**
- `material\HORMESA_2024.pdf`
- `material\JUNG-HORMESA web.pdf`
- `material\Lâmina_Jung_Hormesa_Final__.pdf`
- `material\CATÁLOGO DE RECAMBIOS\` (catálogo de peças de reposição)

**Catálogos por família (PPTX — parecem ser a versão "oficial" de linha)**
- `material\CATÁLOGOS LINHAS JUNG-HORMESA EM PPTX\Fornos Combimelter Hormesa.pptx`
- `material\CATÁLOGOS LINHAS JUNG-HORMESA EM PPTX\Fornos Dosadores Thermdos Foundry4.pptx`
- `material\CATÁLOGOS LINHAS JUNG-HORMESA EM PPTX\Fornos Espera STO.pptx`
- `material\CATÁLOGOS LINHAS JUNG-HORMESA EM PPTX\Fornos Revérberos.pptx`
- `material\CATÁLOGOS LINHAS JUNG-HORMESA EM PPTX\Fornos Torre FMT.pptx`

**Catálogos/fichas técnicas por família (PDF, na raiz de `material`)**
- `material\Fornos Torre FMT Jung-Hormesa.pdf`
- `material\Fornos Espera STO Jung-Homrmesa.pdf`
- `material\Fornos Revérberos Jung-Hormesa.pdf`
- `material\Fornos COmbimelter Hormesa.pdf`
- `material\Fornos Dosadores Thermdos Foundry4.pdf`
- `material\Bombas de Transferência de Metal Líquido.pdf`
- `material\Catalogo Sucata Limpa + Reciclagem.pdf`
- `material\Forno para manutenção de alumínio - espera - JUNG HORMESA.pdf`

**Documentos de processo/aplicação**
- `material\MANIPULAÇÃO DE METAL NA FUNDIÇÃO A PRESSÃO (INJEÇÃO) DE ALUMÍNIO_ MANUAL DE BOAS PRÁTICAS.pdf`
- `LAYOUT DOS PROCESSOS\ALUMÍNIO\` (contém, por nome de arquivo: fundição por baixa pressão, por gravidade, sob pressão, produção de tarugos/lingotes/chapas/pellets)
- `LAYOUT DOS PROCESSOS\COBRE E SUAS LIGAS\` (14 arquivos, incl. "COPPER-FIRE-REFINING")
- `LAYOUT DOS PROCESSOS\ZINCO\`, `\CHUMBO\`, `\METAIS FERROSOS\`, `\METAIS PRECIOSOS\`
- `ROTARY TRF\Sistema Completo para Processamento de Escória de Alumínio - SEM SAL.pdf` (+ versão `.docx` e versão em inglês)
- `CONTICAST - HORMESA\` (33 imagens numeradas descrevendo etapas de uma linha de reciclagem de alumínio — possível fluxograma completo, mas em formato de imagem, não texto)

**Fichas por família específica**
- `material\FORNO INDUÇÃO\FORNO INDUÇÃO HORMESA.pdf`
- `material\FORNO INDUÇÃO\Comparison Coreless Furnace MF vs Channel Furnace.pdf`
- `material\INDUTHERM - METAL CASTING\Indutherm_Catalogue.pdf` e as fichas por série (AUG, CC-VCC, MC, VC, VTC)
- `material\CDS\CHIPS-DRYING-SYSTEM - Flyer_a4_DEFINITIVA.pdf`
- `material\GREENSORT - AL\10TPH Aluminum profile shredder and sorting line(Strugal)2026.5.20.pdf`
- `material\REFINO COBRE\` (Presentacion HORMESA-COPPER.pdf, HORMESA_PIROREFINACION.pdf, Copper refining.pdf)
- `material\TARUGOS DE AL\Catalogo_Hormesa_Fabricação_Tarugos_Al.pdf`

**Templates genéricos de proposta (sem nome de cliente — potencialmente reutilizáveis como base técnica)**
- `OFERTAS\OFERTAS RAIZ\FC Elétrico basculante hidráulico.odt`
- `OFERTAS\OFERTAS RAIZ\FC Elétrico fixo - Alumínio.odt`
- `OFERTAS\OFERTAS RAIZ\FC HORCB a gás basculante.odt`
- `OFERTAS\OFERTAS RAIZ\Fornos Espera STO.odt` / `Fornos Espera STO - MATERIAL.odt`
- `OFERTAS\OFERTAS RAIZ\FC DUAS BICAS GENERICO.pdf`
- `OFERTAS\OFERTAS RAIZ\OFERTA PADRÃO FOUNDRY4 - HORMESA - DOSADOR 1800KG.docx`
- `OFERTAS\FABRICANTES\AG2511043 FMT 1500-3000 tilting.pdf`, `AG2511044 FMT 3000-6000 tilting.pdf`

**Nota importante:** mesmo os "genéricos" em `OFERTAS` são, estruturalmente, modelos de
**proposta comercial** (podem conter estrutura de preço/condições comerciais). Não confirmei
conteúdo interno; tratar como "possivelmente contém dado comercial sensível" até leitura.

**Fora do escopo técnico/comercial do configurador (não recomendado para extração):**
`RELATORIOS DESPESAS`, `DESPESAS NOTINHAS`, `FINANCEIRO`, `NFS`,
`DOC VILLAVERDE ASSESSORIA COMERCIAL CNPJ`, `CAPEX - OPEX EXEMPLOS` (estudos por cliente),
`METALURGIA 2025 OUT\INVOICES` e `\passagens e reservas`, `PLANEJ ESTRATÉGICO JUNG-HORMESA`
(estratégia interna), `Pre-Engineering - Hormesa - GREEN_files` (assets brutos de página salva).

## 6. Arquivos soltos na raiz do acervo (~90 itens)

A raiz de `HORMESA - JUNG\` tem uma mistura não organizada de: logos (`JUNG LOGO PNG.png`,
`LOGO HORMESA.png`, `logo JUNG FORNOS.svg`), imagens de produto avulsas (ex.: "Fornos Revérberos
2.jpeg", "forno tipo cadinho.png", "horcbg.png"), documentos de mercado/estudo
(`HDPC MARKET ANALYSIS 2026.docx`, `Secondary_Aluminum_Producers_Brasil.xlsx`,
`Referenzliste 2014 -2024...`), planilhas comerciais (`CLIENTES COM NOME DOS DONOS.xlsx`,
`Comparativo fornos jung hormesa - CONSUMO X concorrencia.xlsx`, `ORÇAMENTOS GERADOS 03.06.xlsx`)
e documentos administrativos (`Cláusulas contrato.docx`, `CONTRATO JUNG HORMESA COM VILLAVERDE
ASSESSORIA.pdf`). Não há um padrão de nomenclatura ou subpasta que os organize — cada um precisa
ser avaliado individualmente na próxima etapa.

## 7. Possíveis duplicados / versões diferentes (identificados por nome ou tamanho, sem varredura completa de hash)

**Duplicado confirmado (hash SHA-256 idêntico, verificado nesta etapa):**
- `material\TARUGOS DE AL\Catalogo Sucata + Tarugos.pdf`
- `material\TARUGOS DE AL\Catalogo_Hormesa_Fabricação_Tarugos_Al.pdf`
- → **Mesmo arquivo, dois nomes.** Hash: `28F4C6D0A7133569E0C19FA9F26A77B3E26E1D82CBF4FFB2AD462581B34F583D`.

**Prováveis cadeias de versão (não verificado por hash, apenas por nome — usar a versão mais
recente/alta quando extrair):**
- `material\FORNO INDUÇÃO\Benefícios_Ambientais_dos_Fornos_de_Indução.pdf` vs
  `...- vr2.pdf` (mesma pasta)
- Raiz: `HDPC MARKET ANALYSIS 2026.docx` vs `HDPC MARKET ANALYSIS June 2026.docx` vs
  `HDPC MARKET ANALYSIS June 2026.pdf`
- `OFERTAS\` (cliente LACORE): `...000068.pdf`, `...000068.v1-01.26.pdf`,
  `...000068.v1-07-26.pdf`
- `OFERTAS\` (WEG SC): `...000858.odt/.pdf`, `..._vr2.odt/.pdf`, `..._vr3.odt/.pdf`
- `OFERTAS\` (METTALFLECK): 4 variações do mesmo nome-base (`Rev01`, `v01`, sem sufixo)
- `PLANEJ ESTRATÉGICO...`: `SWOT ANALYSIS - JUNG HORMESA.pdf` vs `...v1.pdf`;
  `STRATEGIC PLANNING - JUNG-HORMESA v01 - 03.2025.pdf` vs `...JUNG-HORMESA.pdf`

**Padrão estrutural, não duplicidade real:** a grande maioria dos arquivos em `OFERTAS` tem par
`.odt` + `.pdf` com o mesmo nome-base — é o mesmo documento em formato editável e exportado, não
uma duplicidade de conteúdo divergente.

Uma varredura completa de hash em todo o acervo não foi feita nesta etapa (custo alto para 1.890
arquivos e fora do objetivo de "não analisar profundamente ainda"); o método acima (hash pontual
em caso suspeito por tamanho idêntico) pode ser repetido sob demanda.

## 8. Idiomas observados (por nome de arquivo e amostragem)

- **Português (BR)** — predominante, praticamente todo `OFERTAS`, grande parte de `material`.
- **Inglês** — presente em material institucional e de parceiros (`Presentation FMT - EN.pdf`,
  `Metal casting_HE-Indutherm_EN26.pdf`, `Foundry4 updates HE (ENG).pdf`, `GreenSort/Strugal`).
- **Espanhol** — presente em `material\DO GONZALO\` (comparativos técnicos) e
  `RECICLAJE DE ALUMINIO Y COBRE.pdf/.pptx`.
- **Alemão** — presente em datasheets da Foundry4/Thermdos (`RS_F4_Datenblatt...`,
  `Thermdos-Dosieroefen.pdf`, recorte de jornal `Wirtschaftsbeilage Mitteldeutsche Zeitung.pdf`).

Nenhum documento foi aberto para confirmar idioma interno além do que o nome do arquivo sugere.
