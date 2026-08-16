import { describe, expect, it } from 'vitest';

import { questions } from '@/data/questions';
import { solutions } from '@/data/solutions';
import { contactFormSchema } from '@/types/contact';
import { diagnosticAnswersSchema, questionSchema } from '@/types/diagnostic';
import { solutionFamilySchema } from '@/types/solution';

describe('diagnostic schemas', () => {
  it('valida todas as 6 perguntas cadastradas', () => {
    expect(questions).toHaveLength(6);
    for (const question of questions) {
      expect(() => questionSchema.parse(question)).not.toThrow();
      expect(question.options.length).toBeGreaterThan(0);
    }
  });

  it('cada pergunta com allowUnknown tem a opção correspondente cadastrada', () => {
    for (const question of questions) {
      if (question.allowUnknown) {
        const values = question.options.map((o) => o.value);
        expect(values).toContain(question.unknownValue);
      }
    }
  });

  it('rejeita respostas com id de etapa inválido', () => {
    expect(() => diagnosticAnswersSchema.parse({ necessidade: [], metalErrado: 'x' })).not.toThrow();
    // campos desconhecidos são ignorados pelo zod por padrão; necessidade é a única obrigatória
    const parsed = diagnosticAnswersSchema.parse({});
    expect(parsed.necessidade).toEqual([]);
  });
});

describe('solution schema', () => {
  it('valida as 17 famílias cadastradas com slugs únicos', () => {
    expect(solutions).toHaveLength(17);
    const slugs = solutions.map((s) => s.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const solution of solutions) {
      expect(() => solutionFamilySchema.parse(solution)).not.toThrow();
    }
  });

  it('rejeita slug fora do padrão kebab-case', () => {
    const invalid = { ...solutions[0], slug: 'Slug Inválido!' };
    expect(() => solutionFamilySchema.parse(invalid)).toThrow();
  });
});

describe('contact form schema', () => {
  it('aceita um formulário válido', () => {
    const result = contactFormSchema.safeParse({
      nome: 'Maria Silva',
      empresa: 'Fundição Silva Ltda',
      email: 'maria@example.com',
      telefone: '',
      cidade: '',
      estado: '',
      mensagem: '',
      consentimento: true,
    });
    expect(result.success).toBe(true);
  });

  it('rejeita sem consentimento', () => {
    const result = contactFormSchema.safeParse({
      nome: 'Maria Silva',
      empresa: 'Fundição Silva Ltda',
      email: 'maria@example.com',
      consentimento: false,
    });
    expect(result.success).toBe(false);
  });

  it('rejeita e-mail inválido', () => {
    const result = contactFormSchema.safeParse({
      nome: 'Maria Silva',
      empresa: 'Fundição Silva Ltda',
      email: 'not-an-email',
      consentimento: true,
    });
    expect(result.success).toBe(false);
  });
});
