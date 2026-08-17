import { describe, expect, it } from 'vitest';

import { torreFmtEquipments } from '@/data/graph/equipments/torre-fmt';
import { torreFmtCapacityMatrix } from '@/data/graph/capacity-matrices/torre-fmt';
import { getTechnologyById } from '@/data/graph';

describe('FMT — regras static/tilting/tapping/side well/transfer pump', () => {
  it('só existem as variantes "tilting" e "static" na matriz', () => {
    const variants = new Set(torreFmtCapacityMatrix.map((option) => option.constructionVariant));
    expect(variants).toEqual(new Set(['tilting', 'static']));
  });

  it('nenhuma combinação inexistente na fonte aparece na matriz (só as 25 documentadas)', () => {
    expect(torreFmtCapacityMatrix).toHaveLength(25);
    const tilting = torreFmtCapacityMatrix.filter((o) => o.constructionVariant === 'tilting');
    const staticVariant = torreFmtCapacityMatrix.filter((o) => o.constructionVariant === 'static');
    expect(tilting).toHaveLength(12);
    expect(staticVariant).toHaveLength(13);
  });

  it('equipamentos tilting só documentam retirada por basculamento, nunca tapping', () => {
    const tiltingEquipments = torreFmtEquipments.filter((eq) => eq.constructionVariant === 'tilting');
    expect(tiltingEquipments.length).toBeGreaterThan(0);
    for (const eq of tiltingEquipments) {
      const dischargeOptions = eq.options.filter((o) => o.kind === 'discharge_method');
      expect(dischargeOptions.every((o) => o.label.toLowerCase().includes('basculamento'))).toBe(true);
    }
  });

  it('tapping system só aparece documentado nos equipamentos static, como opção disponível — não como exclusividade inventada em toda a variante', () => {
    const staticEquipments = torreFmtEquipments.filter((eq) => eq.constructionVariant === 'static');
    expect(staticEquipments.length).toBeGreaterThan(0);
    for (const eq of staticEquipments) {
      const dischargeOptions = eq.options.filter((o) => o.kind === 'discharge_method');
      expect(dischargeOptions.some((o) => o.label.toLowerCase().includes('tapping'))).toBe(true);
    }
  });

  it('transfer pump só é documentada para equipamentos static, e sempre depende de Side Well (requiresOptionId)', () => {
    const pumpOptions = torreFmtEquipments.flatMap((eq) => eq.options).filter((o) => o.id.includes('transfer-pump'));
    expect(pumpOptions.length).toBeGreaterThan(0);
    for (const pump of pumpOptions) {
      expect(pump.compatibleConstructionVariants).toEqual(['static']);
      expect(pump.requiresOptionId).toBe('torre-side-well');
    }
  });

  it('Side Well é opção ao nível de Technology, não restrita a nenhuma variante específica', () => {
    const technology = getTechnologyById('torre-fmt');
    const sideWell = technology?.options.find((o) => o.id === 'torre-side-well');
    expect(sideWell).toBeDefined();
    expect(sideWell?.compatibleConstructionVariants).toEqual([]);
  });

  it('só 6 das 25 combinações da matriz têm equipmentId (ficha técnica comercial completa) — 4 tilting (modelos ativos) + 2 static', () => {
    const withEquipment = torreFmtCapacityMatrix.filter((o) => o.equipmentId);
    expect(withEquipment).toHaveLength(6);
    expect(withEquipment.filter((o) => o.constructionVariant === 'tilting')).toHaveLength(4);
    expect(withEquipment.filter((o) => o.constructionVariant === 'static')).toHaveLength(2);
  });
});
