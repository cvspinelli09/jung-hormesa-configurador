import Link from 'next/link';

import { Container } from '@/components/container';
import { Button } from '@/components/ui/button';
import { naoEncontrado } from '@/content/copy';

export default function NotFound() {
  return (
    <Container className="flex max-w-md flex-col items-center gap-4 py-24 text-center">
      <h1 className="text-2xl font-bold text-foreground">{naoEncontrado.titulo}</h1>
      <p className="text-muted-foreground">{naoEncontrado.descricao}</p>
      <Button nativeButton={false} render={<Link href="/">{naoEncontrado.cta}</Link>} />
    </Container>
  );
}
