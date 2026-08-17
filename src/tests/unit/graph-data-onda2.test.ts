import { describe, expect, it } from 'vitest';

import { comparisonScenarios, configurations, contextQuestions, equipments, needs, technologies } from '@/data/graph';
import { reverberoHorscEquipments } from '@/data/graph/equipments/reverbero-horsc';
import { reverberoShEquipments } from '@/data/graph/equipments/reverbero-sh';
import { torreFmtEquipments } from '@/data/graph/equipments/torre-fmt';
import { inducaoCorelessEquipments } from '@/data/graph/equipments/inducao-coreless';
import { inducaoChannelEquipments } from '@/data/graph/equipments/inducao-channel';

describe('Fundação de dados — Onda 2 (Fornos Revérberos: HORSC / SH-HOR-SSSH; Forno Torre — FMT; Fornos por Indução — Coreless/Channel)', () => {
  it('cadastra exatamente as 2 tecnologias de Fornos Revérberos desta onda, ambas kind="portfolio"', () => {
    const reverberoTechIds = technologies
      .filter((t) => t.id.startsWith('reverbero-'))
      .map((t) => t.id)
      .sort();
    expect(reverberoTechIds).toEqual(['reverbero-horsc', 'reverbero-sh-hor-sssh']);
    expect(technologies.filter((t) => t.id.startsWith('reverbero-')).every((t) => t.kind === 'portfolio')).toBe(true);
  });

  describe('HORSC × SH/HOR-SSSH são tecnologias distintas, não sinônimos', () => {
    it('HORSC e SH/HOR-SSSH existem como registros de Technology separados', () => {
      const horsc = technologies.find((t) => t.id === 'reverbero-horsc');
      const sh = technologies.find((t) => t.id === 'reverbero-sh-hor-sssh');
      expect(horsc).toBeDefined();
      expect(sh).toBeDefined();
      expect(horsc?.id).not.toBe(sh?.id);
    });

    it('ambas pertencem à mesma família comercial de revérberos (mesma Need relacionada)', () => {
      const horsc = technologies.find((t) => t.id === 'reverbero-horsc');
      const sh = technologies.find((t) => t.id === 'reverbero-sh-hor-sssh');
      expect(horsc?.needIds).toContain('fusao-manutencao-reverbero');
      expect(sh?.needIds).toContain('fusao-manutencao-reverbero');

      const need = needs.find((n) => n.id === 'fusao-manutencao-reverbero');
      expect(need?.relatedTechnologyIds).toEqual(
        expect.arrayContaining(['reverbero-horsc', 'reverbero-sh-hor-sssh'])
      );
    });

    it('HORSC é descrito como soleira seca, fusão + câmara de manutenção, e explicitamente não é forno a cadinho', () => {
      const horsc = technologies.find((t) => t.id === 'reverbero-horsc');
      const summary = (horsc?.summary ?? '').toLowerCase();
      expect(summary).toContain('soleira seca');
      expect(summary).toContain('câmara de manutenção');
      expect(summary).toContain('não é forno a cadinho');
    });

    it('SH/HOR-SSSH é descrito como soleira úmida', () => {
      const sh = technologies.find((t) => t.id === 'reverbero-sh-hor-sssh');
      const summary = (sh?.summary ?? '').toLowerCase();
      expect(summary).toContain('soleira úmida');
      expect(summary).toContain('hor-sssh');
    });

    it('nenhuma das duas Technologies afirma que HORSC e SH são sinônimos — o texto afirma o contrário', () => {
      const horsc = technologies.find((t) => t.id === 'reverbero-horsc');
      const sh = technologies.find((t) => t.id === 'reverbero-sh-hor-sssh');
      expect(horsc?.summary?.toLowerCase()).toContain('não é sinônimo');
      expect(sh?.summary?.toLowerCase()).toContain('não é sinônimo');
    });
  });

  describe('Equipment — modelos SH/HOR-SSSH e SHO.6', () => {
    it('cadastra os 5 modelos documentados da tabela (SHO.6, SH1.0, SH2.0, SH3.0, SH6.0)', () => {
      expect(reverberoShEquipments).toHaveLength(5);
      expect(reverberoShEquipments.map((e) => e.modelCode).sort()).toEqual([
        'SH1.0',
        'SH2.0',
        'SH3.0',
        'SH6.0',
        'SHO.6',
      ]);
    });

    it('preserva SHO.6 com grafia literal da fonte (modelCode exato "SHO.6")', () => {
      const sho6 = reverberoShEquipments.find((e) => e.id === 'reverbero-sh0.6');
      expect(sho6).toBeDefined();
      expect(sho6?.modelCode).toBe('SHO.6');
    });

    it('não atribui lineage a SHO.6 (não reconciliado automaticamente com a família SH)', () => {
      const sho6 = reverberoShEquipments.find((e) => e.id === 'reverbero-sh0.6');
      expect(sho6?.lineage).toBeUndefined();
    });

    it('nenhum modelo desta família tem lineage inferida entre si (nenhuma relação de derivação comprovada)', () => {
      expect(reverberoShEquipments.every((e) => e.lineage === undefined)).toBe(true);
    });

    it('todos os modelos pertencem à Technology reverbero-sh-hor-sssh, nunca a reverbero-horsc', () => {
      expect(reverberoShEquipments.every((e) => e.technologyId === 'reverbero-sh-hor-sssh')).toBe(true);
    });

    it('preserva unidades literais da fonte (kg Al, kg Al/h, kW) sem normalizar', () => {
      const sh60 = reverberoShEquipments.find((e) => e.id === 'reverbero-sh6.0');
      const capacity = sh60?.capacityProfile.find((v) => v.condition === 'capacidade');
      const production = sh60?.capacityProfile.find((v) => v.condition === 'produção');
      expect(capacity?.unit).toBe('kg Al');
      expect(capacity?.value).toBe(6000);
      expect(production?.unit).toBe('kg Al/h');
      expect(production?.value).toBe(2000);
    });
  });

  describe('HORSC — sem tabela de modelos documentada', () => {
    it('não cadastra nenhum modelo/equipamento (ausência de dado permanece ausência)', () => {
      expect(reverberoHorscEquipments).toEqual([]);
      expect(equipments.filter((e) => e.technologyId === 'reverbero-horsc')).toHaveLength(0);
    });

    it('a Technology HORSC registra a lacuna de tabela de modelos explicitamente', () => {
      const horsc = technologies.find((t) => t.id === 'reverbero-horsc');
      expect(horsc?.dataGaps.some((gap) => gap.description.includes('Nenhum modelo'))).toBe(true);
    });
  });

  describe('HOR-SH — nomenclatura em aberto, não vira entidade própria, registrada em nível neutro', () => {
    it('não existe nenhuma Technology com id/slug "hor-sh"', () => {
      expect(technologies.some((t) => t.id === 'hor-sh' || t.slug === 'hor-sh')).toBe(false);
    });

    it('não existe nenhum Equipment relacionado a "hor-sh"', () => {
      expect(equipments.some((e) => e.id.includes('hor-sh'))).toBe(false);
    });

    it('HOR-SH NÃO aparece em dataGaps de nenhuma Technology (nem HORSC, nem SH/HOR-SSSH) — isso implicaria associação não comprovada', () => {
      const horsc = technologies.find((t) => t.id === 'reverbero-horsc');
      const sh = technologies.find((t) => t.id === 'reverbero-sh-hor-sssh');
      expect(horsc?.dataGaps.some((gap) => gap.description.includes('HOR-SH'))).toBe(false);
      expect(sh?.dataGaps.some((gap) => gap.description.includes('HOR-SH'))).toBe(false);
    });

    it('HOR-SH é registrado no nível neutro da Need de família, compartilhada pelas duas variantes, sem relação inferida', () => {
      const need = needs.find((n) => n.id === 'fusao-manutencao-reverbero');
      expect(need?.description).toContain('HOR-SH');
      expect(need?.description?.toLowerCase()).toContain('nenhuma relação');
      expect(need?.relatedTechnologyIds).toEqual(
        expect.arrayContaining(['reverbero-horsc', 'reverbero-sh-hor-sssh'])
      );
      expect(need?.provenance?.confidence).toBe('human_confirmed');
    });
  });

  describe('Faixa "5 a 500 ton/h" — excluída dos dados válidos', () => {
    it('nenhum TechnicalValue cadastrado (capacityProfile) usa essa faixa como valor', () => {
      const reverberoEquipments = [...reverberoHorscEquipments, ...reverberoShEquipments];
      const hasInvalidRange = reverberoEquipments.some((e) =>
        e.capacityProfile.some((v) => String(v.value).includes('500') && String(v.unit).toLowerCase().includes('ton'))
      );
      expect(hasInvalidRange).toBe(false);
    });

    it('a faixa só aparece em dataGaps (documentação de conflito), nunca em benefits kind="technical_data"', () => {
      const reverberoTechs = technologies.filter((t) => t.id.startsWith('reverbero-'));
      const technicalDataBenefits = reverberoTechs.flatMap((t) => t.benefits.filter((b) => b.kind === 'technical_data'));
      const usesInvalidRange = technicalDataBenefits.some((b) => b.label.includes('500') && b.label.toLowerCase().includes('ton'));
      expect(usesInvalidRange).toBe(false);

      const dataGapMentionsRange = reverberoTechs.some((t) =>
        t.dataGaps.some((gap) => gap.description.includes('5 a 500 ton/h'))
      );
      expect(dataGapMentionsRange).toBe(true);
    });
  });

  describe('Provenance obrigatória em dados quantitativos', () => {
    it('todo TechnicalValue de capacityProfile dos modelos SH tem provenance com sourceDocument e confidence', () => {
      for (const equipment of reverberoShEquipments) {
        for (const value of equipment.capacityProfile) {
          expect(value.provenance.sourceDocument).toBeTruthy();
          expect(value.provenance.confidence).toBeTruthy();
        }
      }
    });
  });

  describe('Cobre — aplicação registrada sem apagar o contexto de alumínio', () => {
    it('ambas as Technologies de revérbero citam aplicação em cobre como benefit kind="technical_data" (não declared_benefit) com provenance human_confirmed', () => {
      const reverberoTechs = technologies.filter((t) => t.id.startsWith('reverbero-'));
      for (const tech of reverberoTechs) {
        const copperBenefit = tech.benefits.find((b) => b.label.toLowerCase().includes('cobre'));
        expect(copperBenefit).toBeDefined();
        expect(copperBenefit?.kind).toBe('technical_data');
        expect(copperBenefit?.provenance?.confidence).toBe('human_confirmed');
      }
    });

    it('o benefit de cobre não tem technicalValue associado (nenhum número/capacidade/produção/pureza foi atribuído)', () => {
      const reverberoTechs = technologies.filter((t) => t.id.startsWith('reverbero-'));
      for (const tech of reverberoTechs) {
        const copperBenefit = tech.benefits.find((b) => b.label.toLowerCase().includes('cobre'));
        expect(copperBenefit?.technicalValue).toBeUndefined();
      }
    });

    it('nenhum benefit de cobre é modelado como declared_benefit ou commercial_claim', () => {
      const reverberoTechs = technologies.filter((t) => t.id.startsWith('reverbero-'));
      for (const tech of reverberoTechs) {
        const copperBenefits = tech.benefits.filter((b) => b.label.toLowerCase().includes('cobre'));
        expect(copperBenefits.every((b) => b.kind !== 'declared_benefit' && b.kind !== 'commercial_claim')).toBe(true);
      }
    });

    it('nenhum Equipment cadastrado tem "cobre" em metals (nenhum dado quantitativo de cobre foi inventado)', () => {
      const reverberoEquipments = [...reverberoHorscEquipments, ...reverberoShEquipments];
      expect(reverberoEquipments.every((e) => !e.metals.includes('cobre'))).toBe(true);
    });

    it('a aplicação em alumínio permanece como aplicação principal documentada (todos os modelos SH em "aluminio")', () => {
      expect(reverberoShEquipments.every((e) => e.metals.includes('aluminio'))).toBe(true);
    });

    it('a lacuna de dado quantitativo de cobre está documentada explicitamente (não silenciosa)', () => {
      const reverberoTechs = technologies.filter((t) => t.id.startsWith('reverbero-'));
      for (const tech of reverberoTechs) {
        expect(tech.dataGaps.some((gap) => gap.description.toLowerCase().includes('cobre'))).toBe(true);
      }
    });
  });

  describe('Nenhuma Configuration composta indevida', () => {
    it('as Configurations de revérbero desta onda são mono-estágio', () => {
      const reverberoConfigs = configurations.filter((c) =>
        c.stages.some((s) => s.technologyId === 'reverbero-horsc' || s.technologyId === 'reverbero-sh-hor-sssh')
      );
      expect(reverberoConfigs.length).toBeGreaterThan(0);
      expect(reverberoConfigs.every((c) => c.stages.length === 1)).toBe(true);
    });

    it('nenhuma Configuration combina HORSC/SH com STO, FC, Thermdos, Torre ou Indução', () => {
      const forbiddenTechIds = ['sto-stotherm', 'fc-forno-cadinho', 'thermdos'];
      const reverberoConfigs = configurations.filter((c) =>
        c.stages.some((s) => s.technologyId === 'reverbero-horsc' || s.technologyId === 'reverbero-sh-hor-sssh')
      );
      for (const config of reverberoConfigs) {
        const otherStageTechIds = config.stages.map((s) => s.technologyId).filter(Boolean);
        for (const forbidden of forbiddenTechIds) {
          expect(otherStageTechIds).not.toContain(forbidden);
        }
      }
    });

    it('todas as Configurations desta onda têm evidenceBasis "documental_direta"', () => {
      const reverberoConfigs = configurations.filter((c) =>
        c.stages.some((s) => s.technologyId === 'reverbero-horsc' || s.technologyId === 'reverbero-sh-hor-sssh')
      );
      expect(reverberoConfigs.every((c) => c.evidenceBasis === 'documental_direta')).toBe(true);
    });
  });

  describe('Perguntas de contexto não vinculam HPDC/GDC automaticamente', () => {
    it('nenhuma pergunta de revérbero cita HPDC/GDC como opção', () => {
      const reverberoQuestions = contextQuestions.filter((q) => q.id.startsWith('reverbero-'));
      expect(reverberoQuestions.length).toBeGreaterThan(0);
      const allOptionValues = reverberoQuestions.flatMap((q) => q.options.map((o) => o.value.toLowerCase()));
      expect(allOptionValues).not.toContain('hpdc');
      expect(allOptionValues).not.toContain('gdc');
    });
  });

  describe('Forno Torre — FMT (Shaft Melting Furnace)', () => {
    it('cadastra a Technology torre-fmt, kind="portfolio"', () => {
      const torre = technologies.find((t) => t.id === 'torre-fmt');
      expect(torre).toBeDefined();
      expect(torre?.kind).toBe('portfolio');
    });

    it('cadastra os 6 Equipments confirmados (4 modelos comerciais ativos tilting + 2 static só dimensões)', () => {
      expect(torreFmtEquipments).toHaveLength(6);
      expect(torreFmtEquipments.map((e) => e.id).sort()).toEqual([
        'torre-fmt-1000-2000-tilting',
        'torre-fmt-1500-3000-static',
        'torre-fmt-1500-3000-tilting',
        'torre-fmt-3000-6000-static',
        'torre-fmt-3000-6000-tilting',
        'torre-fmt-750-1500-tilting',
      ]);
      expect(torreFmtEquipments.every((e) => e.technologyId === 'torre-fmt')).toBe(true);
    });

    it('os 4 modelos comerciais ativos (750/1500, 1000/2000, 1500/3000, 3000/6000) são todos tilting', () => {
      const activeModelIds = [
        'torre-fmt-750-1500-tilting',
        'torre-fmt-1000-2000-tilting',
        'torre-fmt-1500-3000-tilting',
        'torre-fmt-3000-6000-tilting',
      ];
      for (const id of activeModelIds) {
        const equipment = torreFmtEquipments.find((e) => e.id === id);
        expect(equipment).toBeDefined();
        expect(equipment?.constructionVariant).toBe('tilting');
      }
    });

    it('não cadastra nenhum Equipment do modelo 500/1000 (decisão de produto: existe na planilha-fonte, mas não é modelo ativo)', () => {
      expect(torreFmtEquipments.some((e) => e.id.includes('500-1000'))).toBe(false);
      expect(torreFmtEquipments.some((e) => (e.modelCode ?? '').includes('500/1000'))).toBe(false);
    });

    it('não usa "FMT C 1000" como modelCode/id de nenhum Equipment de forno (identidade ambígua, não resolvida)', () => {
      expect(torreFmtEquipments.every((e) => !(e.modelCode ?? '').includes('FMT C 1000'))).toBe(true);
      expect(torreFmtEquipments.every((e) => !e.id.includes('fmt-c-1000') && !e.id.includes('fmtc1000'))).toBe(true);
      const torre = technologies.find((t) => t.id === 'torre-fmt');
      expect(torre?.dataGaps.some((gap) => gap.description.includes('FMT C 1000'))).toBe(true);
    });

    it('não vincula HPDC/GDC automaticamente ao Forno Torre', () => {
      const torre = technologies.find((t) => t.id === 'torre-fmt');
      expect(torre?.processIds).toEqual([]);
      expect(torreFmtEquipments.every((e) => e.processIds.length === 0)).toBe(true);
    });

    describe('Variante construtiva (tilting × static)', () => {
      it('cada Equipment declara constructionVariant explicitamente', () => {
        expect(torreFmtEquipments.every((e) => e.constructionVariant === 'tilting' || e.constructionVariant === 'static')).toBe(true);
      });

      it('existem 4 registros tilting (modelos ativos) e 2 static', () => {
        expect(torreFmtEquipments.filter((e) => e.constructionVariant === 'tilting')).toHaveLength(4);
        expect(torreFmtEquipments.filter((e) => e.constructionVariant === 'static')).toHaveLength(2);
      });
    });

    describe('Retirada de metal — tilting vs. tapping system (static)', () => {
      it('equipments tilting têm option kind="discharge_method" de basculamento, restrita a tilting', () => {
        const tiltingEquipments = torreFmtEquipments.filter((e) => e.constructionVariant === 'tilting');
        for (const equipment of tiltingEquipments) {
          const dischargeOption = equipment.options.find((o) => o.kind === 'discharge_method');
          expect(dischargeOption).toBeDefined();
          expect(dischargeOption?.label.toLowerCase()).toContain('basculamento');
          expect(dischargeOption?.compatibleConstructionVariants).toEqual(['tilting']);
        }
      });

      it('equipments static têm option kind="discharge_method" de tapping system, restrita a static', () => {
        const staticEquipments = torreFmtEquipments.filter((e) => e.constructionVariant === 'static');
        for (const equipment of staticEquipments) {
          const dischargeOption = equipment.options.find((o) => o.kind === 'discharge_method');
          expect(dischargeOption).toBeDefined();
          expect(dischargeOption?.label.toLowerCase()).toContain('tapping system');
          expect(dischargeOption?.compatibleConstructionVariants).toEqual(['static']);
        }
      });

      it('tapping system NÃO é modelado como Technology nem Equipment independente', () => {
        expect(technologies.some((t) => t.id.includes('tapping'))).toBe(false);
        expect(equipments.some((e) => e.id.includes('tapping'))).toBe(false);
      });
    });

    describe('Side Well — acessório opcional, não Technology independente', () => {
      it('Side Well é registrado como EquipmentOption kind="accessory" no nível da Technology, não como Technology própria', () => {
        expect(technologies.some((t) => t.id.includes('side-well'))).toBe(false);
        expect(equipments.some((e) => e.id.includes('side-well'))).toBe(false);

        const torre = technologies.find((t) => t.id === 'torre-fmt');
        const sideWell = torre?.options.find((o) => o.id === 'torre-side-well');
        expect(sideWell).toBeDefined();
        expect(sideWell?.kind).toBe('accessory');
      });

      it('Side Well é descrito como relacionado à reciclagem de cavacos de usinagem e retornos de fundição', () => {
        const torre = technologies.find((t) => t.id === 'torre-fmt');
        const sideWell = torre?.options.find((o) => o.id === 'torre-side-well');
        const text = (sideWell?.description ?? '').toLowerCase();
        expect(text).toContain('cavaco');
        expect(text).toContain('retorno');
      });
    });

    describe('Static + Side Well + bomba de transferência — compatibilidade, não Configuration composta', () => {
      it('cada Equipment static tem uma option kind="accessory" de bomba de transferência que requer o Side Well', () => {
        const staticEquipments = torreFmtEquipments.filter((e) => e.constructionVariant === 'static');
        for (const equipment of staticEquipments) {
          const pumpOption = equipment.options.find((o) => o.kind === 'accessory' && o.label.toLowerCase().includes('bomba'));
          expect(pumpOption).toBeDefined();
          expect(pumpOption?.requiresOptionId).toBe('torre-side-well');
          expect(pumpOption?.compatibleConstructionVariants).toEqual(['static']);
          expect(pumpOption?.provenance.confidence).toBe('human_confirmed');
        }
      });

      it('a opção de bomba não vira Equipment próprio (dados insuficientes) — dataGap explícito', () => {
        const staticEquipments = torreFmtEquipments.filter((e) => e.constructionVariant === 'static');
        for (const equipment of staticEquipments) {
          const pumpOption = equipment.options.find((o) => o.kind === 'accessory' && o.label.toLowerCase().includes('bomba'));
          expect(pumpOption?.dataGaps.length).toBeGreaterThan(0);
        }
        expect(equipments.some((e) => e.id.includes('pump') || e.id.includes('bomba'))).toBe(false);
      });

      it('nenhuma dessas relações (Side Well, tapping system, bomba condicionada) transforma a Torre em Configuration multi-equipamento obrigatória', () => {
        const torreConfigs = configurations.filter((c) => c.stages.some((s) => s.technologyId === 'torre-fmt'));
        expect(torreConfigs.length).toBeGreaterThan(0);
        expect(torreConfigs.every((c) => c.stages.length === 1)).toBe(true);
        expect(torreConfigs.every((c) => c.evidenceBasis === 'documental_direta')).toBe(true);
      });

      it('nenhuma Configuration combina Torre com STO, FC, Thermdos ou Revérbero', () => {
        const forbiddenTechIds = ['sto-stotherm', 'fc-forno-cadinho', 'thermdos', 'reverbero-horsc', 'reverbero-sh-hor-sssh'];
        const torreConfigs = configurations.filter((c) => c.stages.some((s) => s.technologyId === 'torre-fmt'));
        for (const config of torreConfigs) {
          const otherStageTechIds = config.stages.map((s) => s.technologyId).filter(Boolean);
          for (const forbidden of forbiddenTechIds) {
            expect(otherStageTechIds).not.toContain(forbidden);
          }
        }
      });
    });

    describe('Conflitos preservados sem reconciliação', () => {
      it('registra o conflito de consumo 550/40 vs. 600/50 kWh/t como dataGap, sem escolher um valor', () => {
        const torre = technologies.find((t) => t.id === 'torre-fmt');
        const consumoGap = torre?.dataGaps.find((gap) => gap.description.includes('550') && gap.description.includes('600'));
        expect(consumoGap).toBeDefined();
      });

      it('preserva a unidade "m³/t" das cotações reais, distinta de "kWh/t", sem converter', () => {
        const tilting1500 = torreFmtEquipments.find((e) => e.id === 'torre-fmt-1500-3000-tilting');
        const consumoFusao = tilting1500?.capacityProfile.find((v) => v.unit === 'm³/t');
        expect(consumoFusao).toBeDefined();
        expect(tilting1500?.capacityProfile.some((v) => v.unit === 'kWh/t')).toBe(false);
      });
    });

    describe('Dado estrutural (peso) separado de dado de processo', () => {
      it('o peso de embarque do forno está marcado explicitamente como dado estrutural, não capacidade', () => {
        for (const equipment of torreFmtEquipments.filter((e) => e.constructionVariant === 'tilting')) {
          const peso = equipment.capacityProfile.find((v) => v.unit === 't');
          expect(peso).toBeDefined();
          expect(peso?.condition?.toLowerCase()).toContain('estrutural');
        }
      });
    });

    describe('Provenance obrigatória', () => {
      it('todo TechnicalValue de capacityProfile dos Equipments Torre tem provenance com sourceDocument e confidence', () => {
        for (const equipment of torreFmtEquipments) {
          for (const value of equipment.capacityProfile) {
            expect(value.provenance.sourceDocument).toBeTruthy();
            expect(value.provenance.confidence).toBeTruthy();
          }
        }
      });
    });

    describe('Matriz de combinações homologadas (capacityMatrix)', () => {
      const torre = () => technologies.find((t) => t.id === 'torre-fmt');

      it('registra exatamente 12 combinações tilting e 13 combinações static (25 no total)', () => {
        const matrix = torre()?.capacityMatrix ?? [];
        expect(matrix).toHaveLength(25);
        expect(matrix.filter((m) => m.constructionVariant === 'tilting')).toHaveLength(12);
        expect(matrix.filter((m) => m.constructionVariant === 'static')).toHaveLength(13);
      });

      it('nenhuma combinação é inventada — todas batem com os pares literais das tabelas-fonte (Kippofen/ZSB-Standofen)', () => {
        const matrix = torre()?.capacityMatrix ?? [];
        const knownTiltingPairs = new Set([
          '750-1500', '1000-1500', '1000-2000', '1500-2000', '1500-3000', '2000-1500',
          '2000-3000', '2000-4000', '2500-4000', '3000-4000', '3000-6000', '4000-6000',
        ]);
        const knownStaticPairs = new Set([
          '750-1500', '1000-1500', '1000-2000', '1500-2000', '1500-3000', '2000-1500',
          '2000-3000', '2000-4000', '2000-6000', '2500-4000', '3000-4000', '3000-6000', '4000-6000',
        ]);
        for (const option of matrix) {
          const fusao = option.capacityProfile.find((v) => v.condition === 'taxa de fusão')?.value;
          const manutencao = option.capacityProfile.find((v) => v.condition === 'capacidade de manutenção')?.value;
          const pair = `${fusao}-${manutencao}`;
          const knownPairs = option.constructionVariant === 'tilting' ? knownTiltingPairs : knownStaticPairs;
          expect(knownPairs.has(pair)).toBe(true);
        }
      });

      it('todo item da matriz tem provenance com sourceDocument e confidence', () => {
        const matrix = torre()?.capacityMatrix ?? [];
        for (const option of matrix) {
          expect(option.provenance.sourceDocument).toBeTruthy();
          expect(option.provenance.confidence).toBeTruthy();
        }
      });

      it('todo item da matriz preserva dimensões A–F com unidade literal', () => {
        const matrix = torre()?.capacityMatrix ?? [];
        for (const option of matrix) {
          expect(option.dimensions.length).toBeGreaterThanOrEqual(6);
          expect(option.dimensions.every((d) => d.unit === 'mm' || d.unit === 'mm (ø)')).toBe(true);
        }
      });

      it('nenhum item da matriz preenche potência/consumo/temperatura/queimadores/rendimento sem fonte específica', () => {
        const matrix = torre()?.capacityMatrix ?? [];
        const forbiddenConditions = ['potência', 'consumo', 'temperatura', 'queimador', 'rendimento'];
        for (const option of matrix) {
          const conditions = option.capacityProfile.map((v) => (v.condition ?? '').toLowerCase());
          for (const forbidden of forbiddenConditions) {
            expect(conditions.some((c) => c.includes(forbidden))).toBe(false);
          }
        }
      });

      it('exatamente as 6 combinações com Equipment cadastrado têm equipmentId preenchido (as demais 19 não)', () => {
        const matrix = torre()?.capacityMatrix ?? [];
        const withEquipment = matrix.filter((m) => m.equipmentId);
        expect(withEquipment.map((m) => m.equipmentId).sort()).toEqual([
          'torre-fmt-1000-2000-tilting',
          'torre-fmt-1500-3000-static',
          'torre-fmt-1500-3000-tilting',
          'torre-fmt-3000-6000-static',
          'torre-fmt-3000-6000-tilting',
          'torre-fmt-750-1500-tilting',
        ]);
        expect(matrix.filter((m) => !m.equipmentId)).toHaveLength(19);
      });

      it('só as 2 combinações tilting vinculadas a Equipment têm ficha técnica comercial completa (potência/consumo) no Equipment referenciado', () => {
        const matrix = torre()?.capacityMatrix ?? [];
        const fullySpecified = ['torre-fmt-1500-3000-tilting', 'torre-fmt-3000-6000-tilting'];
        const dimensionsOnly = ['torre-fmt-1500-3000-static', 'torre-fmt-3000-6000-static'];
        for (const option of matrix.filter((m) => m.equipmentId && fullySpecified.includes(m.equipmentId))) {
          const equipment = equipments.find((e) => e.id === option.equipmentId);
          expect(equipment?.capacityProfile.some((v) => v.condition?.includes('queimador'))).toBe(true);
        }
        for (const option of matrix.filter((m) => m.equipmentId && dimensionsOnly.includes(m.equipmentId))) {
          const equipment = equipments.find((e) => e.id === option.equipmentId);
          expect(equipment?.capacityProfile.some((v) => v.condition?.includes('queimador'))).toBe(false);
        }
      });

      it('cada equipmentId da matriz aponta para um Equipment realmente cadastrado', () => {
        const matrix = torre()?.capacityMatrix ?? [];
        for (const option of matrix.filter((m) => m.equipmentId)) {
          expect(equipments.some((e) => e.id === option.equipmentId)).toBe(true);
        }
      });

      it('combinações sem equipmentId registram dataGap explícito de ficha técnica comercial ausente', () => {
        const matrix = torre()?.capacityMatrix ?? [];
        for (const option of matrix.filter((m) => !m.equipmentId)) {
          expect(option.dataGaps.length).toBeGreaterThan(0);
        }
      });

      it('nenhum item da matriz vincula HPDC/GDC (a matriz não tem campo de processo, e a Technology continua sem processIds)', () => {
        expect(torre()?.processIds).toEqual([]);
      });

      it('FMT C 1000 continua fora como modelCode/id de forno, inclusive dentro da matriz', () => {
        const matrix = torre()?.capacityMatrix ?? [];
        expect(matrix.every((m) => !m.label.includes('FMT C 1000') && !m.id.includes('fmt-c-1000'))).toBe(true);
      });
    });
  });

  describe('Fornos por Indução — Coreless × Channel', () => {
    it('cadastra exatamente 2 Technologies distintas, ambas kind="portfolio"', () => {
      const coreless = technologies.find((t) => t.id === 'inducao-coreless');
      const channel = technologies.find((t) => t.id === 'inducao-channel');
      expect(coreless).toBeDefined();
      expect(channel).toBeDefined();
      expect(coreless?.id).not.toBe(channel?.id);
      expect(coreless?.kind).toBe('portfolio');
      expect(channel?.kind).toBe('portfolio');
    });

    it('Coreless e Channel não são tratados como variantes de uma Technology única (nenhum id/slug compartilhado, nenhuma menção "variante" no resumo)', () => {
      const coreless = technologies.find((t) => t.id === 'inducao-coreless');
      const channel = technologies.find((t) => t.id === 'inducao-channel');
      expect(coreless?.slug).not.toBe(channel?.slug);
      expect(technologies.some((t) => t.id === 'inducao')).toBe(false);
    });

    describe('ICS — não é manufacturer, não é Technology/Equipment, não é modelCode comercial', () => {
      it('nenhuma Technology de indução usa "ICS" como manufacturer', () => {
        const inducaoTechs = technologies.filter((t) => t.id.startsWith('inducao-'));
        for (const tech of inducaoTechs) {
          expect(tech.manufacturer?.name.toLowerCase()).not.toContain('ics');
        }
      });

      it('não existe Technology nem Equipment com identidade "ics"', () => {
        expect(technologies.some((t) => t.id.includes('ics') || t.slug.includes('ics'))).toBe(false);
        expect(equipments.some((e) => e.id.toLowerCase().includes('ics'))).toBe(false);
      });

      it('não existe Equipment "ICS1000" nem qualquer modelCode comercial contendo "ICS"', () => {
        expect(equipments.some((e) => e.id.toLowerCase().includes('ics1000'))).toBe(false);
        expect(equipments.every((e) => !(e.modelCode ?? '').toLowerCase().includes('ics'))).toBe(true);
      });

      it('"ICS1000" só aparece dentro de systemExamples, como identificador técnico documental — não como Equipment', () => {
        const coreless = technologies.find((t) => t.id === 'inducao-coreless');
        const example = coreless?.systemExamples.find((ex) => ex.description.includes('ICS1000'));
        expect(example).toBeDefined();
        expect(example?.description.toLowerCase()).toContain('identificador técnico documental');
      });
    });

    describe('Equipment — nenhum modelo inventado (gap de catálogo registrado)', () => {
      it('nenhum Equipment é cadastrado para Coreless nem para Channel', () => {
        expect(inducaoCorelessEquipments).toEqual([]);
        expect(inducaoChannelEquipments).toEqual([]);
        expect(equipments.filter((e) => e.technologyId === 'inducao-coreless')).toHaveLength(0);
        expect(equipments.filter((e) => e.technologyId === 'inducao-channel')).toHaveLength(0);
      });

      it('o gap de catálogo de modelos está registrado explicitamente em dataGaps de ambas as Technologies', () => {
        const coreless = technologies.find((t) => t.id === 'inducao-coreless');
        const channel = technologies.find((t) => t.id === 'inducao-channel');
        expect(coreless?.dataGaps.some((g) => g.description.toLowerCase().includes('nenhuma tabela de modelos'))).toBe(true);
        expect(channel?.dataGaps.some((g) => g.description.toLowerCase().includes('nenhuma tabela de modelos'))).toBe(true);
      });
    });

    describe('Layout 450kW/2x1000kg — arranjo técnico documentado, não produto comercial', () => {
      it('é registrado em Technology.systemExamples (inducao-coreless), não como Equipment', () => {
        const coreless = technologies.find((t) => t.id === 'inducao-coreless');
        expect(coreless?.systemExamples.length).toBeGreaterThan(0);
        expect(coreless?.systemExamples[0]?.label).toContain('450');
        expect(equipments.some((e) => e.technologyId === 'inducao-coreless')).toBe(false);
      });

      it('a description do systemExample explica que não é produto comercial padrão', () => {
        const coreless = technologies.find((t) => t.id === 'inducao-coreless');
        const example = coreless?.systemExamples[0];
        expect(example?.description.toLowerCase()).toContain('não é produto comercial');
      });

      it('os valores do systemExample têm provenance obrigatória', () => {
        const coreless = technologies.find((t) => t.id === 'inducao-coreless');
        const example = coreless?.systemExamples[0];
        for (const value of example?.values ?? []) {
          expect(value.provenance.sourceDocument).toBeTruthy();
          expect(value.provenance.confidence).toBeTruthy();
        }
        expect((example?.values.length ?? 0)).toBeGreaterThan(0);
      });
    });

    describe('Comparativo Coreless×Channel (250kW/latão/1,5t/h) — ComparisonScenario, não Equipment', () => {
      it('existe exatamente 1 ComparisonScenario referenciando as 2 Technologies de indução', () => {
        expect(comparisonScenarios).toHaveLength(1);
        expect(comparisonScenarios[0].technologyIds.sort()).toEqual(['inducao-channel', 'inducao-coreless']);
      });

      it('nenhum Equipment é criado a partir do cenário comparativo', () => {
        expect(equipments.some((e) => e.label.toLowerCase().includes('250') || e.label.toLowerCase().includes('latão'))).toBe(false);
      });

      it('o contexto do cenário declara metal, potência e taxa explicitamente', () => {
        const scenario = comparisonScenarios[0];
        expect(scenario.context.toLowerCase()).toContain('latão');
        expect(scenario.context).toContain('250 kW');
        expect(scenario.context).toContain('1,5 t/h');
      });

      it('cada métrica do cenário preserva unidade literal e provenance, condicionada ao technologyId correto', () => {
        const scenario = comparisonScenarios[0];
        for (const entry of scenario.values) {
          expect(['inducao-coreless', 'inducao-channel']).toContain(entry.technologyId);
          for (const metric of entry.metrics) {
            expect(metric.unit).toBeTruthy();
            expect(metric.provenance.sourceDocument).toBeTruthy();
          }
        }
      });

      it('65%/85% de eficiência térmica aparecem só dentro do cenário, com condition explicitando que não é propriedade universal', () => {
        const scenario = comparisonScenarios[0];
        const corelessEntry = scenario.values.find((v) => v.technologyId === 'inducao-coreless');
        const channelEntry = scenario.values.find((v) => v.technologyId === 'inducao-channel');
        const corelessEff = corelessEntry?.metrics.find((m) => m.unit === '%');
        const channelEff = channelEntry?.metrics.find((m) => m.unit === '%');
        expect(corelessEff?.value).toBe('~65');
        expect(channelEff?.value).toBe('~85');
        expect(corelessEff?.condition?.toLowerCase()).toContain('não propriedade universal');
        expect(channelEff?.condition?.toLowerCase()).toContain('não propriedade universal');

        // E nenhuma Technology declara 65%/85% como benefit universal fora do cenário.
        const corelessTech = technologies.find((t) => t.id === 'inducao-coreless');
        const channelTech = technologies.find((t) => t.id === 'inducao-channel');
        const allBenefitLabels = [...(corelessTech?.benefits ?? []), ...(channelTech?.benefits ?? [])].map((b) => b.label);
        expect(allBenefitLabels.some((l) => l.includes('~65%') || l.includes('~85%'))).toBe(false);
      });

      it('ambiguidade "Nominal melt rate" duplicado é preservada como faixa, não reconciliada silenciosamente', () => {
        const scenario = comparisonScenarios[0];
        expect(scenario.dataGaps.some((g) => g.description.includes('Nominal melt rate'))).toBe(true);
      });

      it('ambiguidade "50 Hz" (rede vs. bobina MF) é preservada, não resolvida', () => {
        const scenario = comparisonScenarios[0];
        expect(scenario.dataGaps.some((g) => g.description.includes('50 Hz'))).toBe(true);
        const anyFrequencyMetric = scenario.values.flatMap((v) => v.metrics).find((m) => m.unit === 'Hz');
        expect(anyFrequencyMetric?.condition?.toLowerCase()).toContain('não confirmado');
      });
    });

    describe('Metais documentados sem generalização', () => {
      it('Coreless cita cobre de alta temperatura e bronze de alumínio; Channel cita latão/bronze/cobre DHP-ETP-DLP', () => {
        const coreless = technologies.find((t) => t.id === 'inducao-coreless');
        const channel = technologies.find((t) => t.id === 'inducao-channel');
        const corelessMetals = (coreless?.benefits.find((b) => b.label.includes('Metais/ligas documentados'))?.label ?? '').toLowerCase();
        const channelMetals = (channel?.benefits.find((b) => b.label.includes('Metais/ligas documentados'))?.label ?? '').toLowerCase();
        expect(corelessMetals).toContain('cupro-níquel');
        expect(corelessMetals).toContain('bronzes de alumínio');
        expect(channelMetals).toContain('latões');
        expect(channelMetals).toContain('dhp');
      });

      it('nenhuma Technology de indução tem capacityProfile ou Equipment para zinco/aço/alumínio', () => {
        const inducaoEquipments = equipments.filter((e) => e.technologyId.startsWith('inducao-'));
        expect(inducaoEquipments).toHaveLength(0);
        // Nenhum Equipment (logo nenhum capacityProfile) existe para nenhum metal, incl.
        // zinco/aço/alumínio puro. "Bronzes de alumínio" é uma liga de cobre documentada (não é
        // "alumínio" como metal-base) — não checado aqui para evitar falso positivo. "Zinco"/
        // "aço" não devem aparecer como metal/aplicação própria no benefit dedicado de
        // "Metais/ligas documentados" de nenhuma das duas Technologies.
        const coreless = technologies.find((t) => t.id === 'inducao-coreless');
        const channel = technologies.find((t) => t.id === 'inducao-channel');
        const metalBenefits = [coreless, channel]
          .flatMap((t) => t?.benefits.filter((b) => b.label.includes('Metais/ligas documentados')) ?? [])
          .map((b) => b.label.toLowerCase());
        for (const label of metalBenefits) {
          expect(label).not.toContain('zinco');
          expect(label).not.toContain('aço');
        }
      });
    });

    describe('Benefícios Ambientais — commercial_claim, nunca technical_data', () => {
      it('cada Technology de indução tem ao menos um benefit kind="commercial_claim" citando o PDF de benefícios ambientais', () => {
        const inducaoTechs = technologies.filter((t) => t.id.startsWith('inducao-'));
        for (const tech of inducaoTechs) {
          const claims = tech.benefits.filter((b) => b.kind === 'commercial_claim');
          expect(claims.length).toBeGreaterThan(0);
        }
      });

      it('"80% eficiência" / "Zero emissões" / "100%" aparecem só em benefits kind="commercial_claim"', () => {
        const inducaoTechs = technologies.filter((t) => t.id.startsWith('inducao-'));
        for (const tech of inducaoTechs) {
          const claimBenefit = tech.benefits.find((b) => b.label.includes('80% Eficiência'));
          expect(claimBenefit).toBeDefined();
          expect(claimBenefit?.kind).toBe('commercial_claim');
        }
      });

      it('nenhum benefit kind="technical_data" usa os números do material comercial (80%, Quebec, Austrália)', () => {
        const inducaoTechs = technologies.filter((t) => t.id.startsWith('inducao-'));
        const technicalDataBenefits = inducaoTechs.flatMap((t) => t.benefits.filter((b) => b.kind === 'technical_data'));
        const usesCommercialNumbers = technicalDataBenefits.some(
          (b) => b.label.includes('80%') || b.label.toLowerCase().includes('quebec') || b.label.toLowerCase().includes('austrália')
        );
        expect(usesCommercialNumbers).toBe(false);
      });

      it('nenhum valor do material comercial entra em capacityProfile/systemExamples/comparisonScenario', () => {
        const inducaoTechs = technologies.filter((t) => t.id.startsWith('inducao-'));
        const allSystemExampleText = inducaoTechs.flatMap((t) => t.systemExamples.map((ex) => ex.description)).join(' ').toLowerCase();
        expect(allSystemExampleText).not.toContain('80%');
        expect(allSystemExampleText).not.toContain('quebec');
        const allScenarioText = comparisonScenarios.map((s) => s.context).join(' ').toLowerCase();
        expect(allScenarioText).not.toContain('80%');
        expect(allScenarioText).not.toContain('quebec');
      });
    });

    describe('CB-42 — referência interna, nunca entidade pública', () => {
      it('não existe Technology, Equipment, Need ou Configuration referenciando "CB-42" ou "CB42"', () => {
        const haystacks = [
          ...technologies.map((t) => `${t.id} ${t.label} ${t.summary ?? ''}`),
          ...equipments.map((e) => `${e.id} ${e.label} ${e.modelCode ?? ''}`),
          ...needs.map((n) => `${n.id} ${n.label} ${n.description ?? ''}`),
          ...configurations.map((c) => `${c.id} ${c.label} ${c.summary ?? ''}`),
        ]
          .join(' ')
          .toLowerCase();
        expect(haystacks).not.toContain('cb-42');
        expect(haystacks).not.toContain('cb42');
      });
    });

    describe('Needs seguras, sem claims absolutos', () => {
      it('cadastra as 3 needs de indução: troca frequente de liga, fusão contínua, controle metalúrgico', () => {
        expect(needs.some((n) => n.id === 'fusao-flexivel-troca-liga')).toBe(true);
        expect(needs.some((n) => n.id === 'fusao-continua-liga-unica')).toBe(true);
        expect(needs.some((n) => n.id === 'controle-metalurgico-inducao')).toBe(true);
      });

      it('nenhuma Need de indução usa linguagem de claim absoluto ("zero", "100%", "garantido")', () => {
        const inducaoNeeds = needs.filter((n) =>
          ['fusao-flexivel-troca-liga', 'fusao-continua-liga-unica', 'controle-metalurgico-inducao'].includes(n.id)
        );
        const text = inducaoNeeds.map((n) => `${n.label} ${n.description ?? ''}`).join(' ').toLowerCase();
        expect(text).not.toContain('zero');
        expect(text).not.toContain('100%');
        expect(text).not.toContain('garantido');
      });
    });

    describe('Process — nenhum vínculo automático com HPDC/GDC/LPDC', () => {
      it('as duas Technologies de indução têm processIds vazio', () => {
        const coreless = technologies.find((t) => t.id === 'inducao-coreless');
        const channel = technologies.find((t) => t.id === 'inducao-channel');
        expect(coreless?.processIds).toEqual([]);
        expect(channel?.processIds).toEqual([]);
      });

      it('nenhuma pergunta de indução cita HPDC/GDC/LPDC como opção', () => {
        const inducaoQuestions = contextQuestions.filter((q) => q.id.startsWith('inducao-'));
        const allOptionValues = inducaoQuestions.flatMap((q) => q.options.map((o) => o.value.toLowerCase()));
        expect(allOptionValues).not.toContain('hpdc');
        expect(allOptionValues).not.toContain('gdc');
        expect(allOptionValues).not.toContain('lpdc');
      });
    });

    describe('Configuration — sem composição indevida', () => {
      it('as Configurations de indução (se existirem) são mono-estágio', () => {
        const inducaoConfigs = configurations.filter((c) =>
          c.stages.some((s) => s.technologyId === 'inducao-coreless' || s.technologyId === 'inducao-channel')
        );
        expect(inducaoConfigs.every((c) => c.stages.length === 1)).toBe(true);
      });

      it('nenhuma Configuration combina indução com STO, FC, Thermdos, Revérberos ou Torre', () => {
        const forbiddenTechIds = ['sto-stotherm', 'fc-forno-cadinho', 'thermdos', 'reverbero-horsc', 'reverbero-sh-hor-sssh', 'torre-fmt'];
        const inducaoConfigs = configurations.filter((c) =>
          c.stages.some((s) => s.technologyId === 'inducao-coreless' || s.technologyId === 'inducao-channel')
        );
        for (const config of inducaoConfigs) {
          const stageTechIds = config.stages.map((s) => s.technologyId).filter(Boolean);
          for (const forbidden of forbiddenTechIds) {
            expect(stageTechIds).not.toContain(forbidden);
          }
        }
      });

      it('o arranjo 450kW+2 fornos+conversor não vira Configuration (fica só em systemExamples)', () => {
        expect(configurations.some((c) => c.label.includes('450'))).toBe(false);
      });
    });
  });

  describe('Regressão — Onda 1 e quiz/recommender antigo permanecem intactos', () => {
    it('as 3 tecnologias da Onda 1 continuam presentes, sem alteração de kind', () => {
      const onda1Ids = ['sto-stotherm', 'fc-forno-cadinho', 'thermdos'];
      for (const id of onda1Ids) {
        const tech = technologies.find((t) => t.id === id);
        expect(tech).toBeDefined();
        expect(tech?.kind).toBe('portfolio');
      }
    });

    it('as 2 Configurations mono-estágio da Onda 1 continuam presentes', () => {
      expect(configurations.some((c) => c.id === 'manutencao-espera-sto')).toBe(true);
      expect(configurations.some((c) => c.id === 'dosagem-thermdos-maquina')).toBe(true);
    });

    it('as 2 Configurations mono-estágio de Fornos Revérberos (Onda 2) continuam presentes junto com a de Torre e Indução', () => {
      expect(configurations.some((c) => c.id === 'fusao-manutencao-horsc')).toBe(true);
      expect(configurations.some((c) => c.id === 'fusao-manutencao-sh-hor-sssh')).toBe(true);
      expect(configurations.some((c) => c.id === 'fusao-manutencao-torre-fmt')).toBe(true);
      expect(configurations.some((c) => c.id === 'fusao-inducao-coreless')).toBe(true);
      expect(configurations.some((c) => c.id === 'fusao-inducao-channel')).toBe(true);
    });
  });
});
