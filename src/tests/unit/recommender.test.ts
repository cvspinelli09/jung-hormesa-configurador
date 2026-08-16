import { describe, expect, it } from 'vitest';

import { UNKNOWN_VALUE } from '@/data/questions';
import { solutions } from '@/data/solutions';
import { LOW_CONFIDENCE_THRESHOLD, recommend, scoreSolution } from '@/lib/recommender';
import { EMPTY_DIAGNOSTIC_ANSWERS, type DiagnosticAnswers } from '@/types/diagnostic';

function answers(overrides: Partial<DiagnosticAnswers>): DiagnosticAnswers {
  return { ...EMPTY_DIAGNOSTIC_ANSWERS, necessidade: [], ...overrides };
}

describe('recommend', () => {
  it('recomenda Central de fusão para HPDC em alumínio + HPDC', () => {
    const result = recommend(
      answers({ necessidade: ['alimentar-maquinas-fundicao'], metal: 'aluminio', processo: 'hpdc' }),
      solutions
    );
    expect(result.primary?.solution.id).toBe('central-fusao-hpdc');
    expect(result.primary?.matchedDimensions.sort()).toEqual(['metal', 'necessidade', 'processo'].sort());
  });

  it('recomenda Recuperação de escória para escória de alumínio', () => {
    const result = recommend(
      answers({
        necessidade: ['recuperar-metal-escoria'],
        metal: 'aluminio',
        materiaPrima: 'escoria-dross',
        processo: 'recuperacao-escoria',
      }),
      solutions
    );
    expect(result.primary?.solution.id).toBe('recuperacao-escoria');
  });

  it('recomenda Processamento de cavacos', () => {
    const result = recommend(
      answers({ necessidade: ['processar-cavacos'], materiaPrima: 'cavacos', metal: 'aluminio' }),
      solutions
    );
    expect(result.primary?.solution.id).toBe('processamento-cavacos');
  });

  it('recomenda Produção de tarugos', () => {
    const result = recommend(
      answers({ necessidade: ['produzir-tarugos'], processo: 'producao-tarugos', metal: 'aluminio' }),
      solutions
    );
    expect(result.primary?.solution.id).toBe('producao-tarugos');
  });

  it('recomenda Fusão de cobre, bronze e latão para cobre', () => {
    const result = recommend(answers({ necessidade: ['fundir-metal'], metal: 'cobre' }), solutions);
    expect(result.primary?.solution.id).toBe('fusao-cobre-bronze-latao');
  });

  it('recomenda Reforma, retrofit e modernização', () => {
    const result = recommend(answers({ necessidade: ['reformar-equipamento'] }), solutions);
    expect(result.primary?.solution.id).toBe('reforma-retrofit-modernizacao');
    expect(result.primary?.matchedDimensions).toEqual(['necessidade']);
  });

  it('recomenda Laboratórios e pesquisa', () => {
    const result = recommend(
      answers({ necessidade: ['melhorar-qualidade-metal'], processo: 'laboratorio-pesquisa' }),
      solutions
    );
    expect(result.primary?.solution.id).toBe('laboratorios-pesquisa');
  });

  it('"Ainda não sei" nunca soma pontos nem elimina', () => {
    const { score, matchedDimensions } = scoreSolution(
      answers({ necessidade: [UNKNOWN_VALUE], metal: UNKNOWN_VALUE }),
      solutions[0]
    );
    expect(score).toBe(0);
    expect(matchedDimensions).toEqual([]);
  });

  it('capacidade nunca elimina soluções mesmo quando não relacionada', () => {
    const result = recommend(
      answers({ necessidade: ['fundir-metal'], metal: 'cobre', capacidade: 'acima-10-th' }),
      solutions
    );
    // capacidadesRelacionadas está vazio em todas as famílias -> nunca contribui, nunca quebra o fluxo
    expect(result.primary?.matchedDimensions).not.toContain('capacidade');
    expect(result.primary?.solution.id).toBe('fusao-cobre-bronze-latao');
  });

  it('em empate, mantém a ordem de cadastro (determinístico, não aleatório)', () => {
    const result = recommend(answers({ objetivo: 'qualidade-produto' }), solutions);
    expect(result.primary?.score).toBe(7);
    expect(result.primary?.solution.id).toBe('solucoes-lpdc');
    expect(result.complementary.map((m) => m.solution.id)).toEqual([
      'solucoes-gdc',
      'producao-tarugos',
      'fusao-cobre-bronze-latao',
    ]);
  });

  it('sinaliza baixa correspondência quando nada é respondido', () => {
    const result = recommend(answers({}), solutions);
    expect(result.lowConfidence).toBe(true);
    expect(result.primary?.score).toBe(0);
    expect(result.primary?.score).toBeLessThan(LOW_CONFIDENCE_THRESHOLD);
  });

  it('é determinístico: mesma entrada produz sempre a mesma saída', () => {
    const input = answers({ necessidade: ['fundir-metal', 'reciclar-sucata'], metal: 'aluminio' });
    const first = recommend(input, solutions);
    const second = recommend(input, solutions);
    expect(second).toEqual(first);
  });
});
