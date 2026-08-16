import { z } from 'zod';

export const solutionFamilySchema = z.object({
  id: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9-]+$/, 'slug deve ser kebab-case'),
  nome: z.string().min(1),
  resumo: z.string().min(1),
  descricao: z.string().min(1),
  necessidadesRelacionadas: z.array(z.string()).default([]),
  metaisRelacionados: z.array(z.string()).default([]),
  materiasPrimasRelacionadas: z.array(z.string()).default([]),
  processosRelacionados: z.array(z.string()).default([]),
  objetivosRelacionados: z.array(z.string()).default([]),
  capacidadesRelacionadas: z.array(z.string()).default([]),
  fluxoPreliminar: z.array(z.string()).default([]),
  modulosRelacionados: z.array(z.string()).default([]),
  beneficios: z.array(z.string()).default([]),
  informacoesAdicionaisNecessarias: z.array(z.string()).default([]),
  aviso: z.string().min(1),
  statusPublicavel: z.boolean(),
});

export type SolutionFamily = z.infer<typeof solutionFamilySchema>;
