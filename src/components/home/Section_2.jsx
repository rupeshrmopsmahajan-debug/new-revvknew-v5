import { IconArrowUpRight } from '@tabler/icons-react';
import Image from 'next/image';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';

const FILLET =
  'pointer-events-none absolute size-(--fillet) bg-[radial-gradient(circle_at_top_left,transparent_calc(var(--fillet)-0.5px),var(--background)_var(--fillet))]';

const PROJECT_KEYS = ['saasPipeline', 'fintechExecutive', 'healthcareWebinar'];

function ProjectCard({ title, description, image, tags, href }) {
  return (
    <article className="group relative flex h-full flex-col rounded-xl has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-ring has-[a:focus-visible]:ring-offset-4 has-[a:focus-visible]:ring-offset-background">
      <div className="relative [--btn:4rem] [--fillet:1.75rem] [--notch:5rem]">
        <div className="relative aspect-4/3 overflow-hidden rounded-xl border bg-card">
          <Image
            src={image}
            alt=""
            fill
            sizes="(min-width: 1280px) 400px, (min-width: 768px) 33vw, 100vw"
            className="object-cover transition-[filter,transform] duration-500 group-has-[a:focus-visible]:grayscale-0 motion-reduce:transition-none motion-reduce:group-hover:scale-100 [@media(any-hover:hover)]:grayscale"
          />
        </div>

        <div
          aria-hidden="true"
          className="absolute right-0 bottom-0 size-(--notch) rounded-tl-[3rem] bg-background"
        />
        <div aria-hidden="true" className={`${FILLET} right-0 bottom-(--notch)`} />
        <div aria-hidden="true" className={`${FILLET} right-(--notch) bottom-0`} />

        <span
          aria-hidden="true"
          className="absolute right-0 bottom-0 flex size-(--btn) items-center justify-center rounded-full border bg-card text-foreground shadow-sm transition-[background-color,border-color,color,scale] duration-300 group-hover:scale-105 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        >
          <IconArrowUpRight
            className="size-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none"
            stroke={1.75}
          />
        </span>
      </div>

      <h3 className="card-title mt-5">
        <Link href={href} className='outline-none after:absolute after:inset-0 after:content-[""]'>
          {title}
        </Link>
      </h3>
      <p className="card-text mt-2">{description}</p>

      <ul className="mt-4 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <li key={tag} className="tag">
            {tag}
          </li>
        ))}
      </ul>
    </article>
  );
}

export async function Section_2() {
  const t = await getTranslations('Section_2');

  const projects = PROJECT_KEYS.map((key) => {
    const rawTags = t.raw(`projects.${key}.tags`);
    const tags = Array.isArray(rawTags) ? rawTags : Object.values(rawTags ?? {});
    return {
      key,
      title: t(`projects.${key}.title`),
      description: t(`projects.${key}.description`),
      image: t(`projects.${key}.image`),
      href: t.raw(`projects.${key}.href`) ?? '#client-success-stories',
      tags,
    };
  });

  return (
    <section id="work" aria-labelledby="work-title" className="content-container section-padding">
      <header className="section-head">
        <h2 id="work-title" className="section-title">
          {t('title')}
        </h2>
        <p className="section-lead">{t('lead')}</p>
      </header>

      <ul className="grid gap-x-5 gap-y-12 md:grid-cols-3 lg:gap-x-8">
        {projects.map((project) => (
          <li key={project.key}>
            <ProjectCard
              title={project.title}
              description={project.description}
              image={project.image}
              tags={project.tags}
              href={project.href}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
