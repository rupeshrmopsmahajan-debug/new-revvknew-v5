import Image from 'next/image';
import Link from 'next/link';

import { IconExternalLink } from '@tabler/icons-react';
import { Reveal } from '../ui/Reveal';
import { Button } from '../ui/Button';

const STUDY_KEYS = ['dataCenterAllianz', 'digitalTechnologi'];

const dotColumn =
  'hidden w-16 shrink-0 bg-[radial-gradient(var(--border)_1.25px,transparent_1.25px)] bg-size-[12px_12px] xl:block';

const stretchedLink = 'outline-none after:absolute after:inset-0 after:content-[""]';

const cardBase =
  'group relative transition-colors duration-300 ease-out hover:bg-accent/40 has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-ring has-[a:focus-visible]:ring-inset motion-reduce:transition-none';

function CaseStudyCta({ label }) {
  return (
    <Button
      as="span"
      variant="link"
      rightIcon={<IconExternalLink stroke={2} aria-hidden="true" />}
      iconMotion="external"
      className="pointer-events-none"
    >
      {label}
    </Button>
  );
}

function CaseStudyLogo({ src, company, className = '' }) {
  if (!src) return null;
  return (
    <Image
      src={src}
      alt={company}
      width={160}
      height={36}
      className={`w-auto object-contain ${className}`}
    />
  );
}

function CaseStudyTitle({ item, headingClass }) {
  const isExternal = /^https?:\/\//.test(item.link ?? '');

  return (
    <h3 className={headingClass}>
      {isExternal ? (
        <a href={item.link} target="_blank" rel="noreferrer" className={stretchedLink}>
          {item.title}
        </a>
      ) : (
        <Link href={item.link || '#'} className={stretchedLink}>
          {item.title}
        </Link>
      )}
      {item.subtitle && <span className="text-muted-foreground"> {item.subtitle}</span>}
    </h3>
  );
}

function FeaturedCaseStudy({ item, ctaLabel }) {
  return (
    <article
      className={`${cardBase} grid gap-8 bg-card p-6 sm:p-8 lg:grid-cols-2 lg:items-center lg:gap-12 lg:p-12`}
    >
      <div className="flex flex-col justify-between gap-8 sm:gap-10">
        <CaseStudyLogo src={item.logo} company={item.company} className="h-9 self-start" />

        <div>
          {item.tags && <p className="tag mb-4">{item.tags}</p>}
          <CaseStudyTitle
            item={item}
            headingClass="mb-6 text-[clamp(1.5rem,3vw,2.5rem)] leading-[1.1] font-medium tracking-tight text-balance text-foreground"
          />
          <CaseStudyCta label={ctaLabel} />
        </div>
      </div>

      {item.image && (
        <div className="relative isolate aspect-14/9 overflow-hidden rounded-lg border border-border bg-muted">
          <Reveal effect="aperture" className="absolute inset-0">
            <Image
              src={item.image}
              alt=""
              fill
              sizes="(min-width: 1280px) 540px, (min-width: 1024px) 45vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          </Reveal>
        </div>
      )}
    </article>
  );
}

function CaseStudyCard({ item, ctaLabel }) {
  return (
    <article
      className={`${cardBase} flex h-full flex-col justify-between gap-8 bg-background p-6 sm:gap-10 sm:p-8 xl:gap-12`}
    >
      <div className="grid gap-6">
        <CaseStudyLogo src={item.logo} company={item.company} className="h-8 self-start" />
        {item.image && (
          <div className="relative isolate aspect-16/10 overflow-hidden rounded-lg border border-border bg-card">
            <Reveal effect="aperture" className="absolute inset-0">
              <Image
                src={item.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 400px, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
            </Reveal>
          </div>
        )}
      </div>

      <div>
        {item.tags && <p className="tag mb-4">{item.tags}</p>}
        <CaseStudyTitle
          item={item}
          headingClass="card-title mb-6 text-xl text-balance md:text-2xl"
        />
        <CaseStudyCta label={ctaLabel} />
      </div>
    </article>
  );
}

function Casestudy5({
  eyebrow,
  title,
  description,
  ctaLabel,
  featuredCasestudy,
  casestudies = [],
}) {
  if (!featuredCasestudy) return null;

  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-title"
      className="content-container section-padding"
    >
      <header className="section-head">
        <p className="section-eyebrow">{eyebrow}</p>
        <h2 id="case-studies-title" className="section-title">
          {title}
        </h2>
        <p className="section-lead">{description}</p>
      </header>

      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <FeaturedCaseStudy item={featuredCasestudy} ctaLabel={ctaLabel} />

        {casestudies.length > 0 && (
          <div className="flex border-t border-border">
            <div aria-hidden="true" className={dotColumn} />

            <ul className="grid flex-1 divide-y divide-border lg:grid-cols-2 lg:divide-x lg:divide-y-0 xl:border-x xl:border-border">
              {casestudies.map((item) => (
                <li key={item.key ?? item.title}>
                  <CaseStudyCard item={item} ctaLabel={ctaLabel} />
                </li>
              ))}
            </ul>

            <div aria-hidden="true" className={dotColumn} />
          </div>
        )}
      </div>
    </section>
  );
}

export function Section_2({ data = {} }) {
  const {
    eyebrow = '',
    title = '',
    description = '',
    cta = '',
    featured: rawFeatured,
    items = {},
  } = data;

  if (!rawFeatured) return null;

  const featured = {
    key: 'featured',
    company: rawFeatured.company ?? '',
    logo: rawFeatured.logo ?? '',
    tags: rawFeatured.tags ?? '',
    title: rawFeatured.title ?? '',
    subtitle: rawFeatured.subtitle ?? '',
    image: rawFeatured.image ?? '',
    link: rawFeatured.link ?? '#',
  };

  const studies = STUDY_KEYS.filter((key) => items[key]).map((key) => ({
    key,
    company: items[key].company ?? '',
    logo: items[key].logo ?? '',
    tags: items[key].tags ?? '',
    title: items[key].title ?? '',
    subtitle: items[key].subtitle ?? '',
    image: items[key].image ?? '',
    link: items[key].link ?? '#',
  }));

  return (
    <Casestudy5
      eyebrow={eyebrow}
      title={title}
      description={description}
      ctaLabel={cta}
      featuredCasestudy={featured}
      casestudies={studies}
    />
  );
}
