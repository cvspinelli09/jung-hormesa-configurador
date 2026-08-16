# ADR 0003 — Sem persistência permanente na Fase 1

## Status
Aceito.

## Contexto
O configurador não exige login e não deve reter dados pessoais nesta fase. O formulário de
contato é demonstrativo.

## Decisão
Respostas do diagnóstico ficam apenas em estado de memória (React Context + reducer) durante a
navegação. Nenhum banco de dados, nenhum `localStorage` permanente, nenhuma chamada de API para
persistir dados de visitante. O envio do formulário de contato exibe uma confirmação
demonstrativa e não transmite dados a lugar nenhum.

## Consequências
Ao atualizar a página (F5), o progresso do diagnóstico pode se perder — aceitável para a Fase 1.
Se a Fase 2 decidir persistir estado entre sessões, isso exige uma nova ADR e avaliação de
privacidade (LGPD).
