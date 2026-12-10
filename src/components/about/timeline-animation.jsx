'use client';

import * as React from 'react';
import { motion, useInView } from 'motion/react';

const defaultVariants = {
  hidden: { filter: 'blur(10px)', y: -20, opacity: 0 },
  visible: (i) => ({
    filter: 'blur(0px)',
    y: 0,
    opacity: 1,
    transition: { delay: i * 0.5, duration: 0.5 },
  }),
};

export const TimelineContent = ({
  children,
  animationNum,
  timelineRef,
  as = 'div',
  className,
  customVariants,
  once = false,
  ...props
}) => {
  const variants = customVariants ?? defaultVariants;
  const isInView = useInView(timelineRef, { once });

  const MotionComponent = React.useMemo(() => motion[as] ?? motion.create(as), [as]);

  return (
    <MotionComponent
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      custom={animationNum}
      variants={variants}
      className={className}
      {...props}
    >
      {children}
    </MotionComponent>
  );
};

export default TimelineContent;
