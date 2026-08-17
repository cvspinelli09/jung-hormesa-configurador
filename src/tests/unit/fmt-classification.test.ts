import { describe, expect, it } from 'vitest';

import { classifyFmtCapacity } from '@/features/technology/fmt-classification';

describe('classifyFmtCapacity', () => {
  it('classifica como standard-model quando a necessidade cabe em um dos 4 modelos ativos', () => {
    expect(classifyFmtCapacity({ fusionRateKgH: 750, holdingCapacityKg: 1500 })).toBe('standard-model');
    expect(classifyFmtCapacity({ fusionRateKgH: 1000, holdingCapacityKg: 2000 })).toBe('standard-model');
    expect(classifyFmtCapacity({ fusionRateKgH: 1500, holdingCapacityKg: 3000 })).toBe('standard-model');
    expect(classifyFmtCapacity({ fusionRateKgH: 3000, holdingCapacityKg: 6000 })).toBe('standard-model');
  });

  it('classifica como standard-model quando a necessidade é menor que o menor modelo (ainda cabe nele)', () => {
    expect(classifyFmtCapacity({ fusionRateKgH: 500, holdingCapacityKg: 1000 })).toBe('standard-model');
  });

  it('classifica como special-configuration quando excede o maior modelo ativo (3000/6000) mas está dentro do envelope', () => {
    expect(classifyFmtCapacity({ fusionRateKgH: 3500, holdingCapacityKg: 6000 })).toBe('special-configuration');
    expect(classifyFmtCapacity({ fusionRateKgH: 3000, holdingCapacityKg: 8000 })).toBe('special-configuration');
    expect(classifyFmtCapacity({ fusionRateKgH: 5000, holdingCapacityKg: 20000 })).toBe('special-configuration');
  });

  it('classifica como special-configuration quando há side well de cavacos, mesmo dentro de um modelo padronizado', () => {
    expect(
      classifyFmtCapacity({ fusionRateKgH: 1000, holdingCapacityKg: 2000, chipRateKgH: 500 })
    ).toBe('special-configuration');
  });

  it('classifica como beyond-envelope quando excede fusão máxima (5.000 kg/h)', () => {
    expect(classifyFmtCapacity({ fusionRateKgH: 5001, holdingCapacityKg: 6000 })).toBe('beyond-envelope');
  });

  it('classifica como beyond-envelope quando excede holding máximo (20.000 kg)', () => {
    expect(classifyFmtCapacity({ fusionRateKgH: 3000, holdingCapacityKg: 20001 })).toBe('beyond-envelope');
  });

  it('classifica como beyond-envelope quando excede o side well de cavacos máximo (2.000 kg/h)', () => {
    expect(
      classifyFmtCapacity({ fusionRateKgH: 1000, holdingCapacityKg: 2000, chipRateKgH: 2001 })
    ).toBe('beyond-envelope');
  });

  it('nunca retorna um identificador de modelo novo — só 3 categorias possíveis', () => {
    const results = [
      classifyFmtCapacity({ fusionRateKgH: 750, holdingCapacityKg: 1500 }),
      classifyFmtCapacity({ fusionRateKgH: 4000, holdingCapacityKg: 6000 }),
      classifyFmtCapacity({ fusionRateKgH: 9000, holdingCapacityKg: 6000 }),
    ];
    for (const result of results) {
      expect(['standard-model', 'special-configuration', 'beyond-envelope']).toContain(result);
    }
  });
});
