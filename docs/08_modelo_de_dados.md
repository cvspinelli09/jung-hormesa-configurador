# 08 — Modelo Simplificado de Dados

Sem banco de dados. Tudo é conteúdo estático (TypeScript/JSON) validado por Zod em
`src/types/`, consumido de `src/data/`. Nenhum dado de visitante é persistido além do estado da
sessão do diagnóstico (memória/Context — não `localStorage` permanente).

## Entidades (`src/types/`)

```ts
// diagnostic.ts
type DiagnosticStepId =
  | 'necessidade' | 'metal' | 'materiaPrima' | 'processo' | 'capacidade' | 'objetivo';

type QuestionOption = { value: string; label: string };

type Question = {
  id: DiagnosticStepId;
  title: string;
  helpText?: string;
  multiple: boolean;        // true só em "necessidade"
  allowUnknown: boolean;    // "Ainda não sei"
  options: QuestionOption[];
};

type DiagnosticAnswers = {
  necessidade: string[];
  metal?: string;
  materiaPrima?: string;
  processo?: string;
  capacidade?: string;
  objetivo?: string;
};

// solution.ts
type SolutionFamily = {
  id: string;
  slug: string;
  nome: string;
  resumo: string;
  descricao: string;
  necessidadesRelacionadas: string[];
  metaisRelacionados: string[];
  materiasPrimasRelacionadas: string[];
  processosRelacionados: string[];
  objetivosRelacionados: string[];
  capacidadesRelacionadas: string[]; // categoria não eliminatória
  fluxoPreliminar: string[];
  modulosRelacionados: string[];
  beneficios: string[];             // não quantitativos
  informacoesAdicionaisNecessarias: string[];
  aviso: string;
  statusPublicavel: boolean;
};

// recommendation.ts
type RecommendationMatch = {
  solution: SolutionFamily;
  score: number;
  matchedDimensions: DiagnosticStepId[];
};

type RecommendationResult = {
  primary: RecommendationMatch | null;
  complementary: RecommendationMatch[]; // até 3
  lowConfidence: boolean;
};

// contact.ts
type ContactFormValues = {
  nome: string;
  empresa: string;
  email: string;
  telefone?: string;
  cidade?: string;
  estado?: string;
  mensagem?: string;
  consentimento: boolean;
};
```

Todos esses tipos têm um schema Zod irmão (`*Schema`) usado tanto para validar o conteúdo
estático em tempo de build/dev quanto o formulário de contato em runtime.
