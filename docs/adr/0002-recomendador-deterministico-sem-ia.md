# ADR 0002 — Recomendador determinístico, sem IA

## Status
Aceito.

## Contexto
Uma recomendação pública precisa ser explicável, reproduzível e auditável, e não pode
inventar compatibilidades técnicas.

## Decisão
Motor de regras local, puro, baseado em soma de pesos por dimensão coincidente
(`src/lib/recommender.ts`), sem chamada a modelo de linguagem ou serviço externo. Ver
`09_recomendador.md` para pesos e algoritmo.

## Consequências
Resultado 100% testável com Vitest (mesma entrada sempre produz a mesma saída). Qualquer nova
compatibilidade exige alteração explícita nos dados (`src/data/solutions.ts`), nunca inferência
automática.
