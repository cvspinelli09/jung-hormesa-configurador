import type { Metadata } from 'next';

import { Container } from '@/components/container';
import { ResultView } from '@/features/recommendations/result-view';

export const metadata: Metadata = { title: 'Resultado | Jung-Hormesa' };

export default function ResultadoPage() {
  return (
    <Container className="max-w-4xl">
      <ResultView />
    </Container>
  );
}
