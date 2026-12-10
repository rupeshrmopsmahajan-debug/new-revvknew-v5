import { getTranslations } from 'next-intl/server';
import { DestinationRow } from './DestinationRow';
const DESTINATION_KEYS = ['alpineLodge', 'desertOasis', 'coastalVilla', 'urbanLoft'];

export async function Section_9() {
  const t = await getTranslations('Section_9');
  const cta = t('cta');

  const destinations = DESTINATION_KEYS.map((key) => {
    const rawStats = t.raw(`items.${key}.stats`);
    const stats = Array.isArray(rawStats) ? rawStats : Object.values(rawStats ?? {});

    return {
      key,
      id: t(`items.${key}.id`),
      title: t(`items.${key}.title`),
      location: t(`items.${key}.location`),
      description: t(`items.${key}.description`),
      href: t.raw(`items.${key}.href`) ?? '#',
      src: t.raw(`items.${key}.src`) ?? '',
      alt: t(`items.${key}.alt`),
      stats,
    };
  });

  return (
    <section
      id="destinations"
      aria-labelledby="destinations-title"
      className="section-padding bg-background text-foreground"
    >
      <div className="content-container">
        <header className="section-head">
          <p className="section-eyebrow">{t('eyebrow')}</p>
          <h2 id="destinations-title" className="section-title">
            {t('title')}
          </h2>
        </header>

        <ul className="flex flex-col border-t border-border">
          {destinations.map((destination) => (
            <li key={destination.key}>
              <DestinationRow
                id={destination.id}
                title={destination.title}
                location={destination.location}
                description={destination.description}
                cta={cta}
                href={destination.href}
                src={destination.src}
                alt={destination.alt}
                stats={destination.stats}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
