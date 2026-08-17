import { contextQuestionSchema, type ContextQuestion } from '@/types/graph';

const UNKNOWN = 'ainda-nao-sei';

/**
 * Perguntas de contexto da Onda 2 — ESCOPO: Fornos Revérberos, Forno Torre (FMT) e Fornos por
 * Indução (Coreless/Channel). Mesmo princípio da Onda 1: nenhuma delas é usada pelo quiz/
 * recommender atual; este arquivo não é importado por `/diagnostico` nem `/resultado`. Opções
 * sempre extraídas de dado já documentado.
 *
 * Nenhuma pergunta de capacidade é criada para HORSC nesta onda: não há tabela de modelos
 * documentada para essa variante (ver equipments/reverbero-horsc.ts) — perguntar por uma faixa
 * de capacidade inexistente seria inventar opções.
 *
 * Para o Forno Torre, a pergunta de capacidade só oferece as 2 combinações confirmadas por
 * cotação comercial real (ver equipments/torre-fmt.ts) — não esgota a matriz combinável
 * documentada nos desenhos técnicos, para não sugerir opções sem lastro comercial confirmado.
 *
 * Para Fornos por Indução, nenhuma pergunta de capacidade/potência é criada: não há tabela de
 * modelos documentada (nem Coreless nem Channel têm Equipment cadastrado). A única pergunta
 * segura é qualitativa, baseada nos critérios de seleção documentados (regime de troca de liga).
 */
const rawQuestions: ContextQuestion[] = [
  {
    id: 'reverbero-sh-capacidade',
    contextRef: 'reverbero-sh-hor-sssh',
    title: 'Qual capacidade de alumínio você precisa fundir e manter?',
    helpText: 'Baseado nos modelos documentados da linha SH/HOR-SSSH (soleira úmida). SHO.6 mantido com grafia literal da fonte.',
    multiple: false,
    allowUnknown: true,
    unknownValue: UNKNOWN,
    options: [
      { value: 'sho.6', label: 'Até 600 kg (SHO.6)' },
      { value: 'sh1.0', label: 'Até 1.000 kg (SH1.0)' },
      { value: 'sh2.0', label: 'Até 2.000 kg (SH2.0)' },
      { value: 'sh3.0', label: 'Até 3.000 kg (SH3.0)' },
      { value: 'sh6.0', label: 'Até 6.000 kg (SH6.0)' },
      { value: UNKNOWN, label: 'Ainda não sei / preciso de ajuda para dimensionar' },
    ],
  },
  {
    id: 'reverbero-tipo-soleira',
    contextRef: 'fusao-manutencao-reverbero',
    title: 'Você já sabe se precisa de soleira seca ou soleira úmida?',
    helpText: 'HORSC = soleira seca (fusão + câmara de manutenção). SH/HOR-SSSH = soleira úmida.',
    multiple: false,
    allowUnknown: true,
    unknownValue: UNKNOWN,
    options: [
      { value: 'soleira-seca', label: 'Soleira seca (HORSC)' },
      { value: 'soleira-umida', label: 'Soleira úmida (SH/HOR-SSSH)' },
      { value: UNKNOWN, label: 'Ainda não sei / preciso de ajuda para decidir' },
    ],
  },
  {
    id: 'torre-capacidade',
    contextRef: 'torre-fmt',
    title: 'Qual taxa de fusão e capacidade de manutenção você precisa?',
    helpText: 'Baseado nas combinações confirmadas por cotação comercial real da linha Forno Torre FMT.',
    multiple: false,
    allowUnknown: true,
    unknownValue: UNKNOWN,
    options: [
      { value: '1500-3000', label: 'Fusão até 1.500 kg/h, manutenção até 3.000 kg' },
      { value: '3000-6000', label: 'Fusão até 3.000 kg/h, manutenção até 6.000 kg' },
      { value: UNKNOWN, label: 'Ainda não sei / preciso de ajuda para dimensionar' },
    ],
  },
  {
    id: 'torre-variante-construtiva',
    contextRef: 'torre-fmt',
    title: 'Você já sabe se precisa de variante basculante ou estática?',
    helpText:
      'Basculante (tilting): retirada de metal por basculamento. Estática (static): forno fixo, ' +
      'retirada por tapping system — pode receber o acessório Side Well e, com ele, sistema de ' +
      'bomba de transferência.',
    multiple: false,
    allowUnknown: true,
    unknownValue: UNKNOWN,
    options: [
      { value: 'tilting', label: 'Basculante (tilting)' },
      { value: 'static', label: 'Estática (static)' },
      { value: UNKNOWN, label: 'Ainda não sei / preciso de ajuda para decidir' },
    ],
  },
  {
    id: 'inducao-regime-operacional',
    contextRef: 'controle-metalurgico-inducao',
    title: 'Qual seu regime de operação e troca de liga?',
    helpText:
      'Coreless: fusão intermitente, troca de liga sem problemas, esvaziamento completo fácil. ' +
      'Channel: fusão contínua de uma única liga (24h), troca de liga difícil, menor consumo de ' +
      'energia.',
    multiple: false,
    allowUnknown: true,
    unknownValue: UNKNOWN,
    options: [
      { value: 'troca-frequente-liga', label: 'Troco de liga com frequência (Coreless)' },
      { value: 'fusao-continua-liga-unica', label: 'Fundo uma única liga em regime contínuo (Channel)' },
      { value: UNKNOWN, label: 'Ainda não sei / preciso de ajuda para decidir' },
    ],
  },
];

export const questionsOnda2: ContextQuestion[] = rawQuestions.map((question) =>
  contextQuestionSchema.parse(question)
);
