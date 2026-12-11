'use client';

import { IconCheck, IconChevronDown, IconLanguage } from '@tabler/icons-react';
import { useLocale } from 'next-intl';
import { useCallback, useEffect, useRef, useState, useTransition } from 'react';

import { useRouter } from './navigation';
import { localeNames, routing } from './routing';

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();

  const [isPending, startTransition] = useTransition();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const triggerRef = useRef(null);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (e) => {
      if (!rootRef.current?.contains(e.target)) close();
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        close();
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, close]);

  // Arrow key navigation inside the menu
  const onMenuKeyDown = (e) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const items = [...rootRef.current.querySelectorAll('[role="menuitemradio"]')];
    const index = items.indexOf(document.activeElement);
    const nextIndex =
      e.key === 'ArrowDown'
        ? (index + 1) % items.length
        : (index - 1 + items.length) % items.length;
    items[nextIndex]?.focus();
  };

  const select = (nextLocale) => {
    close();
    triggerRef.current?.focus();
    if (nextLocale === locale) return;
    // startTransition(() => {
    //   router.replace(pathname, { locale: nextLocale });
    // });

    const { pathname, search, hash } = window.location;
    const withoutLocale = pathname.replace(new RegExp(`^/${locale}(?=/|$)`), '') || '/';

    startTransition(() => {
      router.replace(`${withoutLocale}${search}${hash}`, { locale: nextLocale });
    });
  };

  return (
    <div
      ref={rootRef}
      onKeyDown={onMenuKeyDown}
      className={`relative inline-block ${isPending ? 'pointer-events-none opacity-60' : ''}`}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-label="Change language"
        aria-haspopup="menu"
        aria-expanded={open}
        disabled={isPending}
        onClick={() => setOpen((o) => !o)}
        className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg bg-card px-2.5 text-sm font-medium text-foreground transition-colors duration-200 outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring/50"
      >
        <IconLanguage className="size-4" aria-hidden="true" />
        <span className="text-xs tracking-wider uppercase">{locale}</span>
        <IconChevronDown
          className={`size-4 text-muted-foreground transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      <div
        role="menu"
        aria-label="Language"
        data-open={open}
        className="absolute right-0 z-50 mt-2 max-h-[min(20rem,70vh)] w-34 max-w-[calc(100vw-2rem)] origin-top-right overflow-y-auto rounded-lg bg-popover p-1 text-popover-foreground shadow-lg transition-all duration-150 ease-out data-[open=false]:pointer-events-none data-[open=false]:invisible data-[open=false]:scale-95 data-[open=false]:opacity-0 data-[open=true]:scale-100 data-[open=true]:opacity-100"
      >
        {routing.locales.map((l) => {
          const active = l === locale;

          return (
            <button
              key={l}
              type="button"
              role="menuitemradio"
              aria-checked={active}
              lang={l}
              onClick={() => select(l)}
              className={`flex min-h-8 w-full cursor-pointer items-center gap-2 rounded-md px-2.5 py-1 text-sm transition-colors outline-none focus-visible:bg-accent ${
                active
                  ? 'bg-accent font-medium text-foreground'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              <span className="w-6 text-[0.6875rem] font-semibold tracking-wider uppercase opacity-60">
                {l}
              </span>
              <span className="flex-1 truncate text-left">{localeNames[l]}</span>
              {active && <IconCheck className="size-4 text-primary" aria-hidden="true" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
