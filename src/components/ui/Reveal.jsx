'use client';

import { useEffect, useRef } from 'react';

const callbacks = new WeakMap();
let observer;

function getObserver() {
  if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
    return null;
  }

  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const revealFn = callbacks.get(entry.target);
        callbacks.delete(entry.target);
        observer?.unobserve(entry.target);
        revealFn?.();
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.01 },
  );

  return observer;
}

function observeOnce(target, onShow) {
  if (!target) {
    onShow();
    return () => {};
  }

  const io = getObserver();
  if (!io) {
    onShow();
    return () => {};
  }

  callbacks.set(target, onShow);
  io.observe(target);

  return () => {
    callbacks.delete(target);
    io.unobserve(target);
  };
}

const motionOff =
  'motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:[clip-path:none] motion-reduce:will-change-auto motion-reduce:transition-none';

const effects = {
  rise: `translate-y-6 opacity-0 will-change-[transform,opacity] transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.2,0.7,0.1,1)] data-shown:translate-y-0 data-shown:opacity-100 data-shown:will-change-auto ${motionOff}`,
  aperture: `[clip-path:inset(28%_28%_28%_28%_round_0.75rem)] will-change-[clip-path] transition-[clip-path] duration-900 ease-[cubic-bezier(0.2,0.7,0.1,1)] data-shown:[clip-path:inset(0%_0%_0%_0%_round_0rem)] data-shown:will-change-auto ${motionOff}`,
};

export function Reveal({ as: Tag = 'div', effect = 'rise', className = '', children, onReveal }) {
  const ref = useRef(null);
  const onRevealRef = useRef(onReveal);

  useEffect(() => {
    onRevealRef.current = onReveal;
  }, [onReveal]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    delete el.dataset.shown;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      el.dataset.shown = '';
      onRevealRef.current?.();
      return;
    }

    const target = effect === 'aperture' ? (el.parentElement ?? el) : el;

    return observeOnce(target, () => {
      if (!ref.current) return;
      requestAnimationFrame(() => {
        if (ref.current) {
          ref.current.dataset.shown = '';
          onRevealRef.current?.();
        }
      });
    });
  }, [effect]);

  return (
    <Tag ref={ref} className={`${effects[effect] ?? effects.rise} ${className}`}>
      {children}
    </Tag>
  );
}
