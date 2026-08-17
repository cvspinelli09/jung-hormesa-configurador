import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useT } from '@/content/i18n/locale-context';
import { applicationCompatibilityLevel, type DocumentedLevel } from '@/features/technology/compatibility';

export function CompatibilityBadge({ documented }: { documented: DocumentedLevel }) {
  const t = useT();
  const applicationLevel = applicationCompatibilityLevel();

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>{t.compatibility.documented.title}</CardTitle>
          <CardDescription>
            {documented === 'withDatasheet' ? t.compatibility.documented.withDatasheet : t.compatibility.documented.matrixOnly}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-xs text-muted-foreground">{t.compatibility.documented.note}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t.compatibility.application.title}</CardTitle>
          <CardDescription>
            {applicationLevel === 'needMoreInfo'
              ? t.compatibility.application.needMoreInfo
              : applicationLevel === 'likely'
                ? t.compatibility.application.likely
                : t.compatibility.application.high}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-xs text-muted-foreground">{t.compatibility.application.note}</p>
        </CardContent>
      </Card>
    </div>
  );
}
