# CLAUDE.md — Configurador de Soluções Jung-Hormesa

Guia curto e prático. Para detalhes, ver `docs/` (referenciado seção a seção abaixo).
Regras específicas do framework (Next.js) ficam em [AGENTS.md](AGENTS.md) — leia também.

## Objetivo do produto

Configurador **público** que ajuda visitantes a conhecer famílias de soluções industriais
Jung-Hormesa relacionadas às necessidades do processo deles. Fluxo: Home → diagnóstico público
(6 perguntas, sem login) → resultado personalizado → famílias de soluções relacionadas →
contato opcional. Ver [docs/01_visao_do_produto.md](docs/01_visao_do_produto.md).

## Escopo atual — Fase 1 (em andamento)

Fundação visual e técnica funcional do configurador. **Não avançar para a Fase 2** (sem deploy,
sem domínio de produção, sem envio real de dados). Ver
[docs/02_escopo_mvp.md](docs/02_escopo_mvp.md).

## Comandos

```bash
npm run dev          # servidor de desenvolvimento
npm run build        # build de produção
npm run lint          # ESLint
npm run typecheck     # tsc --noEmit
npm run test           # Vitest (unit + component)
npm run test:e2e       # Playwright (fluxo principal)
npm run format         # Prettier (write)
```

## Estrutura principal

```
src/app/            rotas (App Router)
src/components/      UI compartilhada (inclui shadcn/ui em components/ui)
src/features/        diagnostic, recommendations, solutions, contact
src/content/         textos institucionais/copy
src/data/            perguntas e famílias de soluções (fonte de verdade de conteúdo)
src/lib/             recomendador, analytics no-op, utils
src/types/           tipos + schemas Zod
src/tests/           unit/, component/, e2e/
docs/                documentação ativa da Fase 0/1
docs/archive/phase0-v1/   histórico arquitetural anterior — NUNCA apagar, NUNCA usar como spec ativa
```

## Regras de conteúdo

- Todo texto institucional/copy fica centralizado em `src/content/`, nunca hardcoded dentro de
  componentes.
- Todo dado estruturado (perguntas, famílias de soluções) fica em `src/data/`, validado por
  Zod (`src/types/`).
- Use exatamente os textos provisórios já definidos (título, subtítulo, CTA, aviso de resultado,
  texto de consentimento) — não parafraseie.

## Proibições do MVP (Fase 1)

Sem: login/cadastro/autenticação · banco de dados · Supabase · CRM · oportunidades · aprovação
de engenharia · painel administrativo · IA/LLM · armazenamento de leads · envio real de
formulário/e-mail · upload · geração de PDF · analytics externo (GA, Meta Pixel) · portal do
cliente · cotação · modelos/capacidades técnicas específicas de equipamento · deploy · domínio
oficial.

## Obrigação de não inventar informações técnicas

**Nunca invente**: anos de experiência, número de clientes/países/projetos, capacidades,
consumo de energia, eficiência, rendimento, recuperação metálica, economia percentual, prazos,
preços, especificações de equipamento. Quando o dado não existir na documentação/conteúdo
ativo, deixe o campo fora do texto — não estime, não aproxime.

## Obrigação de preservar o histórico

`docs/archive/phase0-v1/` (quando existir conteúdo histórico) nunca deve ser apagado nem usado
como especificação ativa — é só referência do que foi descartado.

## Critérios de qualidade

`lint`, `typecheck`, `test` e `build` devem passar antes de considerar qualquer entrega
concluída. Diagnóstico de 6 etapas sem dados pessoais; resultado sempre acompanhado do aviso de
recomendação preliminar; recomendador determinístico (sem IA), coberto por testes unitários.
