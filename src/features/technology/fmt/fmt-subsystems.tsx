import Image from 'next/image';

import { Container } from '@/components/container';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useT } from '@/content/i18n/locale-context';
import { fmtDetailAssets } from '@/data/visual-assets';

const SUBSYSTEM_IMAGES: Partial<Record<string, keyof typeof fmtDetailAssets>> = {
  tower: 'subsystemTower',
  meltingChamber: 'subsystemMeltingChamber',
  holdingChamber: 'subsystemHoldingChamber',
  burners: 'subsystemBurners',
  gasHood: 'gasHoodBaffle',
  damper: 'subsystemDamper',
  hydraulicDoors: 'subsystemHydraulicDoors',
  tiltingSystem: 'subsystemTiltingSystem',
  loadingUnit: 'subsystemLoadingUnit',
  automation: 'subsystemAutomation',
};

export function FmtSubsystems() {
  const t = useT();
  const s = t.fmtPage.subsystems;
  const items = Object.entries(s.items) as [string, { title: string; description: string }][];

  return (
    <section className="border-t border-border bg-muted/20 py-16 sm:py-20">
      <Container>
        <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-3xl">
          {s.title}
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{s.subtitle}</p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(([key, item]) => {
            const assetKey = SUBSYSTEM_IMAGES[key];
            const asset = assetKey ? fmtDetailAssets[assetKey] : undefined;
            return (
              <Card key={key} className="overflow-hidden">
                {asset ? (
                  <div className="relative aspect-[4/3] w-full bg-muted">
                    <Image src={asset.src} alt={asset.alt} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
                  </div>
                ) : null}
                <CardHeader>
                  <CardTitle>{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-6 text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-10 grid gap-8 border-t border-border pt-10 sm:grid-cols-2">
          <div>
            <h3 className="text-sm font-semibold text-foreground">{s.applicationsTitle}</h3>
            <ul className="mt-3 list-inside list-disc space-y-1 text-sm text-muted-foreground">
              {s.applications.map((application) => (
                <li key={application}>{application}</li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-muted-foreground">{s.applicationsNote}</p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">{t.fmtPage.reports.title}</h3>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">{t.fmtPage.reports.description}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
