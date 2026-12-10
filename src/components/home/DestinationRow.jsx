'use client';

import { useId, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { IconArrowNarrowRight, IconExternalLink } from '@tabler/icons-react';
import { cn } from '@/lib/cn';
import { Button } from '../ui/Button';

export function DestinationRow({ id, title, location, description, cta, href, src, alt, stats }) {
  const isExternal = /^https?:\/\//.test(href ?? '');
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <article
      data-open={open}
      className={cn(
        'group relative flex h-24 w-full flex-col justify-between overflow-hidden rounded-lg border-b border-border bg-background',
        'transition-[height,background-color] duration-500 ease-out motion-reduce:transition-none',
        'md:hover:h-104 md:hover:bg-card md:has-[a:focus-visible]:h-104',
        'has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-ring has-[a:focus-visible]:ring-inset',
        // mobile open state
        'max-md:data-[open=true]:h-120',
      )}
    >
      {/* Background image + gradients */}
      <div
        aria-hidden={alt ? undefined : 'true'}
        className={cn(
          'pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-500 ease-out motion-reduce:transition-none',
          'md:group-hover:opacity-100 md:group-has-[a:focus-visible]:opacity-100',
          'max-md:group-data-[open=true]:opacity-100',
        )}
      >
        {src && (
          <Image
            src={src}
            alt={alt ?? ''}
            fill
            sizes="(min-width: 1280px) 1280px, 100vw"
            className={cn(
              'scale-105 object-cover transition-transform duration-700 ease-out motion-reduce:transition-none',
              'md:group-hover:scale-100 md:group-has-[a:focus-visible]:scale-100',
              'max-md:group-data-[open=true]:scale-100',
            )}
          />
        )}
        <div className="absolute inset-x-0 top-0 h-28 bg-linear-to-b from-black/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-black/95 via-black/60 to-transparent" />
      </div>

      {/* Always-visible row */}
      <div className="z-10 flex h-24 w-full shrink-0 items-center justify-between px-4 sm:px-8 md:px-10">
        {/* Mobile-only toggle: covers the row, taps expand/collapse instead of navigating */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={title}
          className="absolute inset-0 z-10 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset md:hidden"
        />

        <div className="flex items-center gap-6 md:gap-12">
          <span
            aria-hidden="true"
            className="font-mono text-sm font-medium text-muted-foreground transition-colors duration-300 max-md:group-data-[open=true]:text-white/75 md:group-hover:text-white/75 md:group-has-[a:focus-visible]:text-white/75"
          >
            {id}
          </span>

          <div className="flex flex-col">
            <h3 className="text-2xl font-medium tracking-tight text-foreground uppercase transition-colors duration-300 max-md:group-data-[open=true]:text-white md:text-4xl md:group-hover:text-white md:group-has-[a:focus-visible]:text-white">
              {isExternal ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className='outline-none after:absolute after:inset-0 after:content-[""] max-md:pointer-events-none'
                >
                  {title}
                </a>
              ) : (
                <Link
                  href={href || '#'}
                  className='outline-none after:absolute after:inset-0 after:content-[""] max-md:pointer-events-none'
                >
                  {title}
                </Link>
              )}
            </h3>
            <p className="text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase transition-colors duration-300 max-md:group-data-[open=true]:text-white/80 md:hidden">
              {location}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 md:gap-8">
          <p className="hidden text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase transition-colors duration-300 md:block md:group-hover:text-white/80 md:group-has-[a:focus-visible]:text-white/80">
            {location}
          </p>

          <span
            aria-hidden="true"
            className={cn(
              'flex size-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-[scale,background-color,border-color,color] duration-300 ease-out motion-reduce:transition-none',
              'md:group-hover:scale-110 md:group-hover:border-primary md:group-hover:bg-primary md:group-hover:text-primary-foreground',
              'md:group-has-[a:focus-visible]:border-primary md:group-has-[a:focus-visible]:bg-primary md:group-has-[a:focus-visible]:text-primary-foreground',
              'max-md:group-data-[open=true]:border-primary max-md:group-data-[open=true]:bg-primary max-md:group-data-[open=true]:text-primary-foreground',
            )}
          >
            <IconArrowNarrowRight
              className="size-5 transition-transform duration-300 ease-out motion-reduce:transition-none max-md:group-data-[open=true]:-rotate-45 md:group-hover:-rotate-45 md:group-has-[a:focus-visible]:-rotate-45"
              stroke={1.75}
            />
          </span>
        </div>
      </div>

      {/* Expanded content: now visible on mobile too */}
      <div
        id={panelId}
        className={cn(
          'z-10 flex w-full flex-col items-start gap-6 px-4 pb-6 sm:px-8 md:flex-row md:items-end md:justify-between md:px-10 md:pb-8',
          'pointer-events-none translate-y-4 opacity-0 transition-[opacity,translate] duration-500 ease-out motion-reduce:transition-none',
          'md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-has-[a:focus-visible]:translate-y-0 md:group-has-[a:focus-visible]:opacity-100',
          // mobile: hidden + unclickable until opened, clickable once open
          'max-md:invisible max-md:group-data-[open=true]:pointer-events-auto max-md:group-data-[open=true]:visible max-md:group-data-[open=true]:translate-y-0 max-md:group-data-[open=true]:opacity-100 max-md:group-data-[open=true]:delay-150',
        )}
      >
        <div className="flex max-w-md flex-col items-start gap-4">
          <p className="text-base leading-relaxed font-light text-white/80 md:text-xl">
            {description}
          </p>

          {cta && (
            <>
              {/* Mobile: real link */}
              <Button
                as="a"
                href={href || '#'}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noreferrer' : undefined}
                size="xl"
                pill
                variant="outline"
                rightIcon={<IconExternalLink stroke={2} aria-hidden="true" />}
                iconMotion="external"
                className="mt-1 justify-self-start border-white/25 bg-black/45 text-white md:hidden"
              >
                {cta}
              </Button>

              {/* Desktop: decorative, the stretched title link handles the click */}
              <Button
                as="span"
                size="xl"
                pill
                variant="outline"
                rightIcon={<IconExternalLink stroke={2} aria-hidden="true" />}
                iconMotion="external"
                className="mt-2 hidden justify-self-start border-white/25 bg-black/45 text-white md:inline-flex"
              >
                {cta}
              </Button>
            </>
          )}
        </div>

        <dl className="grid w-full grid-cols-3 gap-4 rounded-lg border border-white/15 bg-black/45 p-4 text-white shadow-lg backdrop-blur-md md:w-auto md:min-w-68">
          {stats.map((stat, index) => (
            <div key={`${stat.label}-${index}`} className="flex flex-col-reverse">
              <dt className="text-[11px] font-medium text-white/65">{stat.label}</dt>
              <dd className="text-base font-medium tracking-tight tabular-nums">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}
