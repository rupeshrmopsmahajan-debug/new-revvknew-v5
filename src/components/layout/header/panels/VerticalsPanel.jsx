import { useMessages } from 'next-intl';
import { Button } from '@/components/ui/Button';
import {
  IconCreditCard,
  IconCalendarCheck,
  IconChartBar,
  IconFileText,
  IconCashBanknote,
  IconExternalLink,
} from '@tabler/icons-react';
import Image from 'next/image';
import Link from 'next/link';

const iconMap = {
  creditCard: IconCreditCard,
  calendarCheck: IconCalendarCheck,
  chartBar: IconChartBar,
  fileText: IconFileText,
  cashBanknote: IconCashBanknote,
};

function ProductLink({ label, desc, icon: Icon, href }) {
  return (
    <Link href={href} className="panel-item group">
      <span className="panel-icon">
        <Icon className="size-4.5" strokeWidth={2} />
      </span>
      <span className="min-w-0">
        <span className="panel-title">{label}</span>
        <span className="panel-desc">{desc}</span>
      </span>
    </Link>
  );
}

function PlatformLink({ label, desc, href }) {
  return (
    <Link href={href} className="panel-item group">
      <span className="min-w-0">
        <span className="panel-title">{label}</span>
        <span className="panel-desc">{desc}</span>
      </span>
    </Link>
  );
}

function PromoCard({ title, desc, image, imageAlt, href }) {
  return (
    <Link href={href} className="panel-card group">
      <div className="px-4 py-3.5">
        <p className="panel-card-title">{title}</p>
        <p className="panel-card-desc">{desc}</p>
      </div>
      <div className="relative h-38 overflow-hidden bg-muted">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out motion-reduce:transform-none motion-reduce:transition-none"
        />
      </div>
    </Link>
  );
}

export default function VerticalsPanel() {
  const messages = useMessages();
  const { productsTitle, platformTitle, products, platform, guide, cards } =
    messages.Header.Verticals;

  return (
    <div className="grid gap-8 @5xl:grid-cols-[1fr_1fr_340px] @5xl:gap-10">
      <div className="flex flex-col @5xl:col-span-2">
        <div className="grid gap-8 @xl:grid-cols-2">
          <div>
            <h3 className="panel-eyebrow">{productsTitle}</h3>
            <ul className="space-y-0.5">
              {products.map((item) => (
                <li key={item.key}>
                  <ProductLink
                    label={item.label}
                    desc={item.description}
                    icon={iconMap[item.icon]}
                    href={item.href}
                  />
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="panel-eyebrow">{platformTitle}</h3>
            <ul className="space-y-0.5">
              {platform.map((item) => (
                <li key={item.label}>
                  <PlatformLink label={item.label} desc={item.description} href={item.href} />
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="panel-strip group mt-8 @xl:flex-row @xl:items-center @xl:justify-between @xl:gap-4">
          <span className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="panel-eyebrow mb-0">{guide.eyebrow}</span>
            <span className="text-sm font-medium text-foreground">{guide.title}</span>
          </span>

          <Button
            as="a"
            href={guide.href}
            target="_blank"
            rel="noreferrer"
            variant="link"
            rightIcon={<IconExternalLink stroke="1.75" />}
            iconMotion="external"
          >
            {guide.button}
          </Button>
        </div>
      </div>

      <div className="grid gap-4 @xl:grid-cols-2 @5xl:grid-cols-1">
        {cards.map((card) => (
          <PromoCard key={card.title} title={card.title} desc={card.description} {...card} />
        ))}
      </div>
    </div>
  );
}
