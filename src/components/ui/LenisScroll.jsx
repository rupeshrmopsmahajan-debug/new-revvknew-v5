'use client';

import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

export function LenisScroll() {
  const pathname = usePathname();
  const lenisRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.1,
      smoothWheel: true,
      anchors: true,
    });
    lenisRef.current = lenis;

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    const hash = window.location.hash;

    if (hash) {
      const target = document.querySelector(hash);
      if (!target) return;
      if (lenis) lenis.scrollTo(target, { immediate: true });
      else target.scrollIntoView();
      return;
    }

    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
