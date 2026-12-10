 
'use client';

import Link from 'next/link';
import { IconArrowRight, IconMail, IconPhoneCall } from '@tabler/icons-react';
import { Button } from '@/components/ui/Button';

export function Section_3({ data = {} }) {
  const cleanPhoneHref = data.phone ? `tel:${data.phone.replace(/\s+/g, '')}` : undefined;
  const secondaryHref = data.secondary_href || cleanPhoneHref;

  return (
    <section className="section-padding bg-background">
      <div className="content-container">
        <div className="grid items-center gap-8 rounded-xl border border-border bg-muted p-6 sm:gap-10 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14">
          <div className="space-y-4 sm:space-y-5 lg:col-span-7">
            {data.badge && <span className="tag bg-background">{data.badge}</span>}
            {data.title && <h2 className="section-title max-w-xl">{data.title}</h2>}
            {data.description && <p className="section-lead max-w-xl">{data.description}</p>}
          </div>

          <div className="space-y-6 lg:col-span-5">
            {(data.primary_label || data.secondary_label) && (
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                {data.primary_label && data.primary_href && (
                  <Button
                    as={Link}
                    href={data.primary_href}
                    size="lg"
                    pill
                    className="w-full sm:w-auto lg:w-full xl:w-auto"
                    rightIcon={<IconArrowRight size={18} stroke={1.75} />}
                    iconMotion="arrow"
                  >
                    {data.primary_label}
                  </Button>
                )}

                {data.secondary_label && secondaryHref && (
                  <Button
                    as="a"
                    href={secondaryHref}
                    variant="outline"
                    size="lg"
                    pill
                    className="w-full sm:w-auto lg:w-full xl:w-auto"
                    leftIcon={<IconPhoneCall size={18} stroke={1.75} />}
                  >
                    {data.secondary_label}
                  </Button>
                )}
              </div>
            )}

            {(data.email || data.phone || data.hours) && (
              <ul className="space-y-2.5 border-t border-border pt-5 text-sm">
                {data.email && (
                  <li className="flex items-center gap-2.5 text-muted-foreground">
                    <IconMail
                      size={18}
                      stroke={1.75}
                      className="shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <a
                      href={`mailto:${data.email}`}
                      className="font-medium break-all text-foreground underline-offset-4 hover:underline"
                    >
                      {data.email}
                    </a>
                  </li>
                )}

                {data.phone && (
                  <li className="flex items-center gap-2.5 text-muted-foreground">
                    <IconPhoneCall
                      size={18}
                      stroke={1.75}
                      className="shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <a
                      href={cleanPhoneHref}
                      className="font-medium text-foreground underline-offset-4 hover:underline"
                    >
                      {data.phone}
                    </a>
                  </li>
                )}

                {data.hours && <li className="ps-7 text-muted-foreground">{data.hours}</li>}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}