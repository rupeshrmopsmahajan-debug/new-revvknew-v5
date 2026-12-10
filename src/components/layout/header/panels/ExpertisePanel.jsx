import { useMessages } from 'next-intl';
import { IconArrowRight, IconArrowUpRight, IconExternalLink } from '@tabler/icons-react';
import { Button } from '../../../ui/Button';
import Image from 'next/image';
import Link from 'next/link';

export default function ExpertisePanel() {
  const messages = useMessages();
  const { columns, buttons, media } = messages.Header.Expertise;

  return (
    <div className="grid gap-8 @5xl:grid-cols-[1fr_300px] @5xl:gap-10">
      <div className="flex flex-col justify-between gap-8">
        <div className="grid grid-cols-1 gap-x-8 gap-y-8 @xl:grid-cols-2 @5xl:grid-cols-4">
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="panel-eyebrow">{col.title}</h3>
              <ul className="space-y-0.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className={`group/link inline-flex items-center gap-1.5 rounded-sm py-2 text-sm leading-snug text-muted-foreground transition-colors duration-200 outline-none hover:text-foreground focus-visible:text-foreground focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none`}
                    >
                      <span className="bg-[linear-gradient(var(--primary),var(--primary))] bg-size-[0_1px] bg-position-[0_100%] bg-no-repeat transition-[background-size] duration-300 group-hover/link:bg-size-[100%_1px] group-focus-visible/link:bg-size-[100%_1px] motion-reduce:transition-none">
                        {link.label}
                      </span>
                      <IconArrowUpRight
                        aria-hidden="true"
                        className="size-3 -translate-x-1 text-primary opacity-0 transition-[opacity,translate] duration-200 group-hover/link:translate-x-0 group-hover/link:opacity-100 group-focus-visible/link:translate-x-0 group-focus-visible/link:opacity-100 motion-reduce:transition-none"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="panel-footer">
          <Button variant="outline" rightIcon={<IconArrowRight stroke={2} />} iconMotion="arrow">
            {buttons.browseAllFeatures}
          </Button>

          <Button
            as="a"
            href="https://example.com"
            target="_blank"
            rel="noreferrer"
            variant="link"
            rightIcon={<IconExternalLink stroke={2} />}
            iconMotion="external"
          >
            {buttons.buildingNext}
          </Button>
        </div>
      </div>

      <div className="panel-media group">
        <Image
          src={media.image}
          alt={media.imageAlt}
          width={1200}
          height={600}
          priority
          className="panel-media-img"
        />
        <span aria-hidden="true" className="panel-media-overlay" />

        <p className="panel-media-title">{media.title}</p>

        <Button fullWidth size="lg" className="mt-4">
          {buttons.tryItOut}
        </Button>
      </div>
    </div>
  );
}
