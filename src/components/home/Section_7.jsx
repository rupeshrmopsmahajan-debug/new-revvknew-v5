'use client';
import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { MotionConfig, motion, useInView, useReducedMotion } from 'motion/react';
import { cn } from '../../lib/cn';
import DottedMap from 'dotted-map';

const EASE = [0.22, 1, 0.36, 1];

const LOCATIONS = [
  { key: 'india', lat: 18.5204, lng: 73.8567, label: 'below' },
  { key: 'unitedStates', lat: 40.7128, lng: -74.006, label: 'above' },
  { key: 'unitedKingdom', lat: 51.5074, lng: -0.1278, label: 'above' },
  { key: 'uae', lat: 25.2048, lng: 55.2708, label: 'above' },
  { key: 'philippines', lat: 14.6042, lng: 120.9822, label: 'above' },
];

const LABEL_OFFSET = {
  below: 'translate-y-3',
  above: '-translate-y-[165%]',
};

const W = 800;
const H = 400;

const DRAW_DURATION = 1.5;
const DRAW_STAGGER = 0.3;
const DRAW_START = 0.2;
const HOLD = 1.2;
const FADE = 0.6;

const PIN_BOX = { transformBox: 'fill-box', transformOrigin: 'center' };

const project = ({ lat, lng }) => ({
  x: (lng + 180) * (W / 360),
  y: (90 - lat) * (H / 180),
});

function arcPath(a, b) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const lift = Math.min(Math.hypot(b.x - a.x, b.y - a.y) * 0.3, 90);
  return `M ${a.x} ${a.y} Q ${mx} ${my - lift} ${b.x} ${b.y}`;
}

function Route({ from, to, index, seen }) {
  return (
    <motion.path
      d={arcPath(from, to)}
      fill="none"
      strokeWidth="1.5"
      strokeLinecap="round"
      className="stroke-primary"
      initial={{ pathLength: 0 }}
      animate={seen ? { pathLength: 1 } : undefined}
      transition={{
        duration: DRAW_DURATION,
        ease: EASE,
        delay: DRAW_START + index * DRAW_STAGGER,
      }}
    />
  );
}

function Pin({ point, seen, delay, active, blink }) {
  return (
    <g>
      {/* expanding pulse ring (hub only) */}
      <motion.circle
        cx={point.x}
        cy={point.y}
        r="3.5"
        fill="none"
        strokeWidth="1.25"
        className="stroke-primary"
        style={PIN_BOX}
        initial={{ opacity: 0, scale: 1 }}
        animate={
          !active || !seen
            ? { opacity: 0, scale: 1 }
            : blink
              ? { opacity: [0.7, 0], scale: [1, 3.4] }
              : { opacity: 0.6, scale: 2.3 }
        }
        transition={
          blink && active ? { duration: 1.4, repeat: Infinity, ease: 'easeOut' } : { duration: 0.5 }
        }
      />

      {/* entrance (spring + delay) */}
      <motion.g
        style={PIN_BOX}
        initial={{ scale: 0, opacity: 0 }}
        animate={seen ? { scale: 1, opacity: 1 } : undefined}
        transition={{ type: 'spring', stiffness: 260, damping: 18, delay }}
      >
        {/* blinking dot (hub only) */}
        <motion.circle
          cx={point.x}
          cy={point.y}
          r="3.5"
          className="fill-primary"
          style={PIN_BOX}
          animate={
            active
              ? blink
                ? { scale: [1.3, 0.85, 1.3], opacity: [1, 0.35, 1] }
                : { scale: 1.3, opacity: 1 }
              : { scale: 1, opacity: 1 }
          }
          transition={
            blink && active
              ? { duration: 1.4, repeat: Infinity, ease: 'easeInOut' }
              : { duration: 0.3 }
          }
        />
      </motion.g>
    </g>
  );
}

function Label({ point, text, active, position }) {
  return (
    <span
      className={cn(
        'pointer-events-none absolute -translate-x-1/2 rounded-md border px-2 py-0.5 text-[10px] font-medium whitespace-nowrap shadow-sm transition-colors duration-500 motion-reduce:transition-none sm:text-xs',
        LABEL_OFFSET[position] ?? LABEL_OFFSET.above,
        active
          ? 'border-primary bg-primary text-primary-foreground'
          : 'border-border bg-card text-foreground',
      )}
      style={{ left: `${(point.x / W) * 100}%`, top: `${(point.y / H) * 100}%` }}
    >
      {text}
    </span>
  );
}

function WorldMap({ locations = LOCATIONS, children }) {
  const t = useTranslations('Section_7');
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const seen = useInView(ref, { once: true, amount: 0.3 });
  const live = useInView(ref, { margin: '100px' });

  const [hubIndex, setHubIndex] = useState(0);
  const [fading, setFading] = useState(false);

  const points = locations.map((l) => ({
    ...l,
    country: t(`locations.${l.key}`),
    point: project(l),
  }));
  const hub = points[hubIndex];
  const others = points.filter((_, i) => i !== hubIndex);

  const drawTotal = DRAW_START + (others.length - 1) * DRAW_STAGGER + DRAW_DURATION;

  useEffect(() => {
    if (!seen || !live || reduce) return;

    const timer = fading
      ? setTimeout(() => {
          setHubIndex((i) => (i + 1) % locations.length);
          setFading(false);
        }, FADE * 1000)
      : setTimeout(() => setFading(true), (drawTotal + HOLD) * 1000);

    return () => clearTimeout(timer);
  }, [seen, live, reduce, fading, hubIndex, drawTotal, locations.length]);

  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={ref}
        role="img"
        aria-label={t('mapAriaLabel', {
          countries: points.map((p) => p.country).join(', '),
        })}
        className="relative mx-auto aspect-2/1 w-full max-w-6xl"
      >
        {children}

        <svg aria-hidden="true" viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full">
          <motion.g
            key={hub.key}
            initial={{ opacity: 1 }}
            animate={{ opacity: fading ? 0 : 1 }}
            transition={{ duration: FADE, ease: 'easeInOut' }}
          >
            {others.map((target, i) => (
              <Route key={target.key} from={hub.point} to={target.point} index={i} seen={seen} />
            ))}
          </motion.g>

          {points.map((p, i) => (
            <Pin
              key={p.key}
              point={p.point}
              seen={seen}
              delay={0.2 + i * 0.15}
              active={i === hubIndex}
              blink={live && !reduce}
            />
          ))}
        </svg>

        {points.map((p, i) => (
          <Label
            key={p.key}
            point={p.point}
            text={p.country}
            active={i === hubIndex}
            position={p.label}
          />
        ))}
      </div>
    </MotionConfig>
  );
}

const MAP_SVG = new DottedMap({ height: 100, grid: 'diagonal' })
  .getSVG({
    radius: 0.22,
    color: 'currentColor',
    shape: 'circle',
    backgroundColor: 'transparent',
  })
  .replace('<svg', '<svg preserveAspectRatio="none"');

export function Section_7() {
  const t = useTranslations('Section_7');

  return (
    <section id="markets" aria-labelledby="markets-title" className="section-padding">
      <div className="content-container grid gap-12 lg:gap-16">
        <header className="mx-auto grid max-w-2xl justify-items-center text-center">
          <p className="section-eyebrow">{t('eyebrow')}</p>
          <h2 id="markets-title" className="section-title text-[clamp(1.875rem,4vw,3rem)]">
            {t('title')}
          </h2>
          <p className="section-lead text-pretty">{t('lead')}</p>
        </header>

        <WorldMap>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 mask-[linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)] text-foreground/25 [&>svg]:size-full"
            dangerouslySetInnerHTML={{ __html: MAP_SVG }}
          />
        </WorldMap>
      </div>
    </section>
  );
}
