import type { Metadata } from 'next';

import { Container } from '@/components/container';
import { ContactPageContent } from '@/features/contact/contact-page-content';

export const metadata: Metadata = { title: 'Contato | Jung-Hormesa' };

export default function ContatoPage() {
  return (
    <Container className="max-w-2xl space-y-6 py-12">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Fale com a nossa equipe</h1>
        <p className="mt-2 text-muted-foreground">
          Preencha o formulário abaixo e entraremos em contato.
        </p>
      </div>
      <ContactPageContent />
    </Container>
  );
}
