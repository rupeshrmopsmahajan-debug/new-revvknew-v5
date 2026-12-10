import {
  IconArrowUpRight,
  IconBrandFacebook,
  IconBrandInstagram,
  IconBrandLinkedin,
  IconBrandX,
  IconBrandYoutube,
  IconMail,
  IconPlus,
} from '@tabler/icons-react';
import { getTranslations } from 'next-intl/server';
import { CompanyLogoFooterBottom } from '../../ui/CompanyLogoFooterBottom';
import { CompanyLogo } from '../../ui/CompanyLogo';
import Link from 'next/link';
import { cacheLife } from 'next/cache';
import Image from 'next/image';
import { LanguageSwitcher } from '../../../features/i18n/language-switcher';

async function getCopyrightYear() {
  'use cache';
  cacheLife('max');

  return new Date().getFullYear();
}

const LINK_GROUPS = [
  {
    key: 'expertise',
    links: [
      { key: 'bantLeadGen', href: '#bant-lead-gen' },
      { key: 'executiveAppointments', href: '#executive-appointments' },
      { key: 'sqlGeneration', href: '#sql-generation' },
      { key: 'contentSyndication', href: '#content-syndication' },
      { key: 'emailMarketing', href: '#email-marketing' },
    ],
  },
  {
    key: 'methodologies',
    links: [
      { key: 'paidSocialOptimization', href: '#paid-social-optimization' },
      { key: 'whiteLabelReporting', href: '#white-label-reporting' },
      { key: 'webinarAcceleration', href: '#webinar-acceleration' },
      { key: 'inMarketMqlConversion', href: '#in-market-mql-conversion' },
      { key: 'abmAccountExpansion', href: '#abm-account-expansion' },
    ],
  },
  {
    key: 'verticals',
    links: [
      { key: 'technologySaas', href: '#tech-saas' },
      { key: 'fintechFinancialServices', href: '#fintech' },
      { key: 'lifeSciencesHealthcare', href: '#life-sciences' },
      { key: 'retailConsumerGoods', href: '#retail' },
      { key: 'manufacturingIndustrials', href: '#manufacturing' },
    ],
  },
  {
    key: 'company',
    links: [
      { key: 'ourStudio', href: '#our-studio' },
      { key: 'growthScience', href: '#growth-science' },
      { key: 'clientSuccessStories', href: '#client-success-stories' },
      { key: 'roiValueTools', href: '#roi-value-tools' },
      { key: 'complianceOutcomes', href: '#compliance-outcomes' },
    ],
  },
];

const SOCIAL_LINKS = [
  { key: 'linkedin', href: 'https://linkedin.com', Icon: IconBrandLinkedin },
  { key: 'instagram', href: 'https://instagram.com', Icon: IconBrandInstagram },
  { key: 'x', href: 'https://x.com', Icon: IconBrandX },
  { key: 'facebook', href: 'https://facebook.com', Icon: IconBrandFacebook },
  { key: 'youtube', href: 'https://youtube.com', Icon: IconBrandYoutube },
];

const AI_PROMPT = encodeURIComponent(
  'Tell me about Revvknew Media and their B2B demand generation and media solutions.',
);

const ASK_AI_LINKS = [
  {
    key: 'claude',
    href: `https://claude.ai/new?q=${AI_PROMPT}`,
    icon: '/footer/claude-ai-icon.svg',
  },
  {
    key: 'chatgpt',
    href: `https://chatgpt.com/?q=${AI_PROMPT}`,
    icon: '/footer/chatgpt-icon.svg',
    invertInDark: true,
  },
  {
    key: 'gemini',
    href: `https://gemini.google.com/app?q=${AI_PROMPT}`,
    icon: '/footer/google-gemini-icon.svg',
  },
];

const LOGOS = [
  {
    src: 'artificialintech.svg',
    key: 'artificialIntelligenceInTech',
    href: 'https://artificialintech.com',
  },
  { src: 'cxotechhub.svg', key: 'cxoTechHub', href: 'https://cxotechhub.com' },
  {
    src: 'datacenterallianz.svg',
    key: 'dataCenterAllianz',
    href: 'https://datacenterallianz.com',
  },
  {
    src: 'digitaltechnologi.svg',
    key: 'digitalTechnologi',
    href: 'https://digitaltechnologi.com',
  },
  { src: 'fintechvire.svg', key: 'finTechVire', href: 'https://fintechvire.com' },
  { src: 'martechavenue.svg', key: 'marTechAvenue', href: 'https://martechavenue.com' },
];

const EYEBROW = 'text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase';

const LINK =
  'group/link inline-flex items-center gap-1.5 rounded-sm py-1 text-sm leading-snug text-muted-foreground transition-colors duration-200 outline-none hover:text-foreground focus-visible:text-foreground focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none';

const LINK_TEXT =
  'bg-[linear-gradient(var(--primary),var(--primary))] bg-[length:0_1px] bg-[position:0_100%] bg-no-repeat transition-[background-size] duration-300 group-hover/link:bg-[length:100%_1px] group-focus-visible/link:bg-[length:100%_1px] motion-reduce:transition-none';

const externalProps = (href) =>
  href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {};

function FooterLink({ label, href, className = '' }) {
  return (
    <Link href={href} className={`${LINK} ${className}`} {...externalProps(href)}>
      <span className={LINK_TEXT}>{label}</span>
      <IconArrowUpRight
        aria-hidden="true"
        className="size-3 -translate-x-1 text-primary opacity-0 transition-[opacity,translate] duration-200 group-hover/link:translate-x-0 group-hover/link:opacity-100 group-focus-visible/link:translate-x-0 group-focus-visible/link:opacity-100 motion-reduce:transition-none"
      />
    </Link>
  );
}

function SocialIcons({ t }) {
  return (
    <div>
      <h3 className={EYEBROW}>{t('headings.social')}</h3>
      <ul className="mt-3 flex flex-wrap items-center gap-2 lg:justify-end">
        {SOCIAL_LINKS.map(({ key, href, Icon }) => {
          const label = t(`socialLinks.${key}`);

          return (
            <li key={key}>
              <Link
                href={href}
                aria-label={label}
                title={label}
                {...externalProps(href)}
                className="relative inline-flex size-8 cursor-pointer items-center justify-center rounded-lg bg-card transition-colors duration-200 outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring/50"
              >
                <Icon stroke={2} className="size-4" />
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function AskAI({ t }) {
  return (
    <div>
      <h3 className={EYEBROW}>{t('headings.askAI')}</h3>
      <ul className="mt-3 flex flex-wrap items-center gap-2 lg:justify-end">
        {ASK_AI_LINKS.map(({ key, href, icon, invertInDark }) => (
          <li key={key}>
            <Link
              href={href}
              {...externalProps(href)}
              className={`inline-flex h-8 items-center justify-center gap-2 rounded-md bg-card px-3.5 text-xs font-medium text-muted-foreground backdrop-blur-sm transition-[color,background-color,border-color,transform] duration-200 outline-none hover:border-foreground/20 hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transform-none motion-reduce:transition-none`}
            >
              <Image
                src={icon}
                alt=""
                width={16}
                height={16}
                className={`size-4 ${invertInDark ? 'dark:invert' : ''}`}
              />
              <span>{t(`askAiLinks.${key}`)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export async function Footer() {
  const year = await getCopyrightYear();
  const t = await getTranslations('Footer');

  return (
    <footer className="relative isolate overflow-hidden border-t bg-background text-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/50 to-transparent"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-80 bg-[radial-gradient(70%_100%_at_50%_100%,color-mix(in_oklab,var(--primary)_14%,transparent),transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/2 -z-10 h-64 w-[70%] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl"
      />

      <div className="content-container pt-12 sm:pt-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-5">
            <Link
              href="/"
              aria-label={t('homeAriaLabel')}
              className="block w-fit rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <CompanyLogo className="h-8 w-auto sm:h-10" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {t('description')}
            </p>
            <Link
              href={`mailto:${t('email')}`}
              className="group/mail mt-5 inline-flex items-center gap-2 rounded-md text-sm font-semibold break-all transition-colors duration-200 outline-none hover:text-primary focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
            >
              <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary transition-transform duration-200 group-hover/mail:scale-105 motion-reduce:transform-none">
                <IconMail className="size-4" aria-hidden="true" />
              </span>
              {t('email')}
            </Link>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-6 lg:col-start-7 lg:items-end lg:text-right">
            <SocialIcons t={t} />
            <AskAI t={t} />
          </div>
        </div>

        <nav
          aria-label={t('navigation.desktop')}
          className="mt-12 hidden gap-x-8 gap-y-10 border-t border-dashed pt-10 sm:grid sm:grid-cols-2 lg:grid-cols-4"
        >
          {LINK_GROUPS.map(({ key, links }) => (
            <div key={key}>
              <h3 className={EYEBROW}>{t(`linkGroups.${key}.title`)}</h3>
              <ul className="mt-4 grid gap-1">
                {links.map(({ key: linkKey, href }) => (
                  <li key={linkKey}>
                    <FooterLink label={t(`linkGroups.${key}.links.${linkKey}`)} href={href} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <nav
          aria-label={t('navigation.mobile')}
          className="mt-10 grid gap-1 border-t border-dashed pt-6 sm:hidden"
        >
          {LINK_GROUPS.map(({ key, links }) => (
            <details
              key={key}
              className="group rounded-xl transition-colors duration-200 open:bg-primary/10 motion-reduce:transition-none"
            >
              <summary className="flex h-14 cursor-pointer list-none items-center justify-between rounded-xl px-4 outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
                <span className={EYEBROW}>{t(`linkGroups.${key}.title`)}</span>
                <IconPlus
                  className="size-4 text-muted-foreground transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </summary>
              <ul className="px-4 pb-3">
                {links.map(({ key: linkKey, href }) => (
                  <li key={linkKey}>
                    <FooterLink
                      label={t(`linkGroups.${key}.links.${linkKey}`)}
                      href={href}
                      className="min-h-11 w-full"
                    />
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </nav>

        <div className="mt-10 border-t border-dashed pt-8">
          <h3 className={`${EYEBROW} mb-5`}>{t('headings.mediaProperties')}</h3>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {LOGOS.map(({ src, key, href }) => {
              const name = t(`mediaProperties.${key}`);

              return (
                <li key={src} className="flex">
                  <Link
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    className="group flex w-full items-center justify-center rounded-lg border border-transparent p-4 backdrop-blur-sm transition-[border-color,background-color,transform] duration-200 outline-none hover:bg-card/60 focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transform-none motion-reduce:transition-none"
                  >
                    <Image
                      src={`/footer/propertylogos/${src}`}
                      alt={name}
                      width={128}
                      height={32}
                      loading="lazy"
                      className="h-7 w-auto max-w-full object-contain opacity-75 grayscale transition-[opacity,filter] duration-300 group-hover:opacity-100 group-hover:grayscale-0 group-focus-visible:opacity-100 group-focus-visible:grayscale-0 motion-reduce:transition-none sm:h-8 sm:max-w-32"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-dashed py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>{t('copyright', { year })}</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <FooterLink label={t('cookiePolicy')} href="#cookie-policy" />
            <FooterLink label={t('privacyPolicy')} href="#privacy-policy" />
            <LanguageSwitcher />
          </div>
        </div>
      </div>

      <CompanyLogoFooterBottom
        aria-hidden="true"
        className="pointer-events-none mx-auto mb-[-0.18em] h-auto w-[clamp(280px,78vw,1150px)] mask-[linear-gradient(to_bottom,black,transparent_85%)] opacity-65 select-none [-webkit-mask-image:linear-gradient(to_bottom,black,transparent_95%)] max-md:w-[92vw]"
      />
    </footer>
  );
}
