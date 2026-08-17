import type { Metadata } from 'next';
import { Suspense } from 'react';

import { ExplorarView } from '@/features/explorar/explorar-view';

export const metadata: Metadata = {
  title: 'Explorar (Beta) | Jung-Hormesa',
  description:
    'Explore tecnologias, compare alternativas e refine sua necessidade até chegar a uma configuração técnica preliminar.',
};

export default function ExplorarPage() {
  return (
    <Suspense fallback={null}>
      <ExplorarView />
    </Suspense>
  );
}
