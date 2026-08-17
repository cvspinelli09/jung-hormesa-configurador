import { contextQuestionSchema, type ContextQuestion } from '@/types/graph';

const UNKNOWN = 'ainda-nao-sei';

/**
 * Perguntas de contexto da Onda 1 — só o suficiente para provar o shape de `ContextQuestion`
 * (mesmo princípio de `questionSchema` em src/types/diagnostic.ts, mas referenciado por
 * `contextRef`, não por um array fixo de 6 etapas). Nenhuma delas é usada pelo quiz/recommender
 * atual — este arquivo não é importado por `/diagnostico` nem `/resultado`.
 *
 * Opções de valor são sempre extraídas de dado já documentado (capacidades reais de modelo,
 * processos citados na fonte, variantes construtivas citadas) — nunca faixas inventadas.
 */
const rawQuestions: ContextQuestion[] = [
  {
    id: 'sto-capacidade',
    contextRef: 'sto-stotherm',
    title: 'Qual capacidade de alumínio em espera você precisa?',
    helpText: 'Baseado nos modelos documentados da linha STO.',
    multiple: false,
    allowUnknown: true,
    unknownValue: UNKNOWN,
    options: [
      { value: '500', label: 'Até 500 kg' },
      { value: '800', label: 'Até 800 kg' },
      { value: '1200', label: 'Até 1.200 kg' },
      { value: '2000', label: 'Até 2.000 kg' },
      { value: '3000', label: 'Até 3.000 kg' },
      { value: UNKNOWN, label: 'Ainda não sei / preciso de ajuda para dimensionar' },
    ],
  },
  {
    id: 'thermdos-processo-destino',
    contextRef: 'thermdos',
    title: 'Para qual processo o metal será dosado?',
    multiple: false,
    allowUnknown: true,
    unknownValue: UNKNOWN,
    options: [
      { value: 'hpdc', label: 'Fundição sob pressão (HPDC)' },
      { value: 'gdc', label: 'Fundição por gravidade (GDC)' },
      { value: UNKNOWN, label: 'Ainda não sei' },
    ],
  },
  {
    id: 'thermdos-capacidade',
    contextRef: 'thermdos',
    title: 'Qual capacidade de dosagem você precisa?',
    helpText: 'Baseado nas 7 variantes documentadas do Thermdos (o fabricante cita 10 variantes ao todo; as demais não estão detalhadas nesta fonte).',
    multiple: false,
    allowUnknown: true,
    unknownValue: UNKNOWN,
    options: [
      { value: '550', label: 'Até 550 kg' },
      { value: '850', label: 'Até 850 kg' },
      { value: '1100', label: 'Até 1.100 kg' },
      { value: '1400', label: 'Até 1.400 kg' },
      { value: '1800', label: 'Até 1.800 kg' },
      { value: '2450', label: 'Até 2.450 kg' },
      { value: '3150', label: 'Até 3.150 kg' },
      { value: UNKNOWN, label: 'Ainda não sei / preciso de ajuda para dimensionar' },
    ],
  },
  {
    id: 'fc-configuracao',
    contextRef: 'fc-forno-cadinho',
    title: 'Qual configuração de forno cadinho você tem em mente?',
    helpText: 'Categoria com pouca documentação técnica disponível até o momento.',
    multiple: false,
    allowUnknown: true,
    unknownValue: UNKNOWN,
    options: [
      { value: 'estacionario', label: 'Estacionário' },
      { value: 'basculante', label: 'Basculante' },
      { value: UNKNOWN, label: 'Ainda não sei' },
    ],
  },
];

export const questionsOnda1: ContextQuestion[] = rawQuestions.map((question) =>
  contextQuestionSchema.parse(question)
);
