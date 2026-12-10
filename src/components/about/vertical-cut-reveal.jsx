'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { cn } from '../../lib/cn';

const VerticalCutReveal = React.forwardRef(
  (
    {
      children,
      reverse = false,
      transition = { type: 'spring', stiffness: 190, damping: 22 },
      splitBy = 'words',
      staggerDuration = 0.2,
      staggerFrom = 'first',
      containerClassName,
      wordLevelClassName,
      elementLevelClassName,
      onClick,
      onStart,
      onComplete,
      autoStart = true,
      ...props
    },
    ref,
  ) => {
    const containerRef = React.useRef(null);
    const text = typeof children === 'string' ? children : String(children);
    const [isAnimating, setIsAnimating] = React.useState(false);

    // Split text into words -> characters (the "cut" units)
    const elements = React.useMemo(() => {
      if (splitBy === 'characters') {
        const words = text.split(' ');
        return words.map((word, i) => ({
          characters: Array.from(word),
          needsSpace: i !== words.length - 1,
        }));
      }
      if (splitBy === 'words') {
        return text.split(' ').map((word, i, arr) => ({
          characters: [word],
          needsSpace: i !== arr.length - 1,
        }));
      }
      if (splitBy === 'lines') {
        return text.split('\n').map((line, i, arr) => ({
          characters: [line],
          needsSpace: i !== arr.length - 1,
        }));
      }
      // custom separator
      return text.split(splitBy).map((part, i, arr) => ({
        characters: [part],
        needsSpace: i !== arr.length - 1,
      }));
    }, [text, splitBy]);

    const totalElements = React.useMemo(
      () => elements.reduce((sum, w) => sum + w.characters.length, 0),
      [elements],
    );

    const getStaggerDelay = React.useCallback(
      (index) => {
        const total = totalElements;
        if (staggerFrom === 'first') return index * staggerDuration;
        if (staggerFrom === 'last') return (total - 1 - index) * staggerDuration;
        if (staggerFrom === 'center') {
          const center = Math.floor(total / 2);
          return Math.abs(center - index) * staggerDuration;
        }
        if (staggerFrom === 'random') {
          const randomIndex = Math.floor(Math.random() * total);
          return Math.abs(randomIndex - index) * staggerDuration;
        }
        return Math.abs(staggerFrom - index) * staggerDuration;
      },
      [totalElements, staggerFrom, staggerDuration],
    );

    const startAnimation = React.useCallback(() => {
      setIsAnimating(true);
      onStart?.();
    }, [onStart]);

    React.useImperativeHandle(ref, () => ({
      startAnimation,
      reset: () => setIsAnimating(false),
    }));

    React.useEffect(() => {
      if (autoStart) startAnimation();
    }, [autoStart, startAnimation]);

    const hiddenY = reverse ? '-100%' : '100%';
    const lastElementIndex = totalElements - 1;

    return (
      <span
        className={cn(
          'flex flex-wrap whitespace-pre-wrap',
          splitBy === 'lines' && 'flex-col',
          containerClassName,
        )}
        onClick={onClick}
        ref={containerRef}
        {...props}
      >
        <span className="sr-only">{text}</span>

        {elements.map((wordObj, wordIndex, array) => {
          const previousCharsCount = array
            .slice(0, wordIndex)
            .reduce((sum, w) => sum + w.characters.length, 0);

          return (
            <span
              key={wordIndex}
              aria-hidden="true"
              className={cn('inline-flex overflow-hidden', wordLevelClassName)}
            >
              {wordObj.characters.map((char, charIndex) => {
                const globalIndex = previousCharsCount + charIndex;
                return (
                  <span
                    key={charIndex}
                    className={cn(elementLevelClassName, 'relative whitespace-pre-wrap')}
                  >
                    <motion.span
                      initial={{ y: hiddenY }}
                      animate={isAnimating ? { y: 0 } : { y: hiddenY }}
                      transition={{
                        ...transition,
                        delay: (transition?.delay || 0) + getStaggerDelay(globalIndex),
                      }}
                      onAnimationComplete={
                        globalIndex === lastElementIndex ? onComplete : undefined
                      }
                      className="inline-block"
                    >
                      {char}
                    </motion.span>
                  </span>
                );
              })}
              {wordObj.needsSpace && <span className="whitespace-pre-wrap"> </span>}
            </span>
          );
        })}
      </span>
    );
  },
);

VerticalCutReveal.displayName = 'VerticalCutReveal';

export { VerticalCutReveal };
export default VerticalCutReveal;
