import { describe, expect, it } from 'vitest';

import {
  comparisonCriteria,
  configurations,
  contextQuestions,
  equipments,
  needs,
  processes,
  technologies,
} from '@/data/graph';
import { fcCrucibleEquipments } from '@/data/graph/equipments/fc-crucible';
import { stoEquipments } from '@/data/graph/equipments/sto';
import { thermdosEquipments } from '@/data/graph/equipments/thermdos';
import { technologiesOnda1 } from '@/data/graph/technologies/onda1';

describe('Fundação de dados — Onda 1 (STO/STOTHERM, FC, Thermdos)', () => {
  it('todos os dados da Onda 1 validam nos schemas do grafo (o import já teria lançado se não validassem)', () => {
    expect(needs.length).toBeGreaterThan(0);
    expect(processes.length).toBeGreaterThan(0);
    expect(technologies.length).toBeGreaterThanOrEqual(3);
    expect(equipments.length).toBeGreaterThan(0);
    expect(configurations.length).toBeGreaterThan(0);
    expect(contextQuestions.length).toBeGreaterThan(0);
    expect(comparisonCriteria).toHaveLength(10);
  });

  it('cadastra exatamente as 3 tecnologias próprias da Onda 1, todas kind="portfolio" (independente de ondas posteriores agregadas em @/data/graph)', () => {
    const ids = technologiesOnda1.map((t) => t.id).sort();
    expect(ids).toEqual(['fc-forno-cadinho', 'sto-stotherm', 'thermdos']);
    expect(technologiesOnda1.every((t) => t.kind === 'portfolio')).toBe(true);
    // As 3 tecnologias da Onda 1 continuam presentes no grafo agregado, sem alteração.
    for (const id of ids) {
      expect(technologies.some((t) => t.id === id)).toBe(true);
    }
  });

  describe('STO / STOTHERM', () => {
    it('cadastra os 5 modelos da tabela STO e os 3 modelos da tabela STOTHERM (8 no total)', () => {
      expect(stoEquipments).toHaveLength(8);
      const stoIds = stoEquipments.map((e) => e.id).sort();
      expect(stoIds).toEqual([
        'sto-1200',
        'sto-2000',
        'sto-3000',
        'sto-500',
        'sto-800',
        'stotherm-1200',
        'stotherm-2000',
        'stotherm-800',
      ]);
    });

    it('relaciona STO e STOTHERM por linhagem (STO = versão brasileira derivada do STOTHERM), não como sinônimos nem famílias independentes', () => {
      const paired: [string, string][] = [
        ['sto-800', 'stotherm-800'],
        ['sto-1200', 'stotherm-1200'],
        ['sto-2000', 'stotherm-2000'],
      ];
      for (const [derivedId, baseId] of paired) {
        const derived = stoEquipments.find((e) => e.id === derivedId);
        expect(derived?.lineage?.derivedFromEquipmentId).toBe(baseId);
        expect(derived?.lineage?.relationType).toBe('adaptacao_regional');
        expect(derived?.lineage?.provenance?.confidence).toBe('human_confirmed');
      }
    });

    it('não infere lineage para modelos sem contraparte documentada na outra tabela (sto-500, sto-3000)', () => {
      const sto500 = stoEquipments.find((e) => e.id === 'sto-500');
      const sto3000 = stoEquipments.find((e) => e.id === 'sto-3000');
      expect(sto500?.lineage).toBeUndefined();
      expect(sto3000?.lineage).toBeUndefined();
    });

    it('preserva a divergência STO×STOTHERM no modelo de 2000 kg como dois registros distintos, sem reconciliar', () => {
      const sto2000 = stoEquipments.find((e) => e.id === 'sto-2000');
      const stotherm2000 = stoEquipments.find((e) => e.id === 'stotherm-2000');
      expect(sto2000).toBeDefined();
      expect(stotherm2000).toBeDefined();

      const consumoSto = sto2000?.capacityProfile.find((v) => v.condition?.includes('consumo'));
      const consumoStotherm = stotherm2000?.capacityProfile.find((v) => v.condition?.includes('consumo'));

      // Os dois valores de consumo coexistem, com unidades literais DIFERENTES da fonte —
      // nenhum dos dois foi normalizado nem escolhido como "correto".
      expect(consumoSto?.value).toBe('16-24');
      expect(consumoSto?.unit).toBe('kW/h');
      expect(consumoStotherm?.value).toBe('10-14');
      expect(consumoStotherm?.unit).toBe('kWh/h');
      expect(consumoSto?.unit).not.toBe(consumoStotherm?.unit);
    });

    it('não afirma "sem perda térmica" nem outras afirmações absolutas em nenhum benefit', () => {
      const stoTechnology = technologies.find((t) => t.id === 'sto-stotherm');
      const forbiddenPhrases = ['sem perda', 'zero oxidação', 'rendimento total', 'sem perda térmica'];
      const allLabels = (stoTechnology?.benefits ?? []).map((b) => b.label.toLowerCase());
      for (const phrase of forbiddenPhrases) {
        expect(allLabels.some((label) => label.includes(phrase))).toBe(false);
      }
    });
  });

  describe('FC (Forno a Cadinho) — família parcialmente documentada', () => {
    it('não cadastra nenhum modelo/equipamento (ausência de dado permanece ausência)', () => {
      expect(fcCrucibleEquipments).toEqual([]);
      expect(equipments.filter((e) => e.technologyId === 'fc-forno-cadinho')).toHaveLength(0);
    });

    it('a Technology FC existe e registra a lacuna de documentação explicitamente (não silenciosamente)', () => {
      const fc = technologies.find((t) => t.id === 'fc-forno-cadinho');
      expect(fc).toBeDefined();
      expect(fc?.dataGaps.length).toBeGreaterThan(0);
      expect(fc?.benefits).toEqual([]);
    });

    it('não tem nenhuma Configuration própria (sem lastro documental de implantação)', () => {
      const fcConfigurations = configurations.filter((c) =>
        c.stages.some((s) => s.technologyId === 'fc-forno-cadinho')
      );
      expect(fcConfigurations).toHaveLength(0);
    });
  });

  describe('Thermdos', () => {
    it('cadastra as 7 variantes documentadas na tabela de capacidades', () => {
      expect(thermdosEquipments).toHaveLength(7);
      expect(thermdosEquipments.map((e) => e.id).sort()).toEqual(
        ['thermdos-1100', 'thermdos-1400', 'thermdos-1800', 'thermdos-2450', 'thermdos-3150', 'thermdos-550', 'thermdos-850']
      );
    });

    it('registra a lacuna entre as "10 variantes" citadas no texto e as 7 detalhadas na tabela', () => {
      const thermdos = technologies.find((t) => t.id === 'thermdos');
      expect(thermdos?.dataGaps.some((gap) => gap.description.includes('10 variantes'))).toBe(true);
    });

    it('preserva a unidade literal "kg/sec." (não normalizada para "kg/s") na capacidade de alimentação', () => {
      const variant550 = thermdosEquipments.find((e) => e.id === 'thermdos-550');
      const feeding = variant550?.capacityProfile.find((v) => v.condition?.includes('alimentação'));
      expect(feeding?.unit).toBe('kg/sec.');
    });

    it('não modela retrofit/modernização como benefício ou serviço de portfólio', () => {
      const thermdos = technologies.find((t) => t.id === 'thermdos');
      const allText = [
        thermdos?.summary ?? '',
        ...(thermdos?.benefits ?? []).map((b) => b.label),
        ...(thermdos?.dataGaps ?? []).map((g) => g.description),
      ]
        .join(' ')
        .toLowerCase();
      expect(allText).not.toContain('retrofit');
      expect(allText).not.toContain('reforma');
    });
  });

  describe('Salvaguarda estrutural — lingotamento nunca é solução/processo autônomo', () => {
    it('nenhum Process, Technology ou Configuration da Onda 1 representa lingotamento como entidade principal', () => {
      const haystacks = [
        ...processes.map((p) => `${p.id} ${p.label}`),
        ...technologies.map((t) => `${t.id} ${t.label}`),
        ...configurations.map((c) => `${c.id} ${c.label}`),
      ]
        .join(' ')
        .toLowerCase();
      expect(haystacks).not.toContain('lingotamento');
    });
  });
});
