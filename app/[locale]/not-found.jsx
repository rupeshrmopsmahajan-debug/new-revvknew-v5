'use client';

import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { IconArrowLeft } from '@tabler/icons-react';
import { Button } from '@/components/ui/Button';

const ENTER =
  'animate-in fade-in slide-in-from-bottom-4 duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] fill-mode-both motion-reduce:animate-none';

const stagger = (index, step = 60) => ({
  animationDelay: `${index * step}ms`,
});

export default function NotFound() {
  const t = useTranslations('NotFound');
  const router = useRouter();

  return (
    <section
      data-slot="not-found-page"
      className="flex min-h-svh items-center justify-center bg-background py-20"
    >
      <div className="content-container mx-auto w-full max-w-2xl px-6 md:px-10">
        <div className="flex flex-col items-start gap-6">
          {/* Eyebrow / 404 Code */}
          <span
            style={stagger(0)}
            className={`${ENTER} text-xs font-semibold tracking-[0.14em] text-primary uppercase`}
          >
            {t('code')}
          </span>

          {/* Editorial Title */}
          <h1
            style={stagger(1)}
            className={`${ENTER} text-4xl leading-[1.08] font-medium tracking-tight text-foreground sm:text-5xl md:text-6xl`}
          >
            {t('title')}
          </h1>

          {/* Description */}
          <p
            style={stagger(2)}
            className={`${ENTER} max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg`}
          >
            {t('body')}
          </p>

          {/* Actions */}
          <div style={stagger(3)} className={`${ENTER} mt-2 flex flex-wrap items-center gap-3`}>
            <Button as="a" href="/">
              {t('home')}
            </Button>

            <Button
              type="button"
              variant="ghost"
              leftIcon={<IconArrowLeft size={18} stroke={2} />}
              iconMotion="back"
              onClick={() => router.back()}
            >
              {t('back')}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
