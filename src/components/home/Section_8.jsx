'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { cn } from '../../lib/cn';
import { Reveal } from '../ui/Reveal';
import { Button } from '../ui/Button';
import { IconExternalLink } from '@tabler/icons-react';

const AVATAR_KEYS = ['jd', 'sl', 'mv'];
const CARD_KEYS = ['designFundamentals', 'advancedMotion'];

function CourseCard({ card }) {
  const hasImage = Boolean(card.image);
  const [imageLoaded, setImageLoaded] = useState(!hasImage);
  const [revealed, setRevealed] = useState(!hasImage);
  const isExternal = /^https?:\/\//.test(card.cta?.link ?? '');

  // scrim + content only play once the image is loaded AND the aperture has started
  const ready = imageLoaded && revealed;

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setImageLoaded(!hasImage);
    setRevealed(!hasImage);
  }, [hasImage, card.image]);

  const handleImageReady = useCallback(() => setImageLoaded(true), []);
  const handleReveal = useCallback(() => setRevealed(true), []);

  return (
    <article className="group relative isolate flex min-h-88 w-full min-w-0 flex-col overflow-hidden rounded-xl sm:min-h-96 md:aspect-16/10">
      {hasImage && (
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <Reveal effect="aperture" onReveal={handleReveal} className="relative h-full w-full">
            <Image
              src={card.image}
              alt={card.imageAlt ?? ''}
              fill
              sizes="(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw"
              onLoad={handleImageReady}
              onError={handleImageReady}
              className="object-cover object-center transition-transform duration-1000 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          </Reveal>

          {/* Dark scrim: starts fully transparent, fades in AFTER the image opens */}
          <div
            aria-hidden="true"
            className={cn(
              'absolute inset-0 transition-opacity delay-500 duration-700 ease-out',
              'motion-reduce:transition-none motion-reduce:delay-0',
              ready ? 'opacity-100' : 'opacity-0',
              card.invert
                ? 'bg-linear-to-t from-black/90 via-black/55 to-black/15'
                : 'bg-linear-to-t from-black/80 via-black/35 to-transparent',
            )}
          />
        </div>
      )}

      {/* Content: appears last, after the scrim has started darkening */}
      <div
        className={cn(
          'relative z-10 mt-auto flex min-w-0 flex-col items-start gap-4 p-6 sm:p-8',
          'transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
          'motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none motion-reduce:delay-0',
          hasImage && 'delay-850',
          ready ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0',
        )}
      >
        {/* ...tag, title, subtitle, Button unchanged... */}
        {/* <div
        className={cn(
          'relative z-10 mt-auto flex min-w-0 flex-col items-start gap-4 p-6 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none sm:p-8',
          imageLoaded ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0',
        )}
      > */}
        {card.tag && (
          <p className="tag border-white/25 bg-black/50 text-white backdrop-blur-xs">{card.tag}</p>
        )}

        <div className="max-w-xl min-w-0">
          <h3 className="card-title text-xl wrap-break-word text-white sm:text-2xl md:text-3xl">
            {card.title}
          </h3>
          {card.subtitle && (
            <p className="card-text mt-2 line-clamp-3 text-sm wrap-break-word text-white/85 sm:text-base">
              {card.subtitle}
            </p>
          )}
        </div>

        {card.cta?.text && (
          <Button
            size="md"
            variant="secondary"
            as="a"
            href={card.cta.link || '#'}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noreferrer' : undefined}
            rightIcon={<IconExternalLink stroke={2} aria-hidden="true" />}
            iconMotion="external"
            className="mt-1 max-w-full justify-self-start border border-white/15 shadow-sm"
          >
            {card.cta.text}
          </Button>
        )}
      </div>
      {/* </div> */}
    </article>
  );
}

function Avatars({ avatars }) {
  return (
    <div aria-hidden="true" className="flex shrink-0 -space-x-2.5">
      {avatars.map((avatar, index) => (
        <span
          key={`${avatar.src}-${index}`}
          className="relative inline-flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted text-xs font-medium text-muted-foreground ring-2 ring-background"
        >
          {avatar.src ? (
            <Image
              src={avatar.src}
              alt=""
              fill
              sizes="36px"
              className="object-cover object-center"
            />
          ) : (
            avatar.fallback
          )}
        </span>
      ))}
    </div>
  );
}

function Hero08({ eyebrow, title, description, socialProof, avatars = [], cards = [] }) {
  const hasSocialProof = Boolean(socialProof) || avatars.length > 0;

  return (
    <section
      id="courses"
      aria-labelledby="courses-title"
      className="section-padding overflow-x-clip bg-background text-foreground"
    >
      <div className="content-container min-w-0">
        <header className="section-head grid w-full max-w-none min-w-0 items-end gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-16">
          <div className="min-w-0">
            {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
            {title && (
              <h2 id="courses-title" className="section-title mt-2 wrap-break-word">
                {title}
              </h2>
            )}
          </div>

          <div className="flex min-w-0 flex-col items-start gap-5">
            {description && <p className="section-lead wrap-break-word">{description}</p>}

            {hasSocialProof && (
              <div className="flex min-w-0 flex-wrap items-center gap-4">
                {avatars.length > 0 && <Avatars avatars={avatars} />}
                {socialProof && (
                  <p className="min-w-0 text-sm font-medium wrap-break-word text-foreground">
                    {socialProof}
                  </p>
                )}
              </div>
            )}
          </div>
        </header>

        {cards.length > 0 && (
          <ul className="grid min-w-0 gap-5 sm:gap-6 md:grid-cols-2">
            {cards.map((card, index) => (
              <li key={`${card.title}-${index}`} className="min-w-0">
                <CourseCard card={card} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export function Section_8() {
  const t = useTranslations('Section_8');

  const avatars = AVATAR_KEYS.map((key) => ({
    src: t.raw(`avatars.${key}.src`) ?? '',
    fallback: t(`avatars.${key}.fallback`),
  }));

  const cards = CARD_KEYS.map((key) => ({
    tag: t(`cards.${key}.tag`),
    title: t(`cards.${key}.title`),
    subtitle: t(`cards.${key}.subtitle`),
    image: t.raw(`cards.${key}.image`) ?? '',
    imageAlt: t(`cards.${key}.imageAlt`),
    invert: Boolean(t.raw(`cards.${key}.invert`) ?? true),
    cta: {
      text: t(`cards.${key}.ctaText`),
      link: t.raw(`cards.${key}.ctaLink`) ?? '#',
    },
  }));

  return (
    <Hero08
      eyebrow={t('eyebrow')}
      title={t('title')}
      description={t('description')}
      socialProof={t('socialProof')}
      avatars={avatars}
      cards={cards}
    />
  );
}
