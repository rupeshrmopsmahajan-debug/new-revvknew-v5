'use client';

import { useEffect, useId, useMemo, useRef } from 'react';
import { useTranslations } from 'next-intl';
import { MotionConfig, motion, useInView, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/cn';

const METRIC_KEYS = [
  'qualifiedLeads',
  'campaignsOnSchedule',
  'returnOnSpend',
  'industriesServed',
  'mediaProperties',
];

const DEFAULT_CONTENT = {
  title: 'Measurable impact across',
  titleAccent: 'every campaign',
  description:
    'The results our B2B clients see from demand generation programs built around their buyers.',
  footnote: '',
  metrics: [
    {
      value: 148,
      suffix: 'k+',
      tag: 'Scale',
      label: 'Qualified leads delivered',
      note: 'Measured across B2B campaigns within the first 90 days.',
    },
    {
      value: 99,
      suffix: '%',
      label: 'Campaigns delivered on schedule',
      note: 'Clear timelines and weekly check-ins, with no surprises.',
    },
    {
      value: 6,
      suffix: 'x',
      label: 'Average return on campaign spend',
      note: 'Tracked from first click to closed revenue.',
    },
    {
      value: 34,
      suffix: '+',
      label: 'B2B industries served',
      note: 'From SaaS and healthcare to real estate and retail.',
    },
    {
      value: 6,
      suffix: '',
      label: 'Media properties in our network',
      note: 'Direct reach to engaged, high-intent audiences.',
    },
  ],
};

const EASE = [0.22, 1, 0.36, 1];

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: 0.08 * i, ease: EASE },
  }),
};

const VARIANTS = {
  featured: {
    card: 'bg-primary text-primary-foreground min-h-80 p-8 shadow-md hover:-translate-y-0.5 hover:shadow-xl sm:p-10 lg:col-span-5 lg:min-h-full',
    value: 'text-6xl sm:text-7xl',
    label: 'max-w-xs text-lg text-primary-foreground sm:text-xl',
    note: 'mt-2 max-w-xs text-sm text-primary-foreground/70',
  },
  default: {
    card: 'bg-card text-card-foreground border border-border min-h-60 p-7 shadow-sm hover:border-primary/40 hover:shadow-md sm:p-8',
    value: 'text-4xl sm:text-5xl',
    label: 'text-base text-foreground sm:text-lg',
    note: 'mt-1.5 text-sm text-muted-foreground',
    glow: 'bg-primary/10 group-hover:bg-primary/20',
    bar: true,
  },
  dark: {
    card: 'bg-foreground text-background min-h-60 p-7 shadow-md hover:-translate-y-0.5 hover:shadow-xl sm:p-8',
    value: 'text-4xl sm:text-5xl',
    label: 'text-base text-background sm:text-lg',
    note: 'mt-1.5 text-sm text-background/60',
    glow: 'bg-primary/30 group-hover:bg-primary/45',
  },
};

const useUid = () => useId().replace(/[^a-zA-Z0-9_-]/g, '');

const VISUAL_BOX =
  'pointer-events-none absolute top-5 right-5 size-24 sm:top-6 sm:right-6 sm:size-28';

const svData = (play, loop) => ({
  'data-play': String(!!play),
  'data-loop': String(!!loop),
});

function GrowthSparkline({ play, loop }) {
  const id = useUid();
  const line = 'M0 128 C 40 124, 70 104, 110 102 S 170 84, 210 70 S 280 60, 310 40 S 370 12, 400 8';
  const nodes = [
    [110, 102],
    [210, 70],
    [310, 40],
  ];

  return (
    <svg
      viewBox="0 0 400 150"
      className="sv h-auto w-full overflow-visible"
      aria-hidden="true"
      fill="none"
      {...svData(play, loop)}
    >
      <defs>
        <linearGradient id={`${id}-fill`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="currentColor" stopOpacity="0.4" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>

      <g className="sv-spark-grid">
        {[30, 70, 110].map((y) => (
          <line key={y} x1="0" x2="400" y1={y} y2={y} stroke="currentColor" strokeOpacity="0.14" />
        ))}
      </g>

      <g className="sv-spark-area sv-once">
        <path d={`${line} L400 150 L0 150 Z`} fill={`url(#${id}-fill)`} />
      </g>

      <g className="sv-spark-trend">
        <path
          className="sv-spark-line sv-once"
          d={line}
          pathLength="1"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </g>

      <g className="sv-spark-nodes">
        {nodes.map(([x, y], i) => (
          <circle
            key={x}
            className="sv-spark-node sv-once sv-fb"
            style={{ '--i': i }}
            cx={x}
            cy={y}
            r="4"
            fill="currentColor"
          />
        ))}
      </g>

      <g className="sv-spark-end">
        <circle
          className="sv-spark-pulse sv-loop sv-fb"
          cx="400"
          cy="8"
          r="5"
          fill="currentColor"
        />
        <circle className="sv-spark-dot sv-once sv-fb" cx="400" cy="8" r="5" fill="currentColor" />
      </g>
    </svg>
  );
}

function MetricRing({ play, loop, percent = 85 }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={cn('sv', VISUAL_BOX)}
      aria-hidden="true"
      fill="none"
      {...svData(play, loop)}
    >
      <g className="sv-ring-track">
        <circle
          cx="60"
          cy="60"
          r="48"
          stroke="currentColor"
          strokeOpacity="0.12"
          strokeWidth="10"
        />
      </g>
      <g className="sv-ring-progress" transform="rotate(-90 60 60)">
        <circle
          className="sv-ring-arc sv-once"
          style={{ '--offset': 100 - percent }}
          cx="60"
          cy="60"
          r="48"
          pathLength="100"
          stroke="var(--primary)"
          strokeWidth="10"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

function RisingBars({ play, loop }) {
  const bars = [
    { x: 7, h: 14, o: 0.35 },
    { x: 20, h: 24, o: 0.6 },
    { x: 33, h: 34, o: 1 },
  ];

  return (
    <svg
      viewBox="0 0 48 48"
      className={cn('sv', VISUAL_BOX)}
      aria-hidden="true"
      fill="none"
      {...svData(play, loop)}
    >
      <line
        x1="4"
        x2="44"
        y1="44.5"
        y2="44.5"
        stroke="currentColor"
        strokeOpacity="0.2"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <g className="sv-bars">
        {bars.map((b, i) => (
          <rect
            key={b.x}
            className="sv-bar sv-once"
            style={{ '--i': i }}
            x={b.x}
            y={43 - b.h}
            width="8"
            height={b.h}
            rx="2"
            fill="var(--primary)"
            fillOpacity={b.o}
          />
        ))}
      </g>
    </svg>
  );
}

function NetworkPulse({ play, loop, variant = 'globe' }) {
  const isGlobe = variant === 'globe';

  return (
    <svg
      viewBox="0 0 64 64"
      className={cn('sv', VISUAL_BOX)}
      aria-hidden="true"
      fill="none"
      strokeWidth="2"
      strokeLinecap="round"
      {...svData(play, loop)}
    >
      <g className="sv-sonar-rings" stroke="var(--primary)">
        <circle
          className={cn(
            'sv-sonar sv-sonar-1 sv-loop sv-fb',
            isGlobe ? 'sv-sonar-globe' : 'sv-sonar-nodes',
          )}
          cx="32"
          cy="32"
          r={isGlobe ? 16 : 6}
        />
        <circle
          className={cn(
            'sv-sonar sv-sonar-2 sv-loop sv-fb',
            isGlobe ? 'sv-sonar-globe' : 'sv-sonar-nodes',
          )}
          cx="32"
          cy="32"
          r={isGlobe ? 16 : 6}
        />
      </g>

      {isGlobe ? (
        <g className="sv-globe" stroke="currentColor">
          <circle cx="32" cy="32" r="16" />
          <ellipse cx="32" cy="32" rx="7" ry="16" />
          <path d="M16 32h32M18.2 24h27.6M18.2 40h27.6" />
        </g>
      ) : (
        <g className="sv-nodes" stroke="currentColor">
          <path
            strokeOpacity="0.55"
            d="M32 32L12 16M32 32L52 14M32 32L54 44M32 32L30 56M32 32L10 42M54 44L30 56M12 16L10 42"
          />
          {[
            [12, 16],
            [52, 14],
            [54, 44],
            [30, 56],
            [10, 42],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill="currentColor" stroke="none" />
          ))}
        </g>
      )}

      {!isGlobe && <circle cx="32" cy="32" r="5" fill="var(--primary)" stroke="none" />}
    </svg>
  );
}

const GlobePulse = (props) => <NetworkPulse variant="globe" {...props} />;
const NodesPulse = (props) => <NetworkPulse variant="nodes" {...props} />;

const VISUALS = [GrowthSparkline, MetricRing, RisingBars, GlobePulse, NodesPulse];

function CountUp({ to, duration = 1.8, suffix = '', start = false, className }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const numericTo = Number.isFinite(Number(to)) ? Number(to) : 0;

  useEffect(() => {
    const el = ref.current;
    if (!start || !el) return;

    const format = (n) => Math.round(n).toLocaleString() + suffix;

    if (reduce) {
      el.textContent = format(numericTo);
      return;
    }

    let frame;
    let t0 = null;

    const step = (t) => {
      if (t0 === null) t0 = t;
      const progress = Math.min((t - t0) / (duration * 1000), 1);
      el.textContent = format(numericTo * (1 - Math.pow(1 - progress, 4)));
      if (progress < 1) frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [start, numericTo, duration, suffix, reduce]);

  return (
    <span className={cn('block leading-none font-medium tracking-tight tabular-nums', className)}>
      <span ref={ref} aria-hidden="true">
        0{suffix}
      </span>
      <span className="sr-only">
        {numericTo.toLocaleString()}
        {suffix}
      </span>
    </span>
  );
}

function StatCard({ metric, index, variant = 'default', inView, loop }) {
  const v = VARIANTS[variant];
  const Visual = VISUALS[index];
  const isFeatured = variant === 'featured';

  return (
    <motion.article
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      className={cn(
        'group relative flex min-w-0 flex-col overflow-hidden rounded-xl transition-[transform,box-shadow,border-color] duration-300 ease-out motion-reduce:transform-none motion-reduce:transition-none',
        !isFeatured && 'justify-between',
        v.card,
      )}
    >
      {isFeatured ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(60% 50% at 100% 0%, rgb(255 255 255 / 0.22), transparent 70%), radial-gradient(50% 40% at 0% 100%, rgb(0 0 0 / 0.18), transparent 70%)',
          }}
        />
      ) : (
        <div
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute -top-16 -right-16 size-48 rounded-full blur-3xl transition-colors duration-500',
            v.glow,
          )}
        />
      )}

      {!isFeatured && Visual && <Visual play={inView} loop={loop} />}

      <div className="relative z-10">
        {metric.tag && isFeatured && (
          <span className="mb-10 inline-block rounded-md bg-primary-foreground/15 px-3.5 py-1 text-xs font-medium tracking-wide uppercase">
            {metric.tag}
          </span>
        )}
        <CountUp to={metric.value} suffix={metric.suffix} start={inView} className={v.value} />
        {v.bar && <div className="mt-5 h-1.5 w-12 rounded-full bg-primary" />}
      </div>

      <div className="relative z-10 mt-6">
        <p className={cn('leading-snug font-medium', v.label)}>{metric.label}</p>
        {metric.note && <p className={v.note}>{metric.note}</p>}
      </div>

      {isFeatured && Visual && (
        <div className="relative z-10 mt-auto pt-10">
          <Visual play={inView} loop={loop} />
        </div>
      )}
    </motion.article>
  );
}

export function Section_4({ data }) {
  const t = useTranslations('Section_4');
  const sectionRef = useRef(null);
  const reduce = useReducedMotion();
  const inView = useInView(sectionRef, { once: true, amount: 'some' });
  const onScreen = useInView(sectionRef, { amount: 'some' });
  const loop = onScreen && !reduce;

  const content = useMemo(() => {
    if (data) return data;

    const readOptional = (t, key, fallback) => (t.has(key) ? (t.raw(key) ?? fallback) : fallback);
    const metrics = METRIC_KEYS.map((key, idx) => {
      const fallbackMetric = DEFAULT_CONTENT.metrics[idx];
      const rawValue = readOptional(t, `metrics.${key}.value`, fallbackMetric.value);
      const parsedValue = Number(rawValue);

      return {
        key,
        value: Number.isFinite(parsedValue) ? parsedValue : fallbackMetric.value,
        suffix: readOptional(t, `metrics.${key}.suffix`, fallbackMetric.suffix),
        label: readOptional(t, `metrics.${key}.label`, fallbackMetric.label),
        tag: readOptional(t, `metrics.${key}.tag`, fallbackMetric.tag),
        note: readOptional(t, `metrics.${key}.note`, fallbackMetric.note),
      };
    });

    return {
      title: t.raw('title') ?? DEFAULT_CONTENT.title,
      titleAccent: t.raw('titleAccent') ?? DEFAULT_CONTENT.titleAccent,
      description: t.raw('description') ?? DEFAULT_CONTENT.description,
      footnote: t.raw('footnote') ?? DEFAULT_CONTENT.footnote,
      metrics,
    };
  }, [data, t]);

  const [featured, ...rest] = content.metrics;

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="impact"
        aria-labelledby="impact-title"
        ref={sectionRef}
        className="content-container section-padding overflow-x-clip bg-background text-foreground"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.6, ease: EASE }}
          className="section-head flex max-w-none flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-12"
        >
          <h2 id="impact-title" className="section-title lg:w-7/12">
            {content.title} <span className="text-primary">{content.titleAccent}</span>
          </h2>
          <p className="section-lead text-pretty lg:mt-0 lg:w-5/12 lg:border-l lg:border-border lg:pl-8">
            {content.description}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {featured && (
            <StatCard metric={featured} index={0} variant="featured" inView={inView} loop={loop} />
          )}

          <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {rest.slice(0, 4).map((metric, i, list) => (
              <StatCard
                key={metric.key ?? metric.label}
                metric={metric}
                index={i + 1}
                variant={i === list.length - 1 ? 'dark' : 'default'}
                inView={inView}
                loop={loop}
              />
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
