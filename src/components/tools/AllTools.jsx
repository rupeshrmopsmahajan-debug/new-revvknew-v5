'use client';

import { IconArrowUpRight, IconMoodEmpty, IconSearch, IconTools, IconX } from '@tabler/icons-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useMemo, useState, useTransition } from 'react';

import { Link, useRouter } from '@/features/i18n/navigation';
import { iconOf } from './tool-meta';

const buildQuery = (q, category) => ({
  ...(q.trim() ? { q: q.trim() } : {}),
  ...(category !== 'all' ? { category } : {}),
});

export default function AllTools({ tools, categories, total, q, active }) {
  const router = useRouter();
  const [query, setQuery] = useState(q);
  const [isPending, startTransition] = useTransition();

  // keep the input in sync when the URL changes (e.g. "Clear filters")
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setQuery(q), [q]);

  // debounce: update the URL 350ms after the user stops typing
  useEffect(() => {
    if (query.trim() === q.trim()) return;
    const t = setTimeout(() => {
      startTransition(() => {
        router.replace({ pathname: '/tools', query: buildQuery(query, active) }, { scroll: false });
      });
    }, 350);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  const matchedCount = tools.length;
  const hasFilters = Boolean(q) || active !== 'all';
  const allCount = categories.reduce((sum, c) => sum + c.count, 0);

  const groups = useMemo(() => {
    const map = new Map();
    for (const t of tools) {
      if (!map.has(t.category)) map.set(t.category, []);
      map.get(t.category).push(t);
    }
    return [...map.entries()];
  }, [tools]);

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
            {[{ slug: 'all', name: 'All tools', count: allCount }, ...categories].map(
              ({ slug, name, count }) => {
                const Icon = slug === 'all' ? IconTools : iconOf(slug);
                const isActive = active === slug;
                return (
                  <li key={slug} className="shrink-0">
                    <Link
                      href={{ pathname: '/tools', query: buildQuery(q, slug) }}
                      scroll={false}
                      aria-current={isActive ? 'true' : undefined}
                      className={`flex w-full items-center gap-2.5 rounded-full px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors lg:gap-3 lg:rounded-lg lg:px-4 lg:py-2.5 ${
                        isActive
                          ? 'bg-primary text-primary-foreground'
                          : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                      }`}
                    >
                      <Icon size={18} aria-hidden="true" className="shrink-0" />
                      <span className="flex-1 text-left">{name}</span>
                      <span className={`text-xs tabular-nums ${isActive ? 'opacity-80' : ''}`}>
                        {count}
                      </span>
                    </Link>
                  </li>
                );
              },
            )}
          </ul>
        </nav>

        <main
          className={`min-w-0 space-y-10 transition-opacity sm:space-y-14 ${isPending ? 'opacity-60' : ''}`}
        >
          {hasFilters && (
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
              <span>
                Showing <strong className="font-medium text-foreground">{matchedCount}</strong> of{' '}
                {total} tools
              </span>
              <Link href="/tools" className="text-xs font-medium text-primary hover:underline">
                Clear filters
              </Link>
            </div>
          )}

          {groups.length === 0 && (
            <Message
              Icon={IconMoodEmpty}
              title="No tools match your search"
              text="Try a shorter keyword or choose another category."
              showReset
            />
          )}

          {groups.map(([slug, items]) => {
            const Icon = iconOf(slug);
            return (
              <section key={slug} aria-labelledby={`cat-${slug}`} className="min-w-0">
                <div className="mb-4 flex flex-wrap items-center gap-2.5 sm:mb-5 sm:gap-3">
                  <h2 id={`cat-${slug}`} className="text-xl font-medium tracking-tight sm:text-2xl">
                    {items[0].categoryName}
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

function Message({ Icon, title, text, showReset }) {
  return (
    <div className="flex flex-col items-center rounded-xl border border-border bg-muted px-4 py-16 text-center sm:py-20">
      <Icon size={32} className="mb-4 text-muted-foreground" aria-hidden="true" />
      <p className="mb-1 text-lg font-medium text-foreground">{title}</p>
      <p className="text-sm text-muted-foreground">{text}</p>
      {showReset && (
        <Link
          href="/tools"
          className="mt-5 rounded-full border border-border bg-background px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-card"
        >
          Reset filters
        </Link>
      )}
    </div>
  );
}
