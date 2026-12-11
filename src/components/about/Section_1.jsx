'use client';

import Image from 'next/image';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@radix-ui/react-tooltip';

const PILL_IMAGES = ['/home/cta/avatar-1.jpg', '/home/cta/avatar-2.jpg'];

function PhotoPill({ src, testimonial, expandClass = '' }) {
  return (
    <TooltipProvider delayDuration={100}>
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            type="button"
            aria-label={testimonial?.name}
            className={`relative mx-2 inline-block h-11 w-11 origin-center overflow-hidden rounded-full border-2 border-background bg-muted align-middle shadow-sm transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:h-14 sm:w-14 md:h-16 md:w-16 ${expandClass}`}
          >
            <Image
              src={src}
              alt={testimonial?.name ?? ''}
              fill
              sizes="(max-width: 639px) 44px, (max-width: 767px) 56px, 128px"
              className="object-cover"
            />
          </button>
        </TooltipTrigger>
        {testimonial && (
          <TooltipContent
            side="bottom"
            sideOffset={8}
            className="z-50 max-w-xs rounded-lg border border-border bg-popover p-4 text-left text-popover-foreground shadow-lg"
          >
            <p className="mb-2 text-sm leading-relaxed">“{testimonial.quote}”</p>
            <p className="text-sm font-medium text-foreground">{testimonial.name}</p>
            <p className="text-xs text-muted-foreground">{testimonial.role}</p>
          </TooltipContent>
        )}
      </Tooltip>
    </TooltipProvider>
  );
}

function AchievementsCard({ title, description, achievements = [] }) {
  if (!achievements.length && !title) return null;

  return (
    <div className="relative mt-12 overflow-hidden rounded-xl border border-border bg-card p-6 shadow-xs sm:mt-16 sm:p-10 md:p-14">
      <div className="relative z-10 mx-auto flex max-w-2xl flex-col gap-3 text-center">
        {title && <h3 className="section-title">{title}</h3>}
        {description && <p className="section-lead mx-auto max-w-lg">{description}</p>}
      </div>

      {achievements.length > 0 && (
        <div className="relative z-10 mt-10 grid grid-cols-2 gap-8 text-center sm:mt-12 lg:grid-cols-4">
          {achievements.map((item, idx) => (
            <div className="flex flex-col items-center gap-2" key={`${item.label}-${idx}`}>
              <span className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:text-5xl">
                {item.value}
              </span>
              <p className="text-sm text-muted-foreground sm:text-base">{item.label}</p>
            </div>
          ))}
        </div>
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] mask-[linear-gradient(to_bottom_right,#000,transparent_75%)] bg-size-[72px_72px] opacity-60 md:block"
      />
    </div>
  );
}

export function Section_1({ data = {} }) {
  const testimonials = data.testimonials ?? [];
  const achievements = data.achievements ?? [];

  return (
    <section className="section-padding bg-muted/50">
      <div className="content-container">
        <div className="mx-auto max-w-5xl text-center">
          {data.badge && <span className="tag mb-6 sm:mb-8">{data.badge}</span>}

          <h2 className="text-2xl leading-tight font-medium tracking-tight text-balance text-foreground sm:text-4xl lg:text-5xl">
            {data.title_1}
            <PhotoPill
              src={PILL_IMAGES[0]}
              testimonial={testimonials[0]}
              expandClass="md:focus-visible:w-28"
            />
            {data.title_2}
            <PhotoPill
              src={PILL_IMAGES[1]}
              testimonial={testimonials[1]}
              expandClass="md:focus-visible:w-28"
            />
            {data.title_3}
          </h2>

          {data.description && (
            <p className="section-lead mx-auto mt-6 max-w-2xl">{data.description}</p>
          )}
        </div>

        <AchievementsCard
          title={data.achievements_title}
          description={data.achievements_description}
          achievements={achievements}
        />
      </div>
    </section>
  );
}
