import { IconArrowUpRight, IconChevronDown, IconChevronRight, IconMail } from '@tabler/icons-react';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { CookieSettingsButton, TableOfContents } from '@/components/ui/PrivacyClient';

function Paragraphs({ items }) {
  if (!items?.length) return null;
  return items.map((text) => (
    <p key={text} className="card-text mb-4 max-w-[68ch]">
      {text}
    </p>
  ));
}

function Bullets({ items }) {
  if (!items?.length) return null;
  return (
    <ul className="mb-4 max-w-[68ch] space-y-3">
      {items.map((item) => (
        <li key={item.title} className="card-text flex gap-3">
          <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" />
          <span>
            <strong className="font-medium text-foreground">{item.title}</strong> {item.text}
          </span>
        </li>
      ))}
    </ul>
  );
}

function CookieTable({ category, columns }) {
  return (
    <div className="mb-2 overflow-hidden rounded-2xl border border-border bg-card">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-3">
        <p className="card-text max-w-[52ch] text-sm sm:text-sm">{category.description}</p>
        <span className="tag shrink-0">{category.status}</span>
      </div>
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={category.title}>
        <table className="w-full min-w-136 text-start text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/60 text-muted-foreground">
              <th scope="col" className="px-4 py-2.5 text-start font-medium">
                {columns.name}
              </th>
              <th scope="col" className="px-4 py-2.5 text-start font-medium">
                {columns.purpose}
              </th>
              <th scope="col" className="px-4 py-2.5 text-start font-medium whitespace-nowrap">
                {columns.duration}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {category.cookies.map((cookie) => (
              <tr key={cookie.name} className="align-top">
                <th
                  scope="row"
                  className="px-4 py-3 text-start font-mono text-xs font-medium text-foreground"
                >
                  {cookie.name}
                </th>
                <td className="px-4 py-3 text-muted-foreground">{cookie.purpose}</td>
                <td className="px-4 py-3 whitespace-nowrap text-muted-foreground">
                  {cookie.duration}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default async function CookiePolicyPage() {
  const t = await getTranslations('Cookies');
  const sections = t.raw('sections');
  const columns = t.raw('columns');

  const tocItems = [
    ...sections.flatMap((section, i) => [
      { id: section.id, title: `${i + 1}. ${section.title}`, level: 1 },
      ...[...(section.subsections ?? []), ...(section.categories ?? [])].map((sub, j) => ({
        id: sub.id,
        title: `${i + 1}.${j + 1} ${sub.title}`,
        level: 2,
      })),
    ]),
    { id: 'contact', title: `${sections.length + 1}. ${t('contact.title')}`, level: 1 },
  ];

  const helpCard = (
    <div className="mt-8 rounded-2xl border border-border bg-accent p-4">
      <p className="mb-1 text-sm font-medium text-accent-foreground">{t('help.title')}</p>
      <p className="mb-3 text-xs leading-relaxed text-foreground/70">{t('help.text')}</p>
      <div className="mb-3">
        <CookieSettingsButton>{t('help.button')}</CookieSettingsButton>
      </div>
      <Link
        href={t('help.href')}
        className="inline-flex items-center gap-1 text-xs font-semibold text-accent-foreground hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        {t('help.cta')}
        <IconArrowUpRight size={14} stroke={1.75} aria-hidden="true" />
      </Link>
    </div>
  );

  return (
    <>
      {/* Hero band */}
      <section className="relative overflow-hidden bg-secondary text-secondary-foreground">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)',
            backgroundSize: '22px 22px',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute -inset-e-24 -top-24 size-72 rounded-full bg-primary/25 blur-3xl"
        />
        <div className="content-container relative py-14 sm:py-20">
          <h1 className="text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.05] font-medium tracking-tight text-balance">
            {t('hero.title')}
          </h1>
          <p className="mt-4 max-w-xl text-base text-secondary-foreground/70 sm:text-lg">
            {t('hero.subtitle')}
          </p>
          <p className="tag mt-6 border-secondary-foreground/20 bg-secondary-foreground/10 text-secondary-foreground/80">
            {t('hero.updated')}
          </p>
        </div>
      </section>

      <div className="content-container pb-16">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 pt-6 text-sm text-muted-foreground"
        >
          <Link href="/" className="hover:text-foreground">
            {t('breadcrumb.home')}
          </Link>
          <IconChevronRight size={14} stroke={1.75} aria-hidden="true" className="rtl:rotate-180" />
          <span aria-current="page" className="font-medium text-foreground">
            {t('breadcrumb.current')}
          </span>
        </nav>

        <div className="grid grid-cols-1 gap-12 pt-8 lg:grid-cols-[minmax(0,1fr)_260px]">
          <article className="min-w-0">
            {/* Mobile table of contents */}
            <details className="group mb-10 rounded-2xl border border-border bg-card lg:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-medium">
                {t('tocTitle')}
                <IconChevronDown
                  size={16}
                  stroke={1.75}
                  aria-hidden="true"
                  className="transition-transform group-open:rotate-180"
                />
              </summary>
              <ul className="space-y-1 border-t border-border px-4 py-3 text-sm">
                {tocItems.map((item) => (
                  <li key={item.id} className={item.level === 2 ? 'ps-4' : ''}>
                    <a
                      href={`#${item.id}`}
                      className="block py-1 text-muted-foreground hover:text-foreground"
                    >
                      {item.title}
                    </a>
                  </li>
                ))}
              </ul>
            </details>

            <p className="section-lead mb-4 max-w-[68ch]">{t('intro')}</p>
            <p className="card-text mb-14 max-w-[68ch]">
              {t('related.text')}{' '}
              <Link
                href={t('related.href')}
                className="font-medium text-primary underline underline-offset-4 hover:no-underline"
              >
                {t('related.cta')}
              </Link>
            </p>

            <div className="space-y-14">
              {sections.map((section, i) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-28 border-t border-border pt-10"
                >
                  <h2 className="section-title mb-5 text-[clamp(1.4rem,2.2vw,1.75rem)]">
                    <span className="me-2 text-primary">{i + 1}.</span>
                    {section.title}
                  </h2>

                  <Paragraphs items={section.paragraphs} />
                  <Bullets items={section.items} />

                  {section.cookieButton ? (
                    <div className="mt-2">
                      <CookieSettingsButton>{section.cookieButton}</CookieSettingsButton>
                    </div>
                  ) : null}

                  {section.subsections?.map((sub, j) => (
                    <div key={sub.id} id={sub.id} className="mt-8 scroll-mt-28">
                      <h3 className="card-title mb-3">
                        <span className="me-2 text-muted-foreground">
                          {i + 1}.{j + 1}
                        </span>
                        {sub.title}
                      </h3>
                      <Paragraphs items={sub.paragraphs} />
                      <Bullets items={sub.items} />
                    </div>
                  ))}

                  {section.categories?.map((category, j) => (
                    <div key={category.id} id={category.id} className="mt-8 scroll-mt-28">
                      <h3 className="card-title mb-3">
                        <span className="me-2 text-muted-foreground">
                          {i + 1}.{(section.subsections?.length ?? 0) + j + 1}
                        </span>
                        {category.title}
                      </h3>
                      <CookieTable category={category} columns={columns} />
                    </div>
                  ))}
                </section>
              ))}

              {/* Contact */}
              <section id="contact" className="scroll-mt-28 border-t border-border pt-10">
                <h2 className="section-title mb-5 text-[clamp(1.4rem,2.2vw,1.75rem)]">
                  <span className="me-2 text-primary">{sections.length + 1}.</span>
                  {t('contact.title')}
                </h2>
                <p className="card-text mb-6 max-w-[68ch]">{t('contact.text')}</p>
                <a
                  href={`mailto:${t('contact.email')}`}
                  className="inline-flex items-center gap-3 rounded-2xl border border-border bg-card px-5 py-4 text-sm text-foreground hover:text-primary"
                >
                  <IconMail
                    size={18}
                    stroke={1.75}
                    aria-hidden="true"
                    className="shrink-0 text-primary"
                  />
                  {t('contact.email')}
                </a>
              </section>
            </div>
          </article>

          {/* Desktop table of contents */}
          <aside className="hidden lg:block">
            <TableOfContents title={t('tocTitle')} items={tocItems}>
              {helpCard}
            </TableOfContents>
          </aside>
        </div>
      </div>
    </>
  );
}
