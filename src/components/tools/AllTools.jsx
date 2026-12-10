'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  IconArrowUpRight,
  IconSearch,
  IconX,
  IconAlertCircle,
  IconMoodEmpty,
  IconCalculator,
  IconHeartbeat,
  IconCoin,
  IconRuler2,
  IconCalendarEvent,
  IconCode,
  IconSchool,
  IconTools,
} from '@tabler/icons-react';
import { motion, AnimatePresence } from 'motion/react';
import { TOOLS } from './tools';

const CATEGORY_ICONS = {
  finance: IconCoin,
  health: IconHeartbeat,
  math: IconCalculator,
  conversion: IconRuler2,
  'date-time': IconCalendarEvent,
  developer: IconCode,
  education: IconSchool,
};

const slugOf = (t) => (t.category || 'other').toString().toLowerCase().replace(/\s+/g, '-');
const labelOf = (slug) =>
  slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
const iconOf = (slug) => CATEGORY_ICONS[slug] || IconTools;

function ToolCard({ tool, Icon }) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-w-0"
    >
      <Link
        href={`/tools/${tool.slug}`}
        className="group relative flex h-full flex-col gap-4 rounded-xl border border-border bg-card p-4 transition-colors outline-none hover:border-primary/50 focus-visible:ring-2 focus-visible:ring-ring sm:p-5"
      >
        <div className="flex items-start justify-between gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground sm:size-11">
            <Icon size={20} stroke={1.75} aria-hidden="true" />
          </span>
          <IconArrowUpRight
            size={18}
            aria-hidden="true"
            className="shrink-0 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
          />
        </div>
        <div className="min-w-0 space-y-1.5">
          <h3 className="card-title truncate sm:whitespace-normal">{tool.name}</h3>
          <p className="card-text line-clamp-2">{tool.info}</p>
        </div>
      </Link>
    </motion.li>
  );
}

function Skeleton() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="h-40 animate-pulse rounded-xl border border-border bg-muted" />
      ))}
    </div>
  );
}

function Message({ Icon, title, text, onReset }) {
  return (
    <div className="flex flex-col items-center rounded-xl border border-border bg-muted px-4 py-16 text-center sm:py-20">
      <Icon size={32} className="mb-4 text-muted-foreground" aria-hidden="true" />
      <p className="mb-1 text-lg font-medium text-foreground">{title}</p>
      <p className="text-sm text-muted-foreground">{text}</p>
      {onReset && (
        <button
          type="button"
          onClick={onReset}
          className="mt-5 rounded-full border border-border bg-background px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-card"
        >
          Reset filters
        </button>
      )}
    </div>
  );
}

export default function AllTools() {
  const tools = TOOLS;
  const isLoading = false;
  const error = null;
  const [query, setQuery] = useState('');
  const [active, setActive] = useState('all');

  const categories = useMemo(() => {
    const map = new Map();
    (tools || []).forEach((t) => map.set(slugOf(t), (map.get(slugOf(t)) || 0) + 1));
    return [...map.entries()].map(([slug, count]) => ({ slug, count }));
  }, [tools]);

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = (tools || []).filter(
      (t) =>
        (active === 'all' || slugOf(t) === active) &&
        (!q || `${t.name} ${t.info} ${t.example || ''}`.toLowerCase().includes(q)),
    );
    const map = new Map();
    filtered.forEach((t) => map.set(slugOf(t), [...(map.get(slugOf(t)) || []), t]));
    return [...map.entries()];
  }, [tools, query, active]);

  const total = tools?.length || 0;
  const matchedCount = groups.reduce((acc, [, items]) => acc + items.length, 0);
  const hasFilters = Boolean(query.trim()) || active !== 'all';

  return (
    <div className="pb-16 sm:pb-24">
      <header className="content-container section-padding">
        <div className="section-head mb-6! sm:mb-8!">
          <h1 className="section-title">Every tool, one place</h1>
          <p className="section-lead">
            {total ? `${total} free tools` : 'Free tools'} for money, health, math and everyday
            conversions. Search or pick a category.
          </p>
        </div>

        <div className="relative max-w-xl">
          <IconSearch
            size={20}
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tools, e.g. EMI, BMI, tax"
            aria-label="Search tools"
            className="w-full rounded-full border border-border bg-card py-3 pr-11 pl-11 text-sm outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-ring sm:py-3.5 sm:pr-12 sm:pl-12 sm:text-base"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute top-1/2 right-3.5 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:text-foreground sm:right-4"
            >
              <IconX size={18} />
            </button>
          )}
        </div>
      </header>

      <div className="content-container grid min-w-0 gap-8 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-10">
        <nav aria-label="Categories" className="min-w-0 lg:sticky lg:top-24 lg:self-start">
          <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0 lg:pb-0">
            {[{ slug: 'all', count: total }, ...categories].map(({ slug, count }) => {
              const Icon = slug === 'all' ? IconTools : iconOf(slug);
              const isActive = active === slug;
              return (
                <li key={slug} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => setActive(slug)}
                    aria-pressed={isActive}
                    className={`flex w-full items-center gap-2.5 rounded-full px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors lg:gap-3 lg:rounded-lg lg:px-4 lg:py-2.5 ${
                      isActive
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                    }`}
                  >
                    <Icon size={18} aria-hidden="true" className="shrink-0" />
                    <span className="flex-1 text-left">
                      {slug === 'all' ? 'All tools' : labelOf(slug)}
                    </span>
                    <span className={`text-xs tabular-nums ${isActive ? 'opacity-80' : ''}`}>
                      {count}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <main className="min-w-0 space-y-10 sm:space-y-14">
          {hasFilters && !isLoading && !error && (
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
              <span>
                Showing <strong className="font-medium text-foreground">{matchedCount}</strong> of{' '}
                {total} tools
              </span>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setActive('all');
                }}
                className="text-xs font-medium text-primary hover:underline"
              >
                Clear filters
              </button>
            </div>
          )}

          {isLoading && <Skeleton />}
          {error && (
            <Message
              Icon={IconAlertCircle}
              title="Couldn't load tools"
              text="Check your connection and refresh the page."
            />
          )}
          {!isLoading && !error && groups.length === 0 && (
            <Message
              Icon={IconMoodEmpty}
              title="No tools match your search"
              text="Try a shorter keyword or choose another category."
              onReset={() => {
                setQuery('');
                setActive('all');
              }}
            />
          )}

          {groups.map(([slug, items]) => {
            const Icon = iconOf(slug);
            return (
              <section key={slug} aria-labelledby={`cat-${slug}`} className="min-w-0">
                <div className="mb-4 flex flex-wrap items-center gap-2.5 sm:mb-5 sm:gap-3">
                  <h2 id={`cat-${slug}`} className="text-xl font-medium tracking-tight sm:text-2xl">
                    {labelOf(slug)}
                  </h2>
                  <span className="tag">{items.length} tools</span>
                </div>
                <ul className="grid gap-3.5 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3">
                  <AnimatePresence mode="popLayout">
                    {items.map((t) => (
                      <ToolCard key={t.id} tool={t} Icon={Icon} />
                    ))}
                  </AnimatePresence>
                </ul>
              </section>
            );
          })}
        </main>
      </div>
    </div>
  );
}
