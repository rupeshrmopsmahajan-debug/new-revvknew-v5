import { IconArrowUpRight } from '@tabler/icons-react';
import { getTranslations } from 'next-intl/server';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '../ui/Button';

const CTA_HREF = '#contact';

export async function CtaBanner({
  title,
  text,
  cta,
  stat,
  image,
  desktopImage,
  mobileImage,
  avatars: avatarsProp,
}) {
  const t = await getTranslations('CtaBanner');

  const resolvedDesktopImage = desktopImage ?? image ?? t.raw('desktopImage') ?? t('image');
  const resolvedMobileImage = mobileImage ?? image ?? t.raw('mobileImage') ?? resolvedDesktopImage;
  const resolvedTitle = title ?? t('title');
  const resolvedText = text ?? t('text');
  const resolvedCta = {
    label: cta?.label ?? t('ctaLabel'),
    href: cta?.href ?? t.raw('ctaHref') ?? CTA_HREF,
  };
  const resolvedStat = {
    value: stat?.value ?? t('stat.value'),
    label: stat?.label ?? t('stat.label'),
  };

  const rawAvatars = avatarsProp ?? t.raw('avatars') ?? [];
  const avatars = Array.isArray(rawAvatars) ? rawAvatars.filter((item) => Boolean(item?.src)) : [];

  return (
    <section className="section-padding">
      <div className="content-container">
        <div
          aria-labelledby="cta-banner-title"
          className="relative isolate min-h-136 overflow-hidden rounded-xl text-primary-foreground shadow-md sm:min-h-152 md:min-h-96 lg:min-h-104"
        >
          {/* Mobile banner (girl at bottom) */}
          <div aria-hidden="true" className="absolute inset-0 -z-30 md:hidden">
            <Image
              src={resolvedMobileImage}
              alt=""
              fill
              priority
              sizes="(max-width: 767px) calc(100vw - 2rem), 0px"
              className="object-cover object-bottom contrast-[1.06] saturate-[1.12]"
            />
          </div>

          {/* Desktop banner */}
          <div aria-hidden="true" className="absolute inset-0 -z-30 hidden md:block">
            <Image
              src={resolvedDesktopImage}
              alt=""
              fill
              priority
              sizes="(min-width: 768px) min(100vw, 1152px), 0px"
              className="object-cover object-right contrast-[1.06] saturate-[1.12]"
            />
          </div>

          {/* Content: pinned toward top on mobile, vertically centered on desktop */}
          <div className="relative flex min-h-136 flex-col justify-start px-6 pt-8 pb-64 sm:min-h-152 sm:px-8 sm:pt-10 sm:pb-72 md:min-h-96 md:justify-center md:py-10 md:pr-8 md:pl-10 lg:min-h-104 lg:p-12">
            <div className="max-w-xl md:max-w-[54%] lg:max-w-[52%]">
              <h2
                id="cta-banner-title"
                className="text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1.08] font-medium tracking-tight text-balance text-primary-foreground"
              >
                {resolvedTitle}
              </h2>

              <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-pretty text-primary-foreground/85 sm:text-lg">
                {resolvedText}
              </p>

              <div className="mt-7 flex flex-col items-start gap-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
                <Link href={resolvedCta.href} className="group/cta inline-flex shrink-0">
                  <Button
                    variant="secondary"
                    size="lg"
                    rightIcon={
                      <IconArrowUpRight
                        stroke={2}
                        aria-hidden="true"
                        className="size-4 transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5 motion-reduce:transform-none"
                      />
                    }
                  >
                    {resolvedCta.label}
                  </Button>
                </Link>

                <div className="flex items-center gap-3">
                  {avatars.length > 0 && (
                    <div
                      className="flex -space-x-2.5"
                      role="img"
                      aria-label={t('avatarsAriaLabel')}
                    >
                      {avatars.map((person) => (
                        <Image
                          key={person.src}
                          src={person.src}
                          alt={person.alt ?? ''}
                          width={40}
                          height={40}
                          sizes="40px"
                          className="size-10 rounded-full border-2 border-primary object-cover"
                        />
                      ))}
                    </div>
                  )}

                  <p className="text-sm leading-tight text-primary-foreground/85">
                    <span className="block text-lg font-semibold text-primary-foreground tabular-nums">
                      {resolvedStat.value}
                    </span>
                    {resolvedStat.label}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
