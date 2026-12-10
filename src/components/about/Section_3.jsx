'use client';

import Link from 'next/link';
import { IconArrowRight, IconMail, IconPhoneCall } from '@tabler/icons-react';
import { Button } from '../ui/Button';

const stroke = 1.75;

export function Section_3({ data = {} }) {
  return (
    <section className="section-padding bg-background">
      <div className="content-container">
        <div className="grid items-center gap-10 rounded-4xl bg-muted p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14">
          <div className="space-y-5 lg:col-span-7">
            {data.badge && <span className="tag bg-background">{data.badge}</span>}
            <h2 className="section-title max-w-xl">{data.title}</h2>
            <p className="section-lead max-w-xl">{data.description}</p>
          </div>

          {/* Actions + contact details */}
          <div className="space-y-6 lg:col-span-5">
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Button
                as={Link}
                href={data.primary_href ?? '/contact'}
                size="lg"
                pill
                rightIcon={<IconArrowRight stroke={stroke} />}
                iconMotion="arrow"
              >
                {data.primary_label}
              </Button>
              <Button
                as="a"
                href={data.secondary_href ?? '#'}
                variant="outline"
                size="lg"
                pill
                leftIcon={<IconPhoneCall stroke={stroke} />}
              >
                {data.secondary_label}
              </Button>
            </div>

            <ul className="space-y-2 border-t border-border pt-5 text-sm">
              {data.email && (
                <li className="flex items-center gap-2 text-muted-foreground">
                  <IconMail size={18} stroke={stroke} className="text-primary" aria-hidden="true" />
                  <a
                    href={`mailto:${data.email}`}
                    className="font-medium text-foreground underline-offset-4 hover:underline"
                  >
                    {data.email}
                  </a>
                </li>
              )}
              {data.phone && (
                <li className="flex items-center gap-2 text-muted-foreground">
                  <IconPhoneCall
                    size={18}
                    stroke={stroke}
                    className="text-primary"
                    aria-hidden="true"
                  />
                  <a
                    href={`tel:${data.phone.replace(/\s/g, '')}`}
                    className="font-medium text-foreground underline-offset-4 hover:underline"
                  >
                    {data.phone}
                  </a>
                </li>
              )}
              {data.hours && <li className="pl-6.5 text-muted-foreground">{data.hours}</li>}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
