'use client';

import * as React from 'react';
import { flushSync } from 'react-dom';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react';
import createGlobe from 'cobe';
import { cn } from '@/lib/cn';

const GLOBE_RADIUS = 0.8; // cobe draws the sphere at 0.8 of the half-canvas
const THETA = 0.3; // tilt toward the viewer, in radians
const PIN_ALTITUDE = 0.05; // pins float just above the map
const DRAG_FRICTION = 0.92; // per 60 Hz frame
const RELEASE_GRACE_MS = 80;
const TEXTURE_RETRY_MS = [150, 600, 1500];
const TURN_MS = 1200; // a featured pin reaches the front in this time
const SWAP_MS = 220;
const HOLD_MS = 7000; // a clicked pin keeps the globe paused this long
const DRAG_SLOP = 6;
const SWIPE_MIN = 40;
const WIDE_MIN = 620;
const FRONT_MARGIN = 0.06;
const CARD_MAX = 576; // widest the review card gets, in px

const DEFAULT_LABELS = {
  previous: 'Previous review',
  next: 'Next review',
  pin: 'Show the review from',
  reviews: (n) => (n === 1 ? 'review' : 'reviews'),
  average: 'average',
  countries: (n) => (n === 1 ? 'country' : 'countries'),
};

const clamp01 = (value) => Math.min(1, Math.max(0, value));
const smooth = (t) => t * t * (3 - 2 * t);

function toCartesian(lat, lng) {
  const la = (lat * Math.PI) / 180;
  const lo = (lng * Math.PI) / 180 - Math.PI;
  const c = Math.cos(la);
  return [-c * Math.cos(lo), Math.sin(la), c * Math.sin(lo)];
}

// Same rotation cobe applies on the GPU, so the HTML pins stay glued to the map.
function project([x, y, z], phi, theta, altitude) {
  const cp = Math.cos(phi);
  const sp = Math.sin(phi);
  const ct = Math.cos(theta);
  const st = Math.sin(theta);
  const radius = GLOBE_RADIUS * (1 + altitude);
  const sx = (cp * x + sp * z) * radius;
  const sy = (sp * st * x + ct * y - cp * st * z) * radius;
  const depth = -sp * ct * x + st * y + cp * ct * z;
  return { x: (sx + 1) / 2, y: (1 - sy) / 2, depth, rim: Math.hypot(sx, sy) - GLOBE_RADIUS };
}

/** The rotation that turns a longitude to face the viewer. */
function facingPhi(lng) {
  return (3 * Math.PI) / 2 - (lng * Math.PI) / 180;
}

/** The copy of `angle` (mod 2π) closest to `from`, so every turn takes the short way round. */
function nearestTurn(from, angle) {
  const tau = Math.PI * 2;
  return angle + tau * Math.round((from - angle) / tau);
}

// Pins thin out toward the horizon and vanish once the sphere hides them.
function pinOpacity(depth, rim) {
  if (depth >= 0) return 0.45 + 0.55 * smooth(clamp01(depth / 0.3));
  const exposed = Math.max(clamp01(rim / 0.04), clamp01(1 + depth * 8));
  return 0.45 * exposed * clamp01(1 + depth * 3);
}

// …and shrink as they roll away, so the face of the globe reads as near and the rim as far.
function pinScale(depth) {
  return 0.62 + 0.38 * smooth(clamp01((depth + 0.2) / 0.7));
}

// Exponential ease-out over a fixed time: a quick start, then a long settle onto the target.
function easeOutExpo(t) {
  return t >= 1 ? 1 : (1 - Math.pow(2, -10 * t)) / (1 - Math.pow(2, -10));
}

let colorCanvas = null;

// First candidate that resolves wins; an undefined custom property makes the
// probe inherit the holder's transparent color instead of borrowing the text color.
// Any CSS color (oklch, var(--x), …) → 0..1 RGB via a 1×1 canvas.
function resolveColor(scope, candidates) {
  const holder = document.createElement('span');
  holder.style.cssText = 'display:none;color:transparent';
  const probe = document.createElement('span');
  holder.appendChild(probe);
  scope.appendChild(holder);
  const unresolved = getComputedStyle(holder).color;
  let computed = null;
  for (const candidate of candidates) {
    probe.style.color = '';
    probe.style.color = candidate;
    const value = probe.style.color ? getComputedStyle(probe).color : unresolved;
    if (value !== unresolved) {
      computed = value;
      break;
    }
  }
  holder.remove();
  if (!computed) return null;
  colorCanvas ??= document.createElement('canvas');
  colorCanvas.width = colorCanvas.height = 1;
  const ctx = colorCanvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;
  ctx.clearRect(0, 0, 1, 1);
  ctx.fillStyle = computed;
  ctx.fillRect(0, 0, 1, 1);
  const [r = 0, g = 0, b = 0, a = 0] = ctx.getImageData(0, 0, 1, 1).data;
  return a === 0 ? null : [r / 255, g / 255, b / 255];
}

const themeToken = (name) => [`var(--${name})`, `var(--color-${name})`];

function mix(a, b, t) {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
}

function luminance([r, g, b]) {
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

// Re-reads colors whenever the page could have switched themes: class,
// inline style or data-theme on <html>/<body>, or the OS color scheme.
function useThemeTick() {
  const [tick, setTick] = React.useState(0);
  React.useEffect(() => {
    const bump = () => setTick((t) => t + 1);
    const observer = new MutationObserver(bump);
    for (const el of [document.documentElement, document.body]) {
      observer.observe(el, {
        attributes: true,
        attributeFilter: ['class', 'style', 'data-theme', 'data-mode'],
      });
    }
    const scheme = window.matchMedia('(prefers-color-scheme: dark)');
    scheme.addEventListener('change', bump);
    return () => {
      observer.disconnect();
      scheme.removeEventListener('change', bump);
    };
  }, []);
  return tick;
}

function useDevicePixelRatio() {
  const [dpr, setDpr] = React.useState(() =>
    typeof window === 'undefined' ? 1 : Math.min(window.devicePixelRatio || 1, 2),
  );
  React.useEffect(() => {
    let query = null;
    const watch = () => {
      query?.removeEventListener('change', watch);
      setDpr(Math.min(window.devicePixelRatio || 1, 2));
      query = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`);
      query.addEventListener('change', watch);
    };
    watch();
    return () => query?.removeEventListener('change', watch);
  }, []);
  return dpr;
}

const STAR_POINTS = Array.from({ length: 10 }, (_, k) => {
  const r = k % 2 ? 4.1 : 9.4;
  const a = (k * Math.PI) / 5 - Math.PI / 2;
  return `${(10 + r * Math.cos(a)).toFixed(2)},${(10.6 + r * Math.sin(a)).toFixed(2)}`;
}).join(' ');

function StarIcon({ className }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={className}>
      <polygon
        points={STAR_POINTS}
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function QuoteMark({ className }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M9.6 5.5C6.4 6.5 4.4 9.3 4.4 12.9v5.6h6.2v-6.2H7.7c.2-2 1.4-3.6 3.2-4.3L9.6 5.5Zm9.4 0c-3.2 1-5.2 3.8-5.2 7.4v5.6H20v-6.2h-2.9c.2-2 1.4-3.6 3.2-4.3L19 5.5Z" />
    </svg>
  );
}

// The parent must be `relative` and sized: the image fills it.
function Portrait({ src, sizes }) {
  const [failed, setFailed] = React.useState(false);
  const [shownSrc, setShownSrc] = React.useState(src);
  if (shownSrc !== src) {
    setShownSrc(src);
    setFailed(false);
  }
  if (failed) {
    return (
      <span className="absolute inset-0 grid place-items-center bg-muted text-muted-foreground">
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-3/5" fill="currentColor">
          <circle cx="12" cy="8.5" r="4" />
          <path d="M4.5 21c.8-4.1 3.8-6.4 7.5-6.4s6.7 2.3 7.5 6.4Z" />
        </svg>
      </span>
    );
  }
  return (
    <Image
      src={src}
      alt=""
      fill
      sizes={sizes}
      draggable={false}
      className="object-cover"
      onError={() => setFailed(true)}
    />
  );
}

// Memoised: the invisible sizer cards keep their props, so a hover re-renders only the visible cards.
const QuoteCard = React.memo(function QuoteCard({ item, index, roomy, mode, ref }) {
  const rating =
    item.rating === undefined ? null : Math.max(0, Math.min(5, Math.round(item.rating)));
  const hidden = mode !== 'current';
  const meta = [item.role, item.company].filter(Boolean).join(', ');
  return (
    <figure
      ref={ref}
      data-quote-card={mode === 'current' ? '' : undefined}
      data-quote-leaving={mode === 'leaving' ? '' : undefined}
      data-index={mode === 'current' ? index : undefined}
      aria-hidden={hidden || undefined}
      inert={hidden || undefined}
      className={cn(
        'relative col-start-1 row-start-1 flex min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-sm',
        roomy ? 'p-6' : 'px-4 py-3.5',
        mode === 'sizer' && 'invisible',
        mode === 'leaving' && 'pointer-events-none',
      )}
    >
      <div className={cn('relative flex items-center gap-3', roomy ? 'h-8 pr-32' : 'h-8 pr-30')}>
        <QuoteMark className={cn('shrink-0 text-foreground/15', roomy ? 'size-7' : 'size-6')} />
        {rating !== null && (
          <span role="img" aria-label={`${rating} / 5`} className="flex items-center gap-0.5">
            {[0, 1, 2, 3, 4].map((k) => (
              <StarIcon
                key={k}
                className={cn('size-3.5', k < rating ? 'text-primary' : 'text-muted-foreground/30')}
              />
            ))}
          </span>
        )}
      </div>
      <blockquote
        className={cn(
          'relative line-clamp-5 text-pretty text-foreground',
          roomy ? 'mt-3 text-[17px] leading-7' : 'mt-2 text-[15px] leading-5.5',
        )}
      >
        <p>{item.quote}</p>
      </blockquote>
      <figcaption
        className={cn('relative mt-auto flex items-center gap-3', roomy ? 'pt-5' : 'pt-3')}
      >
        <span
          className={cn(
            'relative block shrink-0 overflow-hidden rounded-full bg-muted ring-2 ring-border ring-offset-2 ring-offset-card',
            roomy ? 'size-11' : 'size-9',
          )}
        >
          {mode !== 'sizer' && <Portrait src={item.image} sizes="44px" />}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-semibold">{item.name}</span>
          {meta && <span className="block truncate text-xs text-muted-foreground">{meta}</span>}
        </span>
        <span className="shrink-0 text-right text-xs leading-tight text-muted-foreground">
          <span className="block">{item.city}</span>
          {item.country && <span className="mt-0.5 block">{item.country}</span>}
        </span>
      </figcaption>
    </figure>
  );
});

// Memoised: a hover or a swap re-renders only the pins whose state changed (the old and the new featured one).
// Position, opacity and depth are written by the animation loop, never through React.
const Pin = React.memo(function Pin({
  item,
  index,
  size,
  label,
  featured,
  approaching,
  pressed,
  tabbable,
  register,
  onEnter,
  onLeave,
  onPress,
  onKey,
  onFocusPin,
}) {
  return (
    <button
      ref={(el) => register(index, el)}
      type="button"
      data-pin={index}
      data-featured={featured ? '' : undefined}
      data-target={approaching ? '' : undefined}
      tabIndex={tabbable ? 0 : -1}
      aria-label={label}
      aria-current={featured ? 'true' : undefined}
      aria-pressed={pressed}
      className="group/pin absolute top-0 left-0 rounded-full opacity-0 will-change-transform outline-none"
      style={{ width: size, height: size }}
      onPointerEnter={(event) => onEnter(index, event)}
      onPointerLeave={(event) => onLeave(index, event)}
      onClick={() => onPress(index)}
      onKeyDown={(event) => onKey(index, event)}
      onFocus={(event) => onFocusPin(index, event.currentTarget)}
    >
      {(featured || approaching) && (
        <span
          aria-hidden="true"
          data-ping
          className="pointer-events-none absolute inset-0 animate-ping rounded-full border-2 border-primary opacity-80 [animation-duration:3s] motion-reduce:hidden"
        />
      )}
      <span
        data-pin-face
        className={cn(
          'relative block size-full overflow-hidden rounded-full bg-muted shadow-md ring-offset-2 ring-offset-background transition-[scale,box-shadow] duration-200 ease-out motion-reduce:transition-none',
          // The focus ring lives on the face: it grows with the featured pin instead of hiding under it.
          'group-focus-visible/pin:outline-2 group-focus-visible/pin:outline-offset-[5px] group-focus-visible/pin:outline-ring',
          featured ? 'scale-[1.35] ring-[3px] ring-primary' : 'ring-2 ring-border',
        )}
      >
        <Portrait src={item.image} sizes="48px" />
      </span>
    </button>
  );
});

export function TestimonialGlobe({
  items,
  eyebrow,
  heading,
  caption,
  autoRotate = true,
  rotationSpeed = 0.12,
  autoplay = false,
  interval = 3500,
  active,
  onActiveChange,
  size = 480,
  labels,
  ref,
  className,
  onFocus,
  onBlur,
  ...rest
}) {
  const text = { ...DEFAULT_LABELS, ...labels };
  const count = items.length;
  const headingId = React.useId();
  const rootRef = React.useRef(null);
  const stageRef = React.useRef(null);
  const globeBoxRef = React.useRef(null);
  const canvasHostRef = React.useRef(null);
  const pinRefs = React.useRef([]);
  const regionRef = React.useRef(null);
  const cardRef = React.useRef(null);
  const leavingRef = React.useRef(null);
  const leaderRef = React.useRef(null);
  const lineRef = React.useRef(null);
  const startDotRef = React.useRef(null);
  const endDotRef = React.useRef(null);
  const globeRef = React.useRef(null);
  const kickRef = React.useRef(() => {});
  const swipeRef = React.useRef(null);
  const writtenRef = React.useRef([]);

  const [width, setWidth] = React.useState(0);
  const [glState, setGlState] = React.useState('pending');
  const [glVersion, setGlVersion] = React.useState(0);
  const [reduced, setReduced] = React.useState(false);
  const [visible, setVisible] = React.useState(true);
  const [internal, setInternal] = React.useState(count > 0 ? 0 : null);
  const [pinned, setPinned] = React.useState(false);
  const [hoverPin, setHoverPin] = React.useState(null);
  const [cardHover, setCardHover] = React.useState(false);
  const [keyboard, setKeyboard] = React.useState(false);
  const [interacting, setInteracting] = React.useState(false);
  const [target, setTarget] = React.useState(null);
  const themeTick = useThemeTick();
  const dpr = useDevicePixelRatio();

  const controlled = active !== undefined;
  const requested = controlled ? active : internal;
  const featured =
    requested !== null && requested >= 0 && requested < count ? Math.floor(requested) : null;

  // The section's own container supplies the horizontal padding, so `width` is the content width.
  const wide = width >= WIDE_MIN;
  const diameter = Math.max(
    0,
    Math.round(
      width === 0
        ? Math.min(size, 300)
        : wide
          ? Math.min(size, width * 0.48)
          : Math.min(size, 340, width * 0.9),
    ),
  );
  const pinSize = diameter >= 380 ? 44 : diameter >= 300 ? 38 : 34;
  const columnGap = width >= 1024 ? 72 : 36;
  const roomy = wide ? Math.min(width - diameter - columnGap, CARD_MAX) >= 420 : width >= 460;
  const ready = glState !== 'pending';
  const running =
    autoplay &&
    !reduced &&
    count > 1 &&
    !pinned &&
    hoverPin === null &&
    !cardHover &&
    !keyboard &&
    !interacting &&
    visible;

  // Mutable state the animation loop reads every frame without re-rendering.
  const live = React.useRef({
    phi: 0,
    theta: THETA,
    velocity: 0,
    dragging: false,
    interacting: false,
    pressed: false,
    moved: false,
    pointerId: -1,
    pressX: 0,
    pressY: 0,
    lastX: 0,
    lastMoveAt: 0,
    moveGap: 0,
    turn: null,
    vectors: [],
    longitudes: [],
    depths: [],
    size: diameter,
    pin: pinSize,
    wide,
    featured: null,
    /** Last index this component asked for, so a host-driven change of `active` can be told apart. */
    requested: null,
    front: -1,
    spin: false,
    follow: false,
    speed: rotationSpeed,
    reduced: false,
    onScreen: true,
    started: false,
    globeX: 0,
    globeY: 0,
    anchorX: 0,
    anchorY: 0,
    anchored: false,
    leaderShown: false,
    growStart: 0,
    growing: false,
    controlled,
    pinnedNow: false,
    onChange: onActiveChange,
  });
  const handlers = React.useRef({
    arrive: () => {},
    front: () => {},
    settle: () => {},
  });

  const setRoot = React.useCallback(
    (el) => {
      rootRef.current = el;
      if (typeof ref === 'function') ref(el);
      else if (ref) ref.current = el;
    },
    [ref],
  );

  const kick = () => kickRef.current();

  // Ask for a new featured review. Uncontrolled, it applies at once; controlled, the host decides.
  const select = React.useCallback((index) => {
    const s = live.current;
    if (index === s.featured) return;
    s.requested = index;
    if (!s.controlled) {
      s.featured = index;
      s.growStart = performance.now();
      setInternal(index);
    }
    s.onChange?.(index);
  }, []);

  // Turn the globe until a pin faces the viewer; autoplay features it on arrival.
  const turnTo = React.useCallback((index, commit) => {
    const s = live.current;
    const lng = s.longitudes[index];
    if (lng === undefined) return;
    if (s.turn && s.turn.index === index && s.turn.commit === commit) return;
    const to = nearestTurn(s.phi, facingPhi(lng));
    s.velocity = 0;
    if (s.reduced) {
      s.phi = to;
      s.turn = null;
      if (commit) handlers.current.arrive(index);
    } else {
      s.turn = { from: s.phi, to, start: performance.now(), index, commit };
    }
    kickRef.current();
  }, []);

  const go = React.useCallback(
    (index) => {
      select(index);
      turnTo(index, false);
    },
    [select, turnTo],
  );

  // Keep the loop's copy of props and state current.
  React.useLayoutEffect(() => {
    const s = live.current;
    if (s.vectors.length !== items.length) {
      s.front = -1;
      s.depths.length = items.length;
    }
    s.vectors = items.map((item) => toCartesian(item.lat, item.lng));
    s.longitudes = items.map((item) => item.lng);
    if (!s.started && diameter > 0) {
      s.started = true;
      const first = featured === null ? undefined : items[featured];
      if (first) s.phi = facingPhi(first.lng);
    }
    if (s.featured !== featured) {
      const fromHost = controlled && featured !== s.requested;
      s.featured = featured;
      s.requested = featured;
      s.growStart = performance.now();
      // A host that sets `active` itself gets the same turn to the front as a click.
      if (fromHost && featured !== null && s.started) turnTo(featured, false);
    }
    s.size = diameter;
    s.pin = pinSize;
    s.wide = wide;
    s.speed = rotationSpeed;
    s.reduced = reduced;
    s.controlled = controlled;
    s.pinnedNow = pinned;
    s.onChange = onActiveChange;
    s.spin = autoRotate && !reduced && !pinned && !keyboard;
    s.follow =
      (!autoplay || interacting) && !pinned && hoverPin === null && !keyboard && !cardHover;
    handlers.current = {
      arrive: (index) => {
        setTarget(null);
        select(index);
      },
      front: (index) => select(index),
      settle: () => setInteracting(false),
    };
    kickRef.current();
  });

  React.useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const measure = () => setWidth(root.clientWidth);
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    measure();
    return () => observer.disconnect();
  }, []);

  // Where the leader line starts (the globe box) and ends (the card's left edge).
  const measureAnchor = React.useCallback(() => {
    const stage = stageRef.current;
    const box = globeBoxRef.current;
    const region = regionRef.current;
    const s = live.current;
    if (!stage || !box || !region) {
      s.anchored = false;
      return;
    }
    const sr = stage.getBoundingClientRect();
    const br = box.getBoundingClientRect();
    const rr = region.getBoundingClientRect();
    s.globeX = br.left - sr.left;
    s.globeY = br.top - sr.top;
    s.anchorX = rr.left - sr.left;
    s.anchorY = rr.top - sr.top + Math.min(44, rr.height / 2);
    s.anchored = rr.width > 0;
    kickRef.current();
  }, []);

  React.useLayoutEffect(() => {
    measureAnchor();
    const stage = stageRef.current;
    const region = regionRef.current;
    if (!stage || !region) return;
    const observer = new ResizeObserver(measureAnchor);
    observer.observe(stage);
    observer.observe(region);
    return () => observer.disconnect();
  }, [measureAnchor, wide, diameter]);

  // Pause off-screen, in background tabs, and for reduced motion.
  React.useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const s = live.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotion = () => {
      s.reduced = motion.matches;
      setReduced(motion.matches);
      kickRef.current();
    };
    const sync = () => {
      setVisible(s.onScreen && !document.hidden);
      kickRef.current();
    };
    const observer = new IntersectionObserver((entries) => {
      const entry = entries[entries.length - 1];
      s.onScreen = entry?.isIntersecting ?? true;
      sync();
    });
    onMotion();
    motion.addEventListener('change', onMotion);
    document.addEventListener('visibilitychange', sync);
    observer.observe(root);
    return () => {
      motion.removeEventListener('change', onMotion);
      document.removeEventListener('visibilitychange', sync);
      observer.disconnect();
    };
  }, []);

  // Positions every pin (and the leader line) for the current rotation. Reads refs only, so the
  // animation loop and the first layout pass share it.
  const place = React.useCallback((now) => {
    const s = live.current;
    const written = writtenRef.current;
    const { vectors, size: d, phi, theta } = s;
    let front = -1;
    let frontDepth = -Infinity;
    let featuredPoint = null;
    for (let i = 0; i < vectors.length; i++) {
      const vector = vectors[i];
      if (!vector) continue;
      const point = project(vector, phi, theta, PIN_ALTITUDE);
      s.depths[i] = point.depth;
      if (point.depth > frontDepth) {
        frontDepth = point.depth;
        front = i;
      }
      const el = pinRefs.current[i];
      if (!el) continue;
      const isFeatured = i === s.featured;
      const opacity = Math.round(pinOpacity(point.depth, point.rim) * 100) / 100;
      const scale = pinScale(point.depth);
      // Every pin stays under the leader line (z 95) except the featured one, which sits on top of it.
      const z = String((isFeatured ? 100 : 0) + Math.round((point.depth + 1) * 40));
      const hit = opacity > 0.4 ? 'auto' : 'none';
      const prev = written[i]?.el === el ? written[i] : undefined;
      if (!prev || prev.opacity !== opacity) el.style.opacity = String(opacity);
      if (!prev || prev.z !== z) el.style.zIndex = z;
      if (!prev || prev.hit !== hit) el.style.pointerEvents = hit;
      written[i] = { el, opacity, z, hit };
      if (opacity > 0) {
        el.style.transform = `translate3d(${(point.x * d).toFixed(2)}px, ${(point.y * d).toFixed(2)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
      }
      if (isFeatured) featuredPoint = { x: point.x * d, y: point.y * d, depth: point.depth, scale };
    }

    // Without autoplay the card follows whichever pin the spin or a drag brings to the front.
    if (front >= 0 && front !== s.front) {
      const current = s.depths[s.front] ?? -Infinity;
      if (s.front < 0) s.front = front;
      else if (frontDepth > current + FRONT_MARGIN) {
        s.front = front;
        if (s.follow && !s.turn) handlers.current.front(front);
      }
    }

    const group = leaderRef.current;
    const line = lineRef.current;
    const startDot = startDotRef.current;
    const endDot = endDotRef.current;
    s.growing = false;
    if (!group || !line || !startDot || !endDot) return;
    const show = s.wide && s.anchored && !s.turn && !!featuredPoint && featuredPoint.depth > 0.15;
    if (show !== s.leaderShown) {
      s.leaderShown = show;
      group.style.opacity = show ? '1' : '0';
      if (show) s.growStart = now;
    }
    if (!show || !featuredPoint) return;
    const x0 = s.globeX + featuredPoint.x;
    const y0 = s.globeY + featuredPoint.y;
    const dx = s.anchorX - x0;
    const dy = s.anchorY - y0;
    const distance = Math.hypot(dx, dy) || 1;
    const gap = (s.pin / 2) * 1.35 * featuredPoint.scale + 6;
    const length = Math.max(0, distance - gap);
    const grow = s.reduced ? 1 : smooth(clamp01((now - s.growStart) / 360));
    s.growing = grow < 1;
    const sx = x0 + (dx / distance) * gap;
    const sy = y0 + (dy / distance) * gap;
    line.style.transform = `translate(${sx.toFixed(2)}px, ${sy.toFixed(2)}px) rotate(${Math.atan2(dy, dx).toFixed(4)}rad) scaleX(${Math.max(0.001, length * grow).toFixed(2)})`;
    startDot.style.transform = `translate(${sx.toFixed(2)}px, ${sy.toFixed(2)}px)`;
    endDot.style.transform = `translate(${s.anchorX.toFixed(2)}px, ${s.anchorY.toFixed(2)}px) scale(${grow >= 1 ? 1 : 0})`;
  }, []);

  // Place the pins before the first paint and on every resize, without waiting for WebGL.
  React.useLayoutEffect(() => {
    place(performance.now());
  }, [place, diameter, pinSize, featured, wide, count]);

  const hasSize = diameter > 0;

  // cobe v2 wraps its canvas in its own <div>, so React owns only the host and
  // the canvas is created imperatively.
  React.useEffect(() => {
    const host = canvasHostRef.current;
    if (!host || !hasSize) return;
    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'width:100%;height:100%;display:block';
    host.appendChild(canvas);

    const s = live.current;
    let globe = null;
    try {
      globe = createGlobe(canvas, {
        devicePixelRatio: dpr,
        width: s.size,
        height: s.size,
        phi: s.phi,
        theta: s.theta,
        dark: 1,
        diffuse: 1.2,
        mapSamples: 16000,
        mapBrightness: 6,
        baseColor: [0.3, 0.3, 0.3],
        markerColor: [0.5, 0.5, 0.5],
        glowColor: [0.35, 0.35, 0.35],
        markers: [],
        markerElevation: 0,
      });
    } catch {
      globe = null;
    }
    // cobe hands back a no-op globe when WebGL is missing; reading the context
    // back tells the two apart (it returns cobe's own context when one exists).
    const gl = globe ? (canvas.getContext('webgl2') ?? canvas.getContext('webgl')) : null;
    globeRef.current = globe;

    let raf = 0;
    let last = 0;
    let renderedSize = s.size;
    let phiLabel = '';
    const isBusy = () =>
      s.dragging ||
      s.interacting ||
      s.turn !== null ||
      s.growing ||
      Math.abs(s.velocity) > 1e-4 ||
      (s.spin && s.speed !== 0);

    const frame = (now) => {
      raf = 0;
      const dt = last ? Math.min((now - last) / 1000, 0.1) : 0;
      last = now;
      const turn = s.turn;
      if (turn) {
        const t = s.reduced ? 1 : clamp01((now - turn.start) / TURN_MS);
        s.phi = turn.from + (turn.to - turn.from) * easeOutExpo(t);
        s.velocity = 0;
        if (t >= 1) {
          s.turn = null;
          s.phi = turn.to;
          if (turn.commit) handlers.current.arrive(turn.index);
        }
      } else if (!s.dragging) {
        if (Math.abs(s.velocity) > 1e-4) {
          const steps = dt * 60;
          s.phi += s.velocity * steps;
          s.velocity *= Math.pow(DRAG_FRICTION, steps);
        } else {
          s.velocity = 0;
          if (s.spin) s.phi += s.speed * dt;
        }
      }
      if (s.interacting && !s.dragging && s.velocity === 0) {
        s.interacting = false;
        handlers.current.settle();
      }
      if (globe) {
        if (s.size !== renderedSize) {
          renderedSize = s.size;
          globe.update({ phi: s.phi, theta: s.theta, width: s.size, height: s.size });
        } else {
          globe.update({ phi: s.phi, theta: s.theta });
        }
      }
      place(now);
      const label = s.phi.toFixed(2);
      if (label !== phiLabel) {
        phiLabel = label;
        host.dataset.phi = label;
      }
      if (isBusy() && s.onScreen && !document.hidden) raf = requestAnimationFrame(frame);
      else last = 0;
    };

    kickRef.current = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    kickRef.current();

    // cobe uploads the land texture on image load without redrawing, so a
    // globe that is not spinning needs a few late frames to show the map.
    const retries = TEXTURE_RETRY_MS.map((ms) => window.setTimeout(() => kickRef.current(), ms));

    const onLost = (event) => {
      event.preventDefault();
      setGlState('unavailable');
    };
    const onRestored = () => setGlVersion((v) => v + 1);
    canvas.addEventListener('webglcontextlost', onLost);
    canvas.addEventListener('webglcontextrestored', onRestored);
    setGlState(gl ? 'ready' : 'unavailable');

    return () => {
      cancelAnimationFrame(raf);
      retries.forEach((id) => window.clearTimeout(id));
      canvas.removeEventListener('webglcontextlost', onLost);
      canvas.removeEventListener('webglcontextrestored', onRestored);
      kickRef.current = () => {};
      globe?.destroy();
      gl?.getExtension('WEBGL_lose_context')?.loseContext();
      globeRef.current = null;
      host.replaceChildren();
      setGlState('pending');
    };
  }, [hasSize, dpr, glVersion, place]);

  // Neutral globe: land and halo are derived from the theme's background and foreground only,
  // so there is no pink tint. Dark or light is read from the background itself.
  React.useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const globe = globeRef.current;
    if (!globe) return;
    const background = resolveColor(root, themeToken('background'));
    const onDark = background
      ? luminance(background) < 0.5
      : document.documentElement.classList.contains('dark');
    const base = background ?? (onDark ? [0.04, 0.04, 0.04] : [1, 1, 1]);
    const foreground =
      resolveColor(root, themeToken('foreground')) ??
      (onDark ? [0.98, 0.98, 0.98] : [0.04, 0.04, 0.04]);
    globe.update({
      dark: onDark ? 1 : 0,
      diffuse: onDark ? 1.2 : 0.4,
      mapBrightness: onDark ? 6 : 1.2,
      baseColor: mix(base, foreground, onDark ? 0.3 : 0.05),
      glowColor: mix(base, foreground, onDark ? 0.18 : 0.1),
      markerColor: foreground,
      markers: [],
    });
    kickRef.current();
  }, [ready, glVersion, themeTick]);

  // Autoplay: one interval per review, the turn to the next pin included.
  React.useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(
      () => {
        const next = ((live.current.featured ?? -1) + 1) % count;
        setTarget(next);
        turnTo(next, true);
      },
      Math.max(0, interval - TURN_MS),
    );
    return () => window.clearTimeout(id);
  }, [running, featured, interval, count, turnTo]);

  // Anything that holds autoplay also cancels a turn it had started.
  React.useEffect(() => {
    if (running) return;
    const s = live.current;
    if (s.turn?.commit) {
      s.turn = null;
      kickRef.current();
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTarget(null);
  }, [running]);

  // A clicked pin keeps the globe still for a while, then lets it go.
  React.useEffect(() => {
    if (!pinned) return;
    const id = window.setTimeout(() => setPinned(false), HOLD_MS);
    const onKey = (event) => {
      if (event.key === 'Escape') setPinned(false);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(id);
      document.removeEventListener('keydown', onKey);
    };
  }, [pinned, featured]);

  // Card swap: the old card sinks away while the new one rises into place.
  const [cards, setCards] = React.useState({ shown: featured, leaving: null, key: 0 });
  if (cards.shown !== featured) {
    setCards({ shown: featured, leaving: reduced ? null : cards.shown, key: cards.key + 1 });
  }
  React.useLayoutEffect(() => {
    // The sizer cards fix the region's size, so a swap never moves the leader's anchor: no forced layout here.
    if (cards.key === 0 || live.current.reduced) return;
    const enter = cardRef.current;
    const exit = leavingRef.current;
    enter?.animate(
      [
        { opacity: 0, transform: 'translateY(14px)' },
        { opacity: 1, transform: 'translateY(0)' },
      ],
      { duration: SWAP_MS, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' },
    );
    exit?.animate(
      [
        { opacity: 1, transform: 'translateY(0) scale(1)' },
        { opacity: 0, transform: 'translateY(12px) scale(0.98)' },
      ],
      { duration: SWAP_MS, easing: 'cubic-bezier(0.4, 0, 1, 1)', fill: 'forwards' },
    );
    const key = cards.key;
    const id = window.setTimeout(
      () => setCards((c) => (c.key === key ? { ...c, leaving: null } : c)),
      SWAP_MS,
    );
    return () => window.clearTimeout(id);
  }, [cards.key]);

  const step = (delta) => {
    if (count === 0) return;
    go(((((featured ?? (delta > 0 ? -1 : 0)) + delta) % count) + count) % count);
  };

  // Stable pin handlers (state is read from refs) so memoised pins skip re-rendering.
  const registerPin = React.useCallback((index, el) => {
    pinRefs.current[index] = el;
  }, []);

  const onPinEnter = React.useCallback(
    (index, event) => {
      if (event.pointerType === 'touch' || live.current.dragging) return;
      // Applied synchronously: React would otherwise defer a hover update behind the
      // next frame, which on a busy main thread (software WebGL) takes hundreds of ms.
      flushSync(() => {
        setHoverPin(index);
        select(index);
      });
    },
    [select],
  );

  const onPinLeave = React.useCallback((index, event) => {
    if (event.pointerType === 'touch') return;
    setHoverPin((current) => (current === index ? null : current));
  }, []);

  const onPinKey = React.useCallback(
    (index, event) => {
      const total = live.current.vectors.length;
      if (event.altKey || event.ctrlKey || event.metaKey || total === 0) return;
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % total;
      else if (event.key === 'ArrowLeft') next = (index - 1 + total) % total;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = total - 1;
      else return;
      event.preventDefault();
      go(next);
      pinRefs.current[next]?.focus({ preventScroll: true });
    },
    [go],
  );

  const onPinPress = React.useCallback(
    (index) => {
      const s = live.current;
      if (s.moved) {
        s.moved = false;
        return;
      }
      if (s.pinnedNow && s.featured === index) {
        setPinned(false);
        return;
      }
      select(index);
      setPinned(true);
      turnTo(index, false);
    },
    [select, turnTo],
  );

  const onPinFocus = React.useCallback(
    (index, target) => {
      if (!target.matches(':focus-visible')) return;
      select(index);
      if ((live.current.depths[index] ?? -1) < 0.55) turnTo(index, false);
    },
    [select, turnTo],
  );

  const beginDrag = (event) => {
    const s = live.current;
    s.dragging = true;
    s.interacting = true;
    s.turn = null;
    event.currentTarget.setPointerCapture(event.pointerId);
    setInteracting(true);
    kick();
  };

  const endDrag = () => {
    const s = live.current;
    s.dragging = false;
    s.pressed = false;
    s.pointerId = -1;
    kick();
  };

  const tabStop = featured ?? 0;
  const avg = (() => {
    const rated = items.filter((item) => typeof item.rating === 'number');
    if (rated.length === 0) return null;
    return (rated.reduce((sum, item) => sum + (item.rating ?? 0), 0) / rated.length).toFixed(1);
  })();
  const countries = new Set(items.map((item) => item.country ?? item.city)).size;
  const shownItem = cards.shown === null ? undefined : items[cards.shown];
  const leavingItem = cards.leaving === null ? undefined : items[cards.leaving];

  return (
    <section
      {...rest}
      ref={setRoot}
      data-slot="testimonial-globe"
      data-layout={wide ? 'wide' : 'stacked'}
      data-active={featured ?? ''}
      data-paused={pinned ? 'true' : 'false'}
      data-autoplay={running ? 'running' : 'held'}
      data-gl={glState}
      aria-labelledby={rest['aria-labelledby'] ?? (heading ? headingId : undefined)}
      className={cn('relative isolate w-full overflow-hidden text-foreground', className)}
      onFocus={(event) => {
        onFocus?.(event);
        if (event.target.matches(':focus-visible')) setKeyboard(true);
      }}
      onBlur={(event) => {
        onBlur?.(event);
        const next = event.relatedTarget;
        if (!next || !event.currentTarget.contains(next)) setKeyboard(false);
      }}
    >
      <div
        ref={stageRef}
        className={cn(
          'relative w-full',
          wide ? 'grid items-center gap-y-6' : 'flex flex-col items-stretch gap-8',
        )}
        style={
          wide
            ? {
                gridTemplateColumns: `${diameter}px minmax(0, ${CARD_MAX}px)`,
                columnGap,
                justifyContent: 'space-between',
              }
            : undefined
        }
      >
        {/* Same header rhythm as the FAQ: eyebrow, title, lead, left aligned on every screen */}
        <header
          className={cn(
            'flex min-w-0 flex-col items-start space-y-3 text-left',
            wide ? 'col-start-2 row-start-1 self-end' : 'w-full max-w-2xl',
          )}
        >
          {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
          {heading && (
            <h2 id={headingId} className="section-title">
              {heading}
            </h2>
          )}
          {caption && <p className="section-lead text-pretty">{caption}</p>}
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <dl className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
              <div className="flex items-baseline gap-1">
                <dt className="order-2">{text.reviews(count)}</dt>
                <dd className="order-1 font-semibold text-foreground tabular-nums">{count}</dd>
              </div>
              {avg !== null && (
                <>
                  <span aria-hidden="true" className="h-3 w-px bg-border" />
                  <div className="flex items-baseline gap-1">
                    <dt className="order-2">{text.average}</dt>
                    <dd className="order-1 inline-flex items-center gap-1 font-semibold text-foreground tabular-nums">
                      <StarIcon className="size-3.5 self-center text-primary" />
                      {avg}
                    </dd>
                  </div>
                </>
              )}
              <span aria-hidden="true" className="h-3 w-px bg-border" />
              <div className="flex items-baseline gap-1">
                <dt className="order-2">{text.countries(countries)}</dt>
                <dd className="order-1 font-semibold text-foreground tabular-nums">{countries}</dd>
              </div>
            </dl>
          </div>
        </header>

        <div
          ref={globeBoxRef}
          data-globe-box
          className={cn(
            'relative shrink-0 touch-pan-y select-none',
            wide ? 'col-start-1 row-span-2 row-start-1 self-center' : 'mx-auto',
          )}
          style={{ width: diameter, height: diameter }}
          onPointerDown={(event) => {
            if (!event.isPrimary || (event.pointerType === 'mouse' && event.button !== 0)) return;
            const s = live.current;
            s.pressed = true;
            s.moved = false;
            s.pointerId = event.pointerId;
            s.pressX = s.lastX = event.clientX;
            s.pressY = event.clientY;
            // Input timestamps, not handler time: a busy main thread must not swallow a flick.
            s.lastMoveAt = event.timeStamp;
            s.moveGap = 0;
            s.velocity = 0;
            // A press on the bare globe grabs it at once; a press on a pin waits for the slop so it can still be a click.
            if (!event.target.closest('[data-pin]')) beginDrag(event);
          }}
          onPointerMove={(event) => {
            const s = live.current;
            if (!s.pressed || event.pointerId !== s.pointerId) return;
            if (!s.dragging) {
              if (Math.hypot(event.clientX - s.pressX, event.clientY - s.pressY) < DRAG_SLOP)
                return;
              s.moved = true;
              beginDrag(event);
            }
            const now = event.timeStamp;
            const delta = ((event.clientX - s.lastX) / Math.max(s.size, 1)) * Math.PI;
            const elapsed = Math.max(now - s.lastMoveAt, 1);
            s.moveGap = elapsed;
            s.lastX = event.clientX;
            s.lastMoveAt = now;
            s.phi += delta;
            s.velocity = (delta / elapsed) * (1000 / 60);
            if (Math.abs(event.clientX - s.pressX) > DRAG_SLOP) s.moved = true;
          }}
          onPointerUp={(event) => {
            const s = live.current;
            if (event.pointerId !== s.pointerId) return;
            if (s.dragging) {
              // A release counts as a flick while the pointer was still moving at its own cadence;
              // slow devices deliver moves further apart, so the grace stretches with them (up to 250 ms).
              const grace = Math.min(250, Math.max(RELEASE_GRACE_MS, s.moveGap * 1.5));
              if (s.reduced || event.timeStamp - s.lastMoveAt > grace) s.velocity = 0;
              if (event.currentTarget.hasPointerCapture(event.pointerId))
                event.currentTarget.releasePointerCapture(event.pointerId);
            }
            endDrag();
          }}
          onPointerCancel={() => {
            live.current.velocity = 0;
            endDrag();
          }}
          onLostPointerCapture={(event) => {
            if (event.pointerId === live.current.pointerId) endDrag();
          }}
        >
          {glState === 'unavailable' && (
            <div
              aria-hidden="true"
              data-globe-fallback
              className="pointer-events-none absolute inset-[10%] overflow-hidden rounded-full border border-border bg-muted/60"
            >
              <svg
                viewBox="0 0 100 100"
                className="size-full text-foreground/15"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.6"
              >
                <ellipse cx="50" cy="50" rx="50" ry="14" />
                <ellipse cx="50" cy="50" rx="50" ry="32" />
                <line x1="0" y1="50" x2="100" y2="50" />
                <ellipse cx="50" cy="50" rx="18" ry="50" />
                <ellipse cx="50" cy="50" rx="36" ry="50" />
                <line x1="50" y1="0" x2="50" y2="100" />
              </svg>
            </div>
          )}

          <div
            ref={canvasHostRef}
            data-globe
            aria-hidden="true"
            className={cn(
              'absolute inset-0 cursor-grab transition-opacity duration-150 active:cursor-grabbing motion-reduce:transition-none',
              ready ? 'opacity-100' : 'opacity-0',
            )}
          />

          <div className="pointer-events-none absolute inset-0">
            {items.map((item, i) => (
              <Pin
                key={item.id}
                item={item}
                index={i}
                size={pinSize}
                label={`${text.pin} ${item.name}, ${item.city}`}
                featured={i === featured}
                approaching={target === i}
                pressed={i === featured && pinned}
                tabbable={i === tabStop}
                register={registerPin}
                onEnter={onPinEnter}
                onLeave={onPinLeave}
                onPress={onPinPress}
                onKey={onPinKey}
                onFocusPin={onPinFocus}
              />
            ))}
          </div>
        </div>

        <div
          className={cn(
            'relative w-full min-w-0',
            wide ? 'col-start-2 row-start-2 self-start' : 'max-w-xl',
          )}
          onPointerEnter={(event) => {
            if (event.pointerType !== 'touch') setCardHover(true);
          }}
          onPointerLeave={(event) => {
            if (event.pointerType !== 'touch') setCardHover(false);
          }}
        >
          <div
            ref={regionRef}
            data-quote-region
            aria-live={running ? 'off' : 'polite'}
            aria-atomic="true"
            className="grid touch-pan-y"
            onPointerDown={(event) => {
              if (event.pointerType === 'mouse') return;
              swipeRef.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
            }}
            onPointerUp={(event) => {
              const swipe = swipeRef.current;
              if (!swipe || swipe.id !== event.pointerId) return;
              swipeRef.current = null;
              const dx = event.clientX - swipe.x;
              const dy = event.clientY - swipe.y;
              if (Math.abs(dx) > SWIPE_MIN && Math.abs(dx) > Math.abs(dy) * 1.5)
                step(dx < 0 ? 1 : -1);
            }}
            onPointerCancel={() => {
              swipeRef.current = null;
            }}
          >
            {items.map((item, i) => (
              <QuoteCard
                key={`sizer-${item.id}`}
                item={item}
                index={i}
                roomy={roomy}
                mode="sizer"
              />
            ))}
            {leavingItem && cards.leaving !== null && (
              <QuoteCard
                key={`leaving-${cards.key}`}
                ref={leavingRef}
                item={leavingItem}
                index={cards.leaving}
                roomy={roomy}
                mode="leaving"
              />
            )}
            {shownItem && cards.shown !== null && (
              <QuoteCard
                key={`card-${cards.key}`}
                ref={cardRef}
                item={shownItem}
                index={cards.shown}
                roomy={roomy}
                mode="current"
              />
            )}
          </div>
          {count > 1 && (
            <div
              className={cn(
                'absolute z-10 flex items-center gap-0.5',
                roomy ? 'top-5 right-4' : 'top-2.5 right-3',
              )}
            >
              <button
                type="button"
                aria-label={text.previous}
                className="grid size-8 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none"
                onClick={() => step(-1)}
              >
                <IconChevronLeft aria-hidden="true" className="size-4" stroke={1.75} />
              </button>
              <span className="min-w-12 text-center text-xs text-muted-foreground tabular-nums">
                {featured === null ? '–' : featured + 1} / {count}
              </span>
              <button
                type="button"
                aria-label={text.next}
                className="grid size-8 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none"
                onClick={() => step(1)}
              >
                <IconChevronRight aria-hidden="true" className="size-4" stroke={1.75} />
              </button>
            </div>
          )}
        </div>

        {wide && (
          <svg
            aria-hidden="true"
            data-leader
            className="pointer-events-none absolute top-0 left-0 z-95 size-px overflow-visible text-primary"
          >
            <g
              ref={leaderRef}
              className="opacity-0 transition-opacity duration-200 motion-reduce:transition-none"
            >
              <line
                ref={lineRef}
                x1="0"
                y1="0"
                x2="1"
                y2="0"
                stroke="currentColor"
                strokeOpacity="0.8"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
              <circle ref={startDotRef} r="2.5" className="fill-primary" />
              <circle
                ref={endDotRef}
                r="3.5"
                className="fill-background stroke-primary"
                strokeWidth="1.2"
              />
            </g>
          </svg>
        )}
      </div>
    </section>
  );
}

// Non-translatable data per review. The text for each `id` lives in
// Section_10.reviews.items.<id> in your messages file.
const REVIEW_META = [
  {
    id: 'london',
    country: 'GB',
    lat: 51.51,
    lng: -0.13,
    image:
      'https://cdn.21st.dev/assets/mirror/c7/c7c0ce8b744e9b0be993f4c77ca6a1fd143613009ac78d7259b1382f8f5d5ee7.jpg',
    rating: 5,
  },
  {
    id: 'saoPaulo',
    country: 'BR',
    lat: -23.55,
    lng: -46.63,
    image:
      'https://cdn.21st.dev/assets/mirror/16/16d32005c4f9f9dd69f5592556706adfe25e2390ef09620f58c75a579347fa12.jpg',
    rating: 5,
  },
  {
    id: 'toronto',
    country: 'CA',
    lat: 43.65,
    lng: -79.38,
    image:
      'https://cdn.21st.dev/assets/mirror/04/048421df3dd90eb34a8ea8d887d0919a5cdd68d423e61f241838e08ea86bd4b8.jpg',
    rating: 4,
  },
  {
    id: 'sanFrancisco',
    country: 'US',
    lat: 37.78,
    lng: -122.42,
    image:
      'https://cdn.21st.dev/assets/mirror/ca/ca3e4b8395345600b418e5e1c3071c2a2f20023935080f4bf1b4ec6aa1c4bf77.jpg',
    rating: 5,
  },
  {
    id: 'sydney',
    country: 'AU',
    lat: -33.87,
    lng: 151.21,
    image:
      'https://cdn.21st.dev/assets/mirror/8d/8dfac02ac82a4da74a97aa7204ddeab94472747b4a5ca901b315fd3b5d0b0442.jpg',
    rating: 5,
  },
  {
    id: 'seoul',
    country: 'KR',
    lat: 37.57,
    lng: 126.98,
    image:
      'https://cdn.21st.dev/assets/mirror/6e/6e13bf20f9b06ba3ae6de1bba3c439c3a99c9ed4ad8b4fabaf49805e0e06ef3e.jpg',
    rating: 4,
  },
  {
    id: 'singapore',
    country: 'SG',
    lat: 1.28,
    lng: 103.83,
    image:
      'https://cdn.21st.dev/assets/mirror/59/59102df0a316e3ddf2e8e5bf224d9811becc1b0597d06f8f2b138784b32c523d.jpg',
    rating: 5,
  },
  {
    id: 'mumbai',
    country: 'IN',
    lat: 19.08,
    lng: 72.88,
    image:
      'https://cdn.21st.dev/assets/mirror/86/86d806620e25a037119ee9b6e966f759d993493ff9ecd0f7eff4528a9e28cb56.jpg',
    rating: 5,
  },
  {
    id: 'nairobi',
    country: 'KE',
    lat: -1.29,
    lng: 36.82,
    image:
      'https://cdn.21st.dev/assets/mirror/f1/f1f63b103464aaf5c485f9e9092eaf0fdb69610c97adba44174bf785f9297ba8.jpg',
    rating: 5,
  },
  {
    id: 'capeTown',
    country: 'ZA',
    lat: -33.93,
    lng: 18.42,
    image:
      'https://cdn.21st.dev/assets/mirror/63/6362e1daf50fa4afc2daba84126fac2688e782680bdfdd95462e25f7bc0d219d.jpg',
    rating: 4,
  },
];

export function Section_12({ autoplay = true }) {
  const t = useTranslations('Section_10.reviews');

  const items = React.useMemo(
    () =>
      REVIEW_META.map((meta) => ({
        ...meta,
        quote: t(`items.${meta.id}.quote`),
        name: t(`items.${meta.id}.name`),
        role: t(`items.${meta.id}.role`),
        company: t(`items.${meta.id}.company`),
        city: t(`items.${meta.id}.city`),
      })),
    [t],
  );

  const labels = {
    previous: t('labels.previous'),
    next: t('labels.next'),
    pin: t('labels.pin'),
    reviews: (n) => t('stats.reviews', { count: n }),
    average: t('stats.average'),
    countries: (n) => t('stats.countries', { count: n }),
  };

  return (
    <div className="content-container section-padding">
      <TestimonialGlobe
        id="reviews"
        items={items}
        eyebrow={t('eyebrow')}
        heading={t('heading')}
        labels={labels}
        autoplay={autoplay}
        interval={3000}
      />
    </div>
  );
}
