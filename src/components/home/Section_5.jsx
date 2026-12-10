'use client';

import { useMemo, useRef } from 'react';
import { useTranslations } from 'next-intl';
import { motion, MotionConfig, useInView } from 'motion/react';
import { IconCheck, IconExternalLink } from '@tabler/icons-react';
import { cn } from '@/lib/cn';
import { Button } from '../ui/Button';

const EASE = [0.42, 0, 0, 1];
const REVEAL_EASE = [0.22, 1, 0.36, 1];

const ROW_KEYS = ['demandGen', 'growthLeaders'];
const CHECKLIST_ROW_KEYS = ['audienceMatch', 'bantCriteria', 'leadValidation', 'crmHandoff'];
const TIMELINE_STAGE_KEYS = ['discovery', 'launch'];

const copyContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const copyItem = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: REVEAL_EASE } },
};

function Reel({ digit, lh, delay }) {
  const safeDigit = Number.isFinite(digit) ? Math.min(9, Math.max(0, digit)) : 0;

  return (
    <span className="inline-block overflow-hidden align-top" style={{ height: lh }}>
      <motion.span
        className="flex flex-col will-change-transform"
        initial={{ y: 0 }}
        animate={{ y: -safeDigit * lh }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay }}
      >
        {Array.from({ length: 10 }, (_, d) => (
          <span key={d} className="block" style={{ height: lh, lineHeight: `${lh}px` }}>
            {d}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

function Odometer({ value, size, run, suffix = '' }) {
  const lh = Math.round(size * 1.05);
  const digits = String(value ?? 0).split('');

  return (
    <span
      className="inline-flex font-medium tabular-nums"
      style={{ fontSize: size, height: lh, lineHeight: `${lh}px` }}
      role="img"
      aria-label={`${value}${suffix}`}
    >
      <span aria-hidden="true" className="inline-flex select-none">
        {digits.map((c, i) => (
          <Reel key={`${i}-${c}`} digit={run ? Number(c) : 0} lh={lh} delay={0.25 + i * 0.08} />
        ))}
        {suffix}
      </span>
    </span>
  );
}

function ChecklistVisual({ title, rows, stat, inView }) {
  const show = inView ? { opacity: 1, y: 0 } : undefined;

  return (
    <div className="relative mt-12 w-full max-w-95 sm:mt-14 sm:w-[min(380px,78vw)]">
      <motion.div
        className="absolute -top-12 right-0 z-10 rounded-lg border border-border bg-background px-4 py-3 text-foreground shadow-xl sm:-top-20 sm:-right-1 sm:px-5 sm:py-4 md:-right-14"
        initial={{ opacity: 0, y: 20 }}
        animate={show}
        transition={{ duration: 0.85, ease: EASE, delay: 0.2 }}
      >
        <div className="text-primary">
          <Odometer value={stat.value} size={40} run={inView} suffix={stat.suffix} />
        </div>
        <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{stat.label}</p>
      </motion.div>

      <motion.div
        className="rounded-xl border border-primary-foreground/20 bg-primary-foreground/10 p-2 backdrop-blur-sm"
        initial={{ opacity: 0, y: 40 }}
        animate={show}
        transition={{ duration: 0.9, ease: EASE }}
      >
        <div className="rounded-lg bg-card p-3.5 text-card-foreground shadow-md sm:p-4">
          <p className="pb-3 text-sm font-medium tracking-tight sm:text-base">{title}</p>
          <ul>
            {rows.map((r, i) => (
              <motion.li
                key={r.label}
                className="-mx-2 flex items-center justify-between gap-3 rounded-md border-t border-border px-2 py-2.5 text-xs transition-colors duration-200 hover:bg-primary/10 motion-reduce:transition-none sm:gap-4 sm:text-sm"
                initial={{ opacity: 0, y: 12 }}
                animate={show}
                transition={{ duration: 0.65, ease: EASE, delay: 0.3 + i * 0.08 }}
              >
                <span className="flex min-w-0 items-center gap-2 text-muted-foreground">
                  <motion.span
                    className="grid size-4 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"
                    initial={{ scale: 0 }}
                    animate={inView ? { scale: 1 } : undefined}
                    transition={{
                      type: 'spring',
                      bounce: 0.45,
                      duration: 0.45,
                      delay: 0.7 + i * 0.16,
                    }}
                  >
                    <IconCheck className="size-2.5" stroke={3} aria-hidden="true" />
                  </motion.span>
                  <span className="truncate">{r.label}</span>
                </span>
                <span className="shrink-0 text-right font-medium text-foreground">{r.value}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </motion.div>
    </div>
  );
}

function TimelineVisual({ title, weeksLabel, stages, total, thenLabel, note, inView }) {
  const safeTotal = Math.max(1, Number(total) || 1);

  const bars = useMemo(
    () =>
      stages.reduce((acc, s) => {
        const prev = acc[acc.length - 1];
        const weeks = Math.max(0, Number(s.weeks) || 0);
        return [...acc, { ...s, weeks, start: prev ? prev.start + prev.weeks : 0 }];
      }, []),
    [stages],
  );

  return (
    <motion.div
      className="w-full max-w-110 rounded-xl border border-border bg-card p-4 text-card-foreground shadow-md sm:w-[min(440px,80vw)] sm:p-5"
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.9, ease: EASE }}
    >
      <div className="flex items-baseline justify-between gap-2 text-xs sm:text-sm">
        <span className="font-medium text-foreground">{title}</span>
        <span className="shrink-0 text-muted-foreground tabular-nums">{weeksLabel}</span>
      </div>

      <div className="mt-4 flex h-10 overflow-hidden rounded-lg bg-muted">
        {bars.map((s, i) => (
          <motion.div
            key={`${s.label}-${i}`}
            className={cn(
              'flex h-full min-w-0 items-center px-2.5 text-xs font-medium sm:px-3',
              i === 0 ? 'bg-primary text-primary-foreground' : 'bg-foreground text-background',
            )}
            style={{
              width: `${Math.min(100, (s.weeks / safeTotal) * 100)}%`,
              transformOrigin: 'left',
            }}
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : undefined}
            transition={{
              duration: 0.85,
              ease: EASE,
              delay: 0.35 + (s.start / safeTotal) * 1.1,
            }}
          >
            <span className="truncate">{s.label}</span>
          </motion.div>
        ))}
      </div>

      <div
        className="mt-2 flex justify-between text-xs text-muted-foreground tabular-nums"
        aria-hidden="true"
      >
        {Array.from({ length: safeTotal + 1 }, (_, i) => (
          <span key={i}>{i}</span>
        ))}
      </div>

      <motion.p
        className="mt-4 flex flex-wrap items-center gap-2 text-xs text-muted-foreground sm:text-sm"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : undefined}
        transition={{ delay: 1.4, duration: 0.55 }}
      >
        <span className="rounded-sm bg-foreground px-1.5 py-0.5 text-xs font-medium text-background">
          {thenLabel}
        </span>
        <span>{note}</span>
      </motion.p>
    </motion.div>
  );
}

const VISUALS = { checklist: ChecklistVisual, timeline: TimelineVisual };

function EdgeLines({ side, direction }) {
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-y-0 w-1/4 opacity-30', side)}
      style={{
        backgroundImage:
          'repeating-linear-gradient(90deg, currentColor 0 1px, transparent 1px 9px)',
        maskImage: `linear-gradient(${direction}, #000, transparent)`,
        WebkitMaskImage: `linear-gradient(${direction}, #000, transparent)`,
      }}
    />
  );
}

function FeatureRow({ eyebrow, title, body, cta, visual, data, reverse, tone }) {
  const rowRef = useRef(null);
  const inView = useInView(rowRef, { once: true, amount: 'some' });
  const Visual = VISUALS[visual];
  const isPrimary = tone === 'primary';

  return (
    <div
      ref={rowRef}
      className="grid w-full items-center gap-8 sm:gap-10 md:grid-cols-[5fr_7fr] md:gap-16"
    >
      <motion.div
        className={cn('max-w-md', reverse && 'md:order-2')}
        variants={copyContainer}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        <motion.p variants={copyItem} className="section-eyebrow">
          {eyebrow}
        </motion.p>
        <motion.h2 variants={copyItem} className="section-title mt-2">
          {title}
        </motion.h2>
        <motion.p variants={copyItem} className="section-lead mt-3">
          {body}
        </motion.p>
        {cta && (
          <motion.div variants={copyItem} className="mt-6 sm:mt-7">
            <Button
              size="xl"
              pill
              variant="outline"
              as="a"
              href={cta.href}
              target="_blank"
              rel="noreferrer"
              rightIcon={<IconExternalLink stroke={2} />}
              iconMotion="external"
              className="justify-self-start"
            >
              {cta.label}
            </Button>
          </motion.div>
        )}
      </motion.div>

      <div
        className={cn(
          'relative isolate flex w-full items-center justify-center overflow-hidden rounded-xl px-4 py-12 shadow-sm sm:px-6 sm:py-16 md:aspect-7/5 md:px-8 md:py-0',
          isPrimary
            ? 'bg-linear-to-br from-primary to-[color-mix(in_oklab,var(--primary),black_35%)] text-primary-foreground'
            : 'border border-border bg-muted text-foreground',
          reverse && 'md:order-1',
        )}
      >
        <EdgeLines side="left-0" direction="90deg" />
        <EdgeLines side="right-0" direction="270deg" />
        <div className="relative flex w-full justify-center">
          <Visual {...data} inView={inView} />
        </div>
      </div>
    </div>
  );
}

export function Section_5() {
  const t = useTranslations('Section_5');

  const rows = useMemo(() => {
    const demandGenTotalWeeks = Number(t.raw('rows.demandGen.visual.stat.value') ?? 98);
    const growthTotalWeeks = Number(t.raw('rows.growthLeaders.visual.total') ?? 5);

    return [
      {
        key: ROW_KEYS[0],
        tone: t.raw('rows.demandGen.tone') ?? 'primary',
        eyebrow: t('rows.demandGen.eyebrow'),
        title: t('rows.demandGen.title'),
        body: t('rows.demandGen.body'),
        cta: {
          label: t('rows.demandGen.ctaLabel'),
          href: t.raw('rows.demandGen.ctaHref') ?? '#bant-lead-gen',
        },
        visual: 'checklist',
        data: {
          title: t('rows.demandGen.visual.title'),
          rows: CHECKLIST_ROW_KEYS.map((rowKey) => ({
            label: t(`rows.demandGen.visual.rows.${rowKey}.label`),
            value: t(`rows.demandGen.visual.rows.${rowKey}.value`),
          })),
          stat: {
            value: demandGenTotalWeeks,
            suffix: t('rows.demandGen.visual.stat.suffix'),
            label: t('rows.demandGen.visual.stat.label'),
          },
        },
      },
      {
        key: ROW_KEYS[1],
        tone: t.raw('rows.growthLeaders.tone') ?? 'surface',
        reverse: Boolean(t.raw('rows.growthLeaders.reverse') ?? true),
        eyebrow: t('rows.growthLeaders.eyebrow'),
        title: t('rows.growthLeaders.title'),
        body: t('rows.growthLeaders.body'),
        cta: {
          label: t('rows.growthLeaders.ctaLabel'),
          href: t.raw('rows.growthLeaders.ctaHref') ?? '#our-philosophy',
        },
        visual: 'timeline',
        data: {
          title: t('rows.growthLeaders.visual.title'),
          weeksLabel: t('rows.growthLeaders.visual.weeksUnit', {
            count: growthTotalWeeks,
          }),
          stages: TIMELINE_STAGE_KEYS.map((stageKey) => ({
            label: t(`rows.growthLeaders.visual.stages.${stageKey}.label`),
            weeks: Number(t.raw(`rows.growthLeaders.visual.stages.${stageKey}.weeks`) ?? 2),
          })),
          total: growthTotalWeeks,
          thenLabel: t('rows.growthLeaders.visual.thenBadge'),
          note: t('rows.growthLeaders.visual.note'),
        },
      },
    ];
  }, [t]);

  return (
    <MotionConfig reducedMotion="user">
      <section id="methodology" className="section-padding w-full bg-background text-foreground">
        <div className="content-container flex flex-col gap-16 sm:gap-20 md:gap-24">
          {rows.map(({ key, ...rowProps }) => (
            <FeatureRow key={key} {...rowProps} />
          ))}
        </div>
      </section>
    </MotionConfig>
  );
}
