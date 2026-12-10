'use client';

import { useState, useCallback } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  IconArrowLeft,
  IconChevronDown,
  IconRotate,
  IconAlertCircle,
  IconArrowUpRight,
  IconCalculator,
  IconSparkles,
  IconInfoCircle,
} from '@tabler/icons-react';
import { motion, AnimatePresence } from 'motion/react';
import { getTool, getToolsByCategory } from './tools';

const labelOf = (slug = '') =>
  slug
    .toString()
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

export default function ToolDetail() {
  const { slug } = useParams();
  const tool = getTool(slug);
  const isLoading = false;
  const error = null;

  const [values, setValues] = useState({});
  const [results, setResults] = useState({});

  const setValue = useCallback((id, value) => setValues((p) => ({ ...p, [id]: value })), []);

  const evaluateFormula = useCallback((formula, vars) => {
    try {
      const keys = Object.keys(vars);
      const args = keys.map((k) => Number(vars[k]) || 0);
      return new Function(...keys, `return ${formula}`)(...args);
    } catch {
      return 0;
    }
  }, []);

  const calculate = (e) => {
    e?.preventDefault();
    if (!tool?.logic) return;
    const computed = {};
    tool.logic.forEach((rule) => {
      if (rule.formula) {
        computed[rule.id] = evaluateFormula(rule.formula, { ...values, ...computed });
      } else if (rule.type === 'lookup') {
        computed[rule.id] = rule.values[values[rule.field]] || 0;
      } else if (rule.type === 'tier') {
        const tier = rule.ranges.find((r) => computed[rule.compare] <= r.max);
        computed[rule.id] = tier?.label || '';
      }
    });
    setResults(computed);
  };

  const reset = () => {
    setValues({});
    setResults({});
  };

  if (isLoading) return <LoadingSkeleton />;
  if (error || !tool) return <ErrorState />;

  const items = tool.result?.items || [];
  const [headline, ...rest] = items;
  const hasResults = Object.keys(results).length > 0;
  const fmt = (v) =>
    typeof v === 'number' ? v.toLocaleString(undefined, { maximumFractionDigits: 2 }) : v;

  return (
    <div className="content-container pt-6 pb-16 sm:pt-8 sm:pb-24">
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center gap-2 text-sm text-muted-foreground sm:mb-8"
      >
        <Link
          href="/tools"
          className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
        >
          <IconArrowLeft size={16} aria-hidden="true" /> All tools
        </Link>
        {tool.category && (
          <>
            <span aria-hidden="true">/</span>
            <span>{labelOf(tool.category)}</span>
          </>
        )}
      </nav>

      <header className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-start sm:gap-5">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground sm:size-14">
          <IconCalculator size={24} stroke={1.75} aria-hidden="true" />
        </span>
        <div className="max-w-3xl min-w-0 space-y-2.5 sm:space-y-3">
          <h1 className="section-title">{tool.name}</h1>
          <p className="section-lead">{tool.info}</p>
          {tool.example && (
            <p className="text-xs font-medium text-muted-foreground sm:text-sm">{tool.example}</p>
          )}
        </div>
      </header>

      {tool.image && (
        <div className="relative mb-8 aspect-video max-h-80 w-full overflow-hidden rounded-xl border border-border bg-muted sm:mb-10 sm:aspect-21/9">
          <Image
            src={tool.image}
            alt={tool.imageAlt || tool.name}
            fill
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover"
          />
        </div>
      )}

      <div className="grid min-w-0 items-start gap-6 lg:grid-cols-12 lg:gap-8">
        <form
          onSubmit={calculate}
          className="min-w-0 space-y-5 rounded-xl border border-border bg-card p-5 shadow-xs sm:space-y-6 sm:p-8 lg:col-span-7"
        >
          {tool.fields?.map((field) => {
            const id = `field-${field.id}`;
            const hintId = field.hint ? `${id}-hint` : undefined;
            return (
              <div key={field.id} className="min-w-0">
                <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-foreground">
                  {field.label}
                </label>
                {field.type === 'input' ? (
                  <input
                    id={id}
                    type="number"
                    step="any"
                    inputMode="decimal"
                    aria-describedby={hintId}
                    value={values[field.id] ?? ''}
                    onChange={(e) => setValue(field.id, e.target.value)}
                    placeholder={field.placeholder || '0.00'}
                    className="w-full rounded-lg border border-border bg-background px-3.5 py-3 text-sm outline-none placeholder:text-muted-foreground/60 focus:ring-2 focus:ring-ring sm:p-3.5 sm:text-base"
                  />
                ) : (
                  <div className="relative">
                    <select
                      id={id}
                      aria-describedby={hintId}
                      value={values[field.id] ?? ''}
                      onChange={(e) => setValue(field.id, e.target.value)}
                      className="w-full appearance-none rounded-lg border border-border bg-background py-3 pr-10 pl-3.5 text-sm outline-none focus:ring-2 focus:ring-ring sm:p-3.5 sm:pr-11 sm:text-base"
                    >
                      <option value="">Select an option</option>
                      {field.values?.map((v) => (
                        <option key={v} value={v}>
                          {v}
                        </option>
                      ))}
                    </select>
                    <IconChevronDown
                      size={18}
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-muted-foreground sm:right-4"
                    />
                  </div>
                )}
                {field.hint && (
                  <p id={hintId} className="mt-1.5 text-xs text-muted-foreground">
                    {field.hint}
                  </p>
                )}
              </div>
            );
          })}

          <div className="flex flex-col gap-3 pt-2 sm:flex-row">
            <button
              type="submit"
              className="w-full flex-1 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity outline-none hover:opacity-90 focus-visible:ring-2 focus-visible:ring-ring sm:py-3.5 sm:text-base"
            >
              Calculate
            </button>
            <button
              type="button"
              onClick={reset}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:w-auto sm:py-3.5"
            >
              <IconRotate size={16} aria-hidden="true" /> Reset
            </button>
          </div>

          {tool.note && (
            <div className="flex items-start gap-2.5 rounded-lg border border-border bg-muted/60 p-3.5 text-xs leading-relaxed text-muted-foreground">
              <IconInfoCircle
                size={16}
                className="mt-0.5 shrink-0 text-primary"
                aria-hidden="true"
              />
              <p>{tool.note}</p>
            </div>
          )}
        </form>

        <aside className="min-w-0 lg:sticky lg:top-24 lg:col-span-5" aria-live="polite">
          <AnimatePresence mode="wait">
            {!hasResults ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center rounded-xl border border-dashed border-border bg-muted px-5 py-12 text-center sm:px-6 sm:py-16"
              >
                <IconSparkles size={28} className="mb-3 text-muted-foreground" aria-hidden="true" />
                <p className="font-medium text-foreground">
                  {tool.result?.title || 'Your results'}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Fill in the form and select Calculate.
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
                className="space-y-3"
              >
                {headline && (
                  <div className="rounded-xl bg-primary p-5 text-primary-foreground sm:p-8">
                    <p className="text-xs opacity-80 sm:text-sm">{headline.label}</p>
                    <p className="mt-2 text-3xl font-semibold tracking-tight break-all tabular-nums sm:text-5xl">
                      {fmt(results[headline.value])}
                    </p>
                  </div>
                )}
                {rest.length > 0 && (
                  <dl className="divide-y divide-border rounded-xl border border-border bg-card">
                    {rest.map((item) => (
                      <div
                        key={item.value}
                        className="flex items-center justify-between gap-4 px-4 py-3.5 sm:px-5 sm:py-4"
                      >
                        <dt className="text-sm text-muted-foreground">{item.label}</dt>
                        <dd className="text-base font-semibold break-all text-foreground tabular-nums sm:text-lg">
                          {fmt(results[item.value])}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </aside>
      </div>

      <RelatedTools category={tool.category} currentSlug={tool.slug} />
    </div>
  );
}

function RelatedTools({ category, currentSlug }) {
  const related = getToolsByCategory(category)
    .filter((t) => t.slug !== currentSlug)
    .slice(0, 3);
  if (!related.length) return null;

  return (
    <section className="mt-14 sm:mt-20" aria-labelledby="related-title">
      <h2
        id="related-title"
        className="mb-4 text-xl font-medium tracking-tight sm:mb-5 sm:text-2xl"
      >
        More {category ? labelOf(category) : ''} tools
      </h2>
      <ul className="grid gap-3.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {related.map((t) => (
          <li key={t.id} className="min-w-0">
            <Link
              href={`/tools/${t.slug}`}
              className="group flex h-full flex-col gap-2 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/50 sm:p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="card-title">{t.name}</h3>
                <IconArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className="shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                />
              </div>
              <p className="card-text line-clamp-2">{t.info}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function LoadingSkeleton() {
  return (
    <div className="content-container animate-pulse py-12 sm:py-16">
      <div className="mb-4 h-5 w-24 rounded bg-muted" />
      <div className="mb-10 h-12 w-3/4 max-w-md rounded-lg bg-muted" />
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="h-96 rounded-xl bg-muted lg:col-span-7" />
        <div className="h-64 rounded-xl bg-muted lg:col-span-5" />
      </div>
    </div>
  );
}

function ErrorState() {
  return (
    <div className="content-container py-20 text-center sm:py-32">
      <IconAlertCircle
        size={44}
        className="mx-auto mb-4 text-muted-foreground"
        aria-hidden="true"
      />
      <h2 className="mb-2 text-xl font-medium sm:text-2xl">We couldn&apos;t find this tool</h2>
      <p className="mb-6 text-sm text-muted-foreground sm:text-base">
        It may have moved or been removed.
      </p>
      <Link
        href="/tools"
        className="inline-block rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground sm:text-base"
      >
        Browse all tools
      </Link>
    </div>
  );
}
