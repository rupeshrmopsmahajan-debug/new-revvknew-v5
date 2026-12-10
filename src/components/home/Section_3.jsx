import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { Reveal } from '../ui/Reveal';
import { Button } from '../ui/Button';
import { IconExternalLink } from '@tabler/icons-react';

const STEP_KEYS = ['audience', 'messaging', 'launch', 'reporting'];
const STAT_KEYS = ['replyRate', 'meetings', 'firstMeeting'];

function Photo({ src, alt, className = '' }) {
  return (
    <div className={`group relative isolate overflow-hidden rounded-xl ${className}`}>
      <Reveal effect="aperture" className="absolute inset-0">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 1280px) 300px, (min-width: 768px) 22vw, 45vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </Reveal>
    </div>
  );
}

export async function Section_3() {
  const t = await getTranslations('Section_3');

  const images = {
    main: {
      src: t('images.main.src'),
      alt: t('images.main.alt'),
    },
    one: {
      src: t('images.one.src'),
      alt: t('images.one.alt'),
    },
    two: {
      src: t('images.two.src'),
      alt: t('images.two.alt'),
    },
    banner: {
      src: t('images.banner.src'),
      alt: t('images.banner.alt'),
      width: Number(t.raw('images.banner.width') ?? 1200),
      height: Number(t.raw('images.banner.height') ?? 630),
    },
  };

  const ctaHref = t.raw('ctaHref') ?? 'https://example.com';

  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="content-container section-padding"
    >
      <div className="grid gap-10 md:grid-cols-2 md:gap-12 lg:gap-16">
        {/* Sticky main image */}
        <div className="relative isolate aspect-4/3 overflow-hidden rounded-xl md:sticky md:top-[calc(var(--header-h-lg,4.75rem)+1.5rem)] md:aspect-auto md:h-[calc(100svh-var(--header-h-lg,4.75rem)-3rem)] md:self-start">
          <Reveal effect="aperture" className="absolute inset-0">
            <Image
              src={images.main.src}
              alt={images.main.alt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </Reveal>
        </div>

        <div className="grid content-start gap-12 md:gap-14">
          <header className="section-head">
            <p className="section-eyebrow">{t('eyebrow')}</p>
            <h2 id="process-title" className="section-title">
              {t('title')}
            </h2>
            <p className="section-lead">{t('lead')}</p>
          </header>

          <dl className="grid grid-cols-3 divide-x divide-border rounded-xl border border-border bg-card shadow-sm">
            {STAT_KEYS.map((key) => (
              <div key={key} className="flex flex-col-reverse justify-end gap-2 p-4 sm:p-6">
                <dt className="text-xs leading-snug text-muted-foreground sm:text-sm">
                  {t(`stats.${key}.label`)}
                </dt>
                <dd className="text-[clamp(1.5rem,2.6vw,2.5rem)] leading-none font-medium tracking-tight text-foreground tabular-nums">
                  {t(`stats.${key}.value`)}
                </dd>
              </div>
            ))}
          </dl>

          <div className="grid grid-cols-2 items-end gap-3 sm:gap-4">
            <Photo src={images.one.src} alt={images.one.alt} className="aspect-4/5" />
            <Photo src={images.two.src} alt={images.two.alt} className="aspect-square" />
          </div>

          <ol className="divide-y divide-border border-y border-border">
            {STEP_KEYS.map((key, index) => (
              <li key={key} className="grid gap-x-5 gap-y-3 py-6 lg:grid-cols-[1fr_2fr]">
                <div className="grid content-start gap-1">
                  <span
                    aria-hidden="true"
                    className="text-xs font-semibold tracking-[0.14em] text-primary tabular-nums"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="card-title">{t(`steps.${key}.name`)}</h3>
                  <p className="card-text text-sm">{t(`steps.${key}.when`)}</p>
                </div>
                <div className="grid content-start gap-3">
                  <p className="card-text text-foreground/90">{t(`steps.${key}.text`)}</p>
                  <p className="card-text text-sm">
                    <span className="font-medium text-foreground">{t('outputPrefix')}</span>
                    {t(`steps.${key}.output`)}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <Reveal effect="aperture" className="overflow-hidden rounded-xl">
            <Image
              src={images.banner.src}
              alt={images.banner.alt}
              width={images.banner.width}
              height={images.banner.height}
              sizes="(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw"
              className="h-auto w-full"
            />
          </Reveal>

          <figure className="grid gap-4 border-l-2 border-primary pl-5 sm:pl-6">
            <blockquote className="text-[clamp(1.25rem,2.2vw,1.875rem)] leading-snug font-medium tracking-tight text-balance text-foreground">
              “{t('quote.text')}”
            </blockquote>
            <figcaption className="card-text text-sm">
              <span className="font-medium text-foreground">{t('quote.name')}</span>,{' '}
              {t('quote.role')}
            </figcaption>

            <Button
              size="xl"
              pill
              variant="outline"
              as="a"
              href={ctaHref}
              target="_blank"
              rel="noreferrer"
              rightIcon={<IconExternalLink stroke={2} />}
              iconMotion="external"
              className="mt-2 justify-self-start"
            >
              {t('cta')}
            </Button>
          </figure>
        </div>
      </div>
    </section>
  );
}
