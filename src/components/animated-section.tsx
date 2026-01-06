"use client";

import { useRef, useEffect, type ReactNode, type HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface AnimatedSectionProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  as?: keyof JSX.IntrinsicElements;
  className?: string;
}

export function AnimatedSection({ children, as: Tag = 'section', className, ...props }: AnimatedSectionProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          ref.current?.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      },
      {
        root: null,
        rootMargin: '0px',
        threshold: 0.1,
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return (
    <Tag ref={ref} className={cn('section-animate', className)} {...props}>
      {children}
    </Tag>
  );
}
