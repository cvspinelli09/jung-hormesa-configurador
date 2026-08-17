import { comparisonScenarioSchema, type ComparisonScenario } from '@/types/graph';
import { PROVENANCE_ONDA2 } from '@/data/graph/provenances/onda2';

/**
 * Cenário comparativo Coreless × Channel — fonte:
 * `material\FORNO INDUÇÃO\Comparison Coreless Furnace MF vs Channel Furnace.pdf`.
 *
 * REGRA OBRIGATÓRIA (validação humana direta): estes números pertencem ao cenário comparativo
 * (metal latão, 250 kW, 1,5 t/h, a 1000°C), NÃO às Technologies `inducao-coreless`/
 * `inducao-channel` universalmente. Nenhum Equipment é criado a partir deste cenário — é
 * comparação contextual, preservada com metal/potência/regime/temperatura/unidade/provenance
 * juntos em cada `TechnicalValue`.
 *
 * Ambiguidades preservadas sem reconciliar (ver dataGaps): "Nominal melt rate" aparece duas vezes
 * na fonte com valores diferentes (750/1250 kg/hr e 825/1500 kg/hr) sem explicação; "Operating
 * frequency: 50 Hz" citado para ambas as tecnologias, possivelmente frequência de rede em vez de
 * frequência real de operação da bobina (a linha é chamada "Fornos de Indução MF" — média
 * frequência — no catálogo institucional).
 */
const rawComparisonScenarios: ComparisonScenario[] = [
  {
    id: 'inducao-coreless-vs-channel-latao-250kw',
    label: 'Coreless × Channel — fusão de latão, 250 kW, 1,5 t/h',
    context:
      'Metal: latão (brass). Potência: 250 kW (mesma para as duas tecnologias). Taxa de metal do ' +
      'cenário: 1,5 t/h. Temperatura de referência do consumo de energia: 1000°C. Fonte única: ' +
      'Hornos y Metales S.A. (documento de engenharia comparativa direta, não material de ' +
      'marketing). NENHUM valor abaixo é válido fora deste cenário exato.',
    technologyIds: ['inducao-coreless', 'inducao-channel'],
    values: [
      {
        technologyId: 'inducao-coreless',
        metrics: [
          { value: 1000, unit: 'kg', condition: 'peso útil de vazamento', provenance: PROVENANCE_ONDA2.INDUCAO_COMPARISON_DIMENSIONING_TABLE },
          { value: 250, unit: 'kW', condition: 'potência nominal', provenance: PROVENANCE_ONDA2.INDUCAO_COMPARISON_DIMENSIONING_TABLE },
          { value: 50, unit: 'Hz', condition: 'frequência operacional (possivelmente frequência de rede, não confirmado — ver dataGap)', provenance: PROVENANCE_ONDA2.INDUCAO_COMPARISON_DIMENSIONING_TABLE },
          { value: '750-825', unit: 'kg/hr', condition: 'taxa nominal de fusão (fonte lista "Nominal melt rate" duas vezes com valores diferentes — tratado como faixa, não confirmado pela fonte)', provenance: PROVENANCE_ONDA2.INDUCAO_COMPARISON_DIMENSIONING_TABLE },
          { value: 750, unit: 'kg', condition: 'lote de fusão', provenance: PROVENANCE_ONDA2.INDUCAO_COMPARISON_DIMENSIONING_TABLE },
          { value: 60, unit: 'min', condition: 'tempo de fusão do lote', provenance: PROVENANCE_ONDA2.INDUCAO_COMPARISON_DIMENSIONING_TABLE },
          { value: 10, unit: 'min', condition: 'tempo de liga/preparo', provenance: PROVENANCE_ONDA2.INDUCAO_COMPARISON_DIMENSIONING_TABLE },
          { value: 20, unit: 'min', condition: 'tempo de vazamento', provenance: PROVENANCE_ONDA2.INDUCAO_COMPARISON_DIMENSIONING_TABLE },
          { value: 90, unit: 'min', condition: 'ciclo total', provenance: PROVENANCE_ONDA2.INDUCAO_COMPARISON_DIMENSIONING_TABLE },
          { value: '15-16', unit: 'lotes/dia', condition: 'número de lotes por dia', provenance: PROVENANCE_ONDA2.INDUCAO_COMPARISON_DIMENSIONING_TABLE },
          { value: '11,25-12', unit: 't', condition: 'produção diária, operação 24h', provenance: PROVENANCE_ONDA2.INDUCAO_COMPARISON_DIMENSIONING_TABLE },
          { value: 330, unit: 'kWh/t', condition: 'consumo de energia na fusão, a 1000°C', provenance: PROVENANCE_ONDA2.INDUCAO_COMPARISON_DIMENSIONING_TABLE },
          { value: '~65', unit: '%', condition: 'eficiência térmica, neste cenário (não propriedade universal de Coreless)', provenance: PROVENANCE_ONDA2.INDUCAO_COMPARISON_SELECTION_TABLE },
        ],
      },
      {
        technologyId: 'inducao-channel',
        metrics: [
          { value: 1200, unit: 'kg', condition: 'peso útil de vazamento', provenance: PROVENANCE_ONDA2.INDUCAO_COMPARISON_DIMENSIONING_TABLE },
          { value: 250, unit: 'kW', condition: 'potência nominal', provenance: PROVENANCE_ONDA2.INDUCAO_COMPARISON_DIMENSIONING_TABLE },
          { value: 50, unit: 'Hz', condition: 'frequência operacional (possivelmente frequência de rede, não confirmado — ver dataGap)', provenance: PROVENANCE_ONDA2.INDUCAO_COMPARISON_DIMENSIONING_TABLE },
          { value: '1250-1500', unit: 'kg/hr', condition: 'taxa nominal de fusão (fonte lista "Nominal melt rate" duas vezes com valores diferentes — tratado como faixa, não confirmado pela fonte)', provenance: PROVENANCE_ONDA2.INDUCAO_COMPARISON_DIMENSIONING_TABLE },
          { value: 1100, unit: 'kg', condition: 'lote de fusão', provenance: PROVENANCE_ONDA2.INDUCAO_COMPARISON_DIMENSIONING_TABLE },
          { value: 55, unit: 'min', condition: 'tempo de fusão do lote', provenance: PROVENANCE_ONDA2.INDUCAO_COMPARISON_DIMENSIONING_TABLE },
          { value: 10, unit: 'min', condition: 'tempo de liga/preparo', provenance: PROVENANCE_ONDA2.INDUCAO_COMPARISON_DIMENSIONING_TABLE },
          { value: 25, unit: 'min', condition: 'tempo de vazamento', provenance: PROVENANCE_ONDA2.INDUCAO_COMPARISON_DIMENSIONING_TABLE },
          { value: 80, unit: 'min', condition: 'ciclo total', provenance: PROVENANCE_ONDA2.INDUCAO_COMPARISON_DIMENSIONING_TABLE },
          { value: '16-18', unit: 'lotes/dia', condition: 'número de lotes por dia', provenance: PROVENANCE_ONDA2.INDUCAO_COMPARISON_DIMENSIONING_TABLE },
          { value: '17,6-19,8', unit: 't', condition: 'produção diária, operação 24h', provenance: PROVENANCE_ONDA2.INDUCAO_COMPARISON_DIMENSIONING_TABLE },
          { value: 230, unit: 'kWh/t', condition: 'consumo de energia na fusão, a 1000°C', provenance: PROVENANCE_ONDA2.INDUCAO_COMPARISON_DIMENSIONING_TABLE },
          { value: '~85', unit: '%', condition: 'eficiência térmica, neste cenário (não propriedade universal de Channel)', provenance: PROVENANCE_ONDA2.INDUCAO_COMPARISON_SELECTION_TABLE },
          { value: 3000, unit: 'kWh/mês', condition: 'energia de manutenção em fins de semana (Channel precisa "ficar vivo"; Coreless: nil)', provenance: PROVENANCE_ONDA2.INDUCAO_COMPARISON_DIMENSIONING_TABLE },
        ],
      },
    ],
    dataGaps: [
      {
        description:
          '"Nominal melt rate" aparece duas vezes na tabela-fonte (linha 3 e linha 4) com valores ' +
          'diferentes, sem texto explicando a diferença entre as duas linhas — tratado aqui como ' +
          'faixa min-max por leitura razoável, não como afirmação literal da fonte.',
      },
      {
        description:
          '"Operating frequency: 50 Hz" citado para ambas — possivelmente frequência de rede de ' +
          'entrada, não necessariamente a frequência real de operação da bobina após o conversor ' +
          '(a linha é chamada "Fornos de Indução MF" — média frequência — no catálogo ' +
          'institucional). Não reconciliado.',
      },
      {
        description:
          'Economia de energia calculada pela fonte (30.000 kWh/mês em fusão − 3.000 kWh/mês de ' +
          'manutenção de fim de semana = 27.000 kWh/mês líquidos a favor do Channel) é válida ' +
          'somente neste cenário específico (latão, 250kW, 1,5t/h) — não generalizável a outras ' +
          'potências/metais/regimes.',
      },
    ],
    provenance: PROVENANCE_ONDA2.INDUCAO_COMPARISON_DIMENSIONING_TABLE,
  },
];

export const inducaoComparisonScenarios: ComparisonScenario[] = rawComparisonScenarios.map(
  (scenario) => comparisonScenarioSchema.parse(scenario)
);
