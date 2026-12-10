'use client';

import { useTranslations } from 'next-intl';
import { useEffect } from 'react';
import { Button } from '../../src/components/ui/Button';

export default function Error({ error, reset }) {
  const t = useTranslations('Error');

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-6xl flex-col items-center justify-center px-4 text-center">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{t('title')}</h1>
      <p className="mt-4 max-w-md text-muted-foreground">{t('description')}</p>

      <Button type="button" onClick={reset} className="mt-8">
        {t('retry')}
      </Button>
    </div>
  );
}
