import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion';

/**
 * Warm, airy studio background with soft organic drifting shapes.
 */
export const AmbientBackground: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#FAF8F4]">
      {/* Subtle warm dot grid */}
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: 'radial-gradient(#CBD5E1 1.1px, transparent 1.1px)',
          backgroundSize: '30px 30px',
        }}
      />

      <motion.div
        animate={
          shouldReduceMotion
            ? {}
            : {
                x: [0, 55, -25, 0],
                y: [0, -40, 35, 0],
                scale: [1, 1.12, 0.96, 1],
              }
        }
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-32 -left-24 h-[440px] w-[440px] rounded-full bg-amber-200/45 blur-[100px]"
      />

      <motion.div
        animate={
          shouldReduceMotion
            ? {}
            : {
                x: [0, -60, 35, 0],
                y: [0, 50, -30, 0],
                scale: [1, 0.92, 1.1, 1],
              }
        }
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 -right-28 h-[460px] w-[460px] rounded-full bg-sky-200/50 blur-[110px]"
      />

      <motion.div
        animate={
          shouldReduceMotion
            ? {}
            : {
                x: [0, 40, -45, 0],
                y: [0, -35, 25, 0],
              }
        }
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-36 left-1/3 h-[420px] w-[420px] rounded-full bg-rose-200/40 blur-[110px]"
      />
    </div>
  );
};

interface TactileCardProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  active?: boolean;
}

/**
 * Tactile studio card with crisp border, soft layered shadow, and spring lift.
 */
export const TactileCard: React.FC<TactileCardProps> = ({
  children,
  className = '',
  active = false,
  ...props
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      whileHover={shouldReduceMotion ? {} : { y: -5, scale: 1.01 }}
      whileTap={shouldReduceMotion ? {} : { scale: 0.985 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className={`relative rounded-3xl border bg-white/95 backdrop-blur-sm transition-shadow duration-200 ${
        active
          ? 'border-blue-500 ring-4 ring-blue-500/10 shadow-[0_14px_34px_-10px_rgba(37,99,235,0.22)]'
          : 'border-slate-200/90 shadow-[0_8px_24px_-12px_rgba(15,23,42,0.1)] hover:border-slate-300 hover:shadow-[0_18px_36px_-12px_rgba(15,23,42,0.14)]'
      } ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
};

interface BounceButtonProps extends HTMLMotionProps<'button'> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
}

/**
 * Playful tactile button with springy micro-bounce.
 */
export const BounceButton: React.FC<BounceButtonProps> = ({
  children,
  variant = 'primary',
  className = '',
  ...props
}) => {
  const shouldReduceMotion = useReducedMotion();

  const variantClasses = {
    primary:
      'bg-[#14161F] text-white shadow-[0_6px_18px_-4px_rgba(20,22,31,0.35)] hover:bg-[#2563EB] hover:shadow-[0_8px_22px_-4px_rgba(37,99,235,0.45)]',
    secondary:
      'bg-white text-[#14161F] border border-slate-200 shadow-sm hover:border-slate-300 hover:bg-slate-50',
    ghost:
      'bg-transparent text-slate-600 hover:text-[#14161F] hover:bg-slate-100',
  }[variant];

  return (
    <motion.button
      whileHover={shouldReduceMotion ? {} : { scale: 1.04, y: -2 }}
      whileTap={shouldReduceMotion ? {} : { scale: 0.94 }}
      transition={{ type: 'spring', stiffness: 460, damping: 20 }}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500/40 disabled:cursor-not-allowed disabled:opacity-50 ${variantClasses} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};

/**
 * Gently bobbing pill/badge.
 */
export const FloatingBadge: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
}> = ({ children, className = '', delay = 0 }) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.span
      animate={shouldReduceMotion ? {} : { y: [0, -3, 0] }}
      transition={{
        duration: 3.4,
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
      }}
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${className}`}
    >
      {children}
    </motion.span>
  );
};

/**
 * Smoothly animated number for match scores.
 */
export const AnimatedScore: React.FC<{ value: number }> = ({ value }) => {
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const start = display;
    const diff = value - start;
    if (diff === 0) return;
    let frame = 0;
    const totalFrames = 14;
    const id = requestAnimationFrame(function step() {
      frame++;
      setDisplay(Math.round(start + (diff * frame) / totalFrames));
      if (frame < totalFrames) requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(id);
  }, [value]);

  return <span>{display}%</span>;
};
