# 09 — Recomendador

Motor **local, puro e determinístico** (`src/lib/recommender.ts`). Sem IA, sem chamada externa.

## Pesos

| Dimensão | Peso |
|---|---|
| Necessidade | 35 |
| Metal | 25 |
| Processo | 20 |
| Matéria-prima | 10 |
| Objetivo/problema | 7 |
| Capacidade | 3 |

## Algoritmo

1. Para cada família de solução, comparar as respostas do visitante com as relações cadastradas
   (`necessidadesRelacionadas`, `metaisRelacionados`, etc.).
2. Somar os pesos das dimensões que coincidirem; registrar quais dimensões coincidiram.
3. Ordenar por pontuação, decrescente.
4. Critério de desempate **estável e previsível**: em pontuação igual, mantém a ordem de
   cadastro das famílias em `src/data/solutions.ts` (ordem de array, nunca aleatório).
5. Retornar a solução de maior pontuação como principal e até 3 seguintes como complementares.
6. Explicações do resultado nascem **só** das dimensões que coincidiram — nunca texto genérico
   ou inventado.
7. "Ainda não sei" em qualquer etapa não participa da pontuação (nem soma, nem elimina).
8. Capacidade nunca elimina — soma no máximo 3 pontos, é a dimensão de menor peso.
9. Quando a maior pontuação for baixa (abaixo de um limiar definido no código, ver constante
   `LOW_CONFIDENCE_THRESHOLD`), marcar `lowConfidence: true` — a página de resultado então
   mostra famílias amplas e reforça a chamada para contato.

## Compatibilidades amplas iniciais (seed de `src/data/solutions.ts`)

- HPDC → Central de fusão para HPDC + Manutenção e dosagem
- LPDC → Soluções para LPDC
- GDC → Soluções para GDC
- Alumínio + escória → Recuperação de escória
- Cavacos → Processamento de cavacos
- Produção de tarugos → Produção de tarugos
- Produção de lingotes → Produção de lingotes
- Cobre, bronze ou latão → Fusão de cobre, bronze e latão
- Emissão de fumos → Controle de fumos e emissões
- Reforma ou modernização → Reforma, retrofit e modernização
- Linha completa → Linhas completas e projetos turnkey
- Ouro, prata, platina ou joalheria → Metais preciosos e joalheria
- Laboratório ou pesquisa → Laboratórios e pesquisa

Nenhuma compatibilidade técnica além destas deve ser adicionada sem fonte documental — isso é
regra de produto, não só de implementação.

## Cobertura de testes (`src/tests/unit/recommender.test.ts`)

HPDC com alumínio · escória de alumínio · cavacos · tarugos · cobre · retrofit · laboratório ·
respostas "Ainda não sei" · empate · ausência de correspondência forte (low confidence) ·
determinismo (mesma entrada → mesma saída, sempre).
