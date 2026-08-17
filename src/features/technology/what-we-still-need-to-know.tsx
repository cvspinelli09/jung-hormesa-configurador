import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useT } from '@/content/i18n/locale-context';

export function WhatWeStillNeedToKnow() {
  const t = useT();

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t.compatibility.whatWeStillNeedToKnowTitle}</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
          {t.compatibility.whatWeStillNeedToKnow.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
