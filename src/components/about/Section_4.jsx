 
'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { IconArrowRight } from '@tabler/icons-react';
import { Button } from '@/components/ui/Button';
import { TimelineContent } from './timeline-animation';
import { VerticalCutReveal } from './vertical-cut-reveal';

const DEFAULT_MAIN_IMAGE = '/home/trash/johnson-wang-ii4sr-nkkbc-unsplash.webp';

function BoldStats({ featured, stats = [] }) {
  if (!featured && !stats.length) return null;

  return (
    <div className="mt-14 flex flex-col gap-10 border-t border-border pt-12 sm:mt-20 sm:gap-14 sm:pt-16">
      {featured && (
        <div className="flex flex-col justify-between gap-6 border-b border-border pb-8 md:flex-row md:items-center md:gap-8 md:pb-10">
          <div className="flex flex-col items-baseline gap-3 sm:flex-row sm:gap-5">
            {featured.value && (
              <span className="shrink-0 text-5xl font-medium tracking-tighter text-foreground sm:text-7xl lg:text-8xl">
                {featured.value}
              </span>
            )}
            <div className="max-w-sm space-y-1">
              {featured.title && <h3 className="card-title">{featured.title}</h3>}
              {featured.description && (
                <p className="text-sm leading-relaxed text-pretty text-muted-foreground">
                  {featured.description}
                </p>
              )}
            </div>
          </div>

          {featured.image && (
            <div className="relative h-48 w-full shrink-0 overflow-hidden rounded-xl border border-border bg-muted sm:h-52 md:w-80 lg:w-96">
              <Image
                src={featured.image}
                alt={featured.image_alt ?? featured.title ?? ''}
                fill
                sizes="(max-width: 767px) 100vw, 384px"
                className="object-cover"
              />
            </div>
          )}
        </div>
      )}

      {stats.length > 0 && (
        <div className="grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4">
          {stats.map((item, idx) => (
            <div key={`${item.label}-${idx}`} className="space-y-1.5">
              <p className="text-3xl font-medium tracking-tight text-foreground sm:text-4xl md:text-5xl">
                {item.value}
              </p>
              <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function Section_4({ data = {} }) {
  const heroRef = useRef(null);

  const revealVariants = {
    visible: (i) => ({
      y: 0,
      opacity: 1,
      filter: 'blur(0px)',
      transition: { delay: i * 0.25, duration: 0.5 },
    }),
    hidden: { filter: 'blur(10px)', y: -20, opacity: 0 },
  };

  const pillars = data.pillars ?? [];
  const stats = data.stats ?? [];
  const mainImage = data.image || DEFAULT_MAIN_IMAGE;

  return (
    <section className="section-padding bg-background" ref={heroRef}>
      <div className="content-container">
        <div className="max-w-4xl">
          {data.eyebrow && (
            <div className="mb-4 flex items-center gap-2 sm:mb-5">
              <span className="animate-spin text-primary" aria-hidden="true">
                ✱
              </span>
              <TimelineContent
                as="span"
                animationNum={0}
                timelineRef={heroRef}
                customVariants={revealVariants}
                className="section-eyebrow"
              >
                {data.eyebrow}
              </TimelineContent>
            </div>
          )}

          {data.title && (
            <h1 className="text-3xl leading-[1.08] font-medium tracking-tight text-balance text-foreground sm:text-5xl lg:text-6xl">
              <VerticalCutReveal
                splitBy="words"
                staggerDuration={0.08}
                staggerFrom="first"
                reverse={true}
                transition={{
                  type: 'spring',
                  stiffness: 250,
                  damping: 30,
                  delay: 0.3,
                }}
              >
                {data.title}
              </VerticalCutReveal>
            </h1>
          )}
        </div>

        <div className="mt-8 grid items-stretch gap-8 sm:mt-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          <TimelineContent
            as="figure"
            animationNum={2}
            timelineRef={heroRef}
            customVariants={revealVariants}
            className="relative lg:col-span-7"
          >
            <div className="relative aspect-4/3 overflow-hidden rounded-xl border border-border bg-muted">
              <Image
                src={mainImage}
                alt={data.image_alt ?? ''}
                fill
                priority
                sizes="(max-width: 1023px) 100vw, 58vw"
                className="object-cover"
              />
            </div>

            {(data.badge_value || data.badge_label) && (
              <figcaption className="absolute inset-e-0 bottom-0 max-w-56 rounded-ts-xl border-s border-t border-border bg-background pt-4 ps-4 sm:max-w-72 sm:pt-6 sm:ps-6">
                {data.badge_value && (
                  <p className="text-2xl font-semibold tracking-tight text-primary sm:text-4xl">
                    {data.badge_value}
                  </p>
                )}
                {data.badge_label && (
                  <p className="mt-1 text-xs leading-snug text-muted-foreground sm:text-sm">
                    {data.badge_label}
                  </p>
                )}
              </figcaption>
            )}
          </TimelineContent>

          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div className="space-y-4 sm:space-y-5">
              {data.description_1 && (
                <TimelineContent
                  as="p"
                  animationNum={3}
                  timelineRef={heroRef}
                  customVariants={revealVariants}
                  className="section-lead"
                >
                  {data.description_1}
                </TimelineContent>
              )}

              {data.description_2 && (
                <TimelineContent
                  as="p"
                  animationNum={4}
                  timelineRef={heroRef}
                  customVariants={revealVariants}
                  className="card-text"
                >
                  {data.description_2}
                </TimelineContent>
              )}

              {pillars.length > 0 && (
                <TimelineContent
                  as="ul"
                  animationNum={5}
                  timelineRef={heroRef}
                  customVariants={revealVariants}
                  className="flex flex-wrap gap-2 pt-2"
                >
                  {pillars.map((pillar) => (
                    <li key={pillar} className="tag">
                      {pillar}
                    </li>
                  ))}
                </TimelineContent>
              )}
            </div>

            {data.cta_label && (
              <TimelineContent
                as="div"
                animationNum={6}
                timelineRef={heroRef}
                customVariants={revealVariants}
              >
                <Button
                  as={Link}
                  href={data.cta_href ?? '/contact'}
                  size="lg"
                  pill
                  className="w-full sm:w-auto"
                  rightIcon={<IconArrowRight size={18} stroke={1.75} />}
                  iconMotion="arrow"
                >
                  {data.cta_label}
                </Button>
              </TimelineContent>
            )}
          </div>
        </div>

        <BoldStats featured={data.featured_stat} stats={stats} />
      </div>
    </section>
  );
}