'use client';

import { CSSProperties } from 'react';
import { useInView } from '@/hooks/useInView';

interface AnimateInProps {
  children: React.ReactNode;
  delay?: string;
  className?: string;
  /** 'slide-up' (default) | 'fade' */
  animation?: 'slide-up' | 'fade';
}

/**
 * Wraps children in a div that animates into view on scroll.
 * Uses the pre-defined Tailwind keyframes (fadeIn / slideUp).
 */
export function AnimateIn({ children, delay = '0s', className = '', animation = 'slide-up' }: AnimateInProps) {
  const [ref, inView] = useInView();

  const animClass = animation === 'fade' ? 'animate-fade-in' : 'animate-slide-up';

  return (
    <div
      ref={ref}
      className={`${className} ${inView ? animClass : 'opacity-0'}`}
      style={inView ? ({ animationDelay: delay, animationFillMode: 'both' } as CSSProperties) : undefined}
    >
      {children}
    </div>
  );
}
