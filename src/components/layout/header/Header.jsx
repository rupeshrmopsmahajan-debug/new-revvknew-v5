'use client';

import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { IconArrowRight, IconChevronDown, IconMenu3, IconX } from '@tabler/icons-react';
import ExpertisePanel from './panels/ExpertisePanel';
import MethodologiesPanel from './panels/MethodologiesPanel';
import VerticalsPanel from './panels/VerticalsPanel';
import ImpactPanel from './panels/ImpactPanel';
import { CompanyLogo } from '../../ui/CompanyLogo';
import { Button } from '../../ui/Button';
import { ThemeToggle } from '../../../features/theme/theme-toggle';

const MENU_EASE = 'power2.inOut';
const CONTENT_FADE_DELAY = 0.06;
const CONTENT_FADE_DURATION = 0.18;
const DEFAULT_TRANSITION_DIRECTION = 1;
const NO_INDEX = null;
const REDUCED_MOTION_FADE_DURATION = 0.16;

const TRIGGER_CLASS =
  'relative block cursor-pointer rounded-md px-3 py-2 text-sm font-medium outline-none transition-[color,background-color] duration-200 focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const hasDropdownContent = (item) => Boolean(item?.customContent);

const getPaneHeight = (element) => {
  if (!element) {
    return 0;
  }

  return element.offsetHeight || element.scrollHeight || 0;
};

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches === true;

function ChevronDownIcon({ className = '' }) {
  return <IconChevronDown stroke={2} className={className} />;
}

function MenuIcon({ className = '' }) {
  return <IconMenu3 stroke={2} className={className} />;
}

function CloseIcon({ className = '' }) {
  return <IconX stroke={2} className={className} />;
}

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

const isVisible = (element) => {
  if (!element || element.hidden || element.closest('[inert]')) {
    return false;
  }

  const style = window.getComputedStyle(element);

  if (style.visibility === 'hidden' || style.visibility === 'collapse') {
    return false;
  }

  return element.getClientRects().length > 0;
};

const getFocusableElements = (container) => {
  if (!container) {
    return [];
  }

  return Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR)).filter(isVisible);
};

function useFocusTrap({ active, containerRef, initialFocusRef, onEscape }) {
  const onEscapeRef = useRef(onEscape);
  // eslint-disable-next-line react-hooks/refs
  onEscapeRef.current = onEscape;

  useEffect(() => {
    if (!active) {
      return;
    }

    const container = containerRef.current;

    if (!container) {
      return;
    }

    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const focusInitial = () => {
      const target = initialFocusRef?.current ?? getFocusableElements(container)[0] ?? container;

      if (!(target instanceof HTMLElement)) {
        return;
      }

      if (target === container && !container.hasAttribute('tabindex')) {
        container.setAttribute('tabindex', '-1');
      }

      target.focus();
    };

    const focusFrame = requestAnimationFrame(focusInitial);

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onEscapeRef.current?.();
        return;
      }

      if (event.key !== 'Tab') {
        return;
      }

      const focusable = getFocusableElements(container);

      if (!focusable.length) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const activeElement = document.activeElement;

      if (event.shiftKey) {
        if (activeElement === first || !container.contains(activeElement)) {
          event.preventDefault();
          last.focus();
        }

        return;
      }

      if (activeElement === last || !container.contains(activeElement)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);

    return () => {
      cancelAnimationFrame(focusFrame);
      document.removeEventListener('keydown', onKeyDown);

      if (previouslyFocused && document.contains(previouslyFocused)) {
        previouslyFocused.focus();
      }
    };
  }, [active, containerRef, initialFocusRef]);
}

function useHideOverPinnedHero(headerRef) {
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    let raf = 0;
    let hidden = false;

    const update = () => {
      raf = 0;
      const hero = document.querySelector('.hero-pinned');
      let next = false;

      if (hero) {
        const { top, bottom } = hero.getBoundingClientRect();
        next = top < 0 && bottom > window.innerHeight;
      }

      if (next === hidden) return;
      hidden = next;
      header.dataset.hidden = String(next);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [headerRef]);
}

function DirectionalMegaMenu({ items, config, closeDelay, panelGap }) {
  const t = useTranslations('Header.accessibility');
  const panelId = useId();

  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(NO_INDEX);
  const [nextIndex, setNextIndex] = useState(NO_INDEX);
  const [highlightedIndex, setHighlightedIndex] = useState(NO_INDEX);

  const panelRef = useRef(null);
  const viewportRef = useRef(null);
  const currentPaneRef = useRef(null);
  const nextPaneRef = useRef(null);
  const menuPanelRef = useRef(null);
  const triggerRefs = useRef([]);
  const closeTimerRef = useRef(null);
  const isAnimatingRef = useRef(false);
  const queuedIndexRef = useRef(NO_INDEX);
  const hasOpenedOnceRef = useRef(false);
  const visualIndexRef = useRef(NO_INDEX);
  const transitionDirectionRef = useRef(DEFAULT_TRANSITION_DIRECTION);
  const pointerInsideRef = useRef(false);

  const clearCloseTimer = () => {
    if (!closeTimerRef.current) {
      return;
    }

    clearTimeout(closeTimerRef.current);
    closeTimerRef.current = null;
  };

  const resetMenuState = () => {
    setIsOpen(false);
    setCurrentIndex(NO_INDEX);
    setNextIndex(NO_INDEX);
    setHighlightedIndex(NO_INDEX);
    isAnimatingRef.current = false;
    queuedIndexRef.current = NO_INDEX;
    hasOpenedOnceRef.current = false;
    visualIndexRef.current = NO_INDEX;
    transitionDirectionRef.current = DEFAULT_TRANSITION_DIRECTION;
  };

  const killPanelTweens = () => {
    gsap.killTweensOf([
      menuPanelRef.current,
      panelRef.current,
      viewportRef.current,
      currentPaneRef.current,
      nextPaneRef.current,
    ]);
  };

  const restoreMenuPanel = () => {
    if (!menuPanelRef.current) {
      return;
    }

    gsap.killTweensOf(menuPanelRef.current);
    gsap.set(menuPanelRef.current, {
      opacity: 1,
      height: 'auto',
    });
  };

  const closeMenu = () => {
    clearCloseTimer();

    if (!menuPanelRef.current) {
      resetMenuState();
      return;
    }

    killPanelTweens();

    if (prefersReducedMotion()) {
      gsap.to(menuPanelRef.current, {
        opacity: 0,
        duration: REDUCED_MOTION_FADE_DURATION,
        ease: 'power2.out',
        onComplete: () => {
          gsap.set(menuPanelRef.current, {
            height: 0,
          });
          resetMenuState();
        },
      });
      return;
    }

    gsap.to(menuPanelRef.current, {
      opacity: 0,
      height: 0,
      duration: config.heightDuration,
      ease: config.heightEase,
      onComplete: resetMenuState,
    });
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      closeMenu();
    }, closeDelay);
  };

  const openMenuAt = (index) => {
    const item = items[index];

    if (!item || !hasDropdownContent(item)) {
      return;
    }

    restoreMenuPanel();
    setIsOpen(true);
    setCurrentIndex(index);
    setNextIndex(NO_INDEX);
    setHighlightedIndex(index);

    queuedIndexRef.current = NO_INDEX;
    isAnimatingRef.current = false;
    hasOpenedOnceRef.current = false;
    visualIndexRef.current = index;
    transitionDirectionRef.current = DEFAULT_TRANSITION_DIRECTION;
  };

  const requestSwitch = (index) => {
    const item = items[index];

    if (!item) {
      return;
    }

    clearCloseTimer();
    restoreMenuPanel();
    setHighlightedIndex(index);

    if (!hasDropdownContent(item)) {
      setHighlightedIndex(NO_INDEX);

      if (isOpen) {
        closeMenu();
      }

      return;
    }

    if (!isOpen || currentIndex === NO_INDEX) {
      openMenuAt(index);
      return;
    }

    if (index === currentIndex && nextIndex === NO_INDEX) {
      visualIndexRef.current = index;
      return;
    }

    if (index === nextIndex) {
      visualIndexRef.current = index;
      return;
    }

    const baseIndex =
      queuedIndexRef.current !== NO_INDEX
        ? queuedIndexRef.current
        : nextIndex !== NO_INDEX
          ? nextIndex
          : visualIndexRef.current !== NO_INDEX
            ? visualIndexRef.current
            : currentIndex;

    const direction = index > baseIndex ? 1 : -1;

    if (isAnimatingRef.current) {
      queuedIndexRef.current = index;
      visualIndexRef.current = index;
      transitionDirectionRef.current = direction;
      return;
    }

    visualIndexRef.current = index;
    transitionDirectionRef.current = direction;
    setNextIndex(index);
  };

  const onItemEnter = (index) => {
    const item = items[index];

    if (!hasDropdownContent(item)) {
      clearCloseTimer();
      setHighlightedIndex(NO_INDEX);

      if (isOpen) {
        closeMenu();
      }

      return;
    }

    requestSwitch(index);
  };

  const onWrapperMouseEnter = () => {
    pointerInsideRef.current = true;
    clearCloseTimer();
  };

  const onWrapperMouseLeave = () => {
    pointerInsideRef.current = false;
    scheduleClose();
  };

  const onWrapperKeyDown = (event) => {
    if (event.key !== 'Escape' || !isOpen) {
      return;
    }

    const trigger = currentIndex !== NO_INDEX ? triggerRefs.current[currentIndex] : null;
    closeMenu();
    trigger?.focus();
  };

  const onWrapperBlur = (event) => {
    const next = event.relatedTarget;

    if (!isOpen || pointerInsideRef.current) {
      return;
    }

    if (!next || !event.currentTarget.contains(next)) {
      scheduleClose();
    }
  };

  useIsomorphicLayoutEffect(() => {
    if (!isOpen || currentIndex === NO_INDEX || !panelRef.current || !viewportRef.current) {
      return;
    }

    if (!currentPaneRef.current) {
      return;
    }

    gsap.killTweensOf([menuPanelRef.current, panelRef.current, viewportRef.current]);

    const contentHeight = getPaneHeight(currentPaneRef.current);

    if (!hasOpenedOnceRef.current) {
      if (prefersReducedMotion()) {
        gsap.set(menuPanelRef.current, {
          height: 'auto',
          opacity: 0,
        });

        gsap.set(viewportRef.current, {
          height: contentHeight,
          opacity: 1,
        });

        gsap.to(menuPanelRef.current, {
          opacity: 1,
          duration: REDUCED_MOTION_FADE_DURATION,
          ease: 'power2.out',
          onComplete: () => {
            hasOpenedOnceRef.current = true;
          },
        });
        return;
      }

      gsap.set(menuPanelRef.current, {
        height: 0,
        opacity: 1,
      });

      gsap.set(viewportRef.current, {
        height: contentHeight,
        opacity: 0,
      });

      const timeline = gsap.timeline({
        onComplete: () => {
          hasOpenedOnceRef.current = true;
          gsap.set(viewportRef.current, { height: contentHeight, opacity: 1 });
        },
      });

      timeline
        .to(
          menuPanelRef.current,
          {
            height: 'auto',
            duration: config.heightDuration,
            ease: config.heightEase,
          },
          0,
        )
        .to(
          viewportRef.current,
          {
            opacity: 1,
            duration: config.contentFadeDuration,
            ease: 'power2.out',
          },
          config.contentFadeDelay,
        );

      return;
    }

    gsap.set(viewportRef.current, {
      height: contentHeight,
    });
  }, [
    config.contentFadeDelay,
    config.contentFadeDuration,
    config.heightDuration,
    config.heightEase,
    currentIndex,
    isOpen,
  ]);

  useIsomorphicLayoutEffect(() => {
    if (currentIndex === NO_INDEX || nextIndex !== NO_INDEX) {
      return;
    }

    if (!currentPaneRef.current || !viewportRef.current) {
      return;
    }

    const height = getPaneHeight(currentPaneRef.current);
    gsap.set(viewportRef.current, { height });
  }, [currentIndex, nextIndex]);

  useIsomorphicLayoutEffect(() => {
    if (nextIndex === NO_INDEX) {
      return;
    }

    if (!currentPaneRef.current || !nextPaneRef.current || !viewportRef.current) {
      return;
    }

    const currentElement = currentPaneRef.current;
    const nextElement = nextPaneRef.current;
    const currentHeight = getPaneHeight(currentElement);
    const nextHeight = getPaneHeight(nextElement);
    const targetIndex = nextIndex;
    const direction = transitionDirectionRef.current;
    const distance = config.distance;

    isAnimatingRef.current = true;

    gsap.killTweensOf([currentElement, nextElement, viewportRef.current]);

    if (prefersReducedMotion()) {
      gsap.set(currentElement, {
        position: 'absolute',
        inset: 0,
        x: 0,
        opacity: 0,
        zIndex: 1,
        pointerEvents: 'none',
      });

      gsap.set(nextElement, {
        position: 'absolute',
        inset: 0,
        x: 0,
        opacity: 1,
        zIndex: 2,
        pointerEvents: 'none',
      });

      gsap.set(viewportRef.current, {
        height: nextHeight,
      });

      setCurrentIndex(targetIndex);
      setNextIndex(NO_INDEX);
      isAnimatingRef.current = false;
      visualIndexRef.current = targetIndex;

      const queuedIndex = queuedIndexRef.current;
      queuedIndexRef.current = NO_INDEX;

      if (
        queuedIndex !== NO_INDEX &&
        queuedIndex !== targetIndex &&
        items[queuedIndex] &&
        hasDropdownContent(items[queuedIndex])
      ) {
        requestSwitch(queuedIndex);
      }

      return;
    }

    gsap.set(currentElement, {
      position: 'absolute',
      inset: 0,
      x: 0,
      opacity: 1,
      zIndex: 1,
      pointerEvents: 'none',
    });

    gsap.set(nextElement, {
      position: 'absolute',
      inset: 0,
      x: direction > 0 ? distance : -distance,
      opacity: config.fade ? 0 : 1,
      zIndex: 2,
      pointerEvents: 'none',
    });

    gsap.set(viewportRef.current, {
      height: currentHeight,
    });

    const timeline = gsap.timeline({
      onComplete: () => {
        setCurrentIndex(targetIndex);
        setNextIndex(NO_INDEX);
        isAnimatingRef.current = false;
        visualIndexRef.current = targetIndex;

        const queuedIndex = queuedIndexRef.current;
        queuedIndexRef.current = NO_INDEX;

        if (
          queuedIndex !== NO_INDEX &&
          queuedIndex !== targetIndex &&
          items[queuedIndex] &&
          hasDropdownContent(items[queuedIndex])
        ) {
          requestSwitch(queuedIndex);
        }
      },
    });

    timeline
      .to(
        viewportRef.current,
        {
          height: nextHeight,
          duration: config.heightDuration,
          ease: config.heightEase,
        },
        0,
      )
      .to(
        currentElement,
        {
          x: direction > 0 ? -distance : distance,
          opacity: config.fade ? 0 : 1,
          duration: config.duration,
          ease: config.ease,
        },
        0,
      )
      .to(
        nextElement,
        {
          x: 0,
          opacity: 1,
          duration: config.duration,
          ease: config.ease,
        },
        0,
      );
  }, [
    config.distance,
    config.duration,
    config.ease,
    config.fade,
    config.heightDuration,
    config.heightEase,
    items,
    nextIndex,
  ]);

  useEffect(() => {
    const panel = panelRef.current;
    const viewport = viewportRef.current;
    const currentPane = currentPaneRef.current;
    const nextPane = nextPaneRef.current;

    return () => {
      clearCloseTimer();
      gsap.killTweensOf(panel);
      gsap.killTweensOf(viewport);
      gsap.killTweensOf([currentPane, nextPane]);
    };
  }, []);

  const expandedIndex = nextIndex !== NO_INDEX ? nextIndex : currentIndex;

  return (
    <div
      className="pointer-events-none absolute inset-0 z-50 hidden @lg:block"
      onMouseEnter={onWrapperMouseEnter}
      onMouseLeave={onWrapperMouseLeave}
      onKeyDown={onWrapperKeyDown}
      onBlur={onWrapperBlur}
    >
      <nav aria-label={t('mainNavigation')} className="flex h-full items-center justify-center">
        <ul className="pointer-events-auto flex items-center gap-1 @3xl:gap-2">
          {items.map((item, index) => {
            const isActive = highlightedIndex === index;
            const className = `${TRIGGER_CLASS} ${
              isActive
                ? 'bg-primary-soft text-foreground'
                : 'text-muted-foreground hover:bg-primary-soft hover:text-foreground'
            }`;

            if (!hasDropdownContent(item)) {
              return (
                <li key={item.label || index}>
                  <Link
                    href={item.href ?? '#'}
                    onMouseEnter={() => onItemEnter(index)}
                    className={className}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            }

            return (
              <li key={item.label || index}>
                <button
                  ref={(element) => {
                    triggerRefs.current[index] = element;
                  }}
                  type="button"
                  aria-expanded={isOpen && expandedIndex === index}
                  aria-controls={isOpen ? panelId : undefined}
                  onMouseEnter={() => onItemEnter(index)}
                  onClick={() => requestSwitch(index)}
                  className={className}
                >
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {isOpen && currentIndex !== NO_INDEX && hasDropdownContent(items[currentIndex]) && (
        <div
          className="absolute inset-x-3 @3xl:inset-x-0"
          style={{ top: `calc(100% + ${panelGap}px)` }}
        >
          <div
            ref={menuPanelRef}
            id={panelId}
            role="region"
            aria-label={items[currentIndex]?.label}
            className="pointer-events-auto w-full overflow-hidden"
          >
            <div
              ref={panelRef}
              className="w-full transform-gpu overflow-hidden rounded-xl border border-border bg-popover p-5 text-popover-foreground shadow-xl @3xl:p-8"
            >
              <div ref={viewportRef} className="relative">
                <div
                  key={`current-${currentIndex}`}
                  ref={currentPaneRef}
                  className="relative w-full"
                >
                  {items[currentIndex]?.customContent || null}
                </div>

                {nextIndex !== NO_INDEX && hasDropdownContent(items[nextIndex]) && (
                  <div
                    key={`next-${nextIndex}`}
                    ref={nextPaneRef}
                    className="absolute top-0 left-0 w-full"
                  >
                    {items[nextIndex]?.customContent || null}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function MobileDirectionalMenu({ items, actions }) {
  const t = useTranslations('Header.accessibility');
  const panelId = useId();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(null);

  const containerRef = useRef(null);
  const toggleButtonRef = useRef(null);

  const closeMenu = () => {
    setIsMenuOpen(false);
    setActiveIndex(null);
  };

  useFocusTrap({
    active: isMenuOpen,
    containerRef,
    initialFocusRef: toggleButtonRef,
    onEscape: closeMenu,
  });

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const html = document.documentElement;
    const previous = html.style.overflow;
    html.style.overflow = 'hidden';

    return () => {
      html.style.overflow = previous;
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 32rem)');
    const onChange = (event) => {
      if (event.matches) {
        closeMenu();
      }
    };

    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  const onToggleSection = (index) => {
    setActiveIndex((currentValue) => (currentValue === index ? null : index));
  };

  return (
    <div ref={containerRef} className="flex items-center @lg:hidden">
      <button
        ref={toggleButtonRef}
        type="button"
        onClick={() => (isMenuOpen ? closeMenu() : setIsMenuOpen(true))}
        className="flex h-10 w-10 items-center justify-center rounded-full text-foreground transition-colors duration-200 outline-none hover:bg-primary-soft focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
        aria-expanded={isMenuOpen}
        aria-controls={panelId}
        aria-label={isMenuOpen ? t('closeMenu') : t('openMenu')}
      >
        {isMenuOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-6 w-6" />}
      </button>

      <div
        id={panelId}
        inert={!isMenuOpen}
        data-lenis-prevent
        className={`absolute inset-x-0 top-full z-50 flex h-[calc(100svh-var(--header-h))] flex-col overflow-y-auto overscroll-contain border-t bg-background text-foreground transition-[opacity,translate,visibility] duration-300 ease-out motion-reduce:transition-none ${
          isMenuOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
        }`}
      >
        <nav aria-label={t('mobileNavigation')} className="flex flex-col px-4 py-2">
          {items.map((item, index) => {
            const isOpen = activeIndex === index;

            if (!hasDropdownContent(item)) {
              return (
                <Link
                  key={item.label}
                  href={item.href ?? '#'}
                  onClick={closeMenu}
                  className="rounded-md border-b px-3 py-4 text-sm font-semibold tracking-[0.14em] text-muted-foreground uppercase transition-colors duration-200 outline-none hover:bg-primary-soft hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
                >
                  {item.label}
                </Link>
              );
            }

            return (
              <section key={item.label} className="border-b">
                <button
                  type="button"
                  onClick={() => onToggleSection(index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 rounded-md px-3 py-4 text-left transition-colors duration-200 outline-none hover:bg-primary-soft focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
                >
                  <span className="text-sm font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                    {item.label}
                  </span>

                  <ChevronDownIcon
                    className={`h-4 w-4 text-muted-foreground transition-transform duration-300 ease-in-out motion-reduce:rotate-0 motion-reduce:transition-none ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <div
                  inert={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div
                      className="px-3 pb-5 [&_.grid]:grid-cols-1"
                      onClick={(event) => {
                        if (event.target instanceof Element && event.target.closest('a')) {
                          closeMenu();
                        }
                      }}
                    >
                      {item.customContent}
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </nav>

        {actions ? (
          <div className="mt-auto flex flex-wrap items-center gap-3 border-t px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            {actions}
          </div>
        ) : null}
      </div>
    </div>
  );
}

function DirectionalMenu({
  items = [],
  actions,
  panelGap = 20,
  closeDelay = 80,
  duration = 0.35,
  distance = 100,
  className = '',
}) {
  const t = useTranslations('Header.accessibility');
  const headerRef = useRef(null);
  useHideOverPinnedHero(headerRef);

  const config = useMemo(
    () => ({
      contentFadeDelay: CONTENT_FADE_DELAY,
      contentFadeDuration: CONTENT_FADE_DURATION,
      distance,
      duration,
      ease: MENU_EASE,
      fade: true,
      heightDuration: duration,
      heightEase: MENU_EASE,
    }),
    [distance, duration],
  );

  return (
    <div className="@container w-full">
      <div aria-hidden="true" className="h-(--header-h) @3xl:h-(--header-h-lg)" />

      <header
        ref={headerRef}
        className={`@container fixed inset-x-0 top-0 z-50 w-full border-b bg-background/90 text-foreground backdrop-blur-md transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform data-[hidden=true]:not-focus-within:-translate-y-full motion-reduce:transition-none ${className}`}
      >
        <div className="relative mx-auto flex h-(--header-h) w-full max-w-7xl items-center justify-between gap-4 px-4 @3xl:h-(--header-h-lg) @3xl:px-6">
          <Link
            href="/"
            aria-label={t('home')}
            className="relative z-60 flex shrink-0 items-center"
          >
            <CompanyLogo className="h-8 w-auto @3xl:h-10" aria-hidden="true" />
          </Link>

          <DirectionalMegaMenu
            items={items}
            config={config}
            closeDelay={closeDelay}
            panelGap={panelGap}
          />

          <div className="flex items-center gap-2">
            {actions ? <div className="hidden items-center gap-2 @3xl:flex">{actions}</div> : null}
            <MobileDirectionalMenu items={items} actions={actions} />
          </div>
        </div>
      </header>
    </div>
  );
}

const settings = {
  duration: 0.35,
  distance: 100,
  closeDelay: 80,
  panelGap: 20,
};

export function Header(props) {
  const t = useTranslations('Header');
  const s = { ...settings, ...props };

  const items = [
    { label: t('navigation.expertise'), customContent: <ExpertisePanel /> },
    {
      label: t('navigation.methodologies'),
      customContent: <MethodologiesPanel />,
    },
    { label: t('navigation.verticals'), customContent: <VerticalsPanel /> },
    { label: t('navigation.impact'), customContent: <ImpactPanel /> },
    { label: t('navigation.studio'), href: '#' },
  ];

  const actions = (
    <>
      <Button size="md" rightIcon={<IconArrowRight stroke="1.75" />} iconMotion="arrow">
        {t('buttons.bookCall')}
      </Button>
      {/* <LanguageSwitcher /> */}
      <ThemeToggle />
    </>
  );

  return (
    <DirectionalMenu
      items={items}
      actions={actions}
      duration={s.duration}
      distance={s.distance}
      closeDelay={s.closeDelay}
      panelGap={s.panelGap}
    />
  );
}
