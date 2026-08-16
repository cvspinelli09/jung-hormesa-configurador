# 04 — Jornada do Visitante

```
/  (Home)
 └─ CTA "Encontrar soluções" ──▶ /diagnostico
                                    │
                          6 etapas (avançar/voltar/editar)
                                    │
                                    ▼
                              /resultado
                        (sem diagnóstico → estado vazio
                         com botão para iniciar)
                          │            │
             solução principal    até 3 complementares
                          │            │
                          ▼            ▼
                 /solucoes/[slug]  /solucoes/[slug]
                          │
                 botão "voltar ao resultado"
                          │
                          ▼
                      /contato
              (formulário demonstrativo,
               resumo automático do diagnóstico)
```

Páginas de apoio, acessíveis a qualquer momento pelo cabeçalho/rodapé: `/como-funciona`,
`/solucoes` (catálogo completo), `/sobre`, `/politica-de-privacidade`.

Nenhum dado pessoal é pedido antes de `/resultado` estar visível. O visitante pode reiniciar o
diagnóstico a qualquer momento.
