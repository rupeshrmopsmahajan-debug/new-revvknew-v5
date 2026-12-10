'use client';

import { useId, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { IconPlus } from '@tabler/icons-react';
import { cn } from '@/lib/cn';
import { Reveal } from '../ui/Reveal';

export function Section_11({ items: itemsProp, defaultOpen = 0, namespace = 'Section_10.faq' }) {
  const t = useTranslations(namespace);
  const uid = useId();
  const [open, setOpen] = useState(defaultOpen);
  // Keep the image anchored to the last opened item when all accordions are closed.
  const [shown, setShown] = useState(defaultOpen ?? 0);

  const content = useMemo(() => {
    const rawItems = itemsProp ?? (t.has('items') ? t.raw('items') : []);
    const parsedItems = Array.isArray(rawItems) ? rawItems : [];

    return {
      eyebrow: t.has('eyebrow') ? t('eyebrow') : '',
      title: t.has('title') ? t('title') : '',
      lead: t.has('lead') ? t('lead') : '',
      hasStillHaveQuestion: t.has('stillHaveQuestion'),
      contactHref: t.has('contactHref') ? t('contactHref') : '#contact',
      items: parsedItems,
    };
  }, [itemsProp, t]);

  const toggle = (index) => {
    if (open === index) {
      setOpen(null);
      return;
    }
    setOpen(index);
    setShown(index);
  };

  if (content.items.length === 0) return null;

  const activeIndex = shown !== null && shown >= 0 && shown < content.items.length ? shown : 0;

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="content-container section-padding bg-background text-foreground"
    >
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="min-w-0 pt-4 sm:pt-6 lg:pt-10">
          <header className="section-head">
            {content.eyebrow && <p className="section-eyebrow">{content.eyebrow}</p>}
            {content.title && (
              <h2 id="faq-title" className="section-title mt-2">
                {content.title}
              </h2>
            )}
            {content.lead && <p className="section-lead mt-3 text-pretty">{content.lead}</p>}
            {content.hasStillHaveQuestion && (
              <p className="card-text mt-6">
                {t.rich('stillHaveQuestion', {
                  link: (chunks) => (
                    <Link
                      href={content.contactHref}
                      className="rounded-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                    >
                      {chunks}
                    </Link>
                  ),
                })}
              </p>
            )}
          </header>

          <div className="border-t border-border">
            {content.items.map(({ question, answer }, i) => {
              const isOpen = open === i;
              const buttonId = `${uid}-q${i}`;
              const panelId = `${uid}-a${i}`;

              return (
                <div key={`${question}-${i}`} className="border-b border-border last:border-0">
                  <h3>
                    <button
                      type="button"
                      id={buttonId}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(i)}
                      className="group flex w-full items-center justify-between gap-6 rounded-md py-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
                    >
                      <span
                        className={cn(
                          'text-lg leading-snug font-medium tracking-tight transition-colors duration-300 motion-reduce:transition-none',
                          isOpen
                            ? 'text-foreground'
                            : 'text-muted-foreground group-hover:text-foreground',
                        )}
                      >
                        {question}
                      </span>
                      <span
                        className={cn(
                          'grid size-8 shrink-0 place-items-center rounded-full border transition-colors duration-300 motion-reduce:transition-none',
                          isOpen
                            ? 'border-primary bg-primary text-primary-foreground'
                            : 'border-border bg-card text-foreground group-hover:border-primary',
                        )}
                      >
                        <IconPlus
                          aria-hidden="true"
                          stroke={1.75}
                          className={cn(
                            'size-4 transition-transform duration-300 motion-reduce:transition-none',
                            isOpen && 'rotate-45',
                          )}
                        />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    inert={!isOpen}
                    className={cn(
                      'grid transition-[grid-template-rows] duration-500 ease-out motion-reduce:transition-none',
                      isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="card-text pr-14 pb-6 text-pretty">{answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative isolate aspect-4/3 overflow-hidden rounded-xl border border-border bg-card lg:sticky lg:top-[calc(var(--header-h-lg,4.75rem)+1.5rem)] lg:aspect-auto lg:h-[calc(100svh-var(--header-h-lg,4.75rem)-3rem)] lg:self-start">
          <Reveal effect="aperture" className="relative h-full w-full">
            {content.items.map(
              (item, i) =>
                item.img && (
                  <Image
                    key={`${item.question}-${i}`}
                    src={item.img}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className={cn(
                      'object-cover transition-[opacity,scale] duration-700 ease-out motion-reduce:transition-none',
                      activeIndex === i ? 'scale-100 opacity-100' : 'scale-105 opacity-0',
                    )}
                  />
                ),
            )}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-linear-to-t from-primary/70 via-primary/15 to-transparent"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
