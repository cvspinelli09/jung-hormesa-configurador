# 02 — Escopo do MVP (Fase 1)

## Autorizado nesta fase

Uma única aplicação Next.js (App Router, TypeScript estrito, Tailwind, shadcn/ui mínimo, React
Hook Form, Zod, Vitest, React Testing Library, Playwright, ESLint, Prettier). 9 páginas públicas
(ver `05_mapa_de_telas.md`), diagnóstico de 6 etapas (`06_arvore_de_diagnostico.md`), recomendador
determinístico local (`09_recomendador.md`), formulário de contato demonstrativo (sem envio
real).

## Fora de escopo nesta fase

Login/cadastro/autenticação · banco de dados · Supabase/PostgreSQL · CRM/oportunidades ·
aprovação de engenharia · painel administrativo · IA/API de LLM · armazenamento de leads · envio
real de formulário/e-mail · upload · geração de PDF · analytics externo (GA, Meta Pixel) ·
monorepo/microsserviços/infraestrutura distribuída · deploy · domínio de produção.

## Fases seguintes (não iniciar agora)

- Fase 2: arquitetura aprovada em `12_configurador_adaptativo.md` (Configurador Adaptativo V1) —
  experiência de exploração não linear, motor de recomendação generalizado, páginas de tecnologia
  semi-interativas. Implementação de código aguarda autorização explícita, etapa por etapa,
  começando pela Fundação de Dados.
- Fase 2+: integrações reais (envio de formulário, armazenamento de lead, GA4/GTM, CRM) —
  autorizadas conceitualmente dentro da Fase 2, mas com implementação adiada até a experiência
  adaptativa principal estar validada (ver `12_configurador_adaptativo.md`, Etapa 0).

## Critérios de aceite

Ver `11_criterios_de_aceite.md` (checklist completo).
