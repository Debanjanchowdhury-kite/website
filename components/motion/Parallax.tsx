'use client';

import { useEffect, useRef, type ReactNode } from 'react';

export function Parallax({
  children,
  speed = 0.2,
  className = '',
}: {
  children: ReactNode;
  speed?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let frame = 0;
    let inView = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) tick();
      },
      { threshold: 0 }
    );
    observer.observe(node);

    const tick = () => {
      if (!inView || !node) return;
      const rect = node.getBoundingClientRect();
      const centerOffset = rect.top + rect.height / 2 - window.innerHeight / 2;
      const y = centerOffset * -speed;
      node.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
      frame = requestAnimationFrame(tick);
    };

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [speed]);

  return (
    <div ref={ref} className={className} style={{ willChange: 'transform' }}>
      {children}
    </div>
  );
}
