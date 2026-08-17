import { Container } from '@/components/container';
import { useT } from '@/content/i18n/locale-context';

export function FmtCapacityHighlights() {
  const t = useT();
  const items = [t.fmtPage.highlights.fusion, t.fmtPage.highlights.holding, t.fmtPage.highlights.sideWell, t.fmtPage.highlights.efficiency];

  return (
    <section className="border-b border-border bg-muted/30 py-10">
      <Container>
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          {items.map((item) => (
            <div key={item.label} className="text-center">
              <p className="font-display text-2xl font-bold tracking-[-0.02em] text-foreground sm:text-3xl">
                {item.value}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{item.label}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-muted-foreground">{t.fmtPage.highlights.efficiencyNote}</p>
      </Container>
    </section>
  );
}
