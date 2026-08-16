# 07 — Estrutura da Página de Resultado

## Exibir

- Resumo das seis respostas (com link "alterar respostas" por item).
- Solução principal (maior pontuação).
- Até três soluções complementares.
- Nível de correspondência apresentado de forma amigável (ex.: rótulo qualitativo derivado da
  pontuação — não um número técnico de engenharia).
- Motivos da seleção (apenas dimensões que de fato coincidiram — ver `09_recomendador.md`).
- Fluxo preliminar da família de solução.
- Módulos/tecnologias relacionadas (texto da família, sem inventar modelos).
- Benefícios não quantitativos.
- Informações adicionais necessárias (quando a família sinalizar).
- Aviso obrigatório (verbatim, sempre visível):
  > "As sugestões apresentadas são preliminares. A configuração final depende da análise das
  > condições específicas do processo, da matéria-prima, da capacidade e da infraestrutura
  > disponível."
- Botões: alterar respostas · reiniciar · ver solução · falar com a equipe (→ `/contato`).

## Nunca exibir

Solução "aprovada" · modelo ideal · economia garantida · preço · prazo · capacidade confirmada ·
resultado técnico definitivo.

## Estado vazio

Acesso direto a `/resultado` sem diagnóstico em andamento → tela amigável com explicação curta
e botão "Iniciar diagnóstico" (→ `/diagnostico`).
