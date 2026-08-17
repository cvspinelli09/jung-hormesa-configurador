import { describe, expect, it } from 'vitest';

import { technologyFamilies } from '@/data/technology-families';
import { technologies } from '@/data/graph';

describe('technology-families — allowlist do Beta v1', () => {
  it('não inclui Reciclagem nem Indutherm em nenhuma família', () => {
    const allIds = technologyFamilies.flatMap((family) => family.technologyIds);
    for (const id of allIds) {
      expect(id.toLowerCase()).not.toContain('reciclagem');
      expect(id.toLowerCase()).not.toContain('indutherm');
    }
  });

  it('todo technologyId referenciado existe de fato no grafo', () => {
    const validIds = new Set(technologies.map((tech) => tech.id));
    for (const family of technologyFamilies) {
      for (const id of family.technologyIds) {
        expect(validIds.has(id)).toBe(true);
      }
    }
  });

  it('só a família torre-fmt tem configurador interativo completo', () => {
    const fullConfig = technologyFamilies.filter((family) => family.hasFullInteractiveConfig);
    expect(fullConfig.map((f) => f.slug)).toEqual(['torre-fmt']);
  });

  it('slugs são únicos', () => {
    const slugs = technologyFamilies.map((family) => family.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});
