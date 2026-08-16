# Configurador de Soluções Jung-Hormesa

Configurador público (sem login) que conduz um diagnóstico de 6 etapas e recomenda famílias de
soluções industriais Jung-Hormesa. Ver [CLAUDE.md](CLAUDE.md) para o guia prático e `docs/` para
a documentação completa da Fase 1.

## Executar localmente

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
npm run dev          # servidor de desenvolvimento
npm run build         # build de produção
npm run start          # servidor de produção (após build)
npm run lint            # ESLint
npm run typecheck        # tsc --noEmit
npm run test               # Vitest (unit + component)
npm run test:e2e            # Playwright (fluxo principal, builda e sobe um servidor de produção)
npm run format                # Prettier (write)
```

## Documentação

- [CLAUDE.md](CLAUDE.md) — guia prático para trabalhar neste repositório.
- [docs/02_escopo_mvp.md](docs/02_escopo_mvp.md) — o que está e o que não está na Fase 1.
- [docs/11_criterios_de_aceite.md](docs/11_criterios_de_aceite.md) — checklist de aceite.
- [docs/archive/phase0-v1/](docs/archive/phase0-v1/) — arquitetura anterior, descartada (histórico, não é especificação ativa).
