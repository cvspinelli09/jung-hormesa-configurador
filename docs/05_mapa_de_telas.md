# 05 — Mapa das Telas

| Rota | Conteúdo | Estados especiais |
|---|---|---|
| `/` | Hero, CTA, explicação do configurador | — |
| `/como-funciona` | Explicação da jornada em passos | — |
| `/diagnostico` | Wizard de 6 etapas | progresso, validação, "ainda não sei" |
| `/resultado` | Solução principal + até 3 complementares + aviso | vazio (sem diagnóstico) |
| `/solucoes` | Catálogo das 17 famílias | — |
| `/solucoes/[slug]` | Detalhe de uma família | not-found (slug inexistente) |
| `/sobre` | Institucional provisório, sem números inventados | — |
| `/contato` | Formulário demonstrativo | confirmação demonstrativa, erro de validação |
| `/politica-de-privacidade` | Texto provisório identificado como inicial | — |
| `not-found` (global) | 404 amigável com link para Home | — |

Cabeçalho (logo em texto "Jung-Hormesa" + navegação responsiva) e rodapé são compartilhados via
`src/app/layout.tsx`.
