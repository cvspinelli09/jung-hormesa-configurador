import { describe, expect, it } from 'vitest';

import { applicationCompatibilityLevel } from '@/features/technology/compatibility';

describe('compatibilidade da aplicação — AJUSTE 2', () => {
  it('é sempre "precisa de mais informações", já que o Beta não coleta dados do processo do cliente', () => {
    expect(applicationCompatibilityLevel()).toBe('needMoreInfo');
  });
});
