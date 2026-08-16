# ADR 0001 — Aplicação única Next.js (App Router), sem monorepo

## Status
Aceito.

## Contexto
A primeira arquitetura (arquivada em `docs/archive/phase0-v1`) era complexa (CRM, auth,
Supabase, multi-serviço). A Fase 1 exige apenas um configurador público simples.

## Decisão
Uma única aplicação Next.js na raiz do repositório, App Router, TypeScript estrito, Tailwind
CSS, shadcn/ui mínimo. Sem monorepo, sem múltiplas aplicações, sem microsserviços.

## Consequências
Deploy e manutenção simples; todo o código de produto vive em `src/`. Se uma necessidade real
de separação (ex.: painel administrativo futuro) surgir, isso é decisão de uma fase posterior,
não desta.
