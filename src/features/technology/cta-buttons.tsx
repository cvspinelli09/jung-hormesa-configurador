import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { useT } from '@/content/i18n/locale-context';

export function CtaButtons() {
  const t = useT();

  return (
    <div className="flex flex-wrap gap-3">
      <Button
        className="font-semibold"
        nativeButton={false}
        render={<Link href="/contato">{t.cta.requestReview}</Link>}
      />
      <Button
        variant="outline"
        className="font-semibold"
        nativeButton={false}
        render={<Link href="/contato">{t.cta.sendProcessData}</Link>}
      />
      <Button
        variant="outline"
        className="font-semibold"
        nativeButton={false}
        render={<Link href="/contato">{t.cta.requestQuote}</Link>}
      />
    </div>
  );
}
