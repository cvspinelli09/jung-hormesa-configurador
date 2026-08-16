import { z } from 'zod';

export const contactFormSchema = z.object({
  nome: z.string().trim().min(2, 'Informe seu nome.'),
  empresa: z.string().trim().min(2, 'Informe sua empresa.'),
  email: z.string().trim().email('Informe um e-mail válido.'),
  telefone: z.string().trim().optional().or(z.literal('')),
  cidade: z.string().trim().optional().or(z.literal('')),
  estado: z.string().trim().optional().or(z.literal('')),
  mensagem: z.string().trim().optional().or(z.literal('')),
  consentimento: z.literal(true, 'É necessário autorizar o contato para enviar o formulário.'),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export const CONTACT_CONSENT_TEXT =
  'Autorizo a Jung-Hormesa a utilizar os dados fornecidos para entrar em contato sobre esta solicitação.';
