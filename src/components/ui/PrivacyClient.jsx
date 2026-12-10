'use client';

import { IconSettings } from '@tabler/icons-react';
import { useEffect, useState } from 'react';

import { Button } from '@/components/ui/Button';
import { openCookieSettings } from '../../features/cookie/CookieConsent';

/**
 * Sticky "On this page" list with scrollspy.
 * items: [{ id, title, level: 1 | 2 }]
 */
export function TableOfContents({ title, items, children }) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? '');

  useEffect(() => {
    const targets = items.map((i) => document.getElementById(i.id)).filter(Boolean);
    if (!targets.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: '-110px 0px -65% 0px', threshold: 0 },
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  return (
    <div className="sticky top-28">
      <p className="mb-3 text-sm font-medium text-foreground">{title}</p>
      <nav aria-label={title} className="flex flex-col border-s border-border text-sm">
        {items.map((item) => {
          const active = item.id === activeId;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={active ? 'location' : undefined}
              className={[
                '-ms-px border-s-2 py-1.5 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
                item.level === 2 ? 'ps-7 text-[13px]' : 'ps-4',
                active
                  ? 'border-primary font-medium text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground',
              ].join(' ')}
            >
              {item.title}
            </a>
          );
        })}
      </nav>
      {children}
    </div>
  );
}

export function CookieSettingsButton({ children }) {
  return (
    <Button
      variant="outline"
      size="sm"
      leftIcon={<IconSettings size={16} stroke={1.75} />}
      onClick={openCookieSettings}
    >
      {children}
    </Button>
  );
}
