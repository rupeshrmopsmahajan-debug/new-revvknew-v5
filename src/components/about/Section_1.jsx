'use client';

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@radix-ui/react-tooltip';

const PILL_IMAGES = ['/home/cta/avatar-1.jpg', '/home/cta/avatar-2.jpg'];

function PhotoPill({ src, testimonial, expandClass }) {
  return (
    <TooltipProvider delayDuration={100}>
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            type="button"
            aria-label={testimonial?.name}
            className={`relative mx-2 inline-block h-11 w-11 origin-center overflow-hidden rounded-full border-2 border-background bg-muted align-middle shadow-sm transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:h-14 sm:w-14 md:h-16 md:w-16 ${expandClass}`}
          >
            <img src={src} alt="" className="h-full w-full object-cover" />
          </button>
        </TooltipTrigger>
        {testimonial && (
          <TooltipContent
            side="bottom"
            sideOffset={8}
            className="z-50 max-w-xs rounded-xl border border-border bg-card p-4 text-left text-card-foreground shadow-lg"
          >
            <p className="mb-2 text-sm leading-relaxed">“{testimonial.quote}”</p>
            <p className="text-sm font-medium">{testimonial.name}</p>
            <p className="text-xs text-muted-foreground">{testimonial.role}</p>
          </TooltipContent>
        )}
      </Tooltip>
    </TooltipProvider>
  );
}

export function Section_1({ data = {} }) {
  // const results = data.results ?? [];
  const testimonials = data.testimonials ?? [];

  return (
    <section className="section-padding bg-muted/50">
      <div className="content-container">
        <div className="mx-auto max-w-5xl text-center">
          {data.badge && <span className="tag mb-8">{data.badge}</span>}

          <h2 className="text-2xl leading-tight font-medium tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {data.title_1}
            <PhotoPill
              src={PILL_IMAGES[0]}
              testimonial={testimonials[0]}
              expandClass=" md:focus-visible:w-32"
            />
            {data.title_2}
            <PhotoPill
              src={PILL_IMAGES[1]}
              testimonial={testimonials[1]}
              expandClass=" md:focus-visible:w-32"
            />
            {data.title_3}
          </h2>

          {data.description && (
            <p className="section-lead mx-auto mt-6 max-w-2xl">{data.description}</p>
          )}
        </div>
        <About3 />
      </div>
    </section>
  );
}

const defaultAchievements = [
  { label: 'Companies Supported', value: '300+' },
  { label: 'Projects Finalized', value: '800+' },
  { label: 'Happy Customers', value: '99%' },
  { label: 'Recognized Awards', value: '10+' },
];

const About3 = ({
  achievementsTitle = 'Our Achievements in Numbers',
  achievementsDescription = 'Providing businesses with effective tools to improve workflows, boost efficiency, and encourage growth.',
  achievements = defaultAchievements,
}) => {
  return (
    <section className="mt-16">
      <div className="container mx-auto">
        <div className="relative overflow-hidden rounded-xl bg-background p-10 md:p-16">
          <div className="flex flex-col gap-4 text-center">
            <h2 className="text-4xl font-semibold">{achievementsTitle}</h2>
            <p className="mx-auto max-w-md text-muted-foreground">{achievementsDescription}</p>
          </div>
          <div className="mt-10 flex flex-wrap justify-between gap-10 text-center">
            {achievements.map((item, idx) => (
              <div className="flex flex-col gap-4" key={item.label + idx}>
                <p>{item.label}</p>
                <span className="text-4xl font-semibold md:text-5xl">{item.value}</span>
              </div>
            ))}
          </div>
          <div className="pointer-events-none absolute -top-1 right-1 z-10 hidden h-full w-full bg-[linear-gradient(to_right,hsl(var(--muted-foreground))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--muted-foreground))_1px,transparent_1px)] mask-[linear-gradient(to_bottom_right,#000,transparent,transparent)] bg-size-[80px_80px] opacity-15 md:block"></div>
        </div>
      </div>
    </section>
  );
};
