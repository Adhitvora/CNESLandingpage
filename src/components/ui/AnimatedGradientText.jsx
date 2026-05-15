import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '../../lib/utils';

const revealTransition = {
  duration: 1.05,
  ease: [0.22, 1, 0.36, 1]
};

const AnimatedGradientText = ({
  children,
  className,
  gradientClassName = 'text-gradient',
  delay = 0,
  once = true
}) => {
  const shouldReduceMotion = useReducedMotion();
  const initialState = shouldReduceMotion
    ? { opacity: 0.78, y: 8, filter: 'blur(0px)', backgroundPosition: '0% 50%' }
    : { opacity: 0.42, y: 26, filter: 'blur(5px)', backgroundPosition: '0% 50%' };

  return (
    <motion.span
      className={cn('luxury-gradient-reveal gold-shimmer relative inline-block overflow-hidden bg-[length:240%_auto] align-text-bottom will-change-transform', gradientClassName, className)}
      initial={initialState}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)', backgroundPosition: '100% 50%' }}
      viewport={{ once, amount: 0.72 }}
      transition={{ ...revealTransition, duration: shouldReduceMotion ? 0.45 : revealTransition.duration, delay }}
    >
      {children}
      {!shouldReduceMotion && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/90 to-transparent bg-clip-text text-transparent"
          initial={{ x: '-130%', opacity: 0 }}
          whileInView={{ x: '130%', opacity: [0, 0.48, 0] }}
          viewport={{ once, amount: 0.72 }}
          transition={{ delay: delay + 0.18, duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.span>
      )}
    </motion.span>
  );
};

export default AnimatedGradientText;
