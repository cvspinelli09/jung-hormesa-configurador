'use client';

import { Button } from '@/components/ui/button';
import { useLocale } from '@/content/i18n/locale-context';

export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, setLocale, t } = useLocale();

  return (
    <div className={className} role="group" aria-label={t.header.languageLabel}>
      <Button
        type="button"
        variant={locale === 'pt' ? 'secondary' : 'ghost'}
        size="sm"
        aria-pressed={locale === 'pt'}
        onClick={() => setLocale('pt')}
      >
        PT
      </Button>
      <Button
        type="button"
        variant={locale === 'en' ? 'secondary' : 'ghost'}
        size="sm"
        aria-pressed={locale === 'en'}
        onClick={() => setLocale('en')}
      >
        EN
      </Button>
    </div>
  );
}
