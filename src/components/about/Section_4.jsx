'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { IconArrowRight } from '@tabler/icons-react';
import { TimelineContent } from './timeline-animation';
import { VerticalCutReveal } from './vertical-cut-reveal';

const MAIN_IMAGE = '/home/trash/johnson-wang-ii4sr-nkkbc-unsplash.webp';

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

  return (
    <section className="section-padding bg-background" ref={heroRef}>
      <div className="content-container">
        <div className="max-w-4xl">
          <div className="mb-5 flex items-center gap-2">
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

          <h1 className="text-3xl leading-[1.08] font-medium tracking-tight text-foreground sm:text-5xl lg:text-6xl">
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
              {data.title ?? ''}
            </VerticalCutReveal>
          </h1>
        </div>

        <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          <TimelineContent
            as="figure"
            animationNum={2}
            timelineRef={heroRef}
            customVariants={revealVariants}
            className="relative lg:col-span-7"
          >
            <div className="aspect-4/3 overflow-hidden rounded-4xl bg-muted">
              <img
                src={MAIN_IMAGE}
                alt={data.image_alt ?? ''}
                className="h-full w-full object-cover"
                loading="eager"
              />
            </div>

            <figcaption className="absolute right-0 bottom-0 max-w-60 rounded-tl-4xl bg-background pt-5 pl-5 sm:max-w-[18rem] sm:pt-6 sm:pl-6">
              <p className="text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
                {data.badge_value}
              </p>
              <p className="mt-1 text-xs leading-snug text-muted-foreground sm:text-sm">
                {data.badge_label}
              </p>
            </figcaption>
          </TimelineContent>

          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div className="space-y-5">
              <TimelineContent
                as="p"
                animationNum={3}
                timelineRef={heroRef}
                customVariants={revealVariants}
                className="section-lead"
              >
                {data.description_1}
              </TimelineContent>
              <TimelineContent
                as="p"
                animationNum={4}
                timelineRef={heroRef}
                customVariants={revealVariants}
                className="card-text"
              >
                {data.description_2}
              </TimelineContent>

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
                <Link
                  href={data.cta_href ?? '/contact'}
                  className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground transition-all duration-300 hover:gap-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  {data.cta_label}
                  <IconArrowRight size={20} aria-hidden="true" />
                </Link>
              </TimelineContent>
            )}
          </div>
        </div>

        <BoldStats />
      </div>
    </section>
  );
}

const BoldStats = () => {
  return (
    <section className="flex flex-col justify-center bg-background">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-20 px-5 py-16">
        <div className="items-center justify-between gap-8 border-b border-border pb-5 md:flex">
          <div className="flex flex-col items-baseline gap-4 md:flex-row">
            <span className="shrink-0 text-8xl font-medium tracking-tighter text-foreground md:text-8xl lg:text-9xl">
              10B+
            </span>
            <div className="max-w-xs">
              <h3 className="text-xl font-semibold tracking-tight">API Calls Monthly</h3>
              <p className="text-sm text-pretty text-muted-foreground">
                Serving the world&apos;s most demanding applications with zero latency.
              </p>
            </div>
          </div>
          <img
            src="https://cdn.21st.dev/assets/mirror/9e/9e304f5e96261a40685f083c0dfd1af95278a6f956a1143f2f7425c38b10b21b.jpg"
            alt="supportive img"
            className="mt-6 h-52 w-full shrink-0 rounded-lg object-cover sm:w-96 md:mt-0"
          />
        </div>

        <div className="flex items-center justify-between gap-5">
          <div>
            <p className="mb-2 text-4xl font-medium tracking-tighter text-foreground md:text-5xl">
              0.1ms
            </p>
            <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
              P99 Latency
            </p>
          </div>
          <div>
            <p className="mb-2 text-4xl font-medium tracking-tighter text-foreground md:text-5xl">
              142
            </p>
            <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
              Global Regions
            </p>
          </div>
          <div>
            <p className="mb-2 text-4xl font-medium tracking-tighter text-foreground md:text-5xl">
              142
            </p>
            <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
              Global Regions
            </p>
          </div>
          <div>
            <p className="mb-2 text-4xl font-medium tracking-tighter text-foreground md:text-5xl">
              142
            </p>
            <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
              Global Regions
            </p>
          </div>
          <div>
            <p className="mb-2 text-4xl font-medium tracking-tighter text-foreground md:text-5xl">
              24/7
            </p>
            <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
              Human Support
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
