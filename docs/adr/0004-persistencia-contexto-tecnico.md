# ADR 0004 — Persistência de contexto técnico (sessionStorage, sem PII)

## Status
Aceito. Supera parcialmente a ADR 0003.

## Contexto
A ADR 0003 fixou que nenhuma resposta do diagnóstico seria persistida além da memória da sessão
de navegação (React Context + reducer), justamente para evitar reter dado pessoal sem
necessidade na Fase 1.

O Configurador Adaptativo V1 (ver `docs/12_configurador_adaptativo.md`) introduz uma navegação
não linear, por múltiplas portas de entrada, em que o usuário pode sair de um fluxo de exploração
(ex.: `/explorar`) e entrar em uma página de tecnologia (`/tecnologias/[slug]`) sem perder o que
já informou. Manter tudo apenas em memória de componente (como hoje) quebraria essa experiência a
cada navegação de página inteira no Next.js App Router.

## Decisão
O contexto de exploração (`ExplorationContext`, sucessor de `DiagnosticContext`) passa a
sincronizar com `sessionStorage`:

- **O que é persistido:** exclusivamente contexto técnico de navegação — porta de entrada
  escolhida, necessidade/processo/tecnologia selecionados, metal, matéria-prima/origem da carga,
  capacidade informada, objetivo, equipamento atual declarado (para comparação) e progresso da
  exploração. Nenhum campo de identificação pessoal (nome, e-mail, telefone, empresa, CNPJ) passa
  por este mecanismo.
- **Onde:** `sessionStorage` (não `localStorage`) — o contexto não sobrevive ao fechamento da
  aba/navegador, reduzindo a superfície de retenção de dado.
- **Quando:** hidrata o estado no `mount` do provider; grava a cada mudança de estado relevante.
- **Dado pessoal continua fora deste mecanismo.** O formulário de contato (`contact.ts`,
  `contact-form.tsx`) permanece demonstrativo, sem envio real e sem persistência, até uma decisão
  específica de conversão de lead — que exigirá sua própria ADR, tratando consentimento e LGPD
  antes de qualquer implementação de envio/armazenamento real.

## Consequências
- O usuário pode navegar entre `/explorar`, páginas de tecnologia e (futuramente) comparação sem
  perder contexto já informado, sem exigir cadastro.
- Ao fechar a aba ou navegar em modo anônimo sem `sessionStorage` disponível, o comportamento cai
  de volta ao equivalente da ADR 0003 (sessão perdida) — degradação aceitável, não um erro.
- Esta ADR **não autoriza** persistência de dado pessoal nem envio real de formulário — esses
  itens continuam bloqueados até autorização e ADR específicas, conforme
  `docs/12_configurador_adaptativo.md`, Etapa 0.
