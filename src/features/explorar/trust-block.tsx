import { Container } from '@/components/container';
import { useT } from '@/content/i18n/locale-context';

export function TrustBlock() {
  const t = useT();

  return (
    <section className="border-t border-border bg-muted/30 py-14">
      <Container className="max-w-3xl">
        <h2 className="text-xl font-semibold text-foreground">{t.home.trust.title}</h2>
        <ul className="mt-4 space-y-2">
          {t.home.trust.body.map((line) => (
            <li key={line} className="text-sm text-muted-foreground">
              {line}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
